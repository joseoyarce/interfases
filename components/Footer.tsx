
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 bg-[#0a0a0c] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center text-[10px] font-bold">F</div>
          <span className="font-bold tracking-tighter">FOCUSCODE</span>
        </div>
        
        <p className="text-gray-500 text-sm">
          © 2024 FocusCode Creative Agency. Todos los derechos reservados.
        </p>

        <div className="flex gap-6">
          <a href="#" className="text-gray-400 hover:text-white transition-colors"><i className="fa-brands fa-linkedin-in"></i></a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors"><i className="fa-brands fa-instagram"></i></a>
          <a href="#" className="text-gray-400 hover:text-white transition-colors"><i className="fa-brands fa-x-twitter"></i></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
