
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 pb-32 overflow-hidden bg-[#050505]">
      {/* Background Depth Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[20%] left-[-5%] text-[30vw] font-display text-white/[0.02] select-none leading-none">FOCUS</div>
        <div className="absolute bottom-[10%] right-[-5%] text-[30vw] font-display text-[#ff1637]/[0.02] select-none leading-none">CODE</div>
      </div>
      
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 relative z-10 w-full">
        <div className="flex flex-col items-center text-center">
            <div className="font-mono text-[#ff1637] mb-12 animate-pulse flex items-center gap-4 text-xs md:text-sm">
              <span className="w-12 h-[1px] bg-[#ff1637]"></span>
              EST. 2024 // DIGITAL PERFORMANCE LAB
              <span className="w-12 h-[1px] bg-[#ff1637]"></span>
            </div>
            
            <h1 className="text-huge font-display mb-16 tracking-tighter title-glow">
              REDEFINIMOS <br />
              <span className="text-[#ff1637]">EL LÍMITE</span>
            </h1>
            
            <div className="max-w-4xl mx-auto border-t border-white/10 pt-16 flex flex-col md:flex-row items-center gap-12 md:gap-24">
                <p className="text-xl md:text-3xl text-gray-400 font-light leading-tight text-center md:text-left">
                  Ingeniería de software de alto nivel fusionada con <br className="hidden lg:block" /> 
                  narrativas visuales que rompen el status quo.
                </p>
                
                <a href="#portfolio" className="group flex flex-col items-center gap-4 transition-all">
                  <div className="w-20 h-20 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-[#ff1637] group-hover:border-[#ff1637] transition-all duration-500">
                    <i className="fa-solid fa-arrow-down text-2xl group-hover:translate-y-2 transition-transform"></i>
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.3em]">DESCUBRIR_MÁS</span>
                </a>
            </div>
        </div>
      </div>
      
      {/* Visual noise/grain overlay logic is in BackgroundEffect but we reinforce it here with a bottom gradient */}
      <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-[#050505] to-transparent z-20"></div>
    </section>
  );
};

export default Hero;
