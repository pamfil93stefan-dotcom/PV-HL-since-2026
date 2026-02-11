
import React, { useState } from 'react';
import { ProtocolData, HandoverItem } from '../types';
import { Plus, Trash2, Package, AlertCircle } from 'lucide-react';

interface Props {
  data: ProtocolData;
  updateData: (newData: Partial<ProtocolData>) => void;
}

export const ItemsSection: React.FC<Props> = ({ data, updateData }) => {
  const [newItem, setNewItem] = useState({
    description: '',
    quantity: '1',
    unit: 'buc',
    condition: 'Bună'
  });

  const handleAdd = () => {
    if (!newItem.description.trim()) return;

    const item: HandoverItem = {
      id: `item-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      description: newItem.description.trim(),
      quantity: newItem.quantity || '1',
      unit: newItem.unit || 'buc',
      condition: newItem.condition || 'Bună'
    };

    // Actualizare directă folosind noul array pentru a forța re-randarea
    const updatedItems = [...data.items, item];
    updateData({ items: updatedItems });
    
    // Resetare form
    setNewItem({
      description: '',
      quantity: '1',
      unit: 'buc',
      condition: 'Bună'
    });
  };

  const removeItem = (id: string) => {
    updateData({ items: data.items.filter(i => i.id !== id) });
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-blue-50 p-4 sm:p-6 rounded-2xl border border-blue-100 shadow-sm">
        <div className="flex items-center space-x-3 mb-4">
          <div className="bg-blue-600 p-2 rounded-lg text-white">
            <Package className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-slate-800 text-lg">Adăugare Materiale</h3>
        </div>
        
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
          <div className="sm:col-span-6">
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1 ml-1">Descriere</label>
            <input
              type="text"
              placeholder="Ex: Laptop Dell XPS 15"
              value={newItem.description}
              onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 bg-white shadow-sm transition-all"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1 ml-1">Cantitate</label>
            <input
              type="number"
              value={newItem.quantity}
              onChange={(e) => setNewItem({ ...newItem, quantity: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 bg-white shadow-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1 ml-1">U.M.</label>
            <input
              type="text"
              value={newItem.unit}
              onChange={(e) => setNewItem({ ...newItem, unit: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 outline-none focus:ring-2 focus:ring-blue-500 bg-white shadow-sm"
            />
          </div>
          <div className="sm:col-span-2 flex items-end">
            <button
              onClick={handleAdd}
              disabled={!newItem.description.trim()}
              className="w-full h-[52px] bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 active:scale-95 disabled:opacity-50 disabled:active:scale-100 transition-all flex items-center justify-center shadow-lg shadow-blue-100"
            >
              <Plus className="w-6 h-6 mr-1" />
              Adaugă
            </button>
          </div>
        </div>
        {!newItem.description.trim() && data.items.length === 0 && (
          <p className="mt-3 text-xs text-blue-500 flex items-center">
            <AlertCircle className="w-3 h-3 mr-1" /> Introdu descrierea materialului pentru a-l adăuga.
          </p>
        )}
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 text-[10px] uppercase tracking-wider font-bold">
              <th className="px-6 py-4 w-12 text-center">#</th>
              <th className="px-6 py-4">Denumire Material</th>
              <th className="px-6 py-4 text-center">Cantitate</th>
              <th className="px-6 py-4 text-right">Șterge</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {data.items.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-12 text-center text-slate-400">
                  Lista este goală. Adăugați materiale folosind formularul de mai sus.
                </td>
              </tr>
            ) : (
              data.items.map((item, index) => (
                <tr key={item.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4 text-slate-400 text-center font-mono text-sm">{index + 1}</td>
                  <td className="px-6 py-4">
                    <p className="font-semibold text-slate-800">{item.description}</p>
                    <p className="text-xs text-slate-400">Stare: {item.condition}</p>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="px-3 py-1 bg-slate-100 rounded-full text-sm font-bold text-slate-700">
                      {item.quantity} {item.unit}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-slate-300 hover:text-red-500 p-2 hover:bg-red-50 rounded-full transition-all"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
