
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Course } from '../types';

interface CourseCardProps {
  course: Course;
}

const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  const navigate = useNavigate();

  const handleAccess = (e: React.MouseEvent) => {
    e.stopPropagation();
    // Only Treinamento ENEM (mat-4) has a special internal page for now as per instructions
    if (course.id === 'mat-4') {
      navigate(`/curso/${course.id}`);
      window.scrollTo(0, 0);
    } else {
      alert(`Você acessou: ${course.title}. (Página interna em desenvolvimento)`);
    }
  };

  return (
    <div 
      onClick={handleAccess}
      className="flex-none w-[180px] sm:w-[220px] md:w-[260px] lg:w-[300px] transition-all duration-300 ease-in-out transform hover:scale-110 hover:z-50 relative group cursor-pointer"
    >
      {/* 16:9 Aspect Ratio Container */}
      <div className="relative aspect-video w-full overflow-hidden rounded-sm bg-zinc-900 shadow-md group-hover:shadow-2xl transition-shadow duration-300">
        <img 
          src={course.thumbnail} 
          alt={course.title} 
          className="w-full h-full object-cover transition-transform duration-500"
          loading="lazy"
        />
        
        {/* Hover Overlay - visible on desktop */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-2 md:p-3">
          <div className="flex items-center space-x-2 mb-1">
            <div className="w-6 h-6 rounded-full border border-zinc-400 flex items-center justify-center hover:border-white transition-colors">
              <svg className="w-3 h-3 fill-white" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            </div>
            <span className="text-[10px] text-green-500 font-bold uppercase tracking-tighter">Recomendado</span>
          </div>
          <p className="text-white text-[11px] md:text-sm font-bold line-clamp-1 leading-tight mb-1">
            {course.title}
          </p>
          <div className="flex items-center justify-between">
            <p className="text-zinc-400 text-[9px] uppercase font-semibold">
              {course.subject}
            </p>
            <button 
              className="text-[10px] text-white font-bold bg-white/20 px-2 py-1 rounded hover:bg-white/40"
            >
              ACESSAR
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Title - visible always on smaller screens below images */}
      <div className="mt-1.5 md:hidden">
        <p className="text-[10px] sm:text-xs text-zinc-300 truncate px-0.5 font-medium">
          {course.title}
        </p>
      </div>
    </div>
  );
};

export default CourseCard;
