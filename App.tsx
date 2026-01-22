
import React, { useEffect, useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { auth, db } from './firebase';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CourseRow from './components/CourseRow';
import CourseInternalPage from './components/CourseInternalPage';
import Login from './components/Login';
import CreateProfile from './components/CreateProfile';
import StudentProfile from './components/StudentProfile';
import Performance from './components/Performance';
import { INITIAL_COURSES } from './constants';

const HomePage = () => {
  const subjects = ['Matemática', 'Física', 'Química', 'Biologia'];

  const editorChoicesTitles = [
    'Matemática Online',
    'Química com Luana',
    'Treinamento ENEM',
    'Chama o Físico',
    'Landim'
  ];

  const recommendedCourses = INITIAL_COURSES.filter(course => 
    editorChoicesTitles.includes(course.title)
  );

  return (
    <div className="bg-[#141414] min-h-screen overflow-x-hidden">
      <Navbar />
      <Hero />
      
      <div className="relative -mt-12 sm:-mt-20 md:-mt-28 lg:-mt-36 z-20 pb-20">
        {recommendedCourses.length > 0 && (
          <CourseRow 
            title="Recomendados pelo editor" 
            courses={recommendedCourses} 
          />
        )}

        {subjects.map((subject) => {
          const subjectCourses = INITIAL_COURSES.filter(c => c.subject === subject);
          return subjectCourses.length > 0 ? (
            <CourseRow 
              key={subject} 
              title={subject} 
              courses={subjectCourses} 
            />
          ) : null;
        })}
      </div>

      <footer className="py-20 border-t border-zinc-800/50 bg-[#141414] text-zinc-500 flex flex-col items-center">
        <div className="max-w-6xl w-full px-4 md:px-12">
          <div className="flex space-x-6 mb-8 text-zinc-300">
            <a href="#" aria-label="Facebook"><svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M18.77 7.46H14.5v-1.9c0-.9.6-1.1 1-1.1h3V.5h-4.33C10.24.5 9.5 3.44 9.5 5.32v2.14H7v4.42h2.5V23h5V11.88h3.33l.44-4.42Z"/></svg></a>
            <a href="#" aria-label="Instagram"><svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.335 3.608 1.31.975.975 1.248 2.242 1.31 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.062 1.366-.335 2.633-1.31 3.608-.975.975-2.242 1.248-3.608 1.31-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.062-2.633-.335-3.608-1.31-.975-.975-1.248-2.242-1.31-3.608-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.062-1.366.335-2.633 1.31-3.608.975-.975 2.242-2.242 3.608-1.31 1.266-.058 1.646-.07 4.85-.07ZM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.778 6.98 6.978 1.28.058 1.688.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.058-1.28.072-1.688.072-4.948 0-3.259-.014-3.668-.072-4.948-.197-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z"/></svg></a>
          </div>
          <p className="mb-6 hover:underline cursor-pointer text-sm">Dúvidas? Ligue 0800-ACERVINHO</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-y-3 gap-x-4 text-[12px]">
            <a href="#" className="hover:underline">Perguntas frequentes</a>
            <a href="#" className="hover:underline">Central de Ajuda</a>
            <a href="#" className="hover:underline">Termos de Uso</a>
            <a href="#" className="hover:underline">Privacidade</a>
            <a href="#" className="hover:underline">Preferências de cookies</a>
            <a href="#" className="hover:underline">Informações corporativas</a>
            <a href="#" className="hover:underline">Relações com investidores</a>
            <a href="#" className="hover:underline">Trabalhe conosco</a>
          </div>
          <div className="mt-10 text-[11px] opacity-50">
            © 2024 Acervinho Education. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
};

const ProtectedRoute = ({ children }: { children?: React.ReactNode }) => {
  const [user, setUser] = useState<any>(null);
  const [hasProfile, setHasProfile] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        try {
          const profileDoc = await getDoc(doc(db, "profiles", currentUser.uid));
          setHasProfile(profileDoc.exists());
        } catch (error) {
          console.error("Erro ao verificar perfil:", error);
          setHasProfile(false);
        }
      } else {
        setHasProfile(null);
      }
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#141414] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Redirect to Create Profile if not exists and not already there
  if (hasProfile === false && location.pathname !== '/criar-perfil') {
    return <Navigate to="/criar-perfil" replace />;
  }

  // If already has profile and trying to access create profile, go home
  if (hasProfile === true && location.pathname === '/criar-perfil') {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        {/* Create Profile Page */}
        <Route path="/criar-perfil" element={
          <ProtectedRoute>
            <CreateProfile />
          </ProtectedRoute>
        } />

        {/* Home */}
        <Route path="/" element={
          <ProtectedRoute>
            <HomePage />
          </ProtectedRoute>
        } />

        {/* Settings and Performance */}
        <Route path="/perfil" element={
          <ProtectedRoute>
            <StudentProfile />
          </ProtectedRoute>
        } />
        <Route path="/desempenho" element={
          <ProtectedRoute>
            <Performance />
          </ProtectedRoute>
        } />

        {/* Course Pages */}
        <Route path="/curso/mat-4" element={
          <ProtectedRoute>
            <CourseInternalPage />
          </ProtectedRoute>
        } />
        
        {/* Redirect unknown */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
