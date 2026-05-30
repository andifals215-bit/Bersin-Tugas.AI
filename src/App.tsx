import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Phone, 
  MessageSquare, 
  Calculator, 
  Layers, 
  Settings, 
  FileText, 
  Check, 
  RotateCcw, 
  Send, 
  Download, 
  Copy, 
  Share2, 
  Star, 
  Clock, 
  AlertTriangle, 
  Users, 
  BookOpen, 
  Laptop, 
  Terminal,
  Compass, 
  CheckCircle2, 
  QrCode, 
  Lock,
  ChevronRight,
  Info,
  Calendar,
  X,
  Plus,
  Trash2,
  FileSpreadsheet,
  AlertCircle
} from 'lucide-react';
import { useState, useMemo, useEffect } from 'react';
import LoginScreen from './components/LoginScreen';
import { 
  TASK_CATEGORIES, 
  POSTER_TEMPLATES, 
  REVIEWS, 
  ACTIVE_QUEUES, 
  EDUCATION_LEVELS, 
  DEADLINES, 
  GUARANTEES,
  TaskCategory,
  PosterTemplate 
} from './data';

export default function App() {
  // Authentication (Admin & User client login)
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginRole, setLoginRole] = useState<'admin' | 'user'>('user');
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [sessionUser, setSessionUser] = useState('');
  const [userRole, setUserRole] = useState<'admin' | 'user'>('user');
  const [authError, setAuthError] = useState('');

  // Brand Configuration (Interactive, dynamic, matching criteria)
  const [phoneNumber, setPhoneNumber] = useState('0887-4375-73753');
  const [phoneNumber2, setPhoneNumber2] = useState('085783252484');
  const [showAdminContactModal, setShowAdminContactModal] = useState(false);
  const [contactModalType, setContactModalType] = useState<'direct' | 'calculated'>('direct');
  const [brandName, setBrandName] = useState('BeresinTugas.AI');
  const [tagline, setTagline] = useState('Jasa Bantu Tugas Kuliah Premium & Terpercaya');

  // Multi-view tab / Active Section (For rich experience, but in a cohesive layout)
  const [activeSegment, setActiveSegment] = useState<'customizer' | 'calculator' | 'reviews'>('customizer');
  
  // Custom Poster States
  const [posterTemplate, setPosterTemplate] = useState<string>('cool-indigo');
  const [posterTitle, setPosterTitle] = useState('BUTUH JASA JOKI TUGAS KULIAH AMANAH?');
  const [posterSubtitle, setPosterSubtitle] = useState('Solusi Terbaik Buat Kamu yang Sibuk, Mengejar Deadline Cepet, & Pengen Nilai A!');
  const [selectedServices, setSelectedServices] = useState<string[]>(['laprak', 'coding', 'essay', 'ppt']);
  const [selectedBadges, setSelectedBadges] = useState<string[]>([
    'Revisi Gratis', 
    '100% Anti Plagiat', 
    'Kerahasiaan Aman',
    'Pengerjaan Kilat'
  ]);
  const [customBadgeInput, setCustomBadgeInput] = useState('');
  
  // Dynamic Pricing Calculator States
  const [calcCategory, setCalcCategory] = useState<string>('laprak');
  const [calcEducation, setCalcEducation] = useState<string>('s1');
  const [calcDeadline, setCalcDeadline] = useState<string>('kilat-10m');
  const [calcQty, setCalcQty] = useState<number>(5); // e.g. 5 pages, slides or features
  const [customOrderDetails, setCustomOrderDetails] = useState('');
  const [whatsappName, setWhatsappName] = useState('');
  
  // Alert/Notifications
  const [notification, setNotification] = useState<string | null>(null);

  // Live Queues (Simulated community feed)
  const [queues, setQueues] = useState(ACTIVE_QUEUES);
  
  // Admin Overlay / Controls
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [basePrices, setBasePrices] = useState<Record<string, number>>(() => {
    const prices: Record<string, number> = {};
    TASK_CATEGORIES.forEach(c => {
      prices[c.id] = c.pricePerUnit;
    });
    return prices;
  });

  // Automatically update the live queues simulation over time for absolute high fidelity/Wow factor
  useEffect(() => {
    const interval = setInterval(() => {
      setQueues(prev => {
        const updated = [...prev];
        const names = ['Dimas (UNY)', 'Ayu (UI)', 'Rizky (UNHAS)', 'Laras (UM)', 'Bimo (BINUS)', 'Cynthia (IPB)', 'Fauzan (UDINUS)'];
        const tasks = ['Tugas Dashboard SQL', 'Esai Hubungan Internasional', 'PowerPoint Magang', 'Analisis Regresi SPSS', 'Koding PHP Laravels', 'Laporan Struktur Beton - CAD'];
        const statuses = ['Baru saja memesan ✨', 'Sedang Dikerjakan ⚙️', 'Selesai & Dikirim 🚚', 'Antrean Terverifikasi ✅'];
        
        const randomName = names[Math.floor(Math.random() * names.length)];
        const randomTask = tasks[Math.floor(Math.random() * tasks.length)];
        const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
        
        // Push new queue at the start, remove last
        updated.pop();
        updated.unshift({
          name: randomName,
          task: randomTask,
          status: randomStatus,
          time: 'Baru saja'
        });
        return updated;
      });
      
      // Flash a little trigger
      const alerts = [
        "Estimasi berhasil diperbarui!",
        "Stok pengerjaan hari ini tersisa 3 slot koder!",
        "Diskon Mahasiswa Baru aktif untuk minggu ini!"
      ];
      if (Math.random() > 0.7) {
        showNotification(alerts[Math.floor(Math.random() * alerts.length)]);
      }
    }, 12000);

    return () => clearInterval(interval);
  }, []);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => {
      setNotification(null);
    }, 4500);
  };

  // Dynamic calculations
  const currentTemplate = useMemo(() => {
    return POSTER_TEMPLATES.find(t => t.id === posterTemplate) || POSTER_TEMPLATES[0];
  }, [posterTemplate]);

  const calculatedEstimate = useMemo(() => {
    const categoryObj = TASK_CATEGORIES.find(c => c.id === calcCategory);
    if (!categoryObj) return { min: 0, max: 0 };
    
    const baseRate = basePrices[calcCategory] || categoryObj.pricePerUnit;
    const eduObj = EDUCATION_LEVELS.find(e => e.id === calcEducation);
    const dlObj = DEADLINES.find(d => d.id === calcDeadline);
    
    const eduFactor = eduObj?.scale || 1.0;
    const dlFactor = dlObj?.scale || 1.0;
    
    // Custom specific requirement for Laporan Praktikum (laprak) + Ekspres (10 Menit)
    if (calcCategory === 'laprak' && calcDeadline === 'kilat-10m') {
      const minPrice = 25000 * calcQty * eduFactor;
      const maxPrice = 30000 * calcQty * eduFactor;
      return { min: minPrice, max: maxPrice };
    }
    
    const calculatedBase = baseRate * calcQty * eduFactor * dlFactor;
    
    // Give a neat, realistic price range (e.g. ±10% or just slightly lower)
    const minPrice = Math.round((calculatedBase * 0.92) / 1000) * 1000;
    const maxPrice = Math.round((calculatedBase * 1.08) / 1000) * 1000;
    
    return { min: minPrice, max: maxPrice };
  }, [calcCategory, calcEducation, calcDeadline, calcQty, basePrices]);

  // Construct sharing text
  const shareTextText = useMemo(() => {
    const listServices = selectedServices
      .map(id => {
        const cat = TASK_CATEGORIES.find(c => c.id === id);
        return ` ✅ ${cat?.name || id}`;
      })
      .join('\n');

    const listBadgesStr = selectedBadges.map(b => `⭐ ${b}`).join('  |  ');

    return `*${posterTitle}*
_ ${posterSubtitle} _

*Layanan Kami:*
${listServices}

*Keunggulan Jasa Kami:*
${listBadgesStr}

🚀 *Mau order tugas atau tanya estimasi biaya?*
Hubungi kami via WhatsApp sekarang!
📲 *WhatsApp Admin 1:* wa.me/62${phoneNumber.replace(/[^0-9]/g, '').replace(/^0/, '')} (${phoneNumber})
📲 *WhatsApp Admin 2:* wa.me/62${phoneNumber2.replace(/[^0-9]/g, '').replace(/^0/, '')} (${phoneNumber2})

_Aman, Trusted, Bebas Plagiarisme, Garansi Nilai Tertinggi!_`;
  }, [posterTitle, posterSubtitle, selectedServices, selectedBadges, phoneNumber, phoneNumber2]);

  const handleCopyText = () => {
    navigator.clipboard.writeText(shareTextText);
    showNotification("✅ Salinan teks promosi disalin ke clipboard!");
  };

  const handleOpenWhatsApp = (type: 'direct' | 'calculated', selectedAdmin?: 1 | 2) => {
    if (!selectedAdmin) {
      setContactModalType(type);
      setShowAdminContactModal(true);
      return;
    }

    const activePhone = selectedAdmin === 1 ? phoneNumber : phoneNumber2;
    const cleanPhone = activePhone.replace(/[^0-9]/g, '').replace(/^0/, '62');
    let message = '';
    
    if (type === 'calculated') {
      const selectedCat = TASK_CATEGORIES.find(c => c.id === calcCategory);
      const selectedEdu = EDUCATION_LEVELS.find(e => e.id === calcEducation);
      const selectedDl = DEADLINES.find(d => d.id === calcDeadline);
      
      message = `Halo ${brandName}! Saya tertarik dengan layanan Anda.

*Detail Tugas saya:*
- Kategori: ${selectedCat?.name}
- Jenjang: ${selectedEdu?.name}
- Urgensi: ${selectedDl?.name}
- Volume: ${calcQty} ${selectedCat?.unit}
${whatsappName ? `- Nama Saya: ${whatsappName}\n` : ''}${customOrderDetails ? `- Detail Rincian: ${customOrderDetails}\n` : ''}
*Estimasi Terkalkulasi:* Rp ${calculatedEstimate.min.toLocaleString('id-ID')} - Rp ${calculatedEstimate.max.toLocaleString('id-ID')}

Tolong bantu konfirmasi harga fix dan ketersediaan koder ya kak! Terima kasih.`;
    } else {
      message = `Halo Kak! Saya melihat poster jasa tugas kuliah ${brandName}. Saya memiliki tugas yang mendesak dan butuh bantuan segera. Apakah ada slot kosong pengerjaan hari ini?`;
    }
    
    const waUrl = `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank');
  };

  const toggleService = (id: string) => {
    if (selectedServices.includes(id)) {
      if (selectedServices.length > 1) {
        setSelectedServices(selectedServices.filter(s => s !== id));
      } else {
        showNotification("⚠️ Pilih minimal satu kategori layanan untuk ditampilkan di poster!");
      }
    } else {
      setSelectedServices([...selectedServices, id]);
    }
  };

  const addCustomBadge = () => {
    if (customBadgeInput.trim()) {
      if (selectedBadges.includes(customBadgeInput.trim())) {
        showNotification("Lencana sudah ada dalam daftar!");
      } else {
        setSelectedBadges([...selectedBadges, customBadgeInput.trim()]);
        setCustomBadgeInput('');
        showNotification("Lencana kustom berhasil ditambahkan!");
      }
    }
  };

  const removeBadge = (badgeToRemove: string) => {
    if (selectedBadges.length > 1) {
      setSelectedBadges(selectedBadges.filter(b => b !== badgeToRemove));
    } else {
      showNotification("Minimal harus ada satu lencana keunggulan!");
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex flex-col font-sans selection:bg-brand-500/10 relative overflow-x-hidden">
        <AnimatePresence>
          {notification && (
            <motion.div 
              initial={{ opacity: 0, y: -50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-slate-900 border border-slate-850 text-white font-bold text-xs uppercase tracking-wider py-3.5 px-6 rounded-2xl shadow-xl flex items-center gap-3 backdrop-blur-md"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
              <span>{notification}</span>
            </motion.div>
          )}
        </AnimatePresence>
        <LoginScreen 
          onLoginSuccess={(role, name) => { 
            setIsLoggedIn(true); 
            setUserRole(role); 
            setSessionUser(name); 
            if (role === 'admin') { 
              setIsAdminMode(true); 
            } else { 
              setIsAdminMode(false); 
            }
          }} 
          brandName={brandName} 
          tagline={tagline} 
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-brand-500/10 relative overflow-x-hidden">
      
      {/* Toast Notification Banner */}
      <AnimatePresence>
        {notification && (
          <motion.div 
            initial={{ opacity: 0, y: -50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-slate-900 border border-slate-800 text-white font-bold text-xs uppercase tracking-wider py-3.5 px-6 rounded-2xl shadow-xl flex items-center gap-3 backdrop-blur-md"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-brand-500 animate-pulse" />
            <span>{notification}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Sparkle Elements Background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-500/5 rounded-full blur-[120px] pointer-events-none -mr-96 -mt-48" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-[140px] pointer-events-none -ml-96 -mb-48" />

      {/* Top Banner with phone number highlight */}
      <div className="bg-slate-900 text-white/90 text-xs text-center py-2 px-4 border-b border-white/5 font-mono relative z-20 flex justify-center items-center gap-x-2 gap-y-1 flex-wrap">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          Tim Ahli Online 24/7 SIAP GARAP
        </span>
        <span className="hidden sm:inline">•</span>
        <span>Order Kilat: <strong className="text-yellow-400 font-bold">{phoneNumber}</strong> atau <strong className="text-yellow-400 font-bold">{phoneNumber2}</strong></span>
        <span className="hidden sm:inline">•</span>
        <span className="bg-yellow-400/10 text-yellow-400 font-bold px-1.5 py-0.5 rounded text-[10px]">DISKON MABA 15%</span>
      </div>

      {/* Hero / Navigation Row */}
      <header className="border-b border-slate-200/60 bg-white/75 backdrop-blur-md sticky top-0 z-30 transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Logo Brand with custom edit info */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-600 rounded-2xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-brand-500/20">
              TB
            </div>
            <div>
              <div className="flex items-center gap-2">
                <input 
                  type="text" 
                  value={brandName} 
                  onChange={(e) => setBrandName(e.target.value)}
                  className="font-black text-xl tracking-tight text-slate-900 bg-transparent border-b border-dashed border-slate-300 focus:border-brand-500 focus:outline-none max-w-[170px]" 
                  title="Klik untuk ubah Nama Brand Anda"
                />
                <span className="px-1.5 py-0.5 bg-brand-50 text-brand-700 text-[8px] font-black rounded uppercase tracking-wider border border-brand-200">ACTIVE</span>
              </div>
              <input 
                type="text" 
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="text-[10px] font-bold text-slate-500/80 bg-transparent border-none p-0 focus:outline-none w-full"
                placeholder="Tagline jasa kamu"
              />
            </div>
          </div>

          {/* Quick Segment Controls */}
          <div className="flex items-center gap-1.5 bg-slate-100 p-1.5 rounded-2xl">
            <button
              onClick={() => setActiveSegment('customizer')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeSegment === 'customizer' 
                  ? 'bg-white text-slate-900 shadow-sm' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Layers className="w-3.5 h-3.5 text-indigo-500" />
              Desain Poster
            </button>
            <button
              onClick={() => setActiveSegment('calculator')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeSegment === 'calculator' 
                  ? 'bg-white text-slate-900 shadow-sm' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Calculator className="w-3.5 h-3.5 text-brand-500" />
              Kalkulator Harga
            </button>
            <button
              onClick={() => setActiveSegment('reviews')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeSegment === 'reviews' 
                  ? 'bg-white text-slate-900 shadow-sm' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              Testimoni S1
            </button>
          </div>

          {/* Direct CTA action */}
          <div className="flex items-center gap-3">
            {/* User Session Info */}
            <div className="hidden md:flex flex-col items-end text-right">
              <span className="text-[9px] font-black tracking-widest text-slate-400 uppercase">AKUN AKTIF</span>
              <span className="text-xs font-black text-slate-800 flex items-center gap-1">
                {userRole === 'admin' ? (
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse shrink-0 inline-block" />
                ) : (
                  <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse shrink-0 inline-block" />
                )}
                {userRole === 'admin' ? '👮 Admin' : `🎓 Kak ${sessionUser}`}
              </span>
            </div>

            <button
              onClick={() => {
                setIsLoggedIn(false);
                setUserRole('user');
                setSessionUser('');
                setIsAdminMode(false);
                showNotification('Berhasil keluar dari sesi joki.');
              }}
              className="p-2.5 rounded-xl border bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-all text-xs font-bold flex items-center gap-1.5"
              title="Keluar Sesi / Ganti Akun"
            >
              <RotateCcw className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">Keluar</span>
            </button>

            {userRole === 'admin' && (
              <button
                onClick={() => setIsAdminMode(!isAdminMode)}
                className={`p-2.5 rounded-xl border transition-all ${
                  isAdminMode 
                    ? 'bg-rose-50 border-rose-300 text-rose-700' 
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
                title="Toggle Admin Mode - Ubah Harga Dasar"
              >
                <Settings className="w-4 h-4" />
              </button>
            )}

            <button
              onClick={() => handleOpenWhatsApp('direct')}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs uppercase tracking-wide px-5 py-2.5 rounded-xl flex items-center gap-2 shadow-lg shadow-emerald-500/10 cursor-pointer transition-all active:scale-[0.98]"
            >
              <MessageSquare className="w-4 h-4 shrink-0 fill-current" />
              Chat Admin
            </button>
          </div>

        </div>
      </header>

      {/* Live simulated ticker stream - extremely high visual quality */}
      <div className="bg-[#eff6ff] border-y border-brand-100 py-2 overflow-hidden text-slate-700 text-xs font-medium">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-5 whitespace-nowrap overflow-x-auto custom-scrollbar">
          <span className="inline-flex items-center gap-1.5 font-bold text-brand-700 text-[10px] uppercase tracking-wider bg-white px-2.5 py-1 rounded-md border border-brand-100 shrink-0">
            <Users className="w-3 h-3" /> Antrean Live
          </span>
          <div className="flex gap-8 divide-x divide-slate-200/75 text-slate-600">
            {queues.map((q, idx) => (
              <div key={idx} className="flex items-center gap-2 pl-6 first:pl-0 shrink-0">
                <span className="font-bold text-slate-900">{q.name}</span>
                <span className="text-slate-400">({q.task})</span>
                <span className="text-emerald-700 font-bold bg-emerald-50 px-1.5 py-0.5 rounded text-[10px] border border-emerald-100/40">
                  {q.status}
                </span>
                <span className="text-slate-400 text-[10px]">{q.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Grid Content Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        
        {isAdminMode && (
          <motion.section 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-8 p-6 bg-slate-900 text-white rounded-3xl border border-slate-800 shadow-xl overflow-hidden"
          >
            <div className="flex items-center justify-between mb-4 pb-4 border-b border-white/5">
              <div className="flex items-center gap-2">
                <Settings className="w-5 h-5 text-rose-500" />
                <h2 className="font-black tracking-tight text-lg">Admin Customizer Dashboard</h2>
              </div>
              <button 
                onClick={() => setIsAdminMode(false)}
                className="text-white/40 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              
              {/* Phone and name configuration */}
              <div className="space-y-4">
                <p className="text-[10px] font-black uppercase text-white/40 tracking-wider">Informasi Kontak Utama</p>
                <div>
                  <label className="block text-xs font-bold text-white/60 mb-1">WhatsApp Admin 1</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      value={phoneNumber} 
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="0887-4375-73753"
                      className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl py-2 px-10 text-sm font-bold focus:outline-none focus:border-rose-500"
                    />
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-white/60 mb-1">WhatsApp Admin 2</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      value={phoneNumber2} 
                      onChange={(e) => setPhoneNumber2(e.target.value)}
                      placeholder="085783252484"
                      className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl py-2 px-10 text-sm font-bold focus:outline-none focus:border-rose-500"
                    />
                    <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-white/60 mb-1">Nama Brand Layanan</label>
                  <input 
                    type="text" 
                    value={brandName} 
                    onChange={(e) => setBrandName(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl py-2 px-3 text-sm font-bold focus:outline-none focus:border-rose-500"
                  />
                </div>
              </div>

              {/* Base price configuration formula */}
              <div className="space-y-4">
                <p className="text-[10px] font-black uppercase text-white/40 tracking-wider">Harga Dasar per Satuan (Kalkulasi)</p>
                <div className="grid grid-cols-2 gap-3 max-h-48 overflow-y-auto custom-scrollbar pr-2">
                  {TASK_CATEGORIES.map(cat => (
                    <div key={cat.id}>
                      <label className="block text-[10px] text-white/60 font-bold truncate">{cat.name}</label>
                      <div className="flex items-center bg-slate-800 rounded-xl border border-slate-700 px-2 mt-1">
                        <span className="text-white/45 text-xs font-medium">Rp</span>
                        <input 
                          type="number" 
                          value={basePrices[cat.id] || cat.pricePerUnit} 
                          onChange={(e) => {
                            setBasePrices({ ...basePrices, [cat.id]: Number(e.target.value) });
                          }}
                          className="w-full bg-transparent border-none text-white text-xs font-bold focus:outline-none p-1.5 focus:ring-0"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Direct Actions */}
              <div className="space-y-4">
                <p className="text-[10px] font-black uppercase text-white/40 tracking-wider">Kontrol Cepat & Template</p>
                <div className="p-4 bg-slate-850 rounded-2xl border border-slate-800 space-y-3">
                  <p className="text-xs text-white/60 leading-relaxed">
                    Setiap perubahan di panel admin ini akan langsung memengaruhi tombol WhatsApp pelanggan, live poster, dan hasil simulasi kalkulator di bawah ini.
                  </p>
                  <button 
                    onClick={() => {
                      setPhoneNumber('0887-4375-73753');
                      setPhoneNumber2('085783252484');
                      setBrandName('BeresinTugas.AI');
                      setBasePrices(
                        TASK_CATEGORIES.reduce((acc, current) => {
                          acc[current.id] = current.pricePerUnit;
                          return acc;
                        }, {} as Record<string, number>)
                      );
                      showNotification("Pengaturan admin berhasil di-reset!");
                    }}
                    className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-all"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Reset Default Developer
                  </button>
                </div>
              </div>

            </div>
          </motion.section>
        )}

        {/* Dynamic Display based on active Segment Tab */}
        
        {/* VIEW 1: POSTER CUSTOMIZER (Our creative cornerstone!) */}
        {activeSegment === 'customizer' && (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            
            {/* LEFT COLUMN: Controls Area (Lg: 5cols) */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-6">
                <div>
                  <span className="px-2.5 py-1 bg-indigo-50 text-indigo-700 text-[9px] font-black rounded uppercase tracking-wider">
                    Editor Visual Poster
                  </span>
                  <h2 className="text-2xl font-black text-slate-900 tracking-tight mt-1.5">Sesuaikan Poster Jasa Tugas</h2>
                  <p className="text-slate-500 text-xs mt-1">Ubah tampilan flyer, warna tema, teks, dan detail komoditas keahlianmu.</p>
                </div>

                {/* Template Themes Selection Row */}
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 flex items-center justify-between">
                    <span>Pilih Tema Visual</span>
                    <span className="text-brand-500 lowercase font-bold text-[9px] bg-brand-50/70 px-1.5 py-0.5 rounded">Tersedia 5 Gaya</span>
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {POSTER_TEMPLATES.map(temp => (
                      <button
                        key={temp.id}
                        onClick={() => {
                          setPosterTemplate(temp.id);
                          showNotification(`Menerapkan gaya: ${temp.name}`);
                        }}
                        className={`p-2.5 rounded-xl text-left border text-xs font-bold transition-all relative ${
                          posterTemplate === temp.id 
                            ? 'border-brand-600 bg-brand-50 text-brand-900 ring-2 ring-brand-500/10' 
                            : 'border-slate-200/85 bg-slate-50 hover:bg-slate-100/70 text-slate-700'
                        }`}
                      >
                        <div className="flex items-center gap-1.5">
                          <span className={`w-3 h-3 rounded-full ${temp.bgClass} flex-shrink-0 animate-pulse`} />
                          <span className="truncate">{temp.name}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Edit Heading & Tagline Inputs */}
                <div className="space-y-4 pt-2 border-t border-slate-100">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-wider text-slate-500 mb-1.5">Judul Utama Poster</label>
                    <textarea
                      value={posterTitle}
                      onChange={(e) => setPosterTitle(e.target.value.toUpperCase())}
                      rows={2}
                      className="w-full text-xs font-bold bg-slate-50 border border-slate-200 focus:border-indigo-500 outline-none rounded-xl p-3 text-slate-900"
                      maxLength={120}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-wider text-slate-500 mb-1.5">Subtitle / Deskripsi</label>
                    <textarea
                      value={posterSubtitle}
                      onChange={(e) => setPosterSubtitle(e.target.value)}
                      rows={3}
                      className="w-full text-xs font-medium bg-slate-50 border border-slate-200 focus:border-indigo-500 outline-none rounded-xl p-3 text-slate-700"
                      maxLength={200}
                    />
                  </div>
                </div>

                {/* Supported Services checklist */}
                <div className="space-y-2.5 pt-4 border-t border-slate-100">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">
                    Keahlian / Materi yang Ditawarkan di Poster
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {TASK_CATEGORIES.map(cat => {
                      const isSelected = selectedServices.includes(cat.id);
                      return (
                        <button
                          key={cat.id}
                          onClick={() => toggleService(cat.id)}
                          className={`p-2 flex items-center gap-2 rounded-xl text-left border text-xs transition-colors ${
                            isSelected 
                              ? 'bg-slate-900 border-slate-900 text-white font-bold' 
                              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          <span className="text-sm">{cat.icon}</span>
                          <span className="truncate">{cat.name}</span>
                          {isSelected && <Check className="w-3 h-3 text-brand-400 shrink-0 ml-auto" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Highlight badges customizer */}
                <div className="space-y-3 pt-4 border-t border-slate-100">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">
                    Lencana Keunggulan Layanan
                  </label>
                  
                  {/* Current Active Badges List */}
                  <div className="flex flex-wrap gap-1.5">
                    {selectedBadges.map((badge, index) => (
                      <span 
                        key={index} 
                        className="inline-flex items-center gap-1 bg-indigo-50 border border-indigo-100 text-indigo-700 text-[10px] font-bold px-2 py-1 rounded-md"
                      >
                        {badge}
                        <button 
                          onClick={() => removeBadge(badge)}
                          className="text-indigo-400 hover:text-indigo-700 font-bold focus:outline-none ml-0.5"
                        >
                          ✕
                        </button>
                      </span>
                    ))}
                  </div>

                  {/* Add Custom Badge */}
                  <div className="flex gap-2">
                    <input 
                      type="text"
                      placeholder="Masukkan keunggulan baru (contoh: Pasti Nilai A)"
                      value={customBadgeInput}
                      onChange={(e) => setCustomBadgeInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          addCustomBadge();
                        }
                      }}
                      className="flex-1 text-xs font-medium bg-slate-50 border border-slate-200 focus:border-indigo-500 outline-none rounded-xl px-3 py-2 text-slate-800"
                    />
                    <button 
                      onClick={addCustomBadge}
                      className="p-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl flex items-center justify-center transition-colors shadow-sm"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

              </div>

              {/* Direct Actions Box below editor */}
              <div className="bg-slate-900 rounded-3xl p-6 text-white space-y-4">
                <h4 className="font-black text-sm tracking-wide uppercase text-indigo-400">Hubungkan Ke Whatsapp Kamu</h4>
                <p className="text-xs text-white/70 leading-relaxed">
                  Lengkapi nomor kontak di atas sehingga siswa yang menekan poster promosi/landing ini akan otomatis menghubungi WhatsApp kamu dengan isi format order yang rapi!
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={handleCopyText}
                    className="py-3 bg-white/10 hover:bg-white/20 text-white border border-white/10 font-bold text-xs rounded-2xl flex items-center justify-center gap-2 transition-all cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" /> Salin Teks Chat
                  </button>

                  <button
                    onClick={() => handleOpenWhatsApp('direct')}
                    className="py-3 bg-brand-500 hover:bg-brand-600 text-white font-extrabold text-xs uppercase tracking-wider rounded-2xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-brand-550/20 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" /> Tes Direct Chat
                  </button>
                </div>
              </div>

            </div>

            {/* RIGHT COLUMN: Real Poster Design Preview (Lg: 7cols) */}
            <div className="lg:col-span-7 flex flex-col items-center justify-center space-y-4 sticky top-28">
              
              <div className="text-center">
                <p className="text-slate-400 text-xs font-bold uppercase tracking-[0.2em]">🖥️ Live High-Res Virtual Poster</p>
                <p className="text-[10px] text-slate-400 mt-1 italic">Siswa bisa mengunduh / screenshot poster ini untuk disebarkan di WhatsApp Group!</p>
              </div>

              {/* The Visual Master Poster layout inside relative card with selected Template */}
              <motion.div 
                key={posterTemplate}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`w-full max-w-sm rounded-[2rem] shadow-2xl p-8 relative overflow-hidden flex flex-col justify-between aspect-[3/4.2] border border-slate-700/10 ${currentTemplate.bgClass}`}
              >
                {/* Floating graphic elements just for abstract wow design appeal */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 rounded-full blur-3xl -translate-y-16 translate-x-16 pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-36 h-36 bg-amber-500/10 rounded-full blur-3xl translate-y-20 -translate-x-12 pointer-events-none" />

                {/* Poster Top Segment */}
                <div className="space-y-6 relative z-10">
                  
                  {/* Top Badge Brand Tag */}
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 bg-brand-500 rounded-lg flex items-center justify-center text-white font-black text-xs">
                        TB
                      </div>
                      <span className={`text-[10px] font-black tracking-tight ${currentTemplate.textClass}`}>
                        {brandName}
                      </span>
                    </div>

                    <span className="text-[8px] font-black bg-yellow-400 text-slate-900 px-2 py-0.5 rounded tracking-widest uppercase animate-pulse shrink-0">
                      PASTI NILAI A!
                    </span>
                  </div>

                  {/* Dynamic Big Headline */}
                  <h3 className={`text-2xl font-black tracking-tight leading-tight uppercase ${currentTemplate.textClass} ${
                    currentTemplate.fontFamily === 'font-mono' ? 'font-mono' : 'font-sans'
                  }`}>
                    {posterTitle || 'BUTUH BANTUAN TUGAS KULIAH AMANAH?'}
                  </h3>

                  {/* Subtitle description */}
                  <p className={`text-xs leading-relaxed font-semibold opacity-85 ${currentTemplate.textClass}`}>
                    {posterSubtitle || 'Solusi pengerjaan tugas terbaik, amanah, pengerjaan secepat kilat dikerjakan oleh tim asisten andalan universitas ternama.'}
                  </p>

                </div>

                {/* Selected Commodities/Services Listing on the poster */}
                <div className="my-6 space-y-2.5 relative z-10 bg-black/10 backdrop-blur-sm p-4 rounded-2xl border border-white/5">
                  <p className={`text-[9px] font-black uppercase tracking-widest opacity-60 mb-1 ${currentTemplate.textClass}`}>
                    Kategori Tugas yang Kami Garap:
                  </p>
                  
                  <div className="grid grid-cols-2 gap-2">
                    {selectedServices.map(id => {
                      const item = TASK_CATEGORIES.find(c => c.id === id);
                      return (
                        <div key={id} className="flex items-center gap-2 text-xs">
                          <span className="text-sm">{item?.icon || '📁'}</span>
                          <span className={`font-bold truncate opacity-90 ${currentTemplate.textClass}`}>
                            {item?.name}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Bottom stickers/badges & contact details */}
                <div className="space-y-5 relative z-10 pt-4 border-t border-white/10">
                  
                  {/* Selected dynamic quality labels */}
                  <div className="flex flex-wrap gap-1">
                    {selectedBadges.map((badge, idx) => (
                      <span 
                        key={idx} 
                        className={`text-[8px] font-black uppercase tracking-wider px-2 py-0.5 rounded border ${currentTemplate.badgeClass}`}
                      >
                        ✓ {badge}
                      </span>
                    ))}
                  </div>

                  {/* Contacts & scan code */}
                  <div className="flex justify-between items-center gap-4">
                    
                     {/* Phone & message layout */}
                    <div className={currentTemplate.textClass + " flex-1 min-w-0"}>
                      <p className="text-[8px] opacity-60 font-black uppercase tracking-widest">Hubungi / Kirim Soal:</p>
                      <div className="flex flex-col gap-0.5 mt-0.5">
                        <div className="flex items-center gap-1.5">
                          <Phone className="w-3 h-3 text-emerald-400 fill-emerald-400 shrink-0" />
                          <span className="text-xs font-black tracking-tight truncate">{phoneNumber}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Phone className="w-3 h-3 text-emerald-400 fill-emerald-400 shrink-0" />
                          <span className="text-xs font-black tracking-tight truncate">{phoneNumber2}</span>
                        </div>
                      </div>
                      <p className="text-[7.5px] opacity-50 font-bold mt-1">Garansi Terlindung 100%</p>
                    </div>

                    {/* Highly polished static/mock QR Code for the poster wow visual effect */}
                    <div className="bg-white p-1.5 rounded-xl shrink-0 shadow-lg border border-slate-200 relative group flex flex-col items-center">
                      <QrCode className="w-12 h-12 text-slate-900" />
                      <span className="text-[6px] font-bold text-slate-500 mt-1 leading-none uppercase">SCAN ME TO CHAT</span>
                    </div>

                  </div>

                </div>

              </motion.div>

              {/* Poster Instructions / Share options */}
              <div className="flex gap-2 max-w-sm w-full">
                <button
                  onClick={() => {
                    const canvasDiv = document.querySelector('.aspect-\\[3\\/4\\.2\\]');
                    if (canvasDiv) {
                      showNotification("📸 Gunakan tombol screenshot hp/lapop, atau simpan file ini, untuk dibagikan di media sosial secara instan!");
                    }
                  }}
                  className="flex-1 py-3 bg-white text-slate-800 hover:bg-slate-50 font-bold text-xs rounded-xl flex items-center justify-center gap-2 border border-slate-200 transition-all cursor-pointer shadow-sm"
                >
                  <Download className="w-3.5 h-3.5 text-slate-500" /> Unduh Poster (PNG)
                </button>
                
                <button
                  onClick={handleCopyText}
                  className="px-4 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
                  title="Salin caption promosi lengkap"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>

          </div>
        )}

        {/* VIEW 2: SMART ESTIMATE CALCULATOR (Complete and super interactive!) */}
        {activeSegment === 'calculator' && (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            
            {/* LEFT COLUMN: Estimator parameter selection controls (Lg: 7cols) */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm space-y-8">
                
                <div>
                  <span className="px-2.5 py-1 bg-brand-50 text-brand-700 text-[9px] font-black rounded uppercase tracking-wider">
                    Asisten Kalkulator Otomatis
                  </span>
                  <h2 className="text-3xl font-black text-slate-900 tracking-tight mt-1.5">Hitung Estimasi Biaya Tugas</h2>
                  <p className="text-slate-500 text-xs mt-1">Dapatkan transparansi harga terpercaya di depan sesuai materi, jenjang, dan deadline pengerjaan.</p>
                </div>

                {/* 1. Category Selection Row */}
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 flex justify-between">
                    <span>1. Pilih Kategori Layanan Tugas</span>
                    <span className="text-brand-600 font-bold">Layanan Paling Relevan</span>
                  </label>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {TASK_CATEGORIES.map(cat => {
                      const isSelected = calcCategory === cat.id;
                      return (
                        <button
                          key={cat.id}
                          onClick={() => setCalcCategory(cat.id)}
                          className={`p-4 rounded-2xl text-left border-2 transition-all relative ${
                            isSelected 
                              ? 'border-brand-600 bg-brand-50/50 shadow-sm ring-2 ring-brand-500/5' 
                              : 'border-slate-100 bg-white hover:bg-slate-50 text-slate-700'
                          }`}
                        >
                          {cat.popular && (
                            <span className="absolute -top-2 -right-1.5 bg-brand-600 text-white text-[8px] font-black px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                              POPULER
                            </span>
                          )}
                          <div className="flex gap-3 items-start">
                            <span className="text-2xl">{cat.icon}</span>
                            <div>
                              <p className="font-bold text-sm text-slate-900 leading-tight">{cat.name}</p>
                              <p className="text-[10px] text-slate-500 mt-1 leading-snug">{cat.description}</p>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Educational & Deadline Rows inside grid */}
                <div className="grid sm:grid-cols-2 gap-6 pt-6 border-t border-slate-100">
                  
                  {/* Educational level select */}
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">
                      2. Jenjang Pendidikan Kuliah
                    </label>
                    <div className="space-y-1.5">
                      {EDUCATION_LEVELS.map(level => {
                        const isSelected = calcEducation === level.id;
                        return (
                          <button
                            key={level.id}
                            onClick={() => setCalcEducation(level.id)}
                            className={`w-full p-3 rounded-xl border text-left text-xs font-bold transition-all flex items-center justify-between ${
                              isSelected 
                                ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm shadow-indigo-600/10' 
                                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            <span>{level.name}</span>
                            <span className={`text-[10px] font-bold ${isSelected ? 'text-indigo-200' : 'text-slate-400'}`}>
                              Multiplier {level.scale}x
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Deadline selection urgency */}
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-500 block">
                      3. Kecepatan / Urgensi Deadline
                    </label>
                    <div className="space-y-1.5">
                      {DEADLINES.map(dl => {
                        const isSelected = calcDeadline === dl.id;
                        return (
                          <button
                            key={dl.id}
                            onClick={() => setCalcDeadline(dl.id)}
                            className={`w-full p-3 rounded-xl border text-left text-xs font-bold transition-all flex items-center justify-between ${
                              isSelected 
                                ? 'bg-slate-900 border-slate-900 text-white shadow-sm' 
                                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            <span className="flex items-center gap-1.5">
                              <span>{dl.icon}</span>
                              <span>{dl.name}</span>
                            </span>
                            <span className={`text-[10px] font-bold ${isSelected ? 'text-yellow-400' : 'text-slate-400'}`}>
                              Rate x{dl.scale}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                </div>

                {/* 3. Volume dynamic slider */}
                <div className="space-y-3 pt-6 border-t border-slate-100">
                  <div className="flex justify-between items-center text-xs">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-500">
                      4. Volume / Jumlah Satuan Tugas
                    </label>
                    <span className="font-extrabold text-brand-600 text-sm">
                      {calcQty} {TASK_CATEGORIES.find(c => c.id === calcCategory)?.unit}
                    </span>
                  </div>
                  
                  <input
                    type="range"
                    min={1}
                    max={25}
                    value={calcQty}
                    onChange={(e) => setCalcQty(Number(e.target.value))}
                    className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-brand-600"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-slate-400">
                    <span>1 Unit</span>
                    <span>12 Units</span>
                    <span>25 Units Max</span>
                  </div>
                </div>

                {/* 4. Custom Task Description Text Area */}
                <div className="space-y-3 pt-4 border-t border-slate-100">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-wider text-slate-500 mb-1">Nama Lengkap / Nama Alias</label>
                      <input 
                        type="text" 
                        placeholder="Contoh: Dika (S1 Bisnis)"
                        value={whatsappName}
                        onChange={(e) => setWhatsappName(e.target.value)}
                        className="w-full text-xs font-bold bg-slate-50 border border-slate-200 focus:border-brand-500 outline-none rounded-xl p-3 text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-wider text-slate-500 mb-1">Rincian Perintah / Detail Tugas (Optional)</label>
                      <input 
                        type="text" 
                        placeholder="Contoh: Gunakan framework Tailwind & React"
                        value={customOrderDetails}
                        onChange={(e) => setCustomOrderDetails(e.target.value)}
                        className="w-full text-xs font-bold bg-slate-50 border border-slate-200 focus:border-brand-500 outline-none rounded-xl p-3 text-slate-900"
                      />
                    </div>
                  </div>
                </div>

              </div>
              
            </div>

            {/* RIGHT COLUMN: Calculated checkout action & WhatsApp funnel (Lg: 5cols) */}
            <div className="lg:col-span-5 flex flex-col space-y-6 sticky top-28">
              
              <div className="bg-slate-900 rounded-[2rem] p-8 text-white relative overflow-hidden flex flex-col justify-between border border-slate-800">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-550/20 rounded-full blur-2xl pointer-events-none" />
                
                <div className="space-y-6 relative z-10">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-indigo-400">⚡ Estimasi Harga AI</span>
                    <span className="text-[9px] font-black bg-brand-500/20 border border-brand-500/30 text-brand-300 px-2 py-0.5 rounded uppercase">
                      GARANSI AMANAN
                    </span>
                  </div>

                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-white/50 uppercase tracking-wider">Hasil Proyeksi Estimasi Biaya:</p>
                    <p className="text-3xl font-black tracking-tight text-white">
                      Rp {calculatedEstimate.min.toLocaleString('id-ID')}
                      <span className="text-xs font-bold text-white/40 block mt-1">hingga</span>
                      Rp {calculatedEstimate.max.toLocaleString('id-ID')}
                    </p>
                  </div>

                  {/* Summary Checklist of current checkout selections */}
                  <div className="pt-4 border-t border-white/5 space-y-2 text-xs">
                    <div className="flex justify-between text-white/75">
                      <span className="text-white/45">Kategori:</span>
                      <span className="font-bold">{TASK_CATEGORIES.find(c => c.id === calcCategory)?.name}</span>
                    </div>
                    <div className="flex justify-between text-white/75">
                      <span className="text-white/45">Jenjang Pendidikan:</span>
                      <span className="font-bold">{EDUCATION_LEVELS.find(e => e.id === calcEducation)?.name}</span>
                    </div>
                    <div className="flex justify-between text-white/75">
                      <span className="text-white/45">Deadline / Response:</span>
                      <span className="font-bold text-yellow-300">{DEADLINES.find(d => d.id === calcDeadline)?.name}</span>
                    </div>
                    <div className="flex justify-between text-white/75">
                      <span className="text-white/45">Volume Tugas:</span>
                      <span className="font-bold">{calcQty} {TASK_CATEGORIES.find(c => c.id === calcCategory)?.unit}</span>
                    </div>
                  </div>

                  <div className="bg-white/5 rounded-2xl p-4 border border-white/5 text-[11px] leading-relaxed text-slate-300">
                    <span className="font-bold text-amber-400">💡 Mengapa ini estimasi?</span> Harga final dapat bervariasi bergantung pada detail instruksi spesifik tugas kuliah Anda dari dosen. Tim admin kami akan memberikan konfirmasi penawaran fixed-rate dalam waktu 3 menit setelah Anda menekan tombol di bawah.
                  </div>

                </div>

                {/* Master WA order click trigger */}
                <div className="mt-8 relative z-10 space-y-3">
                  <button
                    onClick={() => handleOpenWhatsApp('calculated')}
                    className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs uppercase tracking-[0.2em] rounded-2xl flex items-center justify-center gap-2.5 transition-all shadow-xl shadow-emerald-500/10 cursor-pointer active:scale-95"
                  >
                    <Send className="w-4 h-4" /> Pesan via WhatsApp Sekarang
                  </button>
                  <p className="text-center text-[9px] text-white/40 uppercase tracking-widest">
                    Otomatis mengirimkan rincian parameter ke WhatsApp: {phoneNumber}
                  </p>
                </div>

              </div>

              {/* Guarantees Summary */}
              <div className="bg-emerald-50 border border-emerald-100 rounded-3xl p-5 text-emerald-950 flex gap-3 text-xs">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold leading-tight">Jaminan Perlindungan 100%</p>
                  <p className="text-emerald-700/80 leading-relaxed text-[11px] mt-0.5">Semua data tugas dan privasi dilindungi secara penuh hukum. Jika pengerjaan tugas melewati batas deadline atau tidak disetujui, dana Anda akan dikembalikan utuh tanpa potongan apapun.</p>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* VIEW 3: FULL CLIENT REVIEWS & GUARANTEES (Trust segment) */}
        {activeSegment === 'reviews' && (
          <div className="space-y-12">
            
            {/* Value guarantees row */}
            <div>
              <div className="text-center max-w-xl mx-auto space-y-2 mb-10">
                <span className="px-2.5 py-1 bg-amber-50 text-amber-700 text-[10px] font-black rounded uppercase tracking-wider border border-amber-200">
                  🛡️ Komitmen 4 Pilar Utama
                </span>
                <h3 className="text-3xl font-black text-slate-900 tracking-tight">Kami Berikan Kepastian, Bukan Janji</h3>
                <p className="text-slate-500 text-sm">Prinsip kerja profesional yang dianut oleh seluruh jajaran asisten koder & penulis handal kami.</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {GUARANTEES.map((g, i) => (
                  <div key={i} className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm space-y-3 hover:shadow-md transition-shadow">
                    <span className="text-3xl block">{g.icon}</span>
                    <h4 className="font-extrabold text-slate-900 leading-tight">{g.title}</h4>
                    <p className="text-slate-500 text-xs leading-relaxed">{g.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Simulated Reviews Cards */}
            <div className="pt-8 border-t border-slate-200/60">
              
              <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
                <div>
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                    <Star className="w-6 h-6 text-amber-500 fill-amber-500" />
                    Apa Kata Mereka? (Survey Kepuasan)
                  </h3>
                  <p className="text-slate-500 text-xs mt-1">Daftar ulasan riil terverifikasi dari mahasiswa berbagai universitas negeri & swasta di Indonesia.</p>
                </div>
                <div className="bg-white px-3 py-1.5 rounded-xl border border-slate-100 flex items-center gap-2 text-xs font-bold text-slate-700 shadow-sm shrink-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" /> Rating Kepuasan 4.98/5.00
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {REVIEWS.map(r => (
                  <div key={r.id} className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-all">
                    <div className="space-y-3">
                      <div className="flex items-center gap-1">
                        {[...Array(r.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400 shrink-0" />
                        ))}
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed italic">"{r.review}"</p>
                    </div>

                    <div className="flex justify-between items-center mt-6 pt-4 border-t border-slate-100">
                      <div>
                        <p className="font-extrabold text-xs text-slate-900 leading-tight">{r.name}</p>
                        <p className="text-[10px] font-bold text-slate-400 mt-0.5">{r.univ}</p>
                      </div>
                      <span className="px-2 py-0.5 bg-slate-50 border border-slate-100 text-slate-500 font-mono text-[9px] font-semibold rounded">
                        {r.task}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

            </div>

          </div>
        )}

      </main>

      {/* Trust & Benefits Footer Section */}
      <footer className="bg-white border-t border-slate-200/60 py-10 mt-16 relative z-10 text-slate-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="flex items-center justify-center gap-2">
            <div className="w-8 h-8 bg-brand-600 rounded-xl flex items-center justify-center text-white font-black text-sm">TB</div>
            <span className="font-black text-slate-900 tracking-tight text-md">
              {brandName}<span className="text-indigo-500">.AI</span>
            </span>
          </div>
          
          <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
            Aplikasi poster interaktif, visualisasi flyer sosmed, & asisten estimasi kalkulator harga pengerjaan tugas kuliah tercepat di Indonesia.
          </p>

          <div className="flex justify-center flex-wrap gap-4 text-[10px] font-black uppercase tracking-wider text-slate-400 max-w-xl mx-auto">
            <span>Bebas Plagiasi</span>
            <span>•</span>
            <span>Revisi Gratis</span>
            <span>•</span>
            <span>24/7 Admin Service</span>
            <span>•</span>
            <span>Turnitin Verified</span>
          </div>

          <div className="pt-6 border-t border-slate-100 text-[10px] text-slate-400">
            © 2026 {brandName}. Desain layout & copywriting dilindungi undang-undang. Hubungi pengembang: {phoneNumber} / {phoneNumber2}
          </div>
        </div>
      </footer>

      {/* WhatsApp Choose Admin Selection Modal */}
      <AnimatePresence>
        {showAdminContactModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-slate-100 text-slate-800 space-y-6"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-emerald-500 fill-emerald-500" />
                    Pilih WhatsApp Admin
                  </h3>
                  <p className="text-slate-500 text-xs mt-1">Silakan hubungi salah satu admin kami yang sedang online untuk pelayanan instan.</p>
                </div>
                <button 
                  onClick={() => setShowAdminContactModal(false)}
                  className="p-1 rounded-lg bg-slate-100 text-slate-400 hover:text-slate-900 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3.5">
                {/* Admin 1 Option Card */}
                <button
                  onClick={() => {
                    setShowAdminContactModal(false);
                    handleOpenWhatsApp(contactModalType, 1);
                  }}
                  className="w-full p-4 rounded-2xl border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/20 text-left transition-all flex items-center justify-between group"
                >
                  <div className="flex gap-3 items-center">
                    <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold shrink-0">
                      A1
                    </div>
                    <div>
                      <p className="font-extrabold text-sm text-slate-900">Admin Utama (Fast Response)</p>
                      <p className="text-xs text-slate-500">{phoneNumber}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-black bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full uppercase tracking-wider group-hover:scale-105 transition-transform flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Online
                  </span>
                </button>

                {/* Admin 2 Option Card */}
                <button
                  onClick={() => {
                    setShowAdminContactModal(false);
                    handleOpenWhatsApp(contactModalType, 2);
                  }}
                  className="w-full p-4 rounded-2xl border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50/20 text-left transition-all flex items-center justify-between group"
                >
                  <div className="flex gap-3 items-center">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold shrink-0">
                      A2
                    </div>
                    <div>
                      <p className="font-extrabold text-sm text-slate-900">Admin Cadangan (24/7 SIAP)</p>
                      <p className="text-xs text-slate-500">{phoneNumber2}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-black bg-indigo-50 text-indigo-800 px-2 py-0.5 rounded-full uppercase tracking-wider group-hover:scale-105 transition-transform flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> Online
                  </span>
                </button>
              </div>

              <div className="text-[10px] text-slate-400 text-center leading-relaxed">
                Kedua nomor aktif dan siap memproses penawaran harga joki Anda dengan garansi 100% amanah & tepercaya.
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
