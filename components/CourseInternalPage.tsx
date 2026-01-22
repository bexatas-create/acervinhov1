
import React, { useState, useMemo } from 'react';
import Navbar from './Navbar';

// Icons
const VideoIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M8 5v14l11-7z" />
  </svg>
);

const PDFIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
  </svg>
);

const ChevronIcon = ({ isOpen }: { isOpen: boolean }) => (
  <svg 
    className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} 
    fill="none" stroke="currentColor" viewBox="0 0 24 24"
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
  </svg>
);

// Types
type ContentType = 'video' | 'pdf';

interface LessonItem {
  id: string;
  title: string;
  type: ContentType;
  description?: string;
  duration?: string;
}

interface Section {
  title: string;
  items: LessonItem[];
}

// Removed React.FC to avoid strict children validation errors in some environments
const CourseInternalPage = () => {
  // Generate content for "Treinamento ENEM"
  const sections: Section[] = useMemo(() => [
    {
      title: 'Boas-vindas & orientações',
      items: [
        ...Array.from({ length: 6 }, (_, i) => ({
          id: `bv-v-${i}`, title: `Vídeo 0${i + 1} - Introdução`, type: 'video' as ContentType, duration: '10:00'
        })),
        ...Array.from({ length: 3 }, (_, i) => ({
          id: `bv-p-${i}`, title: `Material 0${i + 1} - Guia`, type: 'pdf' as ContentType
        }))
      ]
    },
    {
      title: 'Listas de treinamento',
      items: Array.from({ length: 30 }, (_, i) => {
        const listItems: LessonItem[] = [
          { id: `lt-p-${i}`, title: `Lista ${String(i + 1).padStart(2, '0')} (PDF)`, type: 'pdf' }
        ];
        if (i < 17) {
          listItems.push({ id: `lt-v-${i}`, title: `Explicação Lista ${String(i + 1).padStart(2, '0')}`, type: 'video', duration: '15:00' });
        }
        return listItems;
      }).flat()
    },
    {
      title: 'Gabaritos e resoluções',
      items: Array.from({ length: 30 }, (_, i) => [
        { id: `gr-p-${i}`, title: `Gabarito Lista ${String(i + 1).padStart(2, '0')} (PDF)`, type: 'pdf' },
        { id: `gr-v-${i}`, title: `Resolução Lista ${String(i + 1).padStart(2, '0')} (Vídeo)`, type: 'video', duration: '20:00' }
      ]).flat()
    },
    {
      title: 'Classificação e estatísticas',
      items: Array.from({ length: 30 }, (_, i) => [
        { id: `ce-p-c-${i}`, title: `Classificação Lista ${String(i + 1).padStart(2, '0')} (PDF)`, type: 'pdf' },
        { id: `ce-p-e-${i}`, title: `Estatísticas Lista ${String(i + 1).padStart(2, '0')} (PDF)`, type: 'pdf' }
      ]).flat()
    },
    {
      title: 'Lives semanais',
      items: Array.from({ length: 26 }, (_, i) => ({
        id: `live-${i}`, title: `Live ${String(i + 1).padStart(2, '0')}`, type: 'video' as ContentType, duration: '1:30:00'
      }))
    }
  ], []);

  const [activeItem, setActiveItem] = useState<LessonItem>(sections[0].items[0]);
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({ [sections[0].title]: true });

  const toggleSection = (title: string) => {
    setOpenSections(prev => ({ ...prev, [title]: !prev[title] }));
  };

  return (
    <div className="bg-[#141414] min-h-screen text-white flex flex-col pt-16">
      <Navbar />

      <main className="flex-grow flex flex-col lg:flex-row h-[calc(100vh-64px)] overflow-hidden">
        
        {/* Left Side: Content Area */}
        <div className="flex-grow overflow-y-auto p-4 md:p-8 lg:p-12 border-r border-zinc-800">
          <div className="max-w-5xl mx-auto w-full">
            {/* Player / View Area */}
            <div className="aspect-video w-full bg-black rounded-lg overflow-hidden shadow-2xl relative">
              {activeItem.type === 'video' ? (
                <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-900 group cursor-pointer">
                  <div className="w-20 h-20 rounded-full bg-red-600 flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                    <svg className="w-10 h-10 text-white ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                  </div>
                  <p className="mt-4 text-zinc-500 font-medium">Player de Vídeo</p>
                </div>
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-50 p-6">
                   <div className="w-32 h-44 bg-white shadow-xl border border-zinc-200 rounded relative flex flex-col items-center justify-center">
                      <PDFIcon className="w-16 h-16 text-red-600 mb-4" />
                      <div className="w-20 h-2 bg-zinc-100 mb-2"></div>
                      <div className="w-20 h-2 bg-zinc-100 mb-2"></div>
                      <div className="w-10 h-2 bg-zinc-100"></div>
                   </div>
                   <div className="mt-8 flex space-x-4">
                      <button className="bg-red-600 text-white font-bold px-6 py-2.5 rounded hover:bg-red-700 transition-colors shadow-lg">Baixar PDF</button>
                      <button className="bg-zinc-800 text-white font-bold px-6 py-2.5 rounded hover:bg-zinc-700 transition-colors border border-zinc-600">Tela Cheia</button>
                   </div>
                </div>
              )}
            </div>

            {/* Title and Description */}
            <div className="mt-8 pb-12">
              <div className="flex items-center space-x-3 mb-2">
                <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${activeItem.type === 'video' ? 'bg-red-600' : 'bg-blue-600'}`}>
                  {activeItem.type}
                </span>
                <span className="text-zinc-500 text-sm">Treinamento ENEM</span>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold mb-4">{activeItem.title}</h1>
              <p className="text-zinc-400 font-light leading-relaxed max-w-3xl">
                Esta aula faz parte do treinamento intensivo para o ENEM. No conteúdo de hoje, abordamos pontos fundamentais para o seu desempenho, garantindo que você tenha o material necessário para fixação.
              </p>
            </div>
          </div>
        </div>

        {/* Right Side: Lesson List */}
        <div className="w-full lg:w-96 bg-[#181818] border-l border-zinc-800 overflow-y-auto flex flex-col">
          <div className="p-5 border-b border-zinc-800 bg-[#181818] sticky top-0 z-10">
            <h2 className="text-lg font-bold">Conteúdo do Curso</h2>
            <div className="mt-1 h-1 w-12 bg-red-600 rounded-full"></div>
          </div>

          <div className="flex-grow">
            {sections.map((section) => {
              const isOpen = !!openSections[section.title];
              return (
                <div key={section.title} className="border-b border-zinc-800/50">
                  <button 
                    onClick={() => toggleSection(section.title)}
                    className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-colors text-left group"
                  >
                    <span className="text-sm font-bold text-zinc-300 group-hover:text-white">{section.title}</span>
                    <ChevronIcon isOpen={isOpen} />
                  </button>

                  {isOpen && (
                    <div className="bg-black/20">
                      {section.items.map((item) => {
                        const isActive = activeItem.id === item.id;
                        return (
                          <div 
                            key={item.id}
                            onClick={() => {
                              setActiveItem(item);
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className={`p-4 flex items-start space-x-3 cursor-pointer transition-all border-l-4 ${
                              isActive 
                                ? 'bg-zinc-800/80 border-red-600 text-white' 
                                : 'border-transparent text-zinc-400 hover:bg-white/5 hover:text-zinc-200'
                            }`}
                          >
                            <div className="mt-0.5 opacity-60">
                              {item.type === 'video' ? <VideoIcon /> : <PDFIcon />}
                            </div>
                            <div className="flex-grow">
                              <p className={`text-xs font-medium leading-snug ${isActive ? 'font-bold' : ''}`}>
                                {item.title}
                              </p>
                              {item.duration && (
                                <span className="text-[10px] opacity-40 mt-1 block italic">{item.duration}</span>
                              )}
                            </div>
                            {isActive && (
                              <div className="text-red-500 animate-pulse">
                                <VideoIcon className="w-3 h-3" />
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </main>

      {/* Mobile Footer Spacing */}
      <div className="lg:hidden h-20"></div>
    </div>
  );
};

export default CourseInternalPage;
