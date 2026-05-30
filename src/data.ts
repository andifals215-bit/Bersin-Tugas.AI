// Supported services/categories
export interface TaskCategory {
  id: string;
  name: string;
  description: string;
  pricePerUnit: number;
  unit: string;
  icon: string;
  popular?: boolean;
}

export const TASK_CATEGORIES: TaskCategory[] = [
  { id: 'laprak', name: 'Laporan Praktikum (Laprak)', description: 'Fisika, Kimia, Biologi, Teknik, Kedokteran, Ilmu Komputer', pricePerUnit: 15000, unit: 'laporan', icon: '🧪', popular: true },
  { id: 'coding', name: 'Programming & Coding', description: 'Web, Mobile, Python, Java, SQL, Machine Learning', pricePerUnit: 70000, unit: 'fitur / program', icon: '💻', popular: true },
  { id: 'essay', name: 'Laporan & Essay', description: 'Analisis akademis, laporan magang, review jurnal', pricePerUnit: 15000, unit: 'halaman', icon: '📝' },
  { id: 'ppt', name: 'Slide Presentasi PPT', description: 'Desain PowerPoint/Canva premium, interaktif & estetik', pricePerUnit: 10000, unit: 'slide', icon: '📊' },
  { id: 'skripsi', name: 'Olah Data & Metode', description: 'SPSS, R-Studio, analisis kuesioner, bab pembahasan', pricePerUnit: 120000, unit: 'analisis', icon: '🔬', popular: true },
  { id: 'desain', name: 'Desain Grafis / CAD', description: 'Poster, infografis, gambar teknik 2D/3D', pricePerUnit: 45000, unit: 'karya', icon: '🎨' },
  { id: 'matematika', name: 'Eksakta / Berhitung', description: 'Matematika, Fisika, Akuntansi, Kimia, Ekonomi', pricePerUnit: 25000, unit: 'nomor', icon: '📐' }
];

// Poster visual templates
export interface PosterTemplate {
  id: string;
  name: string;
  bgClass: string;
  textClass: string;
  accentClass: string;
  badgeClass: string;
  cardClass: string;
  fontFamily: string;
}

export const POSTER_TEMPLATES: PosterTemplate[] = [
  {
    id: 'cool-indigo',
    name: 'Modern trust Indigo',
    bgClass: 'bg-gradient-to-br from-indigo-900 via-slate-900 to-indigo-950',
    textClass: 'text-white',
    accentClass: 'text-indigo-400',
    badgeClass: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
    cardClass: 'bg-white/10 backdrop-blur-md border-white/10 text-white',
    fontFamily: 'font-sans'
  },
  {
    id: 'neon-power',
    name: 'Cyberpunk Tech',
    bgClass: 'bg-slate-950 border-2 border-emerald-500/20 shadow-[0_0_50px_rgba(16,185,129,0.05)]',
    textClass: 'text-emerald-100',
    accentClass: 'text-emerald-400',
    badgeClass: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30',
    cardClass: 'bg-slate-900/80 border border-emerald-500/20 text-emerald-100',
    fontFamily: 'font-mono'
  },
  {
    id: 'cream-academic',
    name: 'Elegant Ivory',
    bgClass: 'bg-[#faf6f0] border-4 border-[#e9e1d5]',
    textClass: 'text-stone-900',
    accentClass: 'text-amber-700',
    badgeClass: 'bg-amber-100 text-amber-800 border-amber-200',
    cardClass: 'bg-white border-2 border-stone-200/60 text-stone-900 shadow-sm',
    fontFamily: 'font-sans'
  },
  {
    id: 'indonesia-pahlawan',
    name: 'Semangat Merah Putih',
    bgClass: 'bg-gradient-to-b from-red-650 via-red-700 to-amber-900',
    textClass: 'text-white',
    accentClass: 'text-yellow-300',
    badgeClass: 'bg-white/20 text-white border-white/30',
    cardClass: 'bg-white/95 text-stone-900',
    fontFamily: 'font-sans'
  },
  {
    id: 'nordic-minimal',
    name: 'Warm Slate',
    bgClass: 'bg-[#1e293b]',
    textClass: 'text-slate-100',
    accentClass: 'text-sky-400',
    badgeClass: 'bg-sky-500/10 text-sky-300 border-sky-550/20',
    cardClass: 'bg-slate-800/80 border border-slate-700 text-slate-100',
    fontFamily: 'font-sans'
  }
];

