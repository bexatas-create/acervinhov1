
import React, { useRef, useState, useEffect } from 'react';
import { Course } from '../types';
import CourseCard from './CourseCard';

interface CourseRowProps {
  title: string;
  courses: Course[];
}

const CourseRow: React.FC<CourseRowProps> = ({ title, courses }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setShowLeftArrow(scrollLeft > 10);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const { clientWidth } = scrollContainerRef.current;
      // Netflix usually scrolls a set of items, about 80% of current view
      const scrollTo = direction === 'left' 
        ? scrollContainerRef.current.scrollLeft - clientWidth * 0.8
        : scrollContainerRef.current.scrollLeft + clientWidth * 0.8;
      
      scrollContainerRef.current.scrollTo({
        left: scrollTo,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="mb-8 md:mb-12 relative group/row overflow-visible">
      {/* Row Title */}
      <h2 className="text-lg md:text-xl lg:text-2xl font-bold text-zinc-100 mb-2 md:mb-4 ml-4 md:ml-12 inline-flex items-center group cursor-pointer hover:text-white transition-colors">
        {title}
        <span className="text-cyan-400 text-xs ml-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-[-10px] group-hover:translate-x-0">
          Explorar >
        </span>
      </h2>
      
      <div className="relative">
        {/* Left Arrow Button */}
        <button 
          onClick={() => scroll('left')}
          className={`absolute left-0 top-0 bottom-0 z-40 w-10 md:w-14 bg-black/40 text-white flex items-center justify-center transition-all duration-300 hover:bg-black/60 md:opacity-0 md:group-hover/row:opacity-100 disabled:pointer-events-none ${!showLeftArrow ? 'hidden' : 'flex'}`}
          aria-label="Voltar"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-8 h-8 md:w-10 md:h-10 transition-transform active:scale-90">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>

        {/* Scroll Container */}
        <div 
          ref={scrollContainerRef}
          onScroll={checkScroll}
          className="flex space-x-1.5 md:space-x-2 overflow-x-auto hide-scrollbar px-4 md:px-12 py-3 md:py-6 overflow-y-visible"
          style={{ scrollSnapType: 'x proximity' }}
        >
          {courses.map((course) => (
            <div key={course.id} style={{ scrollSnapAlign: 'start' }}>
              <CourseCard course={course} />
            </div>
          ))}
        </div>

        {/* Right Arrow Button */}
        <button 
          onClick={() => scroll('right')}
          className={`absolute right-0 top-0 bottom-0 z-40 w-10 md:w-14 bg-black/40 text-white flex items-center justify-center transition-all duration-300 hover:bg-black/60 md:opacity-0 md:group-hover/row:opacity-100 disabled:pointer-events-none ${!showRightArrow ? 'hidden' : 'flex'}`}
          aria-label="Avançar"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-8 h-8 md:w-10 md:h-10 transition-transform active:scale-90">
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default CourseRow;
