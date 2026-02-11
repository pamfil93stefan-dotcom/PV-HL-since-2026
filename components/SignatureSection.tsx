
import React, { useRef, useEffect, useState } from 'react';
import { ProtocolData } from '../types';
import { Eraser, Check, PenTool, AlertCircle } from 'lucide-react';

interface Props {
  data: ProtocolData;
  updateData: (newData: Partial<ProtocolData>) => void;
}

const SignaturePad: React.FC<{
  label: string;
  onSave: (dataUrl: string) => void;
  savedImage?: string;
  placeholder: string;
  id: string;
}> = ({ label, onSave, savedImage, placeholder, id }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [isEmpty, setIsEmpty] = useState(!savedImage);

  const initCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    
    // Set internal resolution based on device pixel ratio for sharp signatures
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);
    
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = '#0f172a'; // Slate 900

    if (savedImage) {
      const img = new Image();
      img.onload = () => {
        ctx.clearRect(0, 0, rect.width, rect.height);
        ctx.drawImage(img, 0, 0, rect.width, rect.height);
        setIsEmpty(false);
      };
      img.src = savedImage;
    }
  };

  useEffect(() => {
    initCanvas();
    const handleResize = () => initCanvas();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [id]); // Re-init strictly based on the unique ID

  const getPointerPos = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    let clientX, clientY;
    
    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = (e as React.MouseEvent).clientX;
      clientY = (e as React.MouseEvent).clientY;
    }
    
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    // Prevent scrolling when starting to draw on mobile
    if (e.cancelable) e.preventDefault();
    
    setIsDrawing(true);
    const pos = getPointerPos(e);
    const ctx = canvasRef.current?.getContext('2d');
    if (ctx) {
      ctx.beginPath();
      ctx.moveTo(pos.x, pos.y);
    }
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    // CRITICAL: Prevent screen scrolling while signing
    if (e.cancelable) e.preventDefault();
    
    const pos = getPointerPos(e);
    const ctx = canvasRef.current?.getContext('2d');
    if (ctx) {
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
      if (isEmpty) setIsEmpty(false);
    }
  };

  const stopDrawing = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    const canvas = canvasRef.current;
    if (canvas && !isEmpty) {
      // Save as PNG for transparency and quality
      onSave(canvas.toDataURL('image/png'));
    }
  };

  const clear = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      setIsEmpty(true);
      onSave('');
    }
  };

  return (
    <div className="flex-1 min-w-[280px] flex flex-col space-y-2">
      <div className="flex items-center justify-between px-1">
        <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">{label}</label>
        <button
          onClick={clear}
          className="text-[11px] font-bold text-red-400 hover:text-red-600 uppercase flex items-center transition-colors"
        >
          <Eraser className="w-3.5 h-3.5 mr-1" />
          Reset
        </button>
      </div>
      
      <div className={`relative bg-white border-2 rounded-2xl h-44 overflow-hidden shadow-sm transition-all ${isEmpty ? 'border-slate-200' : 'border-blue-500'}`}>
        {isEmpty && (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-300 pointer-events-none select-none">
            <PenTool className="w-8 h-8 mb-2 opacity-20" />
            <span className="text-[10px] uppercase font-bold tracking-widest">{placeholder}</span>
          </div>
        )}
        <canvas
          ref={canvasRef}
          onMouseDown={startDrawing}
          onMouseUp={stopDrawing}
          onMouseOut={stopDrawing}
          onMouseMove={draw}
          onTouchStart={startDrawing}
          onTouchEnd={stopDrawing}
          onTouchMove={draw}
          className="signature-canvas w-full h-full cursor-crosshair"
        />
        {!isEmpty && (
          <div className="absolute bottom-3 right-3 bg-blue-600 text-white p-1.5 rounded-full shadow-lg">
            <Check className="w-4 h-4" />
          </div>
        )}
      </div>
    </div>
  );
};

export const SignatureSection: React.FC<Props> = ({ data, updateData }) => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-gradient-to-br from-slate-800 to-slate-950 p-6 rounded-2xl text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-xl font-bold">Validare Electronică</h2>
          <p className="text-slate-400 text-sm mt-1">Folosiți degetul sau un stylus pentru a semna.</p>
        </div>
        <PenTool className="absolute -right-4 -bottom-4 w-32 h-32 text-white/5 rotate-12" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <SignaturePad
          id="giver-sig"
          label={`Semnătură PREDĂTOR (${data.giver.representative || '...' })`}
          placeholder="Semnează aici"
          onSave={(img) => updateData({ giverSignature: img })}
          savedImage={data.giverSignature}
        />
        <SignaturePad
          id="receiver-sig"
          label={`Semnătură PRIMITOR (${data.receiver.representative || '...' })`}
          placeholder="Semnează aici"
          onSave={(img) => updateData({ receiverSignature: img })}
          savedImage={data.receiverSignature}
        />
      </div>

      <div className="p-4 rounded-xl border border-blue-100 bg-blue-50/50 flex items-start space-x-3">
        <AlertCircle className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h4 className="font-bold text-blue-900 text-xs uppercase tracking-tight">Mențiune Legală</h4>
          <p className="text-[10px] text-blue-800/80 leading-relaxed">
            Conform Legii 455/2001, semnătura electronică produce aceleași efecte juridice ca semnătura olografă. 
            Prin semnarea acestui proces verbal, vă asumați integritatea materialelor predate.
          </p>
        </div>
      </div>
    </div>
  );
};
