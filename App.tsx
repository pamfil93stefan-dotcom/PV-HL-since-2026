
import React, { useState, useCallback } from 'react';
import { ProtocolForm } from './components/ProtocolForm';
import { ItemsSection } from './components/ItemsSection';
import { PhotoSection } from './components/PhotoSection';
import { SignatureSection } from './components/SignatureSection';
import { ProtocolPreview } from './components/ProtocolPreview';
import { ProtocolData, AppStep } from './types';
import { FileText, List, Camera, PenTool, Eye, Download, ChevronRight, ChevronLeft } from 'lucide-react';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>('details');
  const [data, setData] = useState<ProtocolData>({
    id: `PV-${Date.now()}`,
    date: new Date().toISOString().split('T')[0],
    location: '',
    giver: { name: '', id: '', address: '', representative: '' },
    receiver: { name: '', id: '', address: '', representative: '' },
    items: [],
    photos: [],
    giverSignature: '',
    receiverSignature: '',
    purpose: 'Predare-primire materiale/echipamente'
  });

  const updateData = (newData: Partial<ProtocolData>) => {
    setData(prev => ({ ...prev, ...newData }));
  };

  const steps: { key: AppStep; label: string; icon: any }[] = [
    { key: 'details', label: 'Detalii', icon: FileText },
    { key: 'items', label: 'Materiale', icon: List },
    { key: 'photos', label: 'Foto', icon: Camera },
    { key: 'signatures', label: 'Semnături', icon: PenTool },
    { key: 'preview', label: 'Preview', icon: Eye },
  ];

  const renderStep = () => {
    switch (step) {
      case 'details':
        return <ProtocolForm data={data} updateData={updateData} />;
      case 'items':
        return <ItemsSection data={data} updateData={updateData} />;
      case 'photos':
        return <PhotoSection data={data} updateData={updateData} />;
      case 'signatures':
        return <SignatureSection data={data} updateData={updateData} />;
      case 'preview':
        return <ProtocolPreview data={data} />;
      default:
        return null;
    }
  };

  const nextStep = () => {
    const currentIndex = steps.findIndex(s => s.key === step);
    if (currentIndex < steps.length - 1) {
      setStep(steps[currentIndex + 1].key);
    }
  };

  const prevStep = () => {
    const currentIndex = steps.findIndex(s => s.key === step);
    if (currentIndex > 0) {
      setStep(steps[currentIndex - 1].key);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col pb-safe">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 px-4 py-2 sm:py-3 pt-[calc(env(safe-area-inset-top)+8px)]">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2 shrink-0">
            <div className="bg-blue-600 p-2 rounded-lg shadow-md shadow-blue-100">
              <FileText className="text-white w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <h1 className="text-lg font-black text-slate-900 hidden sm:block">PV Pro</h1>
          </div>
          
          <nav className="flex items-center space-x-1 sm:space-x-4 overflow-x-auto no-scrollbar ml-2">
            {steps.map((s, idx) => {
              const Icon = s.icon;
              const isActive = s.key === step;
              const isPast = steps.findIndex(stepObj => stepObj.key === step) > idx;
              
              return (
                <button
                  key={s.key}
                  onClick={() => setStep(s.key)}
                  className={`flex flex-col items-center p-2 min-w-[55px] sm:min-w-[65px] transition-all relative ${
                    isActive ? 'text-blue-600 scale-105' : isPast ? 'text-emerald-500' : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  <Icon className={`w-5 h-5 mb-0.5 ${isActive ? 'stroke-[2.5px]' : ''}`} />
                  <span className="text-[9px] font-bold uppercase tracking-tight">{s.label}</span>
                  {isActive && <div className="absolute -bottom-2 h-1 w-8 bg-blue-600 rounded-t-full" />}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 w-full max-w-4xl mx-auto p-4 sm:p-6 pb-32">
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden p-5 sm:p-8">
          {renderStep()}
        </div>
      </main>

      {/* Footer Navigation - Floating design for better reach on mobile */}
      <footer className="fixed bottom-0 left-0 right-0 p-4 sm:p-6 pb-[calc(env(safe-area-inset-bottom)+16px)] z-40 no-print pointer-events-none">
        <div className="max-w-4xl mx-auto flex justify-between gap-3 pointer-events-auto">
          <button
            onClick={prevStep}
            disabled={step === 'details'}
            className="flex-1 flex items-center justify-center h-14 bg-white border border-slate-200 shadow-lg rounded-2xl text-slate-700 font-bold hover:bg-slate-50 disabled:opacity-50 disabled:bg-slate-50 transition-all active:scale-95"
          >
            <ChevronLeft className="w-6 h-6 mr-1" />
            <span className="hidden sm:inline">Înapoi</span>
          </button>
          
          {step === 'preview' ? (
            <button
              onClick={() => window.print()}
              className="flex-[2.5] flex items-center justify-center h-14 bg-emerald-600 text-white rounded-2xl font-black shadow-xl shadow-emerald-200 hover:bg-emerald-700 transition-all active:scale-95 uppercase tracking-widest text-sm"
            >
              <Download className="w-5 h-5 mr-2" />
              Export PDF
            </button>
          ) : (
            <button
              onClick={nextStep}
              className="flex-[2.5] flex items-center justify-center h-14 bg-blue-600 text-white rounded-2xl font-black shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95 uppercase tracking-widest text-sm"
            >
              Următorul pas
              <ChevronRight className="w-5 h-5 ml-1" />
            </button>
          )}
        </div>
      </footer>
    </div>
  );
};

export default App;
