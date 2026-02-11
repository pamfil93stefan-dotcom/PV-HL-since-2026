
import React from 'react';
import { ProtocolData } from '../types';
import { Camera, X, Image as ImageIcon, Upload } from 'lucide-react';

interface Props {
  data: ProtocolData;
  updateData: (newData: Partial<ProtocolData>) => void;
}

export const PhotoSection: React.FC<Props> = ({ data, updateData }) => {
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      Array.from(files).forEach((file: File) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          updateData({
            photos: [...data.photos, reader.result as string]
          });
        };
        reader.readAsDataURL(file);
      });
      e.target.value = '';
    }
  };

  const removePhoto = (index: number) => {
    updateData({
      photos: data.photos.filter((_, i) => i !== index)
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Buton Cameră - Optimizat pentru mobil */}
        <label 
          htmlFor="camera-input"
          className="flex flex-col items-center justify-center border-2 border-dashed border-blue-200 bg-blue-50/50 rounded-3xl p-8 cursor-pointer hover:bg-blue-100/50 active:bg-blue-100 transition-all group shadow-sm"
        >
          <div className="bg-blue-600 p-5 rounded-full text-white mb-4 shadow-xl shadow-blue-200 group-hover:scale-110 transition-transform">
            <Camera className="w-8 h-8" />
          </div>
          <span className="font-black text-blue-700 text-lg">FĂ O POZĂ</span>
          <span className="text-xs text-blue-500 font-medium">Direct cu camera telefonului</span>
          <input
            id="camera-input"
            type="file"
            accept="image/*"
            capture="environment"
            className="hidden"
            onChange={handleFileUpload}
          />
        </label>

        {/* Buton Galerie */}
        <label 
          htmlFor="gallery-input"
          className="flex flex-col items-center justify-center border-2 border-dashed border-slate-200 bg-slate-50 rounded-3xl p-8 cursor-pointer hover:bg-slate-100 transition-all group shadow-sm"
        >
          <div className="bg-slate-700 p-5 rounded-full text-white mb-4 shadow-xl shadow-slate-200 group-hover:scale-110 transition-transform">
            <Upload className="w-8 h-8" />
          </div>
          <span className="font-black text-slate-700 text-lg">ÎNCARCĂ FIȘIER</span>
          <span className="text-xs text-slate-500 font-medium">Din galeria foto sau fișiere</span>
          <input
            id="gallery-input"
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleFileUpload}
          />
        </label>
      </div>

      <div className="mt-6">
        <div className="flex items-center justify-between mb-4 px-1">
          <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-widest">
            FOTOGRAFII ATAȘATE ({data.photos.length})
          </h3>
        </div>
        
        {data.photos.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 border-2 border-dashed border-slate-100 rounded-3xl bg-slate-50/50">
            <ImageIcon className="text-slate-200 w-16 h-16 mb-2" />
            <p className="text-slate-400 font-medium text-sm text-center px-6">Nicio fotografie adăugată. Documentați vizual predarea pentru siguranță.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {data.photos.map((photo, index) => (
              <div key={index} className="relative aspect-square rounded-2xl overflow-hidden group shadow-lg border-2 border-white">
                <img src={photo} alt={`Handover ${index}`} className="w-full h-full object-cover" />
                <button
                  onClick={() => removePhoto(index)}
                  className="absolute top-2 right-2 bg-red-500/90 text-white p-2 rounded-xl shadow-lg backdrop-blur-sm active:scale-90 transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
