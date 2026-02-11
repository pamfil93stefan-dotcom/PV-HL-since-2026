
import React from 'react';
import { ProtocolData, Entity } from '../types';

interface Props {
  data: ProtocolData;
  updateData: (newData: Partial<ProtocolData>) => void;
}

export const ProtocolForm: React.FC<Props> = ({ data, updateData }) => {
  const handleEntityChange = (entityType: 'giver' | 'receiver', field: keyof Entity, value: string) => {
    updateData({
      [entityType]: {
        ...data[entityType],
        [field]: value
      }
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Nr. Proces Verbal</label>
          <input
            type="text"
            value={data.id}
            onChange={(e) => updateData({ id: e.target.value })}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Data</label>
            <input
              type="date"
              value={data.date}
              onChange={(e) => updateData({ date: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Locație</label>
            <input
              type="text"
              placeholder="Oraș, Sediu..."
              value={data.location}
              onChange={(e) => updateData({ location: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all"
            />
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-700">Scop / Obiectiv Predare</label>
        <textarea
          rows={2}
          value={data.purpose}
          onChange={(e) => updateData({ purpose: e.target.value })}
          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-4">
        {/* Predător */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2 pb-2 border-b border-slate-100">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            <h3 className="font-bold text-slate-800">Entitate Predătoare</h3>
          </div>
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-500 uppercase">Nume / Firmă</label>
              <input
                type="text"
                value={data.giver.name}
                onChange={(e) => handleEntityChange('giver', 'name', e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-blue-500 outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-500 uppercase">CUI / CNP</label>
              <input
                type="text"
                value={data.giver.id}
                onChange={(e) => handleEntityChange('giver', 'id', e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-blue-500 outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-500 uppercase">Adresă Sediu</label>
              <input
                type="text"
                value={data.giver.address}
                onChange={(e) => handleEntityChange('giver', 'address', e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-blue-500 outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-500 uppercase">Reprezentant</label>
              <input
                type="text"
                value={data.giver.representative}
                onChange={(e) => handleEntityChange('giver', 'representative', e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-blue-500 outline-none"
              />
            </div>
          </div>
        </div>

        {/* Primitor */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2 pb-2 border-b border-slate-100">
            <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
            <h3 className="font-bold text-slate-800">Entitate Primitoare</h3>
          </div>
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-500 uppercase">Nume / Firmă</label>
              <input
                type="text"
                value={data.receiver.name}
                onChange={(e) => handleEntityChange('receiver', 'name', e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-emerald-500 outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-500 uppercase">CUI / CNP</label>
              <input
                type="text"
                value={data.receiver.id}
                onChange={(e) => handleEntityChange('receiver', 'id', e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-emerald-500 outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-500 uppercase">Adresă Sediu</label>
              <input
                type="text"
                value={data.receiver.address}
                onChange={(e) => handleEntityChange('receiver', 'address', e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-emerald-500 outline-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-500 uppercase">Reprezentant</label>
              <input
                type="text"
                value={data.receiver.representative}
                onChange={(e) => handleEntityChange('receiver', 'representative', e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-emerald-500 outline-none"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
