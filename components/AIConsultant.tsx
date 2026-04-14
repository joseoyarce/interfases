
import React, { useState } from 'react';
import { getAIBusinessAdvice } from '../services/geminiService';

const AIConsultant: React.FC = () => {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleConsult = async () => {
    if (!input.trim()) return;
    setLoading(true);
    const advice = await getAIBusinessAdvice(input);
    setResponse(advice);
    setLoading(false);
  };

  return (
    <section className="py-32 md:py-64 bg-[#050505] border-y border-white/5 relative overflow-hidden">
      {/* Decorative background grid */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
      
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-24 relative z-10">
        <div className="lg:col-span-5">
          <span className="font-mono text-[#ff1637] text-sm md:text-base font-bold tracking-[0.3em]">IA_ORACLE_v.1</span>
          <h2 className="text-huge font-display mt-8 mb-16 leading-[0.75]">PODER <br/>COGNITIVO</h2>
          <p className="text-2xl md:text-4xl text-gray-500 font-light leading-[1.1] max-w-xl">
            Inyectamos inteligencia sintética en tu arquitectura empresarial. Nuestra IA analiza tu desafío en milisegundos.
          </p>
        </div>

        <div className="lg:col-span-7 bg-[#0a0a0a] border border-white/5 p-10 md:p-24 flex flex-col gap-12 relative shadow-2xl">
          <div className="absolute top-0 right-0 p-8 font-mono text-[10px] text-white/20 flex flex-col items-end">
            <span>TERMINAL_ACTIVE</span>
            <span>READY_TO_PROCESS_INPUT</span>
          </div>
          
          <div className="relative group">
            <textarea 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="DESCRIBE TU DESAFÍO ESTRATÉGICO..."
              className="w-full bg-transparent border-b-2 border-white/10 p-4 text-white placeholder-gray-800 focus:outline-none focus:border-[#ff1637] transition-all resize-none h-64 text-2xl md:text-5xl font-display uppercase leading-none tracking-tighter"
            />
            <div className="absolute bottom-0 left-0 h-[2px] bg-[#ff1637] w-0 group-focus-within:w-full transition-all duration-700"></div>
          </div>
          
          <button 
            onClick={handleConsult}
            disabled={loading}
            className="group relative w-full bg-[#ff1637] text-white font-display text-3xl md:text-6xl tracking-tighter py-10 md:py-16 overflow-hidden transition-all active:scale-95"
          >
            <span className="relative z-10">{loading ? 'CALCULANDO...' : 'EJECUTAR DIAGNÓSTICO'}</span>
            <div className="absolute inset-0 bg-white translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-700">
               <span className="text-black relative z-20 font-display text-3xl md:text-6xl tracking-tighter">{loading ? 'PROCESANDO...' : 'EJECUTAR DIAGNÓSTICO'}</span>
            </div>
          </button>

          {response && (
            <div className="mt-16 p-12 md:p-20 bg-white/[0.02] border border-white/5 animate-in fade-in slide-in-from-bottom duration-1000 relative">
              <div className="absolute -top-4 -left-4 w-8 h-8 bg-[#ff1637]"></div>
              <div className="font-mono text-[#ff1637] mb-12 text-sm md:text-lg flex items-center gap-4">
                 <span className="animate-ping w-2 h-2 rounded-full bg-[#ff1637]"></span>
                 DATOS_PROCESADOS:
              </div>
              <div className="text-2xl md:text-5xl leading-[1.1] font-display uppercase tracking-tighter text-gray-200">
                {response}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AIConsultant;
