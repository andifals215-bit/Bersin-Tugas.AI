import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Lock, 
  User, 
  Sparkles, 
  ArrowRight, 
  GraduationCap, 
  ShieldAlert, 
  Check, 
  AlertCircle 
} from 'lucide-react';

interface LoginScreenProps {
  onLoginSuccess: (role: 'admin' | 'user', username: string) => void;
  brandName: string;
  tagline: string;
}

export default function LoginScreen({ onLoginSuccess, brandName, tagline }: LoginScreenProps) {
  const [activeTab, setActiveTab] = useState<'user' | 'admin'>('user');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [rememberMe, setRememberMe] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmedUser = username.trim();
    if (!trimmedUser) {
      setError('Nama atau Username wajib diisi!');
      return;
    }

    if (activeTab === 'admin') {
      if (trimmedUser.toLowerCase() === 'admin' && password === 'admin') {
        onLoginSuccess('admin', 'Administrator');
      } else {
        setError('Akses Admin Ditolak! Gunakan username "admin" & password "admin"');
      }
    } else {
      // User client login: flexible, let any name log in
      onLoginSuccess('user', trimmedUser);
    }
  };

  const handleQuickLogin = (role: 'admin' | 'user', name: string) => {
    onLoginSuccess(role, name);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col justify-center items-center p-4 relative overflow-hidden font-sans">
      
      {/* Dynamic Cosmic Background */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-rose-600/10 rounded-full blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-500/[0.03] rounded-full blur-[160px] pointer-events-none" />

      {/* Brand & Logo Wrapper */}
      <div className="mb-8 text-center relative z-10">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, type: 'spring' }}
          className="inline-flex items-center justify-center w-14 h-14 bg-blue-600 rounded-3xl mb-4 shadow-xl shadow-blue-500/30 border border-blue-400/20"
        >
          <Sparkles className="w-7 h-7 text-white fill-white/10" />
        </motion.div>
        
        <motion.h1 
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-3xl font-black tracking-tight"
        >
          {brandName}
        </motion.h1>
        
        <motion.p 
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-xs text-slate-400 font-bold mt-1 max-w-sm"
        >
          {tagline}
        </motion.p>
      </div>

      {/* Main Login Card */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="w-full max-w-md bg-slate-950/80 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-2xl relative z-10"
      >
        
        {/* Toggle Login Tabs */}
        <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-900 rounded-2xl mb-6">
          <button
            type="button"
            onClick={() => {
              setActiveTab('user');
              setError('');
              setUsername('');
              setPassword('');
            }}
            className={`py-3 rounded-xl text-xs font-black tracking-wide uppercase flex items-center justify-center gap-2 transition-all ${
              activeTab === 'user'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/10'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            Portal Mahasiswa
          </button>
          
          <button
            type="button"
            onClick={() => {
              setActiveTab('admin');
              setError('');
              setUsername('');
              setPassword('');
            }}
            className={`py-3 rounded-xl text-xs font-black tracking-wide uppercase flex items-center justify-center gap-2 transition-all ${
              activeTab === 'admin'
                ? 'bg-rose-600 text-white shadow-lg shadow-rose-500/10'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <ShieldAlert className="w-4 h-4" />
            Panel Admin
          </button>
        </div>

        {/* Dynamic Badge & Context Info */}
        <div className="mb-6 p-4 sm:p-4 rounded-2xl bg-white/[0.02] border border-white/[0.05] flex items-start gap-3">
          {activeTab === 'user' ? (
            <>
              <div className="bg-blue-500/10 p-2 rounded-xl text-blue-400 shrink-0">
                <GraduationCap className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-black text-blue-400">Masuk Sebagai Pelanggan / User</p>
                <p className="text-[10px] text-slate-400 leading-relaxed mt-0.5">
                  Gunakan nama Anda untuk menyesuaikan poster promosi joki, merelease estimasi, & simulasi pemesanan praktis.
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="bg-rose-500/10 p-2 rounded-xl text-rose-400 shrink-0">
                <Lock className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-black text-rose-400">Akses Terbatas - Khusus Admin Joki</p>
                <p className="text-[10px] text-slate-400 leading-relaxed mt-0.5">
                  Dashboard khusus untuk mengedit harga dasar layanan kelayakan, mengubah nomor WhatsApp Admin aktif, & setelan brand.
                </p>
              </div>
            </>
          )}
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {error && (
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl text-xs text-rose-300 font-bold flex items-center gap-2 shrink-0"
            >
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
              <span>{error}</span>
            </motion.div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1.5">
              {activeTab === 'user' ? 'Nama Mahasiswa / Username' : 'Username Admin'}
            </label>
            <div className="relative">
              <input 
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder={activeTab === 'user' ? "Contoh: Budi Gunawan" : "Contoh: admin"}
                className={`w-full bg-slate-900 border text-sm rounded-xl py-2.5 pl-10 pr-4 text-white placeholder-slate-500 focus:outline-none focus:ring-1 ${
                  activeTab === 'user' ? 'border-slate-800 focus:border-blue-500 focus:ring-blue-500' : 'border-slate-800 focus:border-rose-500 focus:ring-rose-500'
                }`}
              />
              <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            </div>
          </div>

          {activeTab === 'admin' && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <label className="block text-xs font-bold text-slate-400 mb-1.5">Sandi / Password Admin</label>
              <div className="relative">
                <input 
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full bg-slate-900 border border-slate-800 text-sm rounded-xl py-2.5 pl-10 pr-4 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:border-rose-500 focus:ring-rose-500"
                />
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              </div>
            </motion.div>
          )}

          <div className="flex items-center justify-between pt-1">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input 
                type="checkbox"
                checked={rememberMe}
                onChange={() => setRememberMe(!rememberMe)}
                className="rounded border-slate-800 bg-slate-900 text-blue-600 focus:ring-0 focus:ring-offset-0 w-4 h-4"
              />
              <span className="text-[11px] font-bold text-slate-400">Ingat sesi saya</span>
            </label>
            <span className="text-[10px] text-slate-500 font-medium">Auto SSL Encrypted</span>
          </div>

          <button
            type="submit"
            className={`w-full py-3 px-4 rounded-xl text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-[0.98] mt-4 ${
              activeTab === 'user'
                ? 'bg-blue-600 hover:bg-blue-500 hover:shadow-lg hover:shadow-blue-600/20 text-white'
                : 'bg-rose-600 hover:bg-rose-500 hover:shadow-lg hover:shadow-rose-600/20 text-white'
            }`}
          >
            Masuk Sekarang
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* OR Spacer & Quick Pre-registered Demo logins */}
        <div className="relative my-7 text-center">
          <hr className="border-slate-800" />
          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[10px] uppercase font-black tracking-widest text-slate-550 bg-slate-950 px-3">
            Uji Coba Cepat (Log In Instant)
          </span>
        </div>

        {activeTab === 'user' ? (
          <div className="space-y-2">
            <p className="text-[10px] font-extrabold uppercase text-slate-500 tracking-wider mb-2">Pilih Akun Demo Mahasiswa:</p>
            <button 
              onClick={() => handleQuickLogin('user', 'Andi Nugroho (UNY)')}
              className="w-full p-2.5 text-xs text-left text-slate-300 font-bold hover:text-white rounded-xl bg-white/[0.02] border border-slate-800/80 hover:border-blue-500/50 hover:bg-blue-950/20 transition-all flex justify-between items-center group"
            >
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 group-hover:scale-125 transition-transform" />
                <span>Andi Nugroho (UNY)</span>
              </div>
              <span className="text-[9px] bg-blue-950 text-blue-400 font-semibold px-2 py-0.5 rounded border border-blue-900">Maba IPA</span>
            </button>
            <button 
              onClick={() => handleQuickLogin('user', 'Siti Rahmawati (UI)')}
              className="w-full p-2.5 text-xs text-left text-slate-300 font-bold hover:text-white rounded-xl bg-white/[0.02] border border-slate-800/80 hover:border-blue-500/50 hover:bg-blue-950/20 transition-all flex justify-between items-center group"
            >
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 group-hover:scale-125 transition-transform" />
                <span>Siti Rahmawati (UI)</span>
              </div>
              <span className="text-[9px] bg-indigo-950 text-indigo-400 font-semibold px-2 py-0.5 rounded border border-indigo-900">Ilmu Komputer</span>
            </button>
            <button 
              onClick={() => handleQuickLogin('user', 'Guest User')}
              className="w-full p-2.5 text-xs text-left text-slate-300 font-bold hover:text-white rounded-xl bg-white/[0.02] border border-slate-800/80 hover:border-blue-500/50 hover:bg-blue-950/20 transition-all flex justify-between items-center group"
            >
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-500 group-hover:scale-125 transition-transform" />
                <span>Guest / Pengunjung</span>
              </div>
              <span className="text-[9px] bg-slate-900 text-slate-400 font-semibold px-2 py-0.5 rounded border border-slate-800">Cepat & Anonim</span>
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            <p className="text-[10px] font-extrabold uppercase text-slate-500 tracking-wider mb-2">Pilih Akun Demo Admin:</p>
            <button 
              onClick={() => handleQuickLogin('admin', 'Administrator')}
              className="w-full p-3 text-xs text-left text-slate-300 font-bold hover:text-white rounded-xl bg-white/[0.02] border border-slate-800/80 hover:border-rose-500/50 hover:bg-rose-950/20 transition-all flex justify-between items-center group"
            >
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                <span>Masuk Instan Admin</span>
              </div>
              <span className="text-[9px] bg-rose-950 text-rose-450 font-bold px-2.5 py-0.5 rounded border border-rose-900 uppercase">Super Admin</span>
            </button>
          </div>
        )}

      </motion.div>

      {/* Footer copyright */}
      <span className="text-[10px] text-slate-500 font-medium tracking-wide mt-8 relative z-10">
        © 2026 {brandName}. Secure Access Gateway Layer.
      </span>
      
    </div>
  );
}
