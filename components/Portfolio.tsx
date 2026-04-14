
import React, { useState, useMemo } from 'react';
import { PORTFOLIO_ITEMS } from '../constants';
import { PortfolioCategory } from '../types';

const Portfolio: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('WEB');
  const categories: PortfolioCategory[] = ['WEB', 'DISEÑO', 'BRANDING', 'VIDEO'];

  const filteredItems = useMemo(() => 
    PORTFOLIO_ITEMS.filter(item => item.category === activeCategory),
    [activeCategory]
  );

  return (
    <section id="portfolio" className="py-32 md:py-56 relative bg-[#050505] overflow-hidden">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        
        {/* Editorial Section Title */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-24 md:mb-40 gap-16">
          <div className="relative">
            <span className="font-mono text-[#ff1637] mb-8 block text-sm font-bold tracking-[0.4em]">02 / WORK_ARCHIVE</span>
            <h2 className="text-huge font-display tracking-tighter uppercase leading-[0.75]">
              NUESTRA <br/><span className="text-[#ff1637]">HUELLA</span>
            </h2>
          </div>
          
          <nav className="flex overflow-x-auto no-scrollbar w-full lg:w-auto gap-12 font-mono text-lg md:text-xl border-b border-white/5 pb-6">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`transition-all duration-700 relative pb-2 group ${activeCategory === cat ? 'text-[#ff1637]' : 'text-gray-600 hover:text-white'}`}
              >
                {cat}
                <span className={`absolute bottom-0 left-0 h-[2px] bg-[#ff1637] transition-all duration-700 ${activeCategory === cat ? 'w-full' : 'w-0 group-hover:w-1/2'}`}></span>
              </button>
            ))}
          </nav>
        </div>

        {/* High Performance Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {filteredItems.map((item, idx) => (
            <div 
              key={item.id} 
              className="group relative bg-[#0a0a0a] aspect-[3/4] overflow-hidden cursor-pointer border border-white/[0.03] hover:border-[#ff1637]/30 transition-all duration-500"
            >
              {/* Media Layer */}
              <div className="absolute inset-0 grayscale group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100">
                {item.category === 'VIDEO' && item.mediaUrl ? (
                  <video 
                    src={item.mediaUrl} 
                    muted 
                    loop 
                    onMouseEnter={(e) => (e.target as HTMLVideoElement).play()}
                    onMouseLeave={(e) => (e.target as HTMLVideoElement).pause()}
                    className="w-full h-full object-cover opacity-40 group-hover:opacity-100 transition-opacity duration-700"
                  />
                ) : (
                  <img 
                    src={item.thumbnail} 
                    alt={item.title} 
                    className="w-full h-full object-cover opacity-40 group-hover:opacity-100 transition-all duration-1000"
                  />
                )}
              </div>

              {/* Data Overlay */}
              <div className="absolute inset-0 p-8 flex flex-col justify-between bg-gradient-to-t from-black via-black/20 to-transparent translate-y-4 group-hover:translate-y-0 transition-all duration-700 opacity-0 group-hover:opacity-100">
                <div className="flex justify-between items-start">
                  <span className="font-mono text-[9px] text-[#ff1637] font-bold border border-[#ff1637] px-2 py-1">{item.client}</span>
                  <span className="font-mono text-[9px] text-white/40">#{idx + 1}</span>
                </div>
                <div>
                  <h3 className="text-2xl font-display leading-[0.9] mb-4 uppercase group-hover:text-white transition-colors">{item.title}</h3>
                  <p className="text-gray-400 text-[11px] font-light leading-relaxed line-clamp-2">{item.description}</p>
                </div>
              </div>
              
              {/* Index Number Persistent (Brutalist style) */}
              <div className="absolute bottom-6 right-6 font-mono text-[10px] text-white/10 group-hover:opacity-0 transition-opacity">
                [{idx + 1 < 10 ? `0${idx + 1}` : idx + 1}]
              </div>
            </div>
          ))}
        </div>

        {/* Lead Magnet Bottom */}
        <div className="mt-40 md:mt-64 text-center">
            <div className="inline-block relative">
              <h3 className="text-large font-display mb-16 tracking-tighter opacity-20 text-outline absolute -top-12 left-1/2 -translate-x-1/2 w-full whitespace-nowrap select-none">NEXT LEVEL</h3>
              <h3 className="text-large font-display mb-16 tracking-tighter relative z-10">TRANSFORMA <br/><span className="text-[#ff1637]">TU REALIDAD</span></h3>
            </div>
            <br/>
            <a href="#contact" className="group relative inline-flex items-center gap-8 bg-[#ff1637] text-white px-12 md:px-20 py-6 md:py-10 transition-all overflow-hidden">
               <span className="relative z-10 font-display text-2xl md:text-5xl uppercase tracking-widest">CREAR_AHORA</span>
               <i className="fa-solid fa-arrow-right-long text-3xl md:text-5xl relative z-10 group-hover:translate-x-4 transition-transform"></i>
               <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
               <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <span className="font-display text-2xl md:text-5xl text-black uppercase tracking-widest">CREAR_AHORA</span>
               </div>
            </a>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
