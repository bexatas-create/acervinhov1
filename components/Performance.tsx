
import React from 'react';
import Navbar from './Navbar';

// Fix: Defining a proper interface for StatCard props to ensure compatibility with React.FC and standard props like 'key'
interface StatCardProps {
  label: string;
  value: string;
  icon: React.ReactNode;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({ label, value, icon, color }) => (
  <div className="bg-[#181818] p-6 rounded-lg border border-zinc-800 shadow-lg hover:border-zinc-600 transition-all group">
    <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-4 ${color} shadow-lg group-hover:scale-110 transition-transform`}>
      {icon}
    </div>
    <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-1">{label}</p>
    <p className="text-3xl font-black text-white">{value}</p>
  </div>
);

const Performance = () => {
  const stats = [
    { 
      label: "Cursos Acessados", 
      value: "4", 
      color: "bg-red-600",
      icon: <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
    },
    { 
      label: "Aulas Assistidas", 
      value: "12", 
      color: "bg-blue-600",
      icon: <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
    },
    { 
      label: "Tempo de Estudo", 
      value: "14h", 
      color: "bg-green-600",
      icon: <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
    },
    { 
      label: "Curso Favorito", 
      value: "Treinamento ENEM", 
      color: "bg-yellow-600",
      icon: <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.921-1.103 1.871-1.891 1.118l-3.976-2.888a1 1 0 00-1.175 0l-3.976 2.888c-.788.753-2.191-.197-1.89-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.382-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" /></svg>
    },
  ];

  return (
    <div className="min-h-screen bg-[#141414] text-white">
      <Navbar />
      <div className="pt-32 px-4 md:px-12 max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-2">Meu Desempenho</h1>
        <p className="text-zinc-500 mb-12">Acompanhe sua evolução e progresso no Acervinho.</p>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map(s => <StatCard key={s.label} {...s} />)}
        </div>

        <div className="bg-[#181818] p-8 rounded-lg border border-zinc-800">
          <h2 className="text-xl font-bold mb-6">Últimos Cursos Acessados</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-zinc-800/50 rounded hover:bg-zinc-800 transition-colors">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-zinc-700 rounded flex items-center justify-center text-xs font-bold text-zinc-500 italic">AC</div>
                <div>
                  <p className="font-bold">Treinamento ENEM</p>
                  <p className="text-xs text-zinc-500">Matemática</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-green-500 uppercase">95% Concluído</p>
                <div className="w-32 h-1 bg-zinc-700 rounded-full mt-1">
                  <div className="w-[95%] h-full bg-green-500 rounded-full"></div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between p-4 bg-zinc-800/50 rounded hover:bg-zinc-800 transition-colors">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-zinc-700 rounded flex items-center justify-center text-xs font-bold text-zinc-500 italic">AC</div>
                <div>
                  <p className="font-bold">Química com Luana</p>
                  <p className="text-xs text-zinc-500">Química</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-blue-500 uppercase">40% Concluído</p>
                <div className="w-32 h-1 bg-zinc-700 rounded-full mt-1">
                  <div className="w-[40%] h-full bg-blue-500 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Performance;
