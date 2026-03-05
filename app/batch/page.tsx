"use client";

import JSZip from 'jszip';
import { ChevronLeft, Coffee, Download, Image as ImageIcon, Layers, Upload, Zap } from 'lucide-react';
import Link from 'next/link';
import React, { useEffect, useRef, useState } from 'react';

export default function BatchPage() {
  const [files, setFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [opacity, setOpacity] = useState<number>(0.8);
  const [position, setPosition] = useState<string>('br');
  
  const logoInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const savedLogo = localStorage.getItem('saved-watermark-logo');
    if (savedLogo) {
      setLogoUrl(savedLogo);
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const url = ev.target?.result as string;
        setLogoUrl(url);
        localStorage.setItem('saved-watermark-logo', url);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleProcessBatch = async () => {
    if (!logoUrl || files.length === 0) return;
    
    setIsProcessing(true);

    try {
      const zip = new JSZip();
      
      // Función auxiliar para cargar imágenes como Promesas
      const loadImage = (src: string): Promise<HTMLImageElement> => {
        return new Promise((resolve, reject) => {
          const img = new Image();
          img.onload = () => resolve(img);
          img.onerror = reject;
          img.src = src;
        });
      };

      const logoImg = await loadImage(logoUrl);

      // Iteramos sobre cada archivo (Algoritmo O(n))
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        
        // Creamos una URL temporal para la imagen base
        const fileUrl = URL.createObjectURL(file);
        const baseImg = await loadImage(fileUrl);
        
        // Creamos un canvas virtual (invisible) del tamaño exacto de la foto original
        const canvas = document.createElement('canvas');
        canvas.width = baseImg.width;
        canvas.height = baseImg.height;
        const ctx = canvas.getContext('2d');
        
        if (!ctx) continue;

        // 1. Dibujar imagen base
        ctx.drawImage(baseImg, 0, 0);

        // 2. Calcular tamaño del logo (Proporcional: 15% del ancho de la foto)
        let logoWidth = baseImg.width * 0.15;
        // Límites para que no sea ni microscópico ni gigante
        if (logoWidth > 600) logoWidth = 600; 
        if (logoWidth < 100) logoWidth = 100;
        
        const scale = logoWidth / logoImg.width;
        const logoHeight = logoImg.height * scale;

        // 3. Calcular Coordenadas (Posición Relativa)
        const pad = baseImg.width * 0.03; // Margen del 3%
        let x = 0, y = 0;

        switch(position) {
          case 'tl': x = pad; y = pad; break;
          case 'tc': x = (baseImg.width - logoWidth) / 2; y = pad; break;
          case 'tr': x = baseImg.width - logoWidth - pad; y = pad; break;
          case 'cl': x = pad; y = (baseImg.height - logoHeight) / 2; break;
          case 'c':  x = (baseImg.width - logoWidth) / 2; y = (baseImg.height - logoHeight) / 2; break;
          case 'cr': x = baseImg.width - logoWidth - pad; y = (baseImg.height - logoHeight) / 2; break;
          case 'bl': x = pad; y = baseImg.height - logoHeight - pad; break;
          case 'bc': x = (baseImg.width - logoWidth) / 2; y = baseImg.height - logoHeight - pad; break;
          case 'br': x = baseImg.width - logoWidth - pad; y = baseImg.height - logoHeight - pad; break;
        }

        // 4. Dibujar logo con la opacidad correcta
        ctx.globalAlpha = opacity;
        ctx.drawImage(logoImg, x, y, logoWidth, logoHeight);
        ctx.globalAlpha = 1.0; // Resetear opacidad

        // 5. Convertir a Blob y meter al ZIP
        const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png', 1));
        if (blob) {
          const cleanName = file.name.replace(/\.[^/.]+$/, "");
          zip.file(`${cleanName}-watermarked.png`, blob);
        }
        
        URL.revokeObjectURL(fileUrl);
      }

      const zipBlob = await zip.generateAsync({ type: 'blob' });
      const downloadUrl = URL.createObjectURL(zipBlob);
      const a = document.createElement('a');
      a.href = downloadUrl;
      a.download = `Watermark-Batch-${Date.now()}.zip`;
      a.click();
      URL.revokeObjectURL(downloadUrl);

    } catch (error) {
      console.error("Error en el procesamiento por lotes:", error);
      alert("Hubo un error procesando tus imágenes. Intenta con menos archivos.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <Link href="/" className="flex items-center gap-2 text-studio-muted hover:text-brand-500 mb-8 transition-colors group w-fit">
        <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
        <span className="text-sm font-medium">Volver al editor simple</span>
      </Link>

      <div className="flex items-center gap-3 mb-8">
        <div className="bg-brand-500 p-2 rounded-xl text-white shadow-md">
          <Layers size={24} />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-studio-text tracking-tight">Procesamiento por Lotes</h1>
          <p className="text-sm text-studio-muted">Aplica tu marca de agua a múltiples imágenes de forma automática.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        <div className="lg:col-span-4 flex flex-col gap-6">
          
          <div className="bg-studio-surface border border-studio-border p-6 rounded-2xl shadow-sm">
            <h3 className="font-bold text-sm uppercase tracking-wider text-studio-muted mb-4 flex items-center gap-2">
              <span className="bg-studio-bg px-2 py-0.5 rounded text-studio-text">1</span> Tu Logo
            </h3>
            
            {logoUrl ? (
              <div className="flex flex-col gap-3">
                <div className="h-32 bg-studio-bg rounded-xl border border-studio-border flex items-center justify-center p-4 relative group">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={logoUrl} alt="Logo preview" className="max-h-full max-w-full object-contain" />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center">
                    <button onClick={() => logoInputRef.current?.click()} className="text-white text-sm font-bold bg-white/20 px-4 py-2 rounded-lg hover:bg-white/40 transition-colors backdrop-blur-sm">
                      Cambiar Logo
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <button onClick={() => logoInputRef.current?.click()} className="w-full h-32 border-2 border-dashed border-studio-border hover:border-brand-500 rounded-xl flex flex-col items-center justify-center gap-2 text-studio-text transition-colors bg-studio-bg group">
                <Upload size={24} className="text-brand-500 group-hover:-translate-y-1 transition-transform" />
                <span className="text-sm font-bold">Subir logo (PNG/JPG)</span>
              </button>
            )}
            <input type="file" ref={logoInputRef} accept="image/png, image/jpeg" className="hidden" onChange={handleLogoUpload} />
          </div>

          <div className={`bg-studio-surface border border-studio-border p-6 rounded-2xl shadow-sm transition-opacity ${!logoUrl ? 'opacity-50 pointer-events-none' : ''}`}>
            <h3 className="font-bold text-sm uppercase tracking-wider text-studio-muted mb-4 flex items-center gap-2">
              <span className="bg-studio-bg px-2 py-0.5 rounded text-studio-text">2</span> Ajustes Universales
            </h3>
            
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-studio-text">Opacidad</label>
                  <span className="text-xs font-bold text-brand-500 bg-brand-50 px-2 py-1 rounded">{Math.round(opacity * 100)}%</span>
                </div>
                <input type="range" min="0.1" max="1" step="0.05" value={opacity} onChange={(e) => setOpacity(parseFloat(e.target.value))} className="w-full accent-brand-500 cursor-pointer" />
              </div>

              <div className="flex flex-col gap-3">
                <label className="text-xs font-bold text-studio-text">Posición en las fotos</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'tl', label: '↖' }, { id: 'tc', label: '↑' }, { id: 'tr', label: '↗' },
                    { id: 'cl', label: '←' }, { id: 'c', label: '●' }, { id: 'cr', label: '→' },
                    { id: 'bl', label: '↙' }, { id: 'bc', label: '↓' }, { id: 'br', label: '↘' }
                  ].map(p => (
                    <button 
                      key={p.id} 
                      onClick={() => setPosition(p.id)}
                      /* 🌟 CORRECCIÓN DE CONTRASTE AQUÍ */
                      className={`h-10 rounded-lg flex items-center justify-center font-bold text-lg transition-all
                        ${position === p.id 
                          ? 'bg-brand-500 text-white shadow-md scale-105' 
                          : 'bg-studio-bg border border-studio-border text-studio-text hover:border-brand-300 hover:bg-studio-surface'}`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="bg-studio-surface border border-studio-border p-8 rounded-2xl shadow-sm grow flex flex-col">
            <h3 className="font-bold text-sm uppercase tracking-wider text-studio-muted mb-4 flex items-center gap-2">
              <span className="bg-studio-bg px-2 py-0.5 rounded text-studio-text">3</span> Tus Fotos
            </h3>

            {!logoUrl ? (
              <div className="grow border-2 border-dashed border-studio-border rounded-xl flex items-center justify-center bg-studio-bg/50">
                <p className="text-studio-muted text-sm font-medium">Sube un logo primero en el paso 1</p>
              </div>
            ) : (
              <>
                <label className="w-full border-2 border-dashed border-studio-border hover:border-brand-500 rounded-xl p-8 text-center cursor-pointer transition-colors bg-studio-bg group mb-6">
                  <input type="file" multiple accept="image/*" className="hidden" onChange={handleFileChange} />
                  <ImageIcon className="mx-auto mb-3 text-brand-500 opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all" size={36} />
                  <span className="text-base font-bold text-studio-text block mb-1">Haz clic para seleccionar múltiples fotos</span>
                  <span className="text-sm text-studio-muted">Soporta JPG y PNG. Procesamiento 100% privado.</span>
                </label>

                {files.length > 0 && (
                  <div className="grow flex flex-col">
                    <div className="flex justify-between items-center mb-3">
                      <h4 className="font-bold text-studio-text text-sm">Cola de procesamiento</h4>
                      <span className="text-xs font-bold bg-studio-text text-studio-surface px-3 py-1 rounded-full shadow-sm">
                        {files.length} archivos
                      </span>
                    </div>
                    
                    <div className="bg-studio-bg border border-studio-border rounded-xl p-4 max-h-56 overflow-y-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 mb-6">
                      {files.map((f, i) => (
                        <div key={i} className="bg-studio-surface border border-studio-border rounded-lg p-3 text-xs text-studio-text font-medium flex items-center gap-3 shadow-sm hover:border-brand-200 transition-colors">
                          <ImageIcon size={14} className="text-brand-500 shrink-0" />
                          <span className="truncate" title={f.name}>{f.name}</span>
                        </div>
                      ))}
                    </div>

                    <button 
                      disabled={isProcessing}
                        onClick={handleProcessBatch} 
                        className="mt-auto w-full bg-linear-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white py-4 rounded-xl font-bold text-base shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                      {isProcessing ? (
                        <span className="animate-pulse flex items-center gap-2">
                          <Zap size={20} className="animate-bounce" /> Procesando imágenes...
                        </span>
                      ) : (
                        <>
                          <Download size={22} />
                          Procesar y Descargar ZIP
                        </>
                      )}
                    </button>
                  </div>
                )}
              </>
            )}
          </div>

          {files.length >= 3 && (
            <div className="bg-brand-50 border border-brand-200 p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-6 animate-in fade-in slide-in-from-bottom-4 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="bg-brand-500 text-white p-3 rounded-xl shadow-md">
                  <Coffee size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-studio-text text-base">Te estamos ahorrando un buen rato ⚡</h4>
                  <p className="text-sm text-studio-text/80 mt-1">Hacer esto a mano tomaría mucho tiempo. Considera apoyar el desarrollo de esta herramienta.</p>
                </div>
              </div>
              
              <a 
                href="https://www.buymeacoffee.com/bigdeal" 
                target="_blank" 
                rel="noopener noreferrer"
                className="shrink-0 w-full sm:w-auto bg-studio-text text-studio-surface hover:opacity-90 px-6 py-3 rounded-xl text-sm font-bold shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2"
              >
                ☕ Invítame un café
              </a>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}