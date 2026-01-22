
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-[60vh] md:h-[85vh] w-full">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="https://raw.githubusercontent.com/bexatas-create/capas-cursos/main/mateco.png" 
          alt="Featured Course" 
          className="w-full h-full object-cover brightness-[0.6]"
        />
        {/* Gradients to blend with background */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#141414]/80 via-transparent to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col justify-end px-4 md:px-12 pb-24 md:pb-40 space-y-4 max-w-2xl">
        <span className="text-zinc-300 font-bold uppercase tracking-widest text-xs md:text-sm">Matemática Premium</span>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white drop-shadow-lg">MATECO</h1>
        <p className="text-sm md:text-lg text-white font-light drop-shadow md:max-w-xl line-clamp-3">
          O curso definitivo para quem busca o máximo desempenho em matemática no ENEM e vestibulares. 
          Aprenda do básico ao avançado com uma metodologia pensada na sua aprovação.
        </p>
        
        <div className="flex space-x-3 pt-4">
          <button className="flex items-center space-x-2 bg-white text-black px-6 md:px-8 py-2 rounded font-bold hover:bg-zinc-200 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24" className="w-6 h-6">
              <path d="M8 5v14l11-7z" />
            </svg>
            <span>Acessar agora</span>
          </button>
          <button className="flex items-center space-x-2 bg-zinc-600/80 text-white px-6 md:px-8 py-2 rounded font-bold hover:bg-zinc-600 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" />
            </svg>
            <span>Mais informações</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
