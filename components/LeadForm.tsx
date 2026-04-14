
import React from 'react';

const LeadForm: React.FC = () => {
  return (
    <section id="contact" className="py-24 md:py-48 bg-[#050505]">
      <div className="max-w-[1600px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 lg:gap-32">
          <div className="lg:col-span-7">
            <span className="font-mono text-[#ff1637] text-sm md:text-base">04 / CONTACTO</span>
            <h2 className="text-huge font-display mt-8 mb-20 tracking-tighter uppercase">
              HABLEMOS DE <br/><span className="text-[#ff1637]">NEGOCIOS</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-16 font-mono text-gray-500">
               <div>
                 <div className="text-white mb-4 underline underline-offset-8 text-base">EMAIL_</div>
                 <div className="text-xl md:text-2xl">CONTACTO@FOCUSCODE.CL</div>
               </div>
               <div>
                 <div className="text-white mb-4 underline underline-offset-8 text-base">UBICACIÓN_</div>
                 <div className="text-xl md:text-2xl">SANTIAGO, CHILE</div>
               </div>
            </div>
          </div>

          <div className="lg:col-span-5 border-l border-white/10 pl-0 lg:pl-16 pt-16 lg:pt-0">
            <form className="space-y-16 md:space-y-24">
              <div className="border-b border-white/20 pb-6">
                <input type="text" className="w-full bg-transparent text-3xl md:text-5xl font-display placeholder-gray-900 focus:outline-none uppercase" placeholder="TU NOMBRE" />
              </div>
              <div className="border-b border-white/20 pb-6">
                <input type="text" className="w-full bg-transparent text-3xl md:text-5xl font-display placeholder-gray-900 focus:outline-none uppercase" placeholder="TU EMPRESA" />
              </div>
              <div className="border-b border-white/20 pb-6">
                <input type="email" className="w-full bg-transparent text-3xl md:text-5xl font-display placeholder-gray-900 focus:outline-none uppercase" placeholder="TU EMAIL" />
              </div>
              <div className="border-b border-white/20 pb-6">
                <textarea className="w-full bg-transparent text-3xl md:text-5xl font-display placeholder-gray-900 focus:outline-none h-40 resize-none uppercase leading-none" placeholder="TU PROYECTO"></textarea>
              </div>
              <button className="bg-[#ff1637] text-white px-16 py-8 md:py-12 font-display text-3xl md:text-6xl hover:bg-white hover:text-black transition-all w-full tracking-widest uppercase">
                ENVIAR BRIEF
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadForm;
