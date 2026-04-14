
import React from 'react';
import { BLOG_POSTS } from '../constants';

const Blog: React.FC = () => {
  return (
    <section id="blog" className="py-32 md:py-56 bg-[#050505]">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        {/* Header Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24 md:mb-40 items-end">
          <div className="lg:col-span-8">
            <span className="font-mono text-[#ff1637] text-sm md:text-base font-bold tracking-[0.3em] block mb-6">03 / INSIGHTS_ENGINE</span>
            <h2 className="text-huge font-display tracking-tighter">EL<br/><span className="text-[#ff1637]">CÓDIGO</span></h2>
          </div>
          <div className="lg:col-span-4 border-l border-white/10 pl-10">
            <p className="text-xl md:text-3xl text-gray-400 font-light leading-[1.2]">
              Exploramos la vanguardia del desarrollo, la IA y la narrativa visual. El futuro no se predice, se programa.
            </p>
          </div>
        </div>

        {/* Article Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-px bg-white/5 border border-white/5">
          {BLOG_POSTS.map((post, idx) => (
            <article 
              key={post.id} 
              className={`md:col-span-${idx % 3 === 0 ? '12 lg:col-span-7' : '12 lg:col-span-5'} bg-[#080808] p-10 md:p-20 group hover:bg-[#ff1637] transition-all duration-1000 cursor-pointer flex flex-col justify-between min-h-[500px] md:min-h-[750px] relative overflow-hidden`}
            >
              {/* Floating ID background */}
              <div className="absolute top-10 right-10 text-[15rem] font-display text-white/[0.02] group-hover:text-black/[0.05] transition-colors leading-none select-none">0{idx + 1}</div>
              
              <div className="relative z-10">
                <span className="font-mono text-xs text-[#ff1637] group-hover:text-white mb-12 block font-bold border-l-2 border-[#ff1637] group-hover:border-white pl-4">{post.category}</span>
                <h3 className="text-4xl md:text-7xl font-display leading-[0.8] mb-12 group-hover:text-white transition-all uppercase tracking-tighter">
                  {post.title}
                </h3>
              </div>
              
              <div className="relative z-10">
                <div className="relative overflow-hidden aspect-video mb-12 grayscale group-hover:grayscale-0 transition-all duration-700 shadow-2xl">
                  <img src={post.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt={post.title} />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors"></div>
                </div>

                <div className="flex justify-between items-end gap-12">
                  <p className="text-gray-400 group-hover:text-white/90 text-lg md:text-xl font-light max-w-md line-clamp-3 leading-tight">
                    {post.excerpt}
                  </p>
                  <div className="w-16 h-16 md:w-24 md:h-24 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white transition-all duration-500 flex-shrink-0">
                    <i className="fa-solid fa-arrow-right-long text-xl md:text-4xl group-hover:text-black group-hover:translate-x-2 transition-all"></i>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
