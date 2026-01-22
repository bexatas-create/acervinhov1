
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  EmailAuthProvider, 
  reauthenticateWithCredential, 
  updatePassword 
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { auth } from '../firebase';
import Navbar from './Navbar';

const StudentProfile = () => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const navigate = useNavigate();

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });

    if (newPassword !== confirmPassword) {
      setMessage({ type: 'error', text: 'As novas senhas não coincidem.' });
      return;
    }

    setLoading(true);
    try {
      const user = auth.currentUser;
      if (user && user.email) {
        const credential = EmailAuthProvider.credential(user.email, currentPassword);
        await reauthenticateWithCredential(user, credential);
        await updatePassword(user, newPassword);
        setMessage({ type: 'success', text: 'Senha atualizada com sucesso!' });
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      }
    } catch (err: any) {
      console.error(err);
      if (err.code === 'auth/wrong-password') {
        setMessage({ type: 'error', text: 'Senha atual incorreta.' });
      } else {
        setMessage({ type: 'error', text: 'Erro ao atualizar senha. Tente novamente.' });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#141414] text-white">
      <Navbar />
      <div className="pt-32 px-4 md:px-12 max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">Dados do Aluno</h1>
        
        <div className="bg-[#181818] p-8 rounded-md shadow-xl border border-zinc-800">
          <div className="mb-8">
            <label className="block text-zinc-500 text-xs font-bold uppercase mb-2">E-mail</label>
            <div className="bg-zinc-800 p-4 rounded text-zinc-300 font-medium">
              {auth.currentUser?.email}
            </div>
          </div>

          <div className="h-px bg-zinc-800 my-8"></div>

          <h2 className="text-xl font-bold mb-6">Segurança e Senha</h2>
          
          {message.text && (
            <div className={`p-4 rounded mb-6 text-sm font-medium ${message.type === 'success' ? 'bg-green-600/20 text-green-400 border border-green-600' : 'bg-red-600/20 text-red-400 border border-red-600'}`}>
              {message.text}
            </div>
          )}

          <form onSubmit={handleUpdatePassword} className="space-y-4 max-w-md">
            <div>
              <label className="block text-zinc-500 text-xs font-bold uppercase mb-2">Senha Atual</label>
              <input 
                type="password"
                className="w-full bg-zinc-800 border-none rounded p-3 text-white focus:ring-2 focus:ring-red-600"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-zinc-500 text-xs font-bold uppercase mb-2">Nova Senha</label>
              <input 
                type="password"
                className="w-full bg-zinc-800 border-none rounded p-3 text-white focus:ring-2 focus:ring-red-600"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-zinc-500 text-xs font-bold uppercase mb-2">Confirmar Nova Senha</label>
              <input 
                type="password"
                className="w-full bg-zinc-800 border-none rounded p-3 text-white focus:ring-2 focus:ring-red-600"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
            
            <button 
              type="submit"
              disabled={loading}
              className="bg-white text-black font-bold px-8 py-2 rounded hover:bg-zinc-300 transition-colors mt-4 disabled:opacity-50"
            >
              {loading ? 'Processando...' : 'Atualizar Senha'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;
