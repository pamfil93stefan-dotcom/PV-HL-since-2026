
import React from 'react';
import { ProtocolData } from '../types';

interface Props {
  data: ProtocolData;
}

export const ProtocolPreview: React.FC<Props> = ({ data }) => {
  return (
    <div className="bg-white p-4 sm:p-10 animate-in zoom-in-95 duration-500 print:p-0">
      {/* Informație Export */}
      <div className="mb-6 p-4 bg-emerald-50 border border-emerald-100 rounded-xl flex items-center space-x-3 no-print">
        <div className="bg-emerald-500 p-2 rounded-lg text-white font-bold text-xs">PDF</div>
        <p className="text-xs text-emerald-800 font-medium leading-tight">
          Apasă pe <strong>Export PDF</strong> și alege <strong>Save as PDF</strong> (Salvare ca PDF) în fereastra care se deschide.
        </p>
      </div>

      <div id="printable-document" className="max-w-3xl mx-auto space-y-10 print:text-black print:max-w-none">
        {/* Header Document */}
        <div className="text-center border-b-4 border-slate-900 pb-8">
          <h1 className="text-3xl font-black uppercase tracking-tighter text-slate-900">Proces-Verbal</h1>
          <h2 className="text-lg font-bold text-slate-500 uppercase tracking-widest mt-1">Predare - Primire</h2>
          <div className="mt-4 inline-block px-4 py-1 bg-slate-100 rounded-full text-sm font-bold print:bg-transparent print:border print:border-slate-300">
            Referință: {data.id} / {data.date}
          </div>
        </div>

        {/* Intro Legale */}
        <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-800">
          <p>
            Încheiat astăzi, data de <strong>{data.date}</strong>, la sediul sau locația: <strong>{data.location || '....................'}</strong>.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 print:grid-cols-2">
            <div className="p-5 border-l-4 border-blue-600 bg-blue-50/30 rounded-r-xl print:bg-transparent print:border-slate-400">
              <h4 className="text-[10px] font-black uppercase text-blue-600 mb-2 print:text-black">Entitatea Predătoare (PREDĂTOR)</h4>
              <p className="font-bold text-lg">{data.giver.name || '....................'}</p>
              <p className="text-sm">CUI/ID: {data.giver.id || '....................'}</p>
              <p className="text-sm">Adresă: {data.giver.address || '....................'}</p>
              <p className="text-sm mt-1 underline">Reprezentant: <strong>{data.giver.representative || '....................'}</strong></p>
            </div>
            
            <div className="p-5 border-l-4 border-emerald-600 bg-emerald-50/30 rounded-r-xl print:bg-transparent print:border-slate-400">
              <h4 className="text-[10px] font-black uppercase text-emerald-600 mb-2 print:text-black">Entitatea Primitoare (PRIMITOR)</h4>
              <p className="font-bold text-lg">{data.receiver.name || '....................'}</p>
              <p className="text-sm">CUI/ID: {data.receiver.id || '....................'}</p>
              <p className="text-sm">Adresă: {data.receiver.address || '....................'}</p>
              <p className="text-sm mt-1 underline">Reprezentant: <strong>{data.receiver.representative || '....................'}</strong></p>
            </div>
          </div>
          
          <p>
            Subsemnații am procedat la predarea, respectiv primirea bunurilor menționate mai jos, având ca scop: <br/>
            <span className="font-semibold block p-3 bg-slate-50 rounded mt-2 border border-slate-100 print:bg-transparent print:border-slate-200">
              {data.purpose}
            </span>
          </p>
        </div>

        {/* Tabel Materiale */}
        <div className="space-y-4">
          <h3 className="font-bold text-lg uppercase tracking-tight border-b-2 border-slate-900 pb-1">Inventar Materiale</h3>
          <table className="w-full border-collapse border-2 border-slate-300 text-sm">
            <thead>
              <tr className="bg-slate-100 print:bg-slate-50">
                <th className="border-2 border-slate-300 p-3 text-center w-12">Nr.</th>
                <th className="border-2 border-slate-300 p-3 text-left">Descriere Bun/Material</th>
                <th className="border-2 border-slate-300 p-3 text-center w-32">Cantitate</th>
                <th className="border-2 border-slate-300 p-3 text-left">Observații Stare</th>
              </tr>
            </thead>
            <tbody>
              {data.items.length > 0 ? (
                data.items.map((item, index) => (
                  <tr key={item.id} className="print:break-inside-avoid">
                    <td className="border-2 border-slate-300 p-3 text-center font-bold">{index + 1}</td>
                    <td className="border-2 border-slate-300 p-3 font-medium uppercase">{item.description}</td>
                    <td className="border-2 border-slate-300 p-3 text-center font-bold">{item.quantity} {item.unit}</td>
                    <td className="border-2 border-slate-300 p-3">{item.condition}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="border-2 border-slate-300 p-10 text-center text-slate-400 italic">
                    Niciun element listat în procesul verbal.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Fotografii */}
        {data.photos.length > 0 && (
          <div className="space-y-4 break-before-page">
            <h3 className="font-bold text-lg uppercase tracking-tight border-b-2 border-slate-900 pb-1">Anexă Foto (Dovadă Vizuală)</h3>
            <div className="grid grid-cols-2 gap-3 print:grid-cols-2">
              {data.photos.map((photo, idx) => (
                <div key={idx} className="border-2 border-slate-200 p-1 rounded bg-white print:break-inside-avoid">
                  <img src={photo} alt={`Dovadă ${idx + 1}`} className="w-full h-auto grayscale-0 print:grayscale-0" />
                  <p className="text-[10px] text-center mt-1 text-slate-500">Document #{idx + 1}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Zona Semnături - Re-asigurare vizibilitate */}
        <div className="grid grid-cols-2 gap-8 pt-12 print:pt-16">
          <div className="space-y-4 text-center">
            <p className="font-black uppercase text-[10px] tracking-widest text-slate-500 print:text-black">PREDĂTOR</p>
            <div className="h-36 border-2 border-slate-200 rounded-2xl bg-slate-50 flex items-center justify-center p-2 print:border-slate-900 print:bg-white overflow-hidden shadow-inner">
              {data.giverSignature ? (
                <img src={data.giverSignature} className="max-h-full max-w-full object-contain" alt="Semnătură Predător" />
              ) : (
                <div className="text-slate-200 font-black text-xs uppercase opacity-20">Lipsă Semnătură</div>
              )}
            </div>
            <div className="space-y-1">
              <p className="font-bold border-t border-slate-200 pt-2">{data.giver.representative || '....................'}</p>
              <p className="text-[10px] text-slate-400 italic">L.S. {data.giver.name}</p>
            </div>
          </div>
          
          <div className="space-y-4 text-center">
            <p className="font-black uppercase text-[10px] tracking-widest text-slate-500 print:text-black">PRIMITOR</p>
            <div className="h-36 border-2 border-slate-200 rounded-2xl bg-slate-50 flex items-center justify-center p-2 print:border-slate-900 print:bg-white overflow-hidden shadow-inner">
              {data.receiverSignature ? (
                <img src={data.receiverSignature} className="max-h-full max-w-full object-contain" alt="Semnătură Primitor" />
              ) : (
                <div className="text-slate-200 font-black text-xs uppercase opacity-20">Lipsă Semnătură</div>
              )}
            </div>
            <div className="space-y-1">
              <p className="font-bold border-t border-slate-200 pt-2">{data.receiver.representative || '....................'}</p>
              <p className="text-[10px] text-slate-400 italic">L.S. {data.receiver.name}</p>
            </div>
          </div>
        </div>

        {/* Footer Legal */}
        <div className="pt-16 border-t border-slate-100 text-center">
          <p className="text-[10px] text-slate-400 print:text-black">
            Prezentul proces verbal a fost întocmit în conformitate cu prevederile legale și constituie titlu de predare-primire a bunurilor.<br/>
            Sistem generat electronic: {new Date().toLocaleString('ro-RO')} / ID: {data.id}
          </p>
        </div>
      </div>
    </div>
  );
};
