
import React, { useEffect, useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signOut } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { auth, db } from '../firebase';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [profile, setProfile] = useState<{name: string, emoji: string} | null>(null);
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    const fetchProfile = async () => {
      const user = auth.currentUser;
      if (user) {
        const profileDoc = await getDoc(doc(db, "profiles", user.uid));
        if (profileDoc.exists()) {
          setProfile(profileDoc.data() as any);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    fetchProfile();

    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      navigate('/login');
    } catch (error) {
      console.error('Erro ao sair:', error);
    }
  };

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-colors duration-500 px-4 md:px-12 py-4 flex items-center justify-between ${
        isScrolled ? 'bg-[#141414]' : 'bg-gradient-to-b from-black/80 to-transparent'
      }`}
    >
      <div className="flex items-center space-x-8">
        <Link to="/" className="text-red-600 text-2xl md:text-3xl font-black tracking-tighter uppercase italic">
          Acervinho
        </Link>
        <div className="hidden md:flex space-x-5 text-sm font-light text-zinc-300">
          <Link to="/" className="hover:text-white transition-colors">Início</Link>
          <Link to="/" className="hover:text-white transition-colors">Cursos</Link>
          <Link to="/" className="hover:text-white transition-colors">Favoritos</Link>
        </div>
      </div>
      
      <div className="flex items-center space-x-6">
        <button className="text-white hover:text-zinc-300">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
          </svg>
        </button>
        
        {/* Profile Avatar and Menu */}
        <div className="relative" ref={menuRef}>
          <button 
            onClick={() => setShowMenu(!showMenu)}
            className="w-8 h-8 md:w-10 md:h-10 bg-zinc-800 rounded flex items-center justify-center text-xl md:text-2xl hover:ring-2 hover:ring-white transition-all shadow-md"
          >
            {profile?.emoji || '👤'}
          </button>

          {showMenu && (
            <div className="absolute right-0 mt-4 w-48 bg-black/95 border border-zinc-800 rounded-sm shadow-2xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
              <div className="px-4 py-2 mb-2 border-b border-zinc-800">
                <p className="text-white font-bold text-sm truncate">{profile?.name || 'Usuário'}</p>
              </div>
              <Link 
                to="/perfil" 
                className="block px-4 py-2 text-sm text-zinc-300 hover:bg-zinc-800 hover:text-white transition-colors"
                onClick={() => setShowMenu(false)}
              >
                Dados do aluno
              </Link>
              <Link 
                to="/desempenho" 
                className="block px-4 py-2 text-sm text-zinc-300 hover:bg-zinc-800 hover:text-white transition-colors"
                onClick={() => setShowMenu(false)}
              >
                Meu desempenho
              </Link>
              <div className="h-px bg-zinc-800 my-2"></div>
              <button 
                onClick={handleSignOut}
                className="w-full text-left px-4 py-2 text-sm text-white font-bold hover:bg-red-600/20 hover:text-red-500 transition-colors"
              >
                Sair da conta
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