// Testimonials/Reviews
export const REVIEWS = [
  { id: 1, name: 'Adit M.', univ: 'Universitas Indonesia', task: 'UAS Python Machine Learning', review: 'Kodingnya rapi banget dan dapet penjelasan baris-per-baris luar biasa. Nilai A mutlak! Sangat recomended bagi mahasiswa sibuk.', rating: 5 },
  { id: 2, name: 'Sarah S.', univ: 'Universitas Brawijaya', task: 'Review Jurnal Metodologi Penelitian', review: 'Review jurnal cepet banget selesainya. Bebas turnitin pas dicek ulang cuma lolos dibawah 10%. Adminnya ramah banget!', rating: 5 },
  { id: 3, name: 'Genta F.', univ: 'Institut Teknologi Bandung', task: 'Tugas Kalkulus & CAD', review: 'Ngerjainnya cepet dan teliti, langkah-langkah rumusnya dijabarin lengkap jadi sekaligus bisa dipake buat bahan belajar ujian.', rating: 5 },
  { id: 4, name: 'Dewi K.', univ: 'Universitas Diponegoro', task: 'Slide Presentasi Business Plan', review: 'Design canvas premium slide-nya kece parah dan interaktif, dosen pembimbing langsung puji pas presentasi kelompok.', rating: 5 },
];

// Dummy active queues for social proof live feed
export const ACTIVE_QUEUES = [
  { name: 'Kiki (UNPAD)', task: 'Analisis SPSS Bab 4', status: 'Baru saja Selesai ✨', time: '2 menit lalu' },
  { name: 'Rangga (UB)', task: 'Tugas Coding React + Vite', status: 'Sedang Dikerjakan ⚙️', time: '5 menit lalu' },
  { name: 'Bella (UGM)', task: 'PPT Esai Manajemen', status: 'Antrean Terverifikasi ✅', time: '12 menit lalu' },
  { name: 'Farhan (ITS)', task: 'Gambar Teknik AutoCAD 3D', status: 'Selesai & Dikirim 🚚', time: '20 menit lalu' },
  { name: 'Tasya (UNS)', task: 'Translate Jurnal Kedokteran', status: 'Sedang Dikerjakan ⚙️', time: '25 menit lalu' },
];

export const EDUCATION_LEVELS = [
  { id: 'sma', name: 'SMA / SMK', scale: 0.8 },
  { id: 'd3', name: 'Diploma (D3)', scale: 0.9 },
  { id: 's1', name: 'Sarjana (S1)', scale: 1.0 },
  { id: 's2', name: 'Pascasarjana (S2)', scale: 1.3 }
];

export const DEADLINES = [
  { id: 'kilat-10m', name: 'Ekspres (10 Menit)', scale: 2.5, icon: '🚀' },
  { id: 'regular', name: 'Regular (3-5 Hari)', scale: 1.0, icon: '📅' },
  { id: 'kilat', name: 'Kilat (24 Jam)', scale: 1.3, icon: '⚡' },
  { id: 'super-kilat', name: 'Super Kilat (3-6 Jam)', scale: 1.6, icon: '🔥' }
];

export const GUARANTEES = [
  { title: '100% Bebas Plagiarisme', desc: 'Setiap tugas ditulis dari nol dan dilengkapi dengan laporan pengecekan orisinalitas gratis.', icon: '🛡️' },
  { title: 'Revisi Sepuasnya', desc: 'Masih belum pas? Kami berikan jaminan revisi gratis sampai tugas Anda disetujui dosen.', icon: '🔄' },
  { title: 'Kerahasiaan Terjamin', desc: 'Identitas Anda, nama universitas, dan detail tugas dijamin aman dan amanah 100%.', icon: '🔑' },
  { title: 'Tepat Waktu atau Dana Kembali', desc: 'Komitmen waktu adalah prioritas kami. Terlambat kirim? Refund dana langsung 100%.', icon: '⏱️' }
];
