
import React, { useState } from 'react';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword 
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { auth } from '../firebase';
import { useNavigate, Link } from 'react-router-dom';

const Login: React.FC = () => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isRegistering) {
        if (password !== confirmPassword) {
          throw new Error('As senhas não coincidem.');
        }
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      navigate('/');
    } catch (err: any) {
      console.error(err);
      let message = 'Ocorreu um erro. Tente novamente.';
      if (err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password' || err.code === 'auth/invalid-credential') {
        message = 'E-mail ou senha incorretos.';
      } else if (err.code === 'auth/email-already-in-use') {
        message = 'Este e-mail já está em uso.';
      } else if (err.code === 'auth/weak-password') {
        message = 'A senha deve ter pelo menos 6 caracteres.';
      } else if (err.message) {
        message = err.message;
      }
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full relative flex items-center justify-center bg-black">
      <div 
        className="absolute inset-0 bg-cover bg-center brightness-50 opacity-60"
        style={{ backgroundImage: 'url(https://assets.nflxext.com/ffe/siteui/vlv3/f841d4c7-10e1-40af-bcae-07a3f8cf141a/ded9c953-b097-4f67-a2f0-f659f136e053/BR-pt-20220502-popsignuptwoweeks-perspective_alpha_website_large.jpg)' }}
      ></div>
      
      <div className="absolute top-8 left-8">
        <span className="text-red-600 text-4xl font-black tracking-tighter italic uppercase">
          Acervinho
        </span>
      </div>

      <div className="relative z-10 w-full max-w-md bg-black/75 p-12 md:p-16 rounded-md">
        <h1 className="text-3xl font-bold text-white mb-8">
          {isRegistering ? 'Criar conta' : 'Entrar'}
        </h1>
        
        {error && (
          <div className="bg-[#e87c03] text-white p-3 rounded mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input 
              type="email" 
              placeholder="Email" 
              className="w-full bg-[#333] border-none rounded p-4 text-white focus:ring-0 focus:bg-[#444] transition-colors"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div>
            <input 
              type="password" 
              placeholder="Senha" 
              className="w-full bg-[#333] border-none rounded p-4 text-white focus:ring-0 focus:bg-[#444] transition-colors"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {isRegistering && (
            <div>
              <input 
                type="password" 
                placeholder="Confirmar Senha" 
                className="w-full bg-[#333] border-none rounded p-4 text-white focus:ring-0 focus:bg-[#444] transition-colors"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
          )}
          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-red-600 text-white font-bold py-3.5 rounded mt-4 hover:bg-red-700 transition-colors disabled:opacity-50"
          >
            {loading ? 'Processando...' : (isRegistering ? 'Criar conta' : 'Entrar')}
          </button>
        </form>

        {!isRegistering && (
          <div className="mt-4 flex items-center justify-between text-zinc-400 text-sm">
            <label className="flex items-center cursor-pointer">
              <input type="checkbox" className="mr-2 h-4 w-4 bg-zinc-700 border-none rounded" />
              Lembre-se de mim
            </label>
            <button className="hover:underline bg-transparent border-none p-0 text-zinc-400">Precisa de ajuda?</button>
          </div>
        )}

        <div className="mt-12 text-zinc-500">
          <p>
            {isRegistering ? 'Já tem uma conta?' : 'Novo no Acervinho?'} 
            <button 
              onClick={() => setIsRegistering(!isRegistering)}
              className="text-white hover:underline ml-1 bg-transparent border-none p-0 font-medium"
            >
              {isRegistering ? 'Entrar agora.' : 'Assine agora.'}
            </button>
          </p>
          <p className="mt-4 text-xs">
            Esta página é protegida pelo Google reCAPTCHA para garantir que você não é um robô. <span className="text-blue-500 hover:underline cursor-pointer">Saiba mais.</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
