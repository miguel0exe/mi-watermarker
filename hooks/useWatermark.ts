import { useRef, useState, useEffect, useCallback } from 'react';
import * as fabric from 'fabric';

export const useWatermark = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const fabricRef = useRef<fabric.Canvas | null>(null);
    const [opacity, setOpacity] = useState(1);
    const [multiplier, setMultiplier] = useState(1);
    const [isDragging, setIsDragging] = useState(false);
    useEffect(() => {
        // Si ya existe una instancia o no hay contenedor, no hacemos nada
        if (!containerRef.current || fabricRef.current) return;

        // Limpieza manual preventiva
        containerRef.current.innerHTML = '';

        const canvasElement = document.createElement('canvas');
        containerRef.current.appendChild(canvasElement);

        const canvas = new fabric.Canvas(canvasElement, {
            width: 800,
            height: 500,
            backgroundColor: '#f8fafc',
        });

        fabricRef.current = canvas;

        // Cargar logo persistente una sola vez al montar
        const savedLogo = localStorage.getItem('saved-watermark-logo');
        if (savedLogo) {
            const img = new Image();
            img.src = savedLogo;
            img.onload = () => {
                const fImg = new fabric.Image(img);
                const scale = img.width > 150 ? 150 / img.width : 1;
                fImg.set({
                    left: 20, top: 20, scaleX: scale, scaleY: scale,
                    opacity: 1, borderColor: '#6366f1', cornerColor: '#6366f1',
                    cornerSize: 10, transparentCorners: false,
                });
                canvas.add(fImg);
                canvas.renderAll();
            };
        }

        // 2. Limpieza CRUCIAL para evitar el error de removeChild
        return () => {
            if (fabricRef.current) {
                // dispose() de Fabric ya se encarga de limpiar el DOM que él creó
                fabricRef.current.dispose();
                fabricRef.current = null;
            }
            // Aseguramos que el contenedor quede vacío para React
            if (containerRef.current) {
                containerRef.current.innerHTML = '';
            }
        };
    }, []);

    const addBaseImage = (url: string) => {
        const img = new Image();
        img.src = url;
        img.onload = () => {
            if (!fabricRef.current) return;
            const fImg = new fabric.Image(img);
            const maxWidth = 800;
            const maxHeight = 600;
            const scale = Math.min(maxWidth / img.width, maxHeight / img.height);

            setMultiplier(1 / scale);

            fabricRef.current.setDimensions({
                width: img.width * scale,
                height: img.height * scale
            });

            fImg.scale(scale);
            fImg.set({ originX: 'left', originY: 'top', left: 0, top: 0 });
            fabricRef.current.backgroundImage = fImg;
            fabricRef.current.renderAll();
        };
    };

    const addLogo = (url: string) => {
        const img = new Image();
        img.src = url;
        img.onload = () => {
            if (!fabricRef.current) return;
            const fImg = new fabric.Image(img);
            const scale = img.width > 150 ? 150 / img.width : 1;
            fImg.set({
                left: 20, top: 20, scaleX: scale, scaleY: scale,
                opacity, borderColor: '#6366f1', cornerColor: '#6366f1',
                cornerSize: 10, transparentCorners: false,
            });
            fabricRef.current.add(fImg);
            fabricRef.current.setActiveObject(fImg);
            fabricRef.current.renderAll();
        };
    };

    const moveToPosition = (pos: string) => {
        const canvas = fabricRef.current;
        const obj = canvas?.getActiveObject();
        if (!canvas || !obj) return;
        const pad = 20;
        const cW = canvas.getWidth();
        const cH = canvas.getHeight();
        const bound = obj.getBoundingRect();
        let left = 0, top = 0;

        switch (pos) {
            case 'tl': left = pad; top = pad; break;
            case 'tr': left = cW - bound.width - pad; top = pad; break;
            case 'bl': left = pad; top = cH - bound.height - pad; break;
            case 'br': left = cW - bound.width - pad; top = cH - bound.height - pad; break;
            case 'c': left = (cW - bound.width) / 2; top = (cH - bound.height) / 2; break;
        }
        obj.set({ left, top });
        obj.setCoords();
        canvas.renderAll();
    };

    const download = () => {
        if (!fabricRef.current) return;
        fabricRef.current.discardActiveObject().renderAll();
        const link = document.createElement('a');
        link.href = fabricRef.current.toDataURL({ format: 'png', quality: 1, multiplier });
        link.download = `watermark-hd.png`;
        link.click();
    };

    return {
        containerRef, fabricRef, opacity, setOpacity,
        isDragging, setIsDragging, addBaseImage, addLogo,
        moveToPosition, download
    };
};