import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import TechBackground from './TechBackground';
import { 
  Lock, 
  User, 
  Sparkles, 
  ArrowRight, 
  GraduationCap, 
  ShieldAlert, 
  Check, 
  AlertCircle,
  BookOpen,
  Code,
  FileText,
  CheckSquare,
  Layers,
  Terminal,
  Activity,
  Cpu,
  Mail
} from 'lucide-react';

interface UserRegistration {
  name: string;
  email: string;
  password?: string;
  date: string;
}

interface LoginScreenProps {
  onLoginSuccess: (role: 'admin' | 'user', username: string, email?: string) => void;
  brandName: string;
  tagline: string;
  registeredUsers: UserRegistration[];
  onRegisterUser: (name: string, email: string, password?: string) => void;
}

// Static decorative background stars generator
const DECORATIVE_STARS = Array.from({ length: 38 }).map((_, idx) => ({
  id: idx,
  size: Math.round(Math.random() * 2.5 + 1.5),
  top: `${Math.round(Math.random() * 100)}%`,
  left: `${Math.round(Math.random() * 100)}%`,
  duration: Math.round(Math.random() * 7 + 4),
  delay: Math.round(Math.random() * 6 * 10) / 10,
}));

// Live simulated workload tasks to show "sedang mengerjakan tugas" in real-time
const MOCK_LIVE_TASKS = [
  { name: "Kak Ardi Prasetya", job: "Laprak Kimia Organik (Reaksi Esterifikasi)", icon: FileText, percent: 84, color: "from-amber-500 to-orange-600" },
  { name: "Kak Lisa Amelia", job: "Web App React + Vite & PostgreSQL", icon: Code, percent: 52, color: "from-blue-500 to-indigo-600" },
  { name: "Kak Dimas Setiawan", job: "Analisis Data SPSS & Hipotesis", icon: Layers, percent: 93, color: "from-emerald-500 to-teal-600" },
  { name: "Kak Yoga Pratama", job: "AutoCAD Rencana Fondasi Rumah", icon: BookOpen, percent: 35, color: "from-pink-500 to-rose-600" },
  { name: "Kak Nabila Putri", job: "Resume Buku Sosiologi Makro", icon: CheckSquare, percent: 100, color: "from-purple-500 to-indigo-600" },
  { name: "Kak Ferry Sanusi", job: "Algoritma Struktur Data Tree", icon: Code, percent: 79, color: "from-cyan-500 to-blue-600" }
];

export default function LoginScreen({ onLoginSuccess, brandName, tagline, registeredUsers, onRegisterUser }: LoginScreenProps) {
  const [activeTab, setActiveTab] = useState<'user' | 'admin'>('user');
  const [userMode, setUserMode] = useState<'login' | 'register'>('login');
  const [registerSuccessMessage, setRegisterSuccessMessage] = useState('');
  const [username, setUsername] = useState('');
  const [studentName, setStudentName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [rememberMe, setRememberMe] = useState(true);

  // Live progress simulation states
  const [liveTasks, setLiveTasks] = useState(MOCK_LIVE_TASKS);
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveTasks(prev => 
        prev.map(task => {
          if (task.percent >= 100) {
            return { ...task, percent: Math.floor(Math.random() * 15) };
          }
          const add = Math.floor(Math.random() * 4) + 1;
          return { ...task, percent: Math.min(task.percent + add, 100) };
        })
      );
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setRegisterSuccessMessage('');

    const trimmedUser = username.trim();
    const trimmedName = studentName.trim();

    if (activeTab === 'admin') {
      if (!trimmedUser) {
        setError('Username Admin wajib diisi!');
        return;
      }
      if (trimmedUser.toLowerCase() === 'admin' && password === 'admin') {
        onLoginSuccess('admin', 'Administrator');
      } else {
        setError('Akses Admin Ditolak! Gunakan username "admin" & password "admin"');
      }
    } else {
      // Portal Mahasiswa (User)
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (userMode === 'login') {
        if (!trimmedUser) {
          setError('Alamat Email Mahasiswa wajib diisi!');
          return;
        }
        if (!emailRegex.test(trimmedUser)) {
          setError('Format email tidak valid! Pastikan format email sudah sesuai (menggunakan @ dan domain, contoh: mahasiswa@student.univ.ac.id)');
          return;
        }
        if (!password) {
          setError('Sandi / Password akun wajib diisi!');
          return;
        }

        // Find match in registeredUsers
        const matched = registeredUsers.find(
          u => u.email.toLowerCase() === trimmedUser.toLowerCase()
        );

        if (!matched) {
          setError('Alamat email belum terdaftar! Silakan mendaftar terlebih dahulu pada opsi "Daftar Akun Baru"');
          return;
        }

        const expectedPassword = matched.password || 'password123';
        if (password !== expectedPassword) {
          setError('Kata sandi yang dimasukkan salah! Silakan coba lagi.');
          return;
        }

        onLoginSuccess('user', matched.name, matched.email);
      } else {
        // userMode === 'register'
        if (!trimmedName) {
          setError('Nama Lengkap Mahasiswa wajib diisi!');
          return;
        }
        if (!trimmedUser) {
          setError('Alamat Email Mahasiswa wajib diisi!');
          return;
        }
        if (!emailRegex.test(trimmedUser)) {
          setError('Format email tidak valid! Pastikan format email sudah sesuai (menggunakan @ dan domain, contoh: mahasiswa@student.univ.ac.id)');
          return;
        }
        if (!password) {
          setError('Sandi / Password baru wajib diisi!');
          return;
        }
        if (password.length < 6) {
          setError('Password baru minimal harus berisi 6 karakter!');
          return;
        }

        // Check duplicates
        const isExist = registeredUsers.some(
          u => u.email.toLowerCase() === trimmedUser.toLowerCase()
        );
        if (isExist) {
          setError('Email sudah terdaftar! Silakan pilih opsi Masuk / Login.');
          return;
        }

        // Save new register
        onRegisterUser(trimmedName, trimmedUser, password);
        setRegisterSuccessMessage('✨ Pendaftaran Berhasil! Akun Anda telah terdaftar dalam sistem. Silakan isi sandi dan klik Masuk.');
        setUserMode('login');
      }
    }
  };

  const handleQuickLogin = (role: 'admin' | 'user', identifier: string, name?: string) => {
    onLoginSuccess(role, name || identifier, role === 'user' ? identifier : undefined);
  };

  // High-density floating elements for a richer dynamic look & feel ("ramai")
  const floatingElements = [
    { icon: GraduationCap, color: 'text-blue-500/18', size: 38, top: '12%', left: '8%', delay: 0, duration: 8 },
    { icon: Code, color: 'text-rose-500/15', size: 28, top: '22%', left: '85%', delay: 1.5, duration: 9 },
    { icon: BookOpen, color: 'text-indigo-400/20', size: 34, top: '75%', left: '10%', delay: 0.8, duration: 11 },
    { icon: FileText, color: 'text-amber-500/14', size: 26, top: '65%', left: '88%', delay: 2.2, duration: 7 },
    { icon: Sparkles, color: 'text-emerald-400/20', size: 30, top: '45%', left: '5%', delay: 3, duration: 10 },
    { icon: CheckSquare, color: 'text-violet-500/15', size: 26, top: '85%', left: '72%', delay: 1.2, duration: 8.5 },
    { icon: Layers, color: 'text-cyan-500/15', size: 28, top: '8%', left: '72%', delay: 2.7, duration: 9.5 },
    { icon: Lock, color: 'text-rose-400/12', size: 24, top: '15%', left: '45%', delay: 0.5, duration: 12 },
    { icon: ShieldAlert, color: 'text-rose-500/10', size: 32, top: '85%', left: '40%', delay: 4, duration: 13 },
    { icon: Sparkles, color: 'text-blue-400/18', size: 20, top: '55%', left: '92%', delay: 0.2, duration: 6 },
    { icon: GraduationCap, color: 'text-purple-400/12', size: 32, top: '35%', left: '78%', delay: 1.8, duration: 10.5 },
    { icon: Code, color: 'text-emerald-400/15', size: 24, top: '48%', left: '48%', delay: 3.5, duration: 7.5 },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-center items-center p-4 relative overflow-hidden font-sans select-none">
      
      {/* Precision Dynamic IT Grid and Packet Stream */}
      <TechBackground />

      {/* Floating Interactive Symbols */}
      {floatingElements.map((item, idx) => {
        const IconComponent = item.icon;
        return (
          <motion.div
            key={idx}
            className={`absolute ${item.color} pointer-events-none select-none z-0`}
            style={{
              top: item.top,
              left: item.left,
            }}
            animate={{
              y: [0, -35, 0],
              x: [0, idx % 2 === 0 ? 15 : -15, 0],
              rotate: [0, idx % 2 === 0 ? 25 : -25, 0],
              scale: [1, 1.15, 0.85, 1],
            }}
            transition={{
              duration: item.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: item.delay,
            }}
          >
            <IconComponent size={item.size} strokeWidth={1.5} />
          </motion.div>
        );
      })}

      {/* Brand & Logo Wrapper */}
      <div className="mb-6 text-center relative z-10">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0, rotate: -20 }}
          animate={{ scale: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 0.7, type: 'spring' }}
          className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-tr from-blue-600 to-indigo-500 rounded-3xl mb-4 shadow-xl shadow-blue-500/20 border border-blue-400/20 relative group overflow-hidden"
        >
          {/* Internal reflection effect */}
          <motion.div 
            animate={{ x: ['-100%', '100%'] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
          />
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

      {/* Main Grid Wrapper for responsive layout */}
      <div className="w-full max-w-5xl grid lg:grid-cols-12 gap-8 items-start relative z-10 px-2 sm:px-4">
        
        {/* Left Side Panel: ACTIVE TASKS & "SEDANG MENGERJAKAN TUGAS" LIVE SIMULATOR (Desktop Only - Spans 5 cols) */}
        <motion.div 
          initial={{ x: -30, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-5 hidden lg:flex flex-col bg-slate-900/60 border border-white/[0.06] rounded-3xl p-6 backdrop-blur-xl text-left space-y-6 shadow-2xl relative overflow-hidden"
        >
          {/* Border glowing outline accent */}
          <div className="absolute inset-0 border border-emerald-500/10 rounded-3xl pointer-events-none" />

          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <h3 className="text-xs font-black tracking-wider uppercase text-slate-300">Live Workspace Status</h3>
            </div>
            <span className="px-2 py-0.5 rounded text-[9px] font-black bg-emerald-950 text-emerald-400 uppercase border border-emerald-900">
              Active Tutors
            </span>
          </div>

          <div className="space-y-1">
            <h4 className="text-md font-black text-white flex items-center gap-1.5 leading-none">
              <Cpu className="w-4 h-4 text-emerald-400 animate-spin-slow" />
              Tutor Sedang Bekerja
            </h4>
            <p className="text-[10px] text-slate-400">
              Antrean pengerjaan tugas selesai secara otomatis berkat manajemen beban dinamis.
            </p>
          </div>

          {/* Core active items lists */}
          <div className="space-y-4">
            {liveTasks.map((task, index) => {
              const TaskIcon = task.icon;
              return (
                <div key={index} className="p-3 bg-white/[0.02] border border-white/[0.04] rounded-2xl space-y-2.5 hover:bg-white/[0.04] transition-all">
                  <div className="flex justify-between items-start gap-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-xl bg-slate-950 flex items-center justify-center text-slate-400 shrink-0">
                        <TaskIcon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-extrabold text-slate-200 truncate">{task.name}</p>
                        <p className="text-[10px] text-slate-400 truncate max-w-[180px]">{task.job}</p>
                      </div>
                    </div>
                    
                    <span className="text-[10px] font-mono font-black text-emerald-400 shrink-0 bg-emerald-950/40 px-1.5 py-0.5 rounded">
                      {task.percent}%
                    </span>
                  </div>

                  {/* Typing placeholder simulated line */}
                  <div className="flex items-center gap-1.5">
                    <div className="flex space-x-1 items-center shrink-0">
                      <span className="w-1 h-1 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-1 h-1 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '200ms' }} />
                      <span className="w-1 h-1 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '400ms' }} />
                    </div>
                    <span className="text-[9px] font-mono text-slate-400 truncate">
                      {task.percent === 100 ? "✓ Berkas terkirim!" : `sedang memproses laporan & mengetik tugas...`}
                    </span>
                  </div>

                  {/* Progress bar container */}
                  <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                    <motion.div 
                      className={`h-full bg-gradient-to-r ${task.color}`}
                      style={{ width: `${task.percent}%` }}
                      transition={{ type: 'spring', damping: 20 }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mini simulated live log terminal screen */}
          <div className="p-3 bg-slate-950/75 border border-slate-800 rounded-2xl font-mono text-[9px] text-slate-400 space-y-1.5 leading-relaxed">
            <div className="flex items-center justify-between border-b border-slate-900 pb-1.5 mb-1.5">
              <span className="text-slate-500 font-bold flex items-center gap-1">
                <Terminal className="w-3 h-3 text-blue-500" />
                SYSTEM_LOG
              </span>
              <span className="text-emerald-500 font-bold animate-pulse">● FEEDSTREAMS</span>
            </div>
            <p className="truncate"><span className="text-emerald-400">INFO</span> - [SYSTEM] CPU allocation: 92% performance mode</p>
            <p className="truncate"><span className="text-blue-400">JOKI</span> - Laprak Kimia: PDF data structures initiated.</p>
            <p className="truncate"><span className="text-amber-400">SYNC</span> - Admin 1 (0887-4375-73753) online connection established.</p>
          </div>
        </motion.div>

        {/* Right Side Panel / Center Item: THE MAIN LOGIN CARD (Spans 7 cols on desktop) */}
        <div className="lg:col-span-7 flex flex-col items-center">
          
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className={`w-full max-w-md bg-slate-950/85 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border transition-all duration-500 shadow-2xl relative z-10 ${
              activeTab === 'user' 
                ? 'border-blue-500/30 shadow-blue-500/5' 
                : 'border-rose-500/30 shadow-rose-500/5'
            }`}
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
                      Gunakan alamat email Anda untuk masuk demi keamanan, serta menyesuaikan poster promosi joki, merelease estimasi, & simulasi pemesanan praktis.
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

            {/* Toggle Student Login vs Register Mode */}
            {activeTab === 'user' && (
              <div className="grid grid-cols-2 gap-1 p-1 bg-slate-900 border border-slate-800 rounded-2xl mb-6 text-center">
                <button
                  type="button"
                  onClick={() => {
                    setUserMode('login');
                    setError('');
                    setRegisterSuccessMessage('');
                  }}
                  className={`py-2 px-3 rounded-xl text-xs font-bold uppercase transition-all cursor-pointer ${
                    userMode === 'login'
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10'
                      : 'text-slate-400 hover:text-white/80'
                  }`}
                >
                  Masuk Akun
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setUserMode('register');
                    setError('');
                    setRegisterSuccessMessage('');
                  }}
                  className={`py-2 px-3 rounded-xl text-xs font-bold uppercase transition-all cursor-pointer ${
                    userMode === 'register'
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10'
                      : 'text-slate-400 hover:text-white/80'
                  }`}
                >
                  Daftar Akun Baru
                </button>
              </div>
            )}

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

              {registerSuccessMessage && (
                <motion.div 
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-xs text-emerald-300 font-bold flex items-center gap-2 shrink-0"
                >
                  <Check className="w-4 h-4 shrink-0 text-emerald-400" />
                  <span>{registerSuccessMessage}</span>
                </motion.div>
              )}

              {activeTab === 'user' && userMode === 'register' && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-4"
                >
                  <label className="block text-xs font-bold text-slate-400 mb-1.5">
                    Nama Lengkap Mahasiswa *
                  </label>
                  <div className="relative">
                    <input 
                      type="text"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="Contoh: Budi Gunawan"
                      className="w-full bg-slate-900 border border-slate-800 text-sm rounded-xl py-2.5 pl-10 pr-4 text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:border-blue-500 focus:ring-blue-500"
                    />
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  </div>
                </motion.div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-400 mb-1.5">
                  {activeTab === 'user' ? 'Alamat Email Mahasiswa *' : 'Username Admin'}
                </label>
                <div className="relative">
                  <input 
                    type={activeTab === 'user' ? "email" : "text"}
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder={activeTab === 'user' ? "Contoh: budi@student.univ.ac.id" : "Contoh: admin"}
                    className={`w-full bg-slate-900 border text-sm rounded-xl py-2.5 pl-10 pr-4 text-white placeholder-slate-500 focus:outline-none focus:ring-1 ${
                      activeTab === 'user' ? 'border-slate-800 focus:border-blue-500 focus:ring-blue-500' : 'border-slate-800 focus:border-rose-500 focus:ring-rose-500'
                    }`}
                  />
                  {activeTab === 'user' ? (
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  ) : (
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  )}
                </div>
              </div>

              {(activeTab === 'admin' || activeTab === 'user') && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <label className="block text-xs font-bold text-slate-400 mb-1.5">
                    {activeTab === 'user' 
                      ? (userMode === 'register' ? 'Buat Sandi / Password Baru *' : 'Sandi / Password Akun *') 
                      : 'Sandi / Password Admin *'}
                  </label>
                  <div className="relative">
                    <input 
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={activeTab === 'user' ? (userMode === 'register' ? "Minimal 6 karakter" : "Masukkan password Anda") : "Password admin"}
                      className={`w-full bg-slate-900 border border-slate-800 text-sm rounded-xl py-2.5 pl-10 pr-4 text-white placeholder-slate-500 focus:outline-none focus:ring-1 ${
                        activeTab === 'user' ? 'focus:border-blue-500 focus:ring-blue-500' : 'focus:border-rose-500 focus:ring-rose-500'
                      }`}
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
                {activeTab === 'user'
                  ? (userMode === 'register' ? 'Daftar Akun Baru' : 'Masuk Sekarang')
                  : 'Masuk Sebagai Admin'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

          </motion.div>

          {/* Collapsible Mobile Ticker Widget (Shown below card on small screens - Spans 100% on mobile) */}
          <div className="block lg:hidden mt-6 w-full max-w-sm bg-slate-900/55 border border-white/[0.05] p-4 rounded-3xl backdrop-blur-md text-left text-slate-300">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <p className="text-[10px] font-black uppercase text-slate-300 tracking-wider">Sedang Dikerjakan Live</p>
            </div>
            <div className="space-y-2 max-h-[140px] overflow-y-auto pr-1">
              {liveTasks.slice(0, 3).map((task, idx) => (
                <div key={idx} className="text-[11px] bg-white/[0.01] border border-white/[0.03] p-2 rounded-xl flex items-center justify-between gap-1">
                  <div className="truncate pr-1">
                    <span className="font-extrabold text-slate-200 block">{task.name}</span>
                    <span className="text-[9px] text-slate-400 block truncate">{task.job}</span>
                  </div>
                  <span className="text-[10px] font-mono shrink-0 bg-slate-950 text-emerald-400 font-bold px-1.5 py-0.5 rounded">
                    {task.percent}%
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Footer copyright */}
      <span className="text-[10px] text-slate-500 font-medium tracking-wide mt-8 relative z-10">
        © 2026 {brandName}. Secure Access Gateway Layer.
      </span>
      
    </div>
  );
}
