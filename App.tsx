
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ImageCarousel from './components/ImageCarousel';
import Portfolio from './components/Portfolio';
import Blog from './components/Blog';
import AIConsultant from './components/AIConsultant';
import LeadForm from './components/LeadForm';
import Footer from './components/Footer';
import BackgroundEffect from './components/BackgroundEffect';

const App: React.FC = () => {
  return (
    <div className="relative selection:bg-[#ff1637] selection:text-white bg-[#050505] min-h-screen overflow-x-hidden">
      <BackgroundEffect />

      <div className="relative z-10">
        <Navbar />
        <Hero />
        
        <section id="services" className="py-24 md:py-48 border-y border-white/5">
          <div className="max-w-[1600px] mx-auto px-6 md:px-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-0 border-l border-white/5 bg-[#050505]/40 backdrop-blur-sm">
              {[
                { id: '01', title: 'SOFTWARE', desc: 'Sistemas que no fallan bajo presión.' },
                { id: '02', title: 'CONTENIDO', desc: 'Narrativa visual que detiene el scroll.' },
                { id: '03', title: 'IA ENGINE', desc: 'Algoritmos que anticipan el mercado.' },
                { id: '04', title: 'STRATEGY', desc: 'Growth marketing basado en datos puros.' }
              ].map((s, i) => (
                <div key={i} className="p-10 md:p-14 border-r border-b sm:border-b-0 border-white/5 hover:bg-[#ff1637] transition-all duration-700 group cursor-default min-h-[380px] md:min-h-[550px] flex flex-col justify-between">
                  <span className="font-mono text-[#ff1637] group-hover:text-white text-base">{s.id}</span>
                  <div>
                    <h3 className="text-4xl md:text-7xl font-display mb-8 group-hover:text-white transition-all">{s.title}</h3>
                    <p className="text-gray-400 group-hover:text-white/80 text-lg md:text-xl font-light leading-snug">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Portfolio />
        <ImageCarousel />
        
        <section className="py-24 md:py-48">
          <div className="max-w-[1600px] mx-auto px-6 md:px-10">
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 md:gap-48 items-center">
                <div>
                   <span className="font-mono text-[#ff1637] text-sm mb-6 block">THE FOCUSCODE DIFFERENCE</span>
                   <h2 className="text-large font-display mb-12 uppercase tracking-tighter">¿POR QUÉ <br/><span className="text-[#ff1637]">NOSOTROS?</span></h2>
                   <p className="text-2xl md:text-4xl text-gray-400 font-light leading-[1.15] mb-16 md:mb-24">
                      No somos una agencia más. Somos tu partner tecnológico de élite. Fusionamos la creatividad publicitaria con la precisión de la ingeniería de software.
                   </p>
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-10 font-mono">
                      {['ROI_FIRST_MENTALITY', 'PRO_GRADE_TECHS', '24/7_STRATEGIC_SUPPORT', 'CINEMATIC_CRAFT'].map((t, idx) => (
                        <div key={idx} className="flex items-center gap-4 text-gray-500 hover:text-[#ff1637] transition-colors cursor-default text-xs md:text-sm">
                           <div className="w-3 h-3 bg-[#ff1637]"></div>
                           {t}
                        </div>
                      ))}
                   </div>
                </div>
                
                <div className="grid grid-cols-2 gap-px bg-white/5 border border-white/5">
                   {[
                     { val: '+50', label: 'PROYECTOS_ÉXITO' },
                     { val: '98%', label: 'SATISFACCIÓN' },
                     { val: '10X', label: 'RENDIMIENTO' },
                     { val: '+5M', label: 'LÍNEAS_CÓDIGO' }
                   ].map((stat, idx) => (
                     <div key={idx} className="bg-[#050505]/60 backdrop-blur-md p-10 md:p-20 text-center hover:bg-[#491507]/20 transition-all">
                        <div className="text-5xl md:text-[7rem] font-display text-[#ff1637] mb-4">{stat.val}</div>
                        <div className="font-mono text-gray-500 text-xs md:text-sm">{stat.label}</div>
                     </div>
                   ))}
                </div>
             </div>
          </div>
        </section>

        <AIConsultant />
        <Blog />
        <LeadForm />
        <Footer />

        <div className="fixed bottom-6 right-6 md:bottom-12 md:right-12 z-50">
          <a 
            href="https://wa.me/yournumber" 
            target="_blank"
            className="bg-[#ff1637] text-white w-16 h-16 md:w-24 md:h-24 flex items-center justify-center shadow-2xl hover:bg-white hover:text-black transition-all border border-white/10"
          >
            <i className="fa-brands fa-whatsapp text-3xl md:text-5xl"></i>
          </a>
        </div>
      </div>
    </div>
  );
};

export default App;
