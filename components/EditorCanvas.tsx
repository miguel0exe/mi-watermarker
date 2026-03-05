"use client";
import { useWatermark } from '@/hooks/useWatermark';
import { ArrowRight, Download, ImagePlus, Layers, Trash2, Upload } from 'lucide-react';
import Link from 'next/link';

import React, { useRef } from 'react';

export default function EditorCanvas() {
  const {
    containerRef, fabricRef, opacity, setOpacity,
    isDragging, setIsDragging, addBaseImage, addLogo,
    moveToPosition, download
  } = useWatermark();

  const baseImageInputRef = useRef<HTMLInputElement>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>, isLogo: boolean) => {
    const file = e.target.files?.[0];

    const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (file && !validTypes.includes(file.type)) {
      alert('Archivo no válido. Por favor, selecciona una imagen (jpg, png, gif, webp).');
      e.target.value = '';
      return;
    }

    if (file) {
      const r = new FileReader();
      r.onload = (ev) => {
        const url = ev.target?.result as string;
        if (isLogo) {
          localStorage.setItem('saved-watermark-logo', url);
          addLogo(url);
        } else {
          addBaseImage(url);
        }
      };
      r.readAsDataURL(file);
    }
    e.target.value = '';
  };

  return (
    <div className="flex flex-col items-center w-full max-w-5xl mx-auto">
      <div
        ref={containerRef}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault(); setIsDragging(false);
          const f = e.dataTransfer.files[0];
          if (f) {
            const reader = new FileReader();
            reader.onload = (ev) => addBaseImage(ev.target?.result as string);
            reader.readAsDataURL(f);
          }
        }}
        key="fabric-wrapper"
        className={`relative border-2 transition-all rounded-xl shadow-sm mb-6 bg-studio-bg overflow-hidden min-h-100 flex items-center justify-center
        ${isDragging ? 'border-brand-500 bg-brand-50' : 'border-studio-border'}`}
      >
      </div>

      <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-6 bg-studio-surface p-6 rounded-2xl border border-studio-border shadow-sm">

        <div className="md:col-span-4 flex flex-col gap-3 md:border-r border-studio-border md:pr-6">
          <span className="text-xs font-bold uppercase text-studio-muted tracking-wider italic">1. Archivos</span>
          <div className="flex flex-col gap-2">
            <button onClick={() => baseImageInputRef.current?.click()} className="flex items-center justify-center gap-2 bg-linear-to-r from-violet-500 to-purple-500 text-white py-2.5 rounded-lg text-sm font-medium shadow-md hover:opacity-90 transition-all active:scale-95">
              <ImagePlus size={18} /> Imagen Base
            </button>
            <button onClick={() => logoInputRef.current?.click()} className="flex items-center justify-center gap-2 bg-linear-to-r from-pink-500 to-rose-500 text-white py-2.5 rounded-lg text-sm font-medium shadow-md hover:opacity-90 transition-all active:scale-95">
              <Upload size={18} /> Añadir Logo
            </button>
          </div>
          <input type="file" ref={baseImageInputRef} accept='image/*' className="hidden" onChange={(e) => handleFile(e, false)} />
          <input type="file" ref={logoInputRef} accept='image/*' className="hidden" onChange={(e) => handleFile(e, true)} />

          <div className="mt-2 bg-brand-50 border border-brand-100 rounded-xl p-4 flex flex-col gap-2 relative overflow-hidden group">
            <div className="absolute -right-4 -top-4 text-brand-500/10 group-hover:scale-110 transition-transform">
              <Layers size={64} />
            </div>
            <span className="text-xs font-bold text-studio-text flex items-center gap-1 relative z-10">
              <Layers size={14} className="text-brand-500"/> ¿Tienes muchas fotos?
            </span>
            <p className="text-[10px] text-studio-text/70 leading-relaxed relative z-10">
              Ahorra tiempo aplicando tu logo a decenas de imágenes a la vez.
            </p>
            <Link href="/batch" className="text-xs font-bold text-brand-600 hover:text-brand-700 flex items-center gap-1 transition-colors relative z-10 mt-1">
              Usar modo Batch <ArrowRight size={12} />
            </Link>
          </div>
        </div>

        <div className="md:col-span-5 flex flex-col gap-3 md:px-4">
          <span className="text-xs font-bold uppercase text-studio-muted tracking-wider italic">2. Marca de Agua</span>
          <div className="flex flex-col gap-4 bg-studio-bg p-4 rounded-xl border border-studio-border">
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-bold text-studio-muted uppercase">Opacidad</label>
                <span className="text-[10px] font-bold text-brand-500">{Math.round(opacity * 100)}%</span>
              </div>
              <input type="range" min="0.1" max="1" step="0.05" value={opacity}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  setOpacity(val);
                  const obj = fabricRef.current?.getActiveObject();
                  if (obj) { obj.set('opacity', val); fabricRef.current?.renderAll(); }
                }} className="w-full accent-brand-500 cursor-pointer" />
            </div>

            <div className="flex items-center justify-between border-t border-studio-border pt-4 mt-2">
               <div className="flex gap-2">
                {[
                  { id: 'tl', icon: '↖' }, 
                  { id: 'tr', icon: '↗' }, 
                  { id: 'c', icon: '●' }, 
                  { id: 'bl', icon: '↙' }, 
                  { id: 'br', icon: '↘' }
                ].map(p => (
                  <button 
                    key={p.id} 
                    onClick={() => moveToPosition(p.id)} 
                    className="w-9 h-9 border border-studio-border rounded-lg bg-studio-surface text-studio-text hover:border-brand-500 hover:bg-brand-50 hover:text-brand-600 transition-all shadow-sm flex items-center justify-center text-lg active:scale-95"
                    title="Mover posición"
                  >
                    {p.icon}
                  </button>
                ))}
               </div>
               
               <button onClick={() => {
                  const obj = fabricRef.current?.getActiveObject();
                  if (obj) { fabricRef.current?.remove(obj); fabricRef.current?.discardActiveObject(); fabricRef.current?.renderAll(); }
                }} className="text-red-500 hover:bg-red-50 hover:text-red-600 p-2 rounded-lg transition-all border border-transparent hover:border-red-100 flex items-center justify-center shadow-sm active:scale-95">
                  <Trash2 size={18} />
                </button>
            </div>
          </div>
        </div>

        <div className="md:col-span-3 flex flex-col justify-end gap-3 md:border-l border-studio-border md:pl-6">
          <button onClick={download} className="flex items-center justify-center gap-2 w-full bg-gradient-to-r from-emerald-500 to-teal-500 text-white py-4 rounded-xl font-bold text-sm shadow-md hover:opacity-90 transition-all active:scale-95">
            <Download size={20} /> Descargar HD
          </button>
        </div>

      </div>
    </div>
  );
}