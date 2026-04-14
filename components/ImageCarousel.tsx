
import React from 'react';
import { CAROUSEL_IMAGES } from '../constants';

const ImageCarousel: React.FC = () => {
  return (
    <section className="py-12 md:py-20 bg-[#050505] overflow-hidden border-b border-white/5">
      <div className="max-w-[1600px] mx-auto px-6 md:px-10 mb-10 md:mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <span className="font-mono text-[#ff1637]">FOCUSCODE ECOSYSTEM</span>
            <h2 className="text-4xl md:text-6xl font-display mt-2">TECNOLOGÍA EN PIXELS</h2>
          </div>
          <span className="font-mono text-gray-500 pb-2">PROCESO CREATIVO_ 30 FRAMES</span>
      </div>
      
      <div className="relative">
        <div className="carousel-track gap-2 md:gap-4">
          {[...CAROUSEL_IMAGES, ...CAROUSEL_IMAGES].map((src, i) => (
            <div key={i} className="flex-shrink-0 w-[300px] md:w-[450px] h-[200px] md:h-[300px] bg-[#491507]/10 group relative overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
              <img 
                src={src} 
                alt={`Frame ${i}`} 
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" 
                loading="lazy" 
              />
              <div className="absolute bottom-0 left-0 w-full p-4 md:p-6 translate-y-full group-hover:translate-y-0 transition-transform bg-gradient-to-t from-black to-transparent">
                 <span className="font-mono text-[10px]">FC_FRAME_0{i % 30}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ImageCarousel;
