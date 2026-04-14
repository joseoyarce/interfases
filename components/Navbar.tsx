
import React, { useState, useEffect } from 'react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: '01. Servicios', href: '#services' },
    { name: '02. Obra', href: '#portfolio' },
    { name: '03. Pensamiento', href: '#blog' },
    { name: '04. Contacto', href: '#contact' },
  ];

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-700 ${isScrolled || isMenuOpen ? 'bg-[#050505]/95 backdrop-blur-3xl py-4 border-b border-white/10' : 'bg-transparent py-6 md:py-10'}`}>
        <div className="max-w-[1600px] mx-auto px-6 md:px-10 flex justify-between items-center">
          <div className="flex items-center gap-4 md:gap-6">
            <div className="w-8 h-8 bg-[#ff1637] flex items-center justify-center font-display text-xl">F</div>
            <span className="text-2xl md:text-3xl font-display tracking-tighter uppercase leading-none">FOCUSCODE</span>
          </div>
          
          <div className="hidden lg:flex gap-16 font-mono text-gray-500">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="hover:text-[#ff1637] transition-all">{link.name}</a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <button className="hidden sm:block bg-[#ff1637] text-white px-6 md:px-8 py-2 font-display text-lg md:text-xl tracking-wider hover:bg-white hover:text-black transition-all">
              BRIEF US
            </button>
            
            {/* Mobile Toggle */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden text-white text-2xl w-10 h-10 flex items-center justify-center"
            >
              <i className={`fa-solid ${isMenuOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-40 bg-[#050505] transition-transform duration-500 lg:hidden ${isMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="flex flex-col h-full justify-center px-10 gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsMenuOpen(false)}
              className="text-5xl font-display uppercase hover:text-[#ff1637] transition-colors"
            >
              {link.name}
            </a>
          ))}
          <button className="bg-[#ff1637] text-white py-6 font-display text-3xl tracking-widest mt-8">
            BRIEF US
          </button>
        </div>
      </div>
    </>
  );
};

export default Navbar;
