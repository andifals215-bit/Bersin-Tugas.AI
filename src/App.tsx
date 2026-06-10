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
import React, { useState, useMemo, useEffect } from 'react';
import LoginScreen from './components/LoginScreen';
import TechBackground from './components/TechBackground';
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

// Interactive 3D Cube representing the 6 Pillars of BeresinTugas
function Interactive3DCube() {
  const [rotX, setRotX] = useState<number>(20);
  const [rotY, setRotY] = useState<number>(40);
  const [isDrag, setIsDrag] = useState<boolean>(false);
  const [s, setS] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [startRot, setStartRot] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const handleDown = (e: React.PointerEvent) => {
    setIsDrag(true);
    setS({ x: e.clientX, y: e.clientY });
    setStartRot({ x: rotX, y: rotY });
    if (e.target instanceof HTMLElement) {
      e.target.setPointerCapture(e.pointerId);
    }
  };

  const handleMove = (e: React.PointerEvent) => {
    if (!isDrag) return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    setRotY(startRot.y + dx * 0.7);
    setRotX(startRot.x - dy * 0.7);
  };

  const handleUp = (e: React.PointerEvent) => {
    setIsDrag(false);
    if (e.target instanceof HTMLElement) {
      e.target.releasePointerCapture(e.pointerId);
    }
  };

  // Auto-Orbit Idle Animation
  useEffect(() => {
    if (isDrag) return;
    const timer = setInterval(() => {
      setRotY(p => (p + 0.45) % 360);
      setRotX(p => (p + 0.25) % 360);
    }, 40);
    return () => clearInterval(timer);
  }, [isDrag]);

  const sides = [
    { trans: 'rotateY(0deg) translateZ(28px)', label: 'A1 Utama', color: 'border-cyan-500/55 bg-cyan-950/85 text-cyan-300' },
    { trans: 'rotateY(180deg) translateZ(28px)', label: 'A2 Cadangan', color: 'border-cyan-500/55 bg-indigo-950/85 text-cyan-300' },
    { trans: 'rotateY(90deg) translateZ(28px)', label: 'GARANSI', color: 'border-amber-500/55 bg-amber-950/85 text-amber-300' },
    { trans: 'rotateY(-90deg) translateZ(28px)', label: 'KILAT', color: 'border-emerald-500/55 bg-emerald-950/85 text-emerald-300' },
    { trans: 'rotateX(90deg) translateZ(28px)', label: '10 MNT', color: 'border-rose-500/55 bg-rose-950/85 text-rose-300' },
    { trans: 'rotateX(-90deg) translateZ(28px)', label: 'NILAI A', color: 'border-purple-500/55 bg-purple-950/85 text-purple-300' },
  ];

  return (
    <div 
      onPointerDown={handleDown}
      onPointerMove={handleMove}
      onPointerUp={handleUp}
      onPointerLeave={handleUp}
      className="w-20 h-20 flex items-center justify-center perspective-1000 select-none cursor-grab active:cursor-grabbing mx-auto my-1 relative overflow-visible touch-none"
    >
      <div 
        className="w-14 h-14 preserve-3d relative"
        style={{
          transform: `rotateX(${rotX}deg) rotateY(${rotY}deg)`,
          transition: isDrag ? 'none' : 'transform 120ms ease-out'
        }}
      >
        {sides.map((side, i) => (
          <div
            key={i}
            className={`absolute w-14 h-14 border rounded-xl flex items-center justify-center font-black text-[8px] text-center backface-hidden uppercase tracking-wider ${side.color}`}
            style={{ transform: side.trans }}
          >
            {side.label}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  // 3D Workspace Engine States
  const [is3DMode, setIs3DMode] = useState<boolean>(true);
  const [pitch, setPitch] = useState<number>(12);
  const [yaw, setYaw] = useState<number>(-8);
  const [scale, setScale] = useState<number>(0.95);
  const [isDragging3D, setIsDragging3D] = useState<boolean>(false);
  const [dragStart3D, setDragStart3D] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [dragAngleStart3D, setDragAngleStart3D] = useState<{ yaw: number; pitch: number }>({ yaw: 0, pitch: 0 });
  const [isAutoSpin, setIsAutoSpin] = useState<boolean>(true);
  const [isCardHovered, setIsCardHovered] = useState<boolean>(false);

  // Auto rotation orbit loop
  useEffect(() => {
    if (!isAutoSpin || isDragging3D || isCardHovered) return;
    const interval3D = setInterval(() => {
      setYaw(prev => (prev + 0.3) % 360);
    }, 45);
    return () => clearInterval(interval3D);
  }, [isAutoSpin, isDragging3D, isCardHovered]);

  const handle3DPointerDown = (e: React.PointerEvent) => {
    setIsDragging3D(true);
    setDragStart3D({ x: e.clientX, y: e.clientY });
    setDragAngleStart3D({ yaw, pitch });
    if (e.target instanceof HTMLElement) {
      e.target.setPointerCapture(e.pointerId);
    }
  };

  const handle3DPointerMove = (e: React.PointerEvent) => {
    if (!isDragging3D) return;
    const dx = e.clientX - dragStart3D.x;
    const dy = e.clientY - dragStart3D.y;
    setYaw(dragAngleStart3D.yaw + dx * 0.45);
    setPitch(Math.min(Math.max(dragAngleStart3D.pitch - dy * 0.45, -45), 45));
  };

  const handle3DPointerUp = (e: React.PointerEvent) => {
    setIsDragging3D(false);
    if (e.target instanceof HTMLElement) {
      e.target.releasePointerCapture(e.pointerId);
    }
  };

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
  const [activeSegment, setActiveSegment] = useState<'customizer' | 'calculator' | 'reviews' | 'about'>('customizer');
  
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

  // Interactive reviews state with persistent client-side database
  const [reviewsList, setReviewsList] = useState(() => {
    const saved = localStorage.getItem('beresin_reviews_list');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Error loading reviews", e);
      }
    }
    return REVIEWS;
  });

  useEffect(() => {
    localStorage.setItem('beresin_reviews_list', JSON.stringify(reviewsList));
  }, [reviewsList]);

  // Review Form Input fields
  const [newReviewName, setNewReviewName] = useState('');
  const [newReviewUniv, setNewReviewUniv] = useState('');
  const [newReviewTask, setNewReviewTask] = useState('Laporan Praktikum');
  const [newReviewText, setNewReviewText] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);

  const handleDownloadPoster = () => {
    try {
      showNotification("📤 Sedang merender poster resolusi tinggi (1200x1600)...");
      
      const width = 1200;
      const height = 1600;
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        showNotification("❌ Gagal membuat rendering context canvas.");
        return;
      }

      const activeTpl = POSTER_TEMPLATES.find(t => t.id === posterTemplate) || POSTER_TEMPLATES[0];

      // Draw background gradients
      if (activeTpl.id === 'cool-indigo') {
        const grad = ctx.createLinearGradient(0, 0, width, height);
        grad.addColorStop(0, '#312e81'); // indigo-900
        grad.addColorStop(0.5, '#0f172a'); // slate-900
        grad.addColorStop(1, '#1e1b4b'); // indigo-950
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      } else if (activeTpl.id === 'neon-power') {
        ctx.fillStyle = '#020617'; // slate-950
        ctx.fillRect(0, 0, width, height);
        ctx.strokeStyle = '#10b981'; // emerald-500
        ctx.lineWidth = 16;
        ctx.strokeRect(30, 30, width - 60, height - 60);
      } else if (activeTpl.id === 'cream-academic') {
        ctx.fillStyle = '#faf6f0';
        ctx.fillRect(0, 0, width, height);
        ctx.strokeStyle = '#e9e1d5';
        ctx.lineWidth = 24;
        ctx.strokeRect(40, 40, width - 80, height - 80);
      } else if (activeTpl.id === 'indonesia-pahlawan') {
        const grad = ctx.createLinearGradient(0, 0, 0, height);
        grad.addColorStop(0, '#b91c1c'); // red-700
        grad.addColorStop(0.6, '#991b1b'); // red-800
        grad.addColorStop(1, '#78350f'); // amber-900
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      } else { // warm slate
        ctx.fillStyle = '#1e293b'; // slate-800
        ctx.fillRect(0, 0, width, height);
      }

      // Add background glowing abstract circle overlays
      ctx.globalAlpha = 0.15;
      if (activeTpl.id === 'cream-academic') {
        ctx.fillStyle = '#e5e7eb';
      } else {
        ctx.fillStyle = '#6366f1';
      }
      ctx.beginPath();
      ctx.arc(width, 0, 400, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(0, height, 350, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1.0;

      // Card-like structure background for categories (Middle area)
      const boxY = 680;
      const boxHeight = 440;
      ctx.fillStyle = activeTpl.id === 'cream-academic' ? '#ffffff' : 'rgba(0, 0, 0, 0.45)';
      ctx.strokeStyle = activeTpl.id === 'cream-academic' ? '#e9e1d5' : 'rgba(255, 255, 255, 0.15)';
      ctx.lineWidth = 4;
      
      // Draw rounded rectangle for services category box
      const rx = 100, ry = boxY, rw = width - 200, rh = boxHeight, rRadius = 40;
      ctx.beginPath();
      ctx.moveTo(rx + rRadius, ry);
      ctx.lineTo(rx + rw - rRadius, ry);
      ctx.quadraticCurveTo(rx + rw, ry, rx + rw, ry + rRadius);
      ctx.lineTo(rx + rw, ry + rh - rRadius);
      ctx.quadraticCurveTo(rx + rw, ry + rh, rx + rw - rRadius, ry + rh);
      ctx.lineTo(rx + rRadius, ry + rh);
      ctx.quadraticCurveTo(rx, ry + rh, rx, ry + rh - rRadius);
      ctx.lineTo(rx, ry + rRadius);
      ctx.quadraticCurveTo(rx, ry, rx + rRadius, ry);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // HEADER TEXT COLOR
      const isDark = activeTpl.id !== 'cream-academic';
      const textColor = isDark ? '#ffffff' : '#1c1917';
      const accentColor = activeTpl.id === 'neon-power' ? '#10b981' : (activeTpl.id === 'cream-academic' ? '#b45309' : '#06b6d4');

      // DRAW BRAND NAME (Top Left)
      ctx.font = '900 42px "Inter", sans-serif';
      ctx.fillStyle = textColor;
      ctx.fillText(brandName, 100, 160);

      // DRAW TOP BADGE / STICKER (Top Right)
      const badgeText = "PASTI NILAI A!";
      ctx.font = '900 28px "Inter", sans-serif';
      const badgeWidth = ctx.measureText(badgeText).width;
      
      ctx.fillStyle = '#fbbf24'; // yellow-400
      ctx.fillRect(width - badgeWidth - 140, 115, badgeWidth + 40, 60);
      ctx.fillStyle = '#0f172a';
      ctx.fillText(badgeText, width - badgeWidth - 120, 155);

      // TITLE (Dynamic Headline)
      ctx.fillStyle = textColor;
      ctx.font = '900 68px "Inter", sans-serif';
      const words = (posterTitle || 'BUTUH JASA JOKI TUGAS KULIAH AMANAH?').toUpperCase().split(' ');
      let line = '';
      let titleY = 280;
      const maxLineWidth = width - 200;
      
      for (let n = 0; n < words.length; n++) {
        const testLine = line + words[n] + ' ';
        const metrics = ctx.measureText(testLine);
        const testWidth = metrics.width;
        if (testWidth > maxLineWidth && n > 0) {
          ctx.fillText(line, 100, titleY);
          line = words[n] + ' ';
          titleY += 85;
        } else {
          line = testLine;
        }
      }
      ctx.fillText(line, 100, titleY);

      // SUBTITLE
      ctx.font = '600 32px "Inter", sans-serif';
      ctx.fillStyle = isDark ? 'rgba(255, 255, 255, 0.85)' : 'rgba(0, 0, 0, 0.75)';
      const subWords = (posterSubtitle || 'Solusi pengerjaan tugas terbaik, amanah, pengerjaan secepat kilat dikerjakan oleh tim asisten andalan universitas ternama.').split(' ');
      let subLine = '';
      let subY = titleY + 70;
      
      for (let n = 0; n < subWords.length; n++) {
        const testSubLine = subLine + subWords[n] + ' ';
        const metrics = ctx.measureText(testSubLine);
        if (metrics.width > maxLineWidth && n > 0) {
          ctx.fillText(subLine, 100, subY);
          subLine = subWords[n] + ' ';
          subY += 45;
        } else {
          subLine = testSubLine;
        }
      }
      ctx.fillText(subLine, 100, subY);

      // CATEGORIES/COMMODITIES HEADER (inside box)
      ctx.font = '900 24px "Inter", sans-serif';
      ctx.fillStyle = accentColor;
      ctx.fillText("KATEGORI TUGAS YANG KAMI GARAP:", 140, boxY + 60);

      // Draw Selected Categories
      ctx.font = 'bold 30px "Inter", sans-serif';
      ctx.fillStyle = textColor;
      let gridX = 140;
      let gridY = boxY + 130;
      let colCount = 0;

      selectedServices.forEach(id => {
        const item = categories.find(c => c.id === id);
        if (item) {
          const catLabel = `${item.icon || '📁'}  ${item.name}`;
          ctx.fillText(catLabel, gridX, gridY);
          colCount++;
          if (colCount % 2 === 0) {
            gridX = 140;
            gridY += 80;
          } else {
            gridX = width / 2 + 40;
          }
        }
      });

      // DRAW DYNAMIC STICKERS / QUALITY BADGES
      let badgeX = 100;
      const badgeY = boxY + boxHeight + 85;
      ctx.font = '900 24px "Inter", sans-serif';
      
      selectedBadges.forEach(badge => {
        const bText = `✓ ${badge.toUpperCase()}`;
        const bWidth = ctx.measureText(bText).width;
        
        ctx.fillStyle = activeTpl.id === 'cream-academic' ? '#fef3c7' : 'rgba(255, 255, 255, 0.12)';
        ctx.fillRect(badgeX, badgeY - 35, bWidth + 30, 50);
        
        ctx.lineWidth = 2;
        ctx.strokeStyle = accentColor;
        ctx.strokeRect(badgeX, badgeY - 35, bWidth + 30, 50);

        ctx.fillStyle = textColor;
        ctx.fillText(bText, badgeX + 15, badgeY);
        badgeX += bWidth + 60;
      });

      // BOTTOM CONTACTS SEGMENT
      const contactY = height - 160;
      ctx.font = '900 24px "Inter", sans-serif';
      ctx.fillStyle = accentColor;
      ctx.fillText("HUBUNGI / KIRIM SOAL:", 100, contactY - 50);

      ctx.font = 'black 48px "monospace", sans-serif';
      ctx.fillStyle = textColor;
      ctx.fillText(`📱 ${phoneNumber}`, 100, contactY + 15);
      ctx.fillText(`📱 ${phoneNumber2}`, 100, contactY + 75);

      ctx.font = 'bold 22px "Inter", sans-serif';
      ctx.fillStyle = isDark ? 'rgba(255, 255, 255, 0.5)' : 'rgba(0, 0, 0, 0.5)';
      ctx.fillText("GARANSI PASTI TERLINDUNG 100% AMANAH", 100, contactY + 125);

      // DRAW STATIC BEAUTIFUL QR CODE REPLICA
      const qrSize = 180;
      const qrX = width - qrSize - 100;
      const qrY = height - qrSize - 120;
      
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(qrX - 15, qrY - 15, qrSize + 30, qrSize + 55);
      ctx.strokeStyle = '#e2e8f0';
      ctx.strokeRect(qrX - 15, qrY - 15, qrSize + 30, qrSize + 55);

      ctx.fillStyle = '#0f172a';
      // Corners
      ctx.fillRect(qrX, qrY, 50, 50);
      ctx.fillStyle = '#ffffff'; ctx.fillRect(qrX + 10, qrY + 10, 30, 30);
      ctx.fillStyle = '#0f172a'; ctx.fillRect(qrX + 15, qrY + 15, 20, 20);

      ctx.fillRect(qrX + qrSize - 50, qrY, 50, 50);
      ctx.fillStyle = '#ffffff'; ctx.fillRect(qrX + qrSize - 40, qrY + 10, 30, 30);
      ctx.fillStyle = '#0f172a'; ctx.fillRect(qrX + qrSize - 35, qrY + 15, 20, 20);

      ctx.fillRect(qrX, qrY + qrSize - 50, 50, 50);
      ctx.fillStyle = '#ffffff'; ctx.fillRect(qrX + 10, qrY + qrSize - 40, 30, 30);
      ctx.fillStyle = '#0f172a'; ctx.fillRect(qrX + 15, qrY + qrSize - 35, 20, 20);

      ctx.fillStyle = '#334155';
      for (let rx = 1; rx < 10; rx++) {
        for (let ry = 1; ry < 10; ry++) {
          if ((rx < 4 && ry < 4) || (rx > 6 && ry < 4) || (rx < 4 && ry > 6)) continue;
          if (Math.random() > 0.4) {
            ctx.fillRect(qrX + rx * 18, qrY + ry * 18, 14, 14);
          }
        }
      }

      ctx.font = '900 16px "Inter", sans-serif';
      ctx.fillStyle = '#475569';
      ctx.textAlign = 'center';
      ctx.fillText("SCAN ME TO CHAT", qrX + qrSize / 2, qrY + qrSize + 22);
      ctx.textAlign = 'left';

      const resultDataUrl = canvas.toDataURL('image/png');
      const downloadLink = document.createElement('a');
      downloadLink.href = resultDataUrl;
      downloadLink.download = `${brandName.toLowerCase().replace(/\s+/g, '_')}_promo_poster.png`;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);

      showNotification("✅ Poster resolusi tinggi 1200x1600 berhasil diunduh!");
    } catch (err) {
      console.error("Error drawing canvas:", err);
      showNotification("❌ Oh tidak! Sistem rendering browser gagal menyimpan poster.");
    }
  };
  
  // Alert/Notifications
  const [notification, setNotification] = useState<string | null>(null);

  // Live Queues (Simulated community feed)
  const [queues, setQueues] = useState(ACTIVE_QUEUES);

  // Dynamic state for task categories
  const [categories, setCategories] = useState<TaskCategory[]>(TASK_CATEGORIES);

  // Store registered/logged-in users with persistent localStorage sync
  const [registeredUsers, setRegisteredUsers] = useState<{name: string, email: string, password?: string, date: string}[]>(() => {
    const saved = localStorage.getItem('beresin_registered_users');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (err) {
        console.error("Error parsing saved users database", err);
      }
    }
    return [
      { name: 'Andi Nugroho (UNY)', email: 'andi.nugroho@student.uny.ac.id', password: 'password123', date: '30 Mei 2026 15:10' },
      { name: 'Siti Rahmawati (UI)', email: 'siti.rahmawati@student.ui.ac.id', password: 'password123', date: '30 Mei 2026 15:24' },
      { name: 'Guest User', email: 'guest@student-jasa.com', password: 'password123', date: '30 Mei 2026 15:32' },
    ];
  });

  useEffect(() => {
    localStorage.setItem('beresin_registered_users', JSON.stringify(registeredUsers));
  }, [registeredUsers]);

  const handleRegisterUser = (name: string, email: string, password?: string) => {
    setRegisteredUsers(prev => {
      const alreadyExists = prev.some(u => u.email.toLowerCase() === email.toLowerCase());
      if (!alreadyExists) {
        const nowFormatted = new Date().toLocaleDateString('id-ID', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        });
        return [...prev, { name, email, password, date: nowFormatted }];
      }
      return prev;
    });
  };
  
  // Admin Overlay / Controls
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [isAdminTab, setIsAdminTab] = useState<'brand_prices' | 'manage_cats' | 'user_logs'>('brand_prices');
  
  // Category Add/Edit Form State
  const [catFormMode, setCatFormMode] = useState<'idle' | 'add' | 'edit'>('idle');
  const [editingCatId, setEditingCatId] = useState<string>('');
  const [catNameInput, setCatNameInput] = useState('');
  const [catDescInput, setCatDescInput] = useState('');
  const [catPriceInput, setCatPriceInput] = useState(15000);
  const [catUnitInput, setCatUnitInput] = useState('halaman');
  const [catIconInput, setCatIconInput] = useState('📝');
  const [catPopularInput, setCatPopularInput] = useState(false);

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

  // Admin dynamic actions
  const handleAddCategory = () => {
    if (!catNameInput.trim() || !catUnitInput.trim()) {
      showNotification("❌ Isian Nama Joki dan Satuan wajib diisi!");
      return;
    }
    const newId = catNameInput.toLowerCase().trim().replace(/[^a-z0-9]/g, '-');
    if (categories.some(c => c.id === newId)) {
      showNotification("❌ Kategori dengan nama ini sudah ada!");
      return;
    }
    const newCat: TaskCategory = {
      id: newId,
      name: catNameInput,
      description: catDescInput,
      pricePerUnit: catPriceInput,
      unit: catUnitInput,
      icon: catIconInput || '📝',
      popular: catPopularInput
    };
    setCategories([...categories, newCat]);
    setBasePrices(prev => ({ ...prev, [newId]: catPriceInput }));
    
    // reset
    setCatFormMode('idle');
    setCatNameInput('');
    setCatDescInput('');
    setCatPriceInput(15000);
    setCatUnitInput('halaman');
    setCatIconInput('📝');
    setCatPopularInput(false);
    showNotification("✨ Kategori tugas baru berhasil ditambahkan!");
  };

  const handleSaveEditCategory = () => {
    if (!catNameInput.trim() || !catUnitInput.trim()) {
      showNotification("❌ Isian Nama Joki dan Satuan wajib diisi!");
      return;
    }
    setCategories(prev => prev.map(c => {
      if (c.id === editingCatId) {
        return {
          ...c,
          name: catNameInput,
          description: catDescInput,
          pricePerUnit: catPriceInput,
          unit: catUnitInput,
          icon: catIconInput || '📝',
          popular: catPopularInput
        };
      }
      return c;
    }));
    setBasePrices(prev => ({ ...prev, [editingCatId]: catPriceInput }));
    
    // reset
    setCatFormMode('idle');
    setEditingCatId('');
    setCatNameInput('');
    setCatDescInput('');
    setCatPriceInput(15000);
    setCatUnitInput('halaman');
    setCatIconInput('📝');
    setCatPopularInput(false);
    showNotification("✨ Kategori tugas berhasil diperbarui!");
  };

  const handleDeleteCategory = (id: string) => {
    if (categories.length <= 1) {
      showNotification("❌ Minimal harus disisakan 1 kategori tugas!");
      return;
    }
    setCategories(prev => prev.filter(c => c.id !== id));
    if (selectedServices.includes(id)) {
      setSelectedServices(prev => prev.filter(s => s !== id));
    }
    if (calcCategory === id) {
      const rest = categories.filter(c => c.id !== id);
      if (rest.length > 0) {
        setCalcCategory(rest[0].id);
      }
    }
    showNotification("🗑️ Kategori tugas berhasil dihapus!");
  };

  // Dynamic calculations
  const currentTemplate = useMemo(() => {
    return POSTER_TEMPLATES.find(t => t.id === posterTemplate) || POSTER_TEMPLATES[0];
  }, [posterTemplate]);

  const calculatedEstimate = useMemo(() => {
    const categoryObj = categories.find(c => c.id === calcCategory);
    if (!categoryObj) return { min: 0, max: 0 };
    
    const baseRate = basePrices[calcCategory] !== undefined ? basePrices[calcCategory] : categoryObj.pricePerUnit;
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
  }, [calcCategory, calcEducation, calcDeadline, calcQty, basePrices, categories]);

  // Construct sharing text
  const shareTextText = useMemo(() => {
    const listServices = selectedServices
      .map(id => {
        const cat = categories.find(c => c.id === id);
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
  }, [posterTitle, posterSubtitle, selectedServices, selectedBadges, phoneNumber, phoneNumber2, categories]);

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
      const selectedCat = categories.find(c => c.id === calcCategory);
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
          onLoginSuccess={(role, name, email) => { 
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
          registeredUsers={registeredUsers}
          onRegisterUser={handleRegisterUser}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#070a13] text-slate-100 flex flex-col font-sans selection:bg-brand-500/20 relative overflow-x-hidden">
      
      {/* High-Tech Animated Blueprint and Circuit Packet Tracer */}
      <TechBackground />
      {/* Toast Notification Banner */}
      <AnimatePresence>
        {notification && (
          <motion.div 
            initial={{ opacity: 0, y: -50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-slate-900/90 border border-slate-800 text-white font-bold text-xs uppercase tracking-wider py-3.5 px-6 rounded-2xl shadow-xl flex items-center gap-3 backdrop-blur-md"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span>{notification}</span>
          </motion.div>
        )}
      </AnimatePresence>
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
      <header className="border-b border-white/[0.08] bg-slate-950/60 backdrop-blur-md sticky top-0 z-30 transition-all text-white">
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
                  className="font-black text-xl tracking-tight text-white bg-transparent border-b border-dashed border-white/20 focus:border-cyan-400 focus:outline-none max-w-[170px]" 
                  title="Klik untuk ubah Nama Brand Anda"
                />
                <span className="px-1.5 py-0.5 bg-cyan-500/10 text-cyan-400 text-[8px] font-black rounded uppercase tracking-wider border border-cyan-500/20">ACTIVE</span>
              </div>
              <input 
                type="text" 
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="text-[10px] font-bold text-slate-400 bg-transparent border-none p-0 focus:outline-none w-full"
                placeholder="Tagline jasa kamu"
              />
            </div>
          </div>

          {/* Quick Segment Controls */}
          <div className="flex items-center gap-1.5 bg-slate-900/60 border border-white/[0.06] p-1.5 rounded-2xl flex-wrap">
            <button
              onClick={() => setActiveSegment('customizer')}
              className={`px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeSegment === 'customizer' 
                  ? 'bg-slate-800 text-white shadow-sm shadow-blue-500/10 border border-white/5' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5 text-indigo-400" />
              Desain Poster
            </button>
            <button
              onClick={() => setActiveSegment('calculator')}
              className={`px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeSegment === 'calculator' 
                  ? 'bg-slate-800 text-white shadow-sm shadow-blue-500/10 border border-white/5' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Calculator className="w-3.5 h-3.5 text-cyan-400" />
              Kalkulator Harga
            </button>
            <button
              onClick={() => setActiveSegment('reviews')}
              className={`px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeSegment === 'reviews' 
                  ? 'bg-slate-800 text-white shadow-sm shadow-blue-500/10 border border-white/5' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400/45" />
              Testimoni S1
            </button>
            <button
              onClick={() => setActiveSegment('about')}
              className={`px-3 sm:px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                activeSegment === 'about' 
                  ? 'bg-slate-800 text-white shadow-sm shadow-blue-500/10 border border-white/5' 
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Info className="w-3.5 h-3.5 text-blue-400" />
              Deskripsi Projek
            </button>
          </div>

          {/* Direct CTA action */}
          <div className="flex items-center gap-3">
            {/* User Session Info */}
            <div className="hidden md:flex flex-col items-end text-right">
              <span className="text-[9px] font-black tracking-widest text-slate-500 uppercase">AKUN AKTIF</span>
              <span className="text-xs font-black text-slate-200 flex items-center gap-1">
                {userRole === 'admin' ? (
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse shrink-0 inline-block" />
                ) : (
                  <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse shrink-0 inline-block" />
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
              className="p-2.5 rounded-xl border bg-slate-900 border-white/[0.08] text-slate-400 hover:bg-slate-800 hover:text-white transition-all text-xs font-bold flex items-center gap-1.5"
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
                    ? 'bg-rose-950 border-rose-800 text-rose-300 shadow-[0_0_8px_rgba(244,63,94,0.2)]' 
                    : 'bg-slate-900 border-white/[0.08] text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
                title="Toggle Admin Mode - Ubah Harga Dasar"
              >
                <Settings className="w-4 h-4" />
              </button>
            )}

            <button
              onClick={() => handleOpenWhatsApp('direct')}
              className="bg-emerald-600 hover:bg-emerald-550 text-white font-extrabold text-xs uppercase tracking-wide px-5 py-2.5 rounded-xl flex items-center gap-2 shadow-lg shadow-emerald-500/10 cursor-pointer transition-all active:scale-[0.98]"
            >
              <MessageSquare className="w-4 h-4 shrink-0 fill-current" />
              Chat Admin
            </button>
          </div>

        </div>
      </header>

      {/* Live simulated ticker stream - extremely high visual quality */}
      <div className="bg-[#0b0f19]/90 backdrop-blur-md border-y border-white/[0.08] py-2.5 overflow-hidden text-slate-300 text-xs font-medium relative z-20">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-5 whitespace-nowrap overflow-x-auto custom-scrollbar">
          <span className="inline-flex items-center gap-1.5 font-bold text-cyan-400 text-[10px] uppercase tracking-wider bg-slate-900 px-2.5 py-1 rounded-md border border-white/[0.08] shrink-0">
            <Users className="w-3 h-3" /> Antrean Live
          </span>
          <div className="flex gap-8 divide-x divide-white/[0.08] text-slate-300">
            {queues.map((q, idx) => (
              <div key={idx} className="flex items-center gap-2 pl-6 first:pl-0 shrink-0">
                <span className="font-bold text-white">{q.name}</span>
                <span className="text-slate-400">({q.task})</span>
                <span className="text-cyan-300 font-bold bg-cyan-950/40 px-1.5 py-0.5 rounded text-[10px] border border-cyan-500/20">
                  {q.status}
                </span>
                <span className="text-slate-500 text-[10px]">{q.time}</span>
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
            {/* Header */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/5">
              <div className="flex items-center gap-2">
                <Settings className="w-5 h-5 text-rose-500" />
                <h2 className="font-black tracking-tight text-lg">Admin Customizer Dashboard</h2>
                <span className="bg-rose-500/10 text-rose-400 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase ml-2 tracking-wider border border-rose-500/20">Mode Admin Aktif</span>
              </div>
              <button 
                onClick={() => setIsAdminMode(false)}
                className="text-white/40 hover:text-white transition-colors cursor-pointer"
                title="Sembunyikan Panel Admin"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Admin Tabs */}
            <div className="flex flex-wrap gap-2 mb-6 p-1 bg-slate-850 rounded-2xl border border-slate-800">
              <button
                onClick={() => { setIsAdminTab('brand_prices'); setCatFormMode('idle'); }}
                className={`flex-1 py-2 px-3 text-xs font-bold rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  isAdminTab === 'brand_prices' ? 'bg-rose-600 text-white shadow-md shadow-rose-600/10' : 'text-white/60 hover:text-white/90'
                }`}
              >
                <Calculator className="w-3.5 h-3.5 animate-pulse" /> Atur Kontak & Harga Joki
              </button>
              <button
                onClick={() => { setIsAdminTab('manage_cats'); setCatFormMode('idle'); }}
                className={`flex-1 py-2 px-3 text-xs font-bold rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  isAdminTab === 'manage_cats' ? 'bg-rose-600 text-white shadow-md shadow-rose-600/10' : 'text-white/60 hover:text-white/90'
                }`}
              >
                <Layers className="w-3.5 h-3.5" /> Tambah / Edit Joki
              </button>
              <button
                onClick={() => { setIsAdminTab('user_logs'); setCatFormMode('idle'); }}
                className={`flex-1 py-2 px-3 text-xs font-bold rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  isAdminTab === 'user_logs' ? 'bg-rose-600 text-white shadow-md shadow-rose-600/10' : 'text-white/60 hover:text-white/90'
                }`}
              >
                <Users className="w-3.5 h-3.5" /> Sesi Pengguna ({registeredUsers.length})
              </button>
            </div>

            {/* TAB CONTENT: General Brands & Prices */}
            {isAdminTab === 'brand_prices' && (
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
                  <p className="text-[10px] font-black uppercase text-white/40 tracking-wider">Harga Utama per Satuan ($/unit)</p>
                  <div className="grid grid-cols-1 gap-3 max-h-52 overflow-y-auto custom-scrollbar pr-2">
                    {categories.map(cat => (
                      <div key={cat.id} className="flex items-center justify-between bg-slate-850 p-2.5 rounded-xl border border-slate-800">
                        <span className="text-xs text-white/80 font-bold truncate flex items-center gap-1.5 max-w-[50%]">
                          <span className="text-sm shrink-0">{cat.icon}</span> 
                          <span className="truncate">{cat.name}</span>
                        </span>
                        <div className="flex items-center bg-slate-800 rounded-lg border border-slate-700 px-2 max-w-[45%]">
                          <span className="text-white/45 text-[10px] font-bold">Rp</span>
                          <input 
                            type="number" 
                            value={basePrices[cat.id] !== undefined ? basePrices[cat.id] : cat.pricePerUnit} 
                            onChange={(e) => {
                              setBasePrices({ ...basePrices, [cat.id]: Number(e.target.value) });
                            }}
                            className="w-full bg-transparent border-none text-white text-xs font-black focus:outline-none p-1 focus:ring-0 text-right"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Direct Actions */}
                <div className="space-y-4">
                  <p className="text-[10px] font-black uppercase text-white/40 tracking-wider">Kontrol Cepat & Developer</p>
                  <div className="p-4 bg-slate-850 rounded-2xl border border-slate-800 space-y-3">
                    <p className="text-[11px] text-white/60 leading-relaxed">
                      Sistem panel ini mengizinkan Admin untuk merombak seluruh fungsionalitas portal BeresinTugas.AI tanpa perlu menyentuh baris kode program secara manual.
                    </p>
                    <button 
                      onClick={() => {
                        setPhoneNumber('0887-4375-73753');
                        setPhoneNumber2('085783252484');
                        setBrandName('BeresinTugas.AI');
                        setCategories(TASK_CATEGORIES);
                        setBasePrices(
                          TASK_CATEGORIES.reduce((acc, current) => {
                            acc[current.id] = current.pricePerUnit;
                            return acc;
                          }, {} as Record<string, number>)
                        );
                        showNotification("Pengaturan admin berhasil di-reset ke default!");
                      }}
                      className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer border border-white/5"
                    >
                      <RotateCcw className="w-3.5 h-3.5 text-rose-500" /> Reset Default Developer
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT: Kelola Joki (+ / -) */}
            {isAdminTab === 'manage_cats' && (
              <div className="space-y-6">
                {catFormMode === 'idle' ? (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center pb-2 border-b border-white/5">
                      <p className="text-xs font-black uppercase text-white/40 tracking-wider">Daftar Joki Aktif BeresinTugas.AI ({categories.length})</p>
                      <button
                        onClick={() => {
                          setCatFormMode('add');
                          setEditingCatId('');
                          setCatNameInput('');
                          setCatDescInput('');
                          setCatPriceInput(15000);
                          setCatUnitInput('halaman');
                          setCatIconInput('📝');
                          setCatPopularInput(false);
                        }}
                        className="py-1.5 px-3 bg-emerald-600 hover:bg-emerald-500 transition-colors text-white text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer shadow-sm shadow-emerald-600/10"
                      >
                        <Plus className="w-3.5 h-3.5" /> Tambah Kategori Joki Baru
                      </button>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-72 overflow-y-auto custom-scrollbar pr-1">
                      {categories.map(cat => (
                        <div key={cat.id} className="p-3 bg-slate-850 rounded-2xl border border-slate-800 hover:border-slate-700 transition-colors flex items-start gap-3">
                          <span className="text-2xl mt-1 shrink-0">{cat.icon}</span>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <h4 className="font-extrabold text-sm text-white truncate">{cat.name}</h4>
                              {cat.popular && (
                                <span className="text-[8px] font-black bg-rose-500 px-1.5 py-0.5 rounded-full uppercase scale-90 shrink-0">Hot</span>
                              )}
                            </div>
                            <p className="text-[10px] text-white/50 leading-tight mt-0.5 max-h-8 overflow-hidden line-clamp-2">{cat.description || 'Tidak ada spesifikasi tertulis.'}</p>
                            <p className="text-xs font-black text-rose-400 mt-2">Rp {(basePrices[cat.id] !== undefined ? basePrices[cat.id] : cat.pricePerUnit).toLocaleString('id-ID')} <span className="text-[10px] font-mono text-white/40">/{cat.unit}</span></p>
                            
                            <div className="flex items-center gap-2 mt-3 pt-2 border-t border-white/5">
                              <button
                                onClick={() => {
                                  setCatFormMode('edit');
                                  setEditingCatId(cat.id);
                                  setCatNameInput(cat.name);
                                  setCatDescInput(cat.description || '');
                                  setCatPriceInput(basePrices[cat.id] !== undefined ? basePrices[cat.id] : cat.pricePerUnit);
                                  setCatUnitInput(cat.unit);
                                  setCatIconInput(cat.icon);
                                  setCatPopularInput(!!cat.popular);
                                }}
                                className="text-[10px] font-black uppercase text-rose-400 hover:text-rose-300 transition-colors cursor-pointer bg-slate-800 hover:bg-slate-750 px-2 py-1 rounded-md"
                              >
                                Edit Parameter
                              </button>
                              <button
                                onClick={() => {
                                  if (confirm(`Apakah Anda yakin ingin menghapus kategori "${cat.name}"?`)) {
                                    handleDeleteCategory(cat.id);
                                  }
                                }}
                                className="text-xs font-bold text-rose-500 hover:text-rose-400 transition-colors ml-auto cursor-pointer bg-rose-500/10 p-1.5 rounded-md hover:bg-rose-500/20"
                                title="Hapus Joki"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  // Form block for add / edit
                  <div className="p-5 bg-slate-850 rounded-2xl border border-slate-800 space-y-4">
                    <p className="text-xs font-black uppercase text-rose-400 tracking-wider">
                      {catFormMode === 'add' ? '✨ Tambah Kategori Tugas Baru' : '📝 Edit Detail Kategori Joki'}
                    </p>

                    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
                      {/* Name */}
                      <div>
                        <label className="block text-xs text-white/60 font-bold mb-1">Nama Kategori Joki</label>
                        <input
                          type="text"
                          placeholder="Misal: Esai Pendek, Koding Lab"
                          value={catNameInput}
                          onChange={(e) => setCatNameInput(e.target.value)}
                          className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl py-2 px-3 text-xs font-bold focus:outline-none focus:border-rose-500"
                        />
                      </div>

                      {/* Icon */}
                      <div>
                        <label className="block text-xs text-white/60 font-bold mb-1">Emoji / Icon Representatif</label>
                        <select
                          value={catIconInput}
                          onChange={(e) => setCatIconInput(e.target.value)}
                          className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl py-22 px-3 text-xs font-bold focus:outline-none focus:border-rose-500"
                        >
                          <option value="📝">📝 (Tugas / Tulisan)</option>
                          <option value="💻">💻 (Koding / Komputer)</option>
                          <option value="📊">📊 (Regresi / Excel / Statistika)</option>
                          <option value="🧬">🧬 (Sains / Kedokteran / Lab)</option>
                          <option value="📖">📖 (Ulasan Buku / Jurnal)</option>
                          <option value="🗣️">🗣️ (Pidato / Sosio / Skenario)</option>
                          <option value="🎨">🎨 (Desain / Poster / Figma)</option>
                          <option value="📂">📂 (Laporan / Riset Kuliah)</option>
                        </select>
                      </div>

                      {/* price */}
                      <div>
                        <label className="block text-xs text-white/60 font-bold mb-1">Harga Dasar per Satuan (Rp)</label>
                        <input
                          type="number"
                          placeholder="Misal: 15000"
                          value={catPriceInput}
                          onChange={(e) => setCatPriceInput(Number(e.target.value))}
                          className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl py-2 px-3 text-xs font-bold focus:outline-none focus:border-rose-500"
                        />
                      </div>

                      {/* Unit */}
                      <div>
                        <label className="block text-xs text-white/60 font-bold mb-1">Nama Satuan Porsi</label>
                        <input
                          type="text"
                          placeholder="Misal: halaman, nomor, bab, file"
                          value={catUnitInput}
                          onChange={(e) => setCatUnitInput(e.target.value)}
                          className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl py-2 px-3 text-xs font-bold focus:outline-none focus:border-rose-500"
                        />
                      </div>

                      {/* Description */}
                      <div className="sm:col-span-2">
                        <label className="block text-xs text-white/60 font-bold mb-1">Deskripsi Singkat Fitur Jasa</label>
                        <input
                          type="text"
                          placeholder="Pengerjaan makalah lengkap dengan daftar pustaka dan sitasi rapi..."
                          value={catDescInput}
                          onChange={(e) => setCatDescInput(e.target.value)}
                          className="w-full bg-slate-800 border border-slate-700 text-white rounded-xl py-2 px-3 text-xs font-bold focus:outline-none focus:border-rose-500"
                        />
                      </div>

                      {/* Popular status */}
                      <div className="flex items-center gap-2 pt-2.5">
                        <input
                          type="checkbox"
                          id="popular_chk"
                          checked={catPopularInput}
                          onChange={(e) => setCatPopularInput(e.target.checked)}
                          className="w-4 h-4 text-rose-550 accent-rose-500 border-slate-700 bg-slate-800 focus:ring-0"
                        />
                        <label htmlFor="popular_chk" className="text-xs text-white/70 font-bold select-none cursor-pointer">Pasang Badge POPULER (Bintang)</label>
                      </div>
                    </div>

                    <div className="flex gap-2 pt-3">
                      <button
                        onClick={catFormMode === 'add' ? handleAddCategory : handleSaveEditCategory}
                        className="py-1.5 px-4 bg-emerald-600 hover:bg-emerald-500 transition-colors text-white text-xs font-black rounded-xl cursor-pointer"
                      >
                        {catFormMode === 'add' ? 'Tambahkan Kategori' : 'Simpan Pembaruan'}
                      </button>
                      <button
                        onClick={() => setCatFormMode('idle')}
                        className="py-1.5 px-3 bg-slate-800 hover:bg-slate-700 transition-colors text-white/70 text-xs font-bold rounded-xl cursor-pointer"
                      >
                        Batal
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB CONTENT: Pemantauan Pengguna (User Log) */}
            {isAdminTab === 'user_logs' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-white/5 bg-transparent">
                  <div>
                    <h3 className="text-sm font-extrabold text-white">Monitoring Akun Mahasiswa Registrasi</h3>
                    <p className="text-[10px] text-white/50 leading-relaxed mt-0.5 font-medium">Memantau secara langsung nama lengkap dan email mahasiswa yang mendaftar atau berhasil masuk.</p>
                  </div>
                  <button
                    onClick={() => {
                      setRegisteredUsers([
                        { name: 'Andi Nugroho (UNY)', email: 'andi.nugroho@student.uny.ac.id', date: '30 Mei 2026 15:10' },
                        { name: 'Siti Rahmawati (UI)', email: 'siti.rahmawati@student.ui.ac.id', date: '30 Mei 2026 15:24' },
                        { name: 'Guest User', email: 'guest@student-jasa.com', date: '30 Mei 2026 15:32' },
                      ]);
                      showNotification("Data log pendaftaran mahasiswa berhasil disegarkan!");
                    }}
                    className="text-xs bg-slate-800 hover:bg-slate-750 transition-colors py-1.5 px-3 border border-slate-700 text-white font-semibold rounded-xl cursor-pointer"
                  >
                    Refresh Logs
                  </button>
                </div>

                <div className="bg-slate-850 rounded-2xl border border-slate-800 overflow-hidden">
                  <div className="max-h-60 overflow-y-auto custom-scrollbar">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead className="bg-slate-900 sticky top-0 text-white/40 uppercase text-[9px] font-black tracking-wider">
                        <tr>
                          <th className="p-3">Status</th>
                          <th className="p-3">Nama Lengkap Mahasiswa</th>
                          <th className="p-3">Alamat Email</th>
                          <th className="p-3 text-right">Tanggal Masuk</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {registeredUsers.length === 0 ? (
                          <tr>
                            <td colSpan={4} className="p-8 text-center text-white/40 font-bold">
                              Tidak ada data log registrasi mahasiswa.
                            </td>
                          </tr>
                        ) : (
                          registeredUsers.map((usr, i) => (
                            <tr key={i} className="hover:bg-white/2 transition-colors">
                              <td className="p-3 whitespace-nowrap">
                                <span className="inline-flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[9px] font-bold px-2 py-0.5 rounded-full">
                                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                                  Sesi Aktif
                                </span>
                              </td>
                              <td className="p-3 font-extrabold text-white truncate max-w-[150px]">{usr.name}</td>
                              <td className="p-3 font-mono text-rose-300 truncate max-w-[200px] select-all">{usr.email}</td>
                              <td className="p-3 text-right font-mono text-white/50 text-[10px]">{usr.date}</td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </motion.section>
        )}

        {/* Dynamic Display based on active Segment Tab */}
        
        {/* VIEW 1: POSTER CUSTOMIZER (Our creative cornerstone!) */}
        {activeSegment === 'customizer' && (
          <div className="grid lg:grid-cols-12 gap-8 items-start">
            
            {/* LEFT COLUMN: Controls Area (Lg: 5cols) */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="bg-slate-900/60 backdrop-blur-md rounded-3xl p-6 border border-white/[0.08] shadow-md space-y-6 text-white">
                <div>
                  <span className="px-2.5 py-1 bg-cyan-500/10 text-cyan-400 text-[9px] font-black rounded uppercase tracking-wider border border-cyan-500/20">
                    Editor Visual Poster
                  </span>
                  <h2 className="text-2xl font-black text-white tracking-tight mt-1.5">Sesuaikan Poster Jasa Tugas</h2>
                  <p className="text-slate-400 text-xs mt-1">Ubah tampilan flyer, warna tema, teks, dan detail komoditas keahlianmu.</p>
                </div>

                {/* Template Themes Selection Row */}
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-400 flex items-center justify-between">
                    <span>Pilih Tema Visual</span>
                    <span className="text-cyan-400 lowercase font-bold text-[9px] bg-cyan-500/10 px-1.5 py-0.5 rounded border border-cyan-500/20">Tersedia 5 Gaya</span>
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
                            ? 'border-cyan-400 bg-cyan-950/20 text-cyan-200 ring-1 ring-cyan-500/20 shadow-[0_0_8px_rgba(34,211,238,0.15)]' 
                            : 'border-white/10 bg-slate-900/40 hover:bg-slate-800 text-slate-300'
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
                <div className="space-y-4 pt-4 border-t border-white/[0.08]">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5">Judul Utama Poster</label>
                    <textarea
                      value={posterTitle}
                      onChange={(e) => setPosterTitle(e.target.value.toUpperCase())}
                      rows={2}
                      className="w-full text-xs font-bold bg-[#131a2e]/60 border border-white/10 focus:border-indigo-500 focus:outline-none rounded-xl p-3 text-white placeholder-slate-500"
                      maxLength={120}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1.5">Subtitle / Deskripsi</label>
                    <textarea
                      value={posterSubtitle}
                      onChange={(e) => setPosterSubtitle(e.target.value)}
                      rows={3}
                      className="w-full text-xs font-medium bg-[#131a2e]/60 border border-white/10 focus:border-indigo-500 focus:outline-none rounded-xl p-3 text-slate-300 placeholder-slate-500"
                      maxLength={200}
                    />
                  </div>
                </div>

                {/* Supported Services checklist */}
                <div className="space-y-2.5 pt-4 border-t border-white/[0.08]">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">
                    Keahlian / Materi yang Ditawarkan di Poster
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {categories.map(cat => {
                      const isSelected = selectedServices.includes(cat.id);
                      return (
                        <button
                          key={cat.id}
                          onClick={() => toggleService(cat.id)}
                          className={`p-2 flex items-center gap-2 rounded-xl text-left border text-xs transition-colors ${
                            isSelected 
                              ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-200 font-bold' 
                              : 'bg-[#131a2e]/40 border-white/10 text-slate-400 hover:bg-slate-800'
                          }`}
                        >
                          <span className="text-sm">{cat.icon}</span>
                          <span className="truncate">{cat.name}</span>
                          {isSelected && <Check className="w-3 h-3 text-indigo-400 shrink-0 ml-auto" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Highlight badges customizer */}
                <div className="space-y-3 pt-4 border-t border-white/[0.08]">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">
                    Lencana Keunggulan Layanan
                  </label>
                  
                  {/* Current Active Badges List */}
                  <div className="flex flex-wrap gap-1.5">
                    {selectedBadges.map((badge, index) => (
                      <span 
                        key={index} 
                        className="inline-flex items-center gap-1 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-[10px] font-bold px-2 py-1 rounded-md"
                      >
                        {badge}
                        <button 
                          onClick={() => removeBadge(badge)}
                          className="text-indigo-400 hover:text-indigo-200 font-bold focus:outline-none ml-0.5"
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
                      className="flex-1 text-xs font-medium bg-[#131a2e]/60 border border-white/10 focus:border-indigo-500 outline-none rounded-xl px-3 py-2 text-white placeholder-slate-500"
                    />
                    <button 
                      onClick={addCustomBadge}
                      className="p-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl flex items-center justify-center border border-white/10 transition-colors shadow-sm"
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

            {/* RIGHT COLUMN: Real Poster Design Preview (Lg: 7cols) with Interactive 3D Canvas */}
            <div className="lg:col-span-7 flex flex-col items-center justify-center space-y-6 sticky top-28">
              
              <div className="text-center w-full max-w-sm flex items-center justify-between">
                <p className="text-slate-400 text-xs font-bold uppercase tracking-[0.2em] flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                  3D Workspace Preview
                </p>
                
                {/* 3D vs 2D Mode Toggle */}
                <button 
                  onClick={() => {
                    setIs3DMode(!is3DMode);
                    showNotification(is3DMode ? "🔌 Beralih ke Kertas Standar (2D)" : "🔌 Menghidupkan Engine Proyeksi 3D!");
                  }}
                  className={`px-3 py-1 text-[10px] font-black uppercase rounded-lg border transition-all cursor-pointer flex items-center gap-1.5 ${
                    is3DMode 
                      ? 'border-cyan-500/35 bg-cyan-500/10 text-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.15)] hover:bg-cyan-500/20'
                      : 'border-white/10 bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {is3DMode ? '📺 Mode 3D Aktif' : '📺 Mode 2D Aktif'}
                </button>
              </div>

              {/* 3D viewport control widgets, visible if 3D Mode is active */}
              {is3DMode && (
                <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl p-4 border border-white/[0.08] w-full max-w-sm space-y-3 shadow-md">
                  <div className="flex justify-between items-center text-[10px] uppercase font-bold text-slate-400">
                    <span className="flex items-center gap-1">
                      <Compass className="w-3.5 h-3.5 text-cyan-400 animate-spin" /> 
                      Orbit & Zoom (Drag Poster Untuk Memutar)
                    </span>
                    <button 
                      onClick={() => {
                        setPitch(12);
                        setYaw(-8);
                        setScale(0.95);
                        setIsAutoSpin(true);
                        showNotification("🔄 Posisi 3D berhasil direset!");
                      }}
                      className="text-cyan-450 text-cyan-400 hover:text-cyan-300 font-extrabold transition-colors cursor-pointer select-none"
                    >
                      Reset Vista
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-[10px]">
                    <div className="space-y-1">
                      <div className="flex justify-between text-slate-400">
                        <span>Horisontal (Yaw): {Math.round(yaw)}°</span>
                      </div>
                      <input 
                        type="range" 
                        min="-180" 
                        max="180" 
                        value={Math.round(yaw)} 
                        onChange={(e) => {
                          setYaw(parseFloat(e.target.value));
                          setIsAutoSpin(false);
                        }}
                        className="w-full accent-cyan-500 bg-white/5 rounded-lg h-1 cursor-pointer"
                      />
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-slate-400">
                        <span>Vertikal (Pitch): {Math.round(pitch)}°</span>
                      </div>
                      <input 
                        type="range" 
                        min="-45"  
                        max="45" 
                        value={Math.round(pitch)} 
                        onChange={(e) => {
                          setPitch(parseFloat(e.target.value));
                          setIsAutoSpin(false);
                        }}
                        className="w-full accent-cyan-500 bg-white/5 rounded-lg h-1 cursor-pointer"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[10px] pt-2 border-t border-white/5">
                    <label className="flex items-center gap-1.5 text-slate-350 text-slate-300 cursor-pointer select-none">
                      <input 
                        type="checkbox" 
                        checked={isAutoSpin} 
                        onChange={() => setIsAutoSpin(!isAutoSpin)}
                        className="accent-cyan-400"
                      />
                      Putar Otomatis
                    </label>

                    <div className="flex gap-1 items-center bg-white/5 px-2 py-0.5 rounded-lg border border-white/5">
                      <span className="text-slate-400 text-[9px] mr-1">Zoom:</span>
                      <button 
                        onClick={() => setScale(prev => Math.max(0.7, prev - 0.05))}
                        className="px-1 bg-white/5 rounded hover:bg-white/10 text-white font-black"
                      >
                        -
                      </button>
                      <button 
                        onClick={() => setScale(prev => Math.min(1.2, prev + 0.05))}
                        className="px-1 bg-white/5 rounded hover:bg-white/10 text-white font-black"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Core Cube status */}
                  <div className="pt-2 border-t border-white/5 flex items-center justify-between">
                    <div className="text-[9px] text-slate-400 leading-relaxed max-w-[200px]">
                      <span className="font-extrabold text-cyan-400">6 Pilar Layanan 3D:</span> Klik & geser kubus di samping untuk memantau integritas asisten tugas.
                    </div>
                    <Interactive3DCube />
                  </div>
                </div>
              )}

              {/* The Visual Master Poster layout inside relative card with selected Template */}
              <div className={is3DMode ? "perspective-2000 w-full max-w-sm flex justify-center py-4 preserve-3d" : "w-full max-w-sm flex justify-center"}>
                <motion.div 
                  key={posterTemplate}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  onPointerDown={is3DMode ? handle3DPointerDown : undefined}
                  onPointerMove={is3DMode ? handle3DPointerMove : undefined}
                  onPointerUp={is3DMode ? handle3DPointerUp : undefined}
                  onPointerLeave={is3DMode ? handle3DPointerUp : undefined}
                  onMouseEnter={() => setIsCardHovered(true)}
                  onMouseLeave={() => setIsCardHovered(false)}
                  className={`w-full max-w-sm rounded-[2rem] p-8 relative overflow-hidden flex flex-col justify-between aspect-[3/4.2] border border-white/10 ${
                    currentTemplate.bgClass
                  } ${
                    is3DMode 
                      ? 'preserve-3d shadow-3d-cyan cursor-grab active:cursor-grabbing select-none' 
                      : 'shadow-2xl'
                  }`}
                  style={is3DMode ? {
                    transform: `perspective(2000px) rotateX(${pitch}deg) rotateY(${yaw}deg) scale(${scale})`,
                    transformStyle: 'preserve-3d',
                    transition: isDragging3D ? 'none' : 'transform 180ms cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                  } : {}}
                >
                  {/* Floating visual elements inside 3D space */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 rounded-full blur-3xl -translate-y-16 translate-x-16 pointer-events-none" />
                  <div className="absolute bottom-0 left-0 w-36 h-36 bg-amber-500/10 rounded-full blur-3xl translate-y-20 -translate-x-12 pointer-events-none" />

                  {/* Poster Top Segment */}
                  <div 
                    className="space-y-6 relative z-10"
                    style={is3DMode ? { transform: 'translateZ(25px)', transformStyle: 'preserve-3d' } : {}}
                  >
                    
                    {/* Top Badge Brand Tag */}
                    <div className="flex justify-between items-center" style={is3DMode ? { transform: 'translateZ(10px)' } : {}}>
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 bg-cyan-600 rounded-lg flex items-center justify-center text-white font-black text-xs shadow-[0_0_10px_rgba(6,182,212,0.4)]">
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
                    <h3 
                      className={`text-2xl font-black tracking-tight leading-tight uppercase ${currentTemplate.textClass} ${
                        currentTemplate.fontFamily === 'font-mono' ? 'font-mono' : 'font-sans'
                      }`}
                      style={is3DMode ? { transform: 'translateZ(20px)' } : {}}
                    >
                      {posterTitle || 'BUTUH BANTUAN TUGAS KULIAH AMANAH?'}
                    </h3>

                    {/* Subtitle description */}
                    <p 
                      className={`text-xs leading-relaxed font-semibold opacity-85 ${currentTemplate.textClass}`}
                      style={is3DMode ? { transform: 'translateZ(15px)' } : {}}
                    >
                      {posterSubtitle || 'Solusi pengerjaan tugas terbaik, amanah, pengerjaan secepat kilat dikerjakan oleh tim asisten andalan universitas ternama.'}
                    </p>

                  </div>

                  {/* Selected Commodities/Services Listing on the poster */}
                  <div 
                    className="my-6 space-y-2.5 relative z-10 bg-black/30 backdrop-blur-md p-4 rounded-2xl border border-white/10"
                    style={is3DMode ? { transform: 'translateZ(35px)', transformStyle: 'preserve-3d' } : {}}
                  >
                    <p className={`text-[9px] font-black uppercase tracking-widest opacity-60 mb-1 ${currentTemplate.textClass}`} style={is3DMode ? { transform: 'translateZ(10px)' } : {}}>
                      Kategori Tugas yang Kami Garap:
                    </p>
                    
                    <div className="grid grid-cols-2 gap-2" style={is3DMode ? { transform: 'translateZ(15px)' } : {}}>
                      {selectedServices.map(id => {
                        const item = categories.find(c => c.id === id);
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
                  <div 
                    className="space-y-5 relative z-10 pt-4 border-t border-white/10"
                    style={is3DMode ? { transform: 'translateZ(30px)', transformStyle: 'preserve-3d' } : {}}
                  >
                    
                    {/* Selected dynamic quality labels */}
                    <div className="flex flex-wrap gap-1" style={is3DMode ? { transform: 'translateZ(10px)' } : {}}>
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
                    <div className="flex justify-between items-center gap-4" style={is3DMode ? { transform: 'translateZ(20px)', transformStyle: 'preserve-3d' } : {}}>
                      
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
                      <div 
                        className="bg-white p-1.5 rounded-xl shrink-0 shadow-lg border border-slate-200 relative group flex flex-col items-center"
                        style={is3DMode ? { transform: 'translateZ(30px)' } : {}}
                      >
                        <QrCode className="w-12 h-12 text-slate-900" />
                        <span className="text-[6px] font-bold text-slate-500 mt-1 leading-none uppercase">SCAN ME TO CHAT</span>
                      </div>

                    </div>

                  </div>

                </motion.div>
              </div>

              {/* Poster Instructions / Share options */}
              <div className="flex gap-2 max-w-sm w-full relative z-10">
                <button
                  onClick={handleDownloadPoster}
                  className="flex-1 py-3 bg-cyan-600 hover:bg-cyan-500 text-white font-black text-xs rounded-xl flex items-center justify-center gap-2 border border-cyan-550 shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all cursor-pointer hover:scale-[1.02] active:scale-95 text-center"
                >
                  <Download className="w-3.5 h-3.5 text-white animate-bounce" /> Unduh Poster (PNG HD)
                </button>
                
                <button
                  onClick={handleCopyText}
                  className="px-4 py-3 bg-cyan-600 hover:bg-cyan-700 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md"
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
              
              <div className="bg-slate-900/60 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-white/[0.08] shadow-sm space-y-8">
                
                <div>
                  <span className="px-2.5 py-1 bg-cyan-500/10 text-cyan-400 text-[9px] font-black rounded uppercase tracking-wider border border-cyan-500/20">
                    Asisten Kalkulator Otomatis
                  </span>
                  <h2 className="text-3xl font-black text-white tracking-tight mt-1.5">Hitung Estimasi Biaya Tugas</h2>
                  <p className="text-slate-400 text-xs mt-1">Dapatkan transparansi harga terpercaya di depan sesuai materi, jenjang, dan deadline pengerjaan.</p>
                </div>

                {/* 1. Category Selection Row */}
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-wider text-slate-400 flex justify-between">
                    <span>1. Pilih Kategori Layanan Tugas</span>
                    <span className="text-cyan-400 font-bold">Layanan Paling Relevan</span>
                  </label>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {categories.map(cat => {
                      const isSelected = calcCategory === cat.id;
                      return (
                        <button
                          key={cat.id}
                          onClick={() => setCalcCategory(cat.id)}
                          className={`p-4 rounded-2xl text-left border-2 transition-all relative ${
                            isSelected 
                              ? 'border-cyan-400 bg-cyan-950/20 shadow-sm ring-1 ring-cyan-400/20 shadow-cyan-400/5 text-cyan-200' 
                              : 'border-white/10 bg-slate-900/40 hover:bg-slate-800 text-slate-400'
                          }`}
                        >
                          {cat.popular && (
                            <span className="absolute -top-2 -right-1.5 bg-cyan-500 text-white text-[8px] font-black px-1.5 py-0.5 rounded-full uppercase tracking-wider border border-white/10 shadow-[0_0_8px_rgba(6,182,212,0.4)]">
                              POPULER
                            </span>
                          )}
                          <div className="flex gap-3 items-start">
                            <span className="text-2xl">{cat.icon}</span>
                            <div>
                              <p className="font-bold text-sm text-white leading-tight">{cat.name}</p>
                              <p className="text-[10px] text-slate-400 mt-1 leading-snug">{cat.description}</p>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 2. Educational & Deadline Rows inside grid */}
                <div className="grid sm:grid-cols-2 gap-6 pt-6 border-t border-white/[0.08]">
                  
                  {/* Educational level select */}
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">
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
                                ? 'bg-cyan-500/10 border-cyan-400 text-cyan-200 shadow-sm shadow-cyan-500/10' 
                                : 'bg-[#131a2e]/40 border-white/10 text-slate-300 hover:bg-slate-800'
                            }`}
                          >
                            <span>{level.name}</span>
                            <span className={`text-[10px] font-bold ${isSelected ? 'text-cyan-300' : 'text-slate-500'}`}>
                              Multiplier {level.scale}x
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Deadline selection urgency */}
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-wider text-slate-400 block">
                      3. Kecepatan / Urgensi Deadline
                    </label>
                    <div className="space-y-1.5">
                      {DEADLINES.map(dl => {
                        const isSelected = calcDeadline === dl.id;
                        return (
                          <button
                            key={dl.id}
                            onClick={() => setCalcDeadline(dl.id)}
                            className={`w-full p-3 rounded-xl border text-left text-xs font-bold transition-all flex items-center justify-between cursor-pointer ${
                              isSelected 
                                ? 'bg-[#18122b] border-[#5b3c99] text-indigo-200 shadow-sm' 
                                : 'bg-[#131a2e]/40 border-white/10 text-slate-300 hover:bg-slate-800'
                            }`}
                          >
                            <span className="flex items-center gap-1.5">
                              <span>{dl.icon}</span>
                              <span>{dl.name}</span>
                            </span>
                            <span className={`text-[10px] font-bold ${isSelected ? 'text-yellow-400' : 'text-slate-500'}`}>
                              Rate x{dl.scale}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                </div>

                {/* 3. Volume dynamic selector (Tactile + presets + visual glow) */}
                <div className="space-y-4 pt-6 border-t border-white/[0.08] bg-white/[0.02] p-4 rounded-3xl border border-white/5 shadow-inner">
                  <div className="flex justify-between items-center text-xs">
                    <div className="space-y-0.5">
                      <label className="text-[10px] font-black uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                        4. Volume / Jumlah Satuan Tugas
                      </label>
                      <p className="text-[9px] text-slate-500 font-sans">Sesuaikan lembar, bab, slide, atau nomor ujian Anda.</p>
                    </div>
                    <span className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-xl font-mono text-xs font-black text-white shrink-0 shadow-[0_0_15px_rgba(6,182,212,0.15)] select-none">
                      {calcQty} <span className="text-[9px] font-black uppercase text-cyan-400">{categories.find(c => c.id === calcCategory)?.unit || 'unit'}</span>
                    </span>
                  </div>
                  
                  {/* Plus & Minus Increments Row */}
                  <div className="flex items-center gap-4 justify-between bg-slate-950/60 p-2.5 rounded-2xl border border-white/5">
                    <button
                      type="button"
                      onClick={() => {
                        setCalcQty(prev => Math.max(1, prev - 1));
                        showNotification(`📉 Volume dikurangi`);
                      }}
                      className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-500/50 hover:bg-cyan-500/10 text-slate-300 hover:text-white transition-all text-xl font-extrabold flex items-center justify-center cursor-pointer select-none active:scale-95"
                    >
                      －
                    </button>

                    <div className="flex-1 px-2">
                       <input
                         type="range"
                         min={1}
                         max={25}
                         value={calcQty}
                         onChange={(e) => setCalcQty(Number(e.target.value))}
                         className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400 focus:outline-none"
                       />
                       <div className="flex justify-between text-[8px] font-mono text-slate-500 mt-1">
                         <span>Batas: 1</span>
                         <span>Maksimal: 25</span>
                       </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setCalcQty(prev => Math.min(25, prev + 1));
                        showNotification(`📈 Volume ditambah`);
                      }}
                      className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-500/50 hover:bg-cyan-500/10 text-slate-300 hover:text-white transition-all text-xl font-extrabold flex items-center justify-center cursor-pointer select-none active:scale-95"
                    >
                      ＋
                    </button>
                  </div>

                  {/* Quick Grid Taps */}
                  <div className="space-y-1.5">
                    <p className="text-[8px] font-extrabold uppercase tracking-widest text-slate-500">Pilih Cepat Volume Preset:</p>
                    <div className="flex flex-wrap gap-2">
                      {[1, 2, 3, 5, 10, 15, 20, 25].map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => {
                            setCalcQty(preset);
                            showNotification(`🚀 Volume diatur ke: ${preset} ${categories.find(c => c.id === calcCategory)?.unit || 'unit'}`);
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-black transition-all border flex-1 text-center min-w-[50px] cursor-pointer ${
                            calcQty === preset
                              ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-300 shadow-[0_0_8px_rgba(6,182,212,0.2)]'
                              : 'bg-white/[0.02] border-white/5 text-slate-400 hover:text-white hover:bg-white/5'
                          }`}
                        >
                          {preset}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* 4. Custom Task Description Text Area */}
                <div className="space-y-3 pt-4 border-t border-white/[0.08]">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">Nama Lengkap / Nama Alias</label>
                      <input 
                        type="text" 
                        placeholder="Contoh: Dika (S1 Bisnis)"
                        value={whatsappName}
                        onChange={(e) => setWhatsappName(e.target.value)}
                        className="w-full text-xs font-bold bg-[#131a2e]/60 border border-white/10 focus:border-cyan-400 focus:outline-none rounded-xl p-3 text-white placeholder-slate-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black uppercase tracking-wider text-slate-400 mb-1">Rincian Perintah / Detail Tugas (Optional)</label>
                      <input 
                        type="text" 
                        placeholder="Contoh: Gunakan framework Tailwind & React"
                        value={customOrderDetails}
                        onChange={(e) => setCustomOrderDetails(e.target.value)}
                        className="w-full text-xs font-bold bg-[#131a2e]/60 border border-white/10 focus:border-cyan-400 focus:outline-none rounded-xl p-3 text-white placeholder-slate-500"
                      />
                    </div>
                  </div>
                </div>

              </div>
              
            </div>

            {/* RIGHT COLUMN: Calculated checkout action & WhatsApp funnel (Lg: 5cols) with Interactive 3D Orbit */}
            <div className="lg:col-span-5 flex flex-col space-y-6 sticky top-28">
              
              <div className="text-center w-full flex items-center justify-between">
                <p className="text-slate-400 text-xs font-bold uppercase tracking-[0.2em] flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                  3D Receipt Preview
                </p>
                
                {/* 3D vs 2D Mode Toggle */}
                <button 
                  onClick={() => {
                    setIs3DMode(!is3DMode);
                    showNotification(is3DMode ? "🔌 Beralih ke Kertas Standar (2D)" : "🔌 Menghidupkan Engine Proyeksi 3D!");
                  }}
                  className={`px-3 py-1 text-[10px] font-black uppercase rounded-lg border transition-all cursor-pointer flex items-center gap-1.5 ${
                    is3DMode 
                      ? 'border-indigo-500/35 bg-indigo-500/10 text-indigo-300 shadow-[0_0_8px_rgba(99,102,241,0.15)] hover:bg-indigo-500/20'
                      : 'border-white/10 bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {is3DMode ? '📺 Mode 3D Aktif' : '📺 Mode 2D Aktif'}
                </button>
              </div>

              {/* 3D Viewport Controls (Mini HUD) for the ticket */}
              {is3DMode && (
                <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl p-4 border border-white/[0.08] w-full space-y-2 shadow-md text-xs">
                  <div className="flex justify-between items-center text-[10px] uppercase font-bold text-slate-400">
                    <span className="flex items-center gap-1">
                      <Compass className="w-3.5 h-3.5 text-indigo-400 animate-spin" /> 
                      Orbit & Zoom (Drag Kertas Estimasi)
                    </span>
                    <button 
                      onClick={() => {
                        setPitch(12);
                        setYaw(-8);
                        setScale(0.95);
                        setIsAutoSpin(true);
                        showNotification("🔄 Posisi 3D berhasil direset!");
                      }}
                      className="text-indigo-400 hover:text-indigo-300 font-extrabold transition-colors cursor-pointer select-none"
                    >
                      Reset Vista
                    </button>
                  </div>
                  <div className="flex items-center justify-between text-[10px] pt-1 select-none text-slate-400">
                    <span>Horisontal: {Math.round(yaw)}°</span>
                    <span>Vertikal: {Math.round(pitch)}°</span>
                    <label className="flex items-center gap-1.5 cursor-pointer text-slate-350 select-none">
                      <input 
                        type="checkbox" 
                        checked={isAutoSpin} 
                        onChange={() => setIsAutoSpin(!isAutoSpin)}
                        className="accent-indigo-400"
                      />
                      Putar
                    </label>
                  </div>
                </div>
              )}

              {/* Billing Receipt Card aligned 3D and responsive */}
              <div className={is3DMode ? "perspective-2000 w-full flex justify-center py-4 preserve-3d" : "w-full flex justify-center"}>
                <div 
                  onPointerDown={is3DMode ? handle3DPointerDown : undefined}
                  onPointerMove={is3DMode ? handle3DPointerMove : undefined}
                  onPointerUp={is3DMode ? handle3DPointerUp : undefined}
                  onPointerLeave={is3DMode ? handle3DPointerUp : undefined}
                  onMouseEnter={() => setIsCardHovered(true)}
                  onMouseLeave={() => setIsCardHovered(false)}
                  className={`w-full rounded-[2.5rem] bg-[#090d16] p-8 text-white relative overflow-hidden flex flex-col justify-between border border-white/10 ${
                    is3DMode 
                      ? 'preserve-3d shadow-3d-indigo cursor-grab active:cursor-grabbing select-none' 
                      : 'shadow-2xl'
                  }`}
                  style={is3DMode ? {
                    transform: `perspective(2000px) rotateX(${pitch}deg) rotateY(${yaw}deg) scale(${scale})`,
                    transformStyle: 'preserve-3d',
                    transition: isDragging3D ? 'none' : 'transform 180ms cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                  } : {}}
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
                  
                  <div className="space-y-6 relative z-10" style={is3DMode ? { transform: 'translateZ(25px)', transformStyle: 'preserve-3d' } : {}}>
                    <div className="flex justify-between items-center" style={is3DMode ? { transform: 'translateZ(10px)' } : {}}>
                      <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-cyan-400">⚡ Estimasi Harga AI</span>
                      <span className="text-[9px] font-black bg-brand-500/20 border border-brand-500/30 text-brand-300 px-2 py-0.5 rounded uppercase">
                        GARANSI AMANAN
                      </span>
                    </div>

                    <div className="space-y-1" style={is3DMode ? { transform: 'translateZ(20px)' } : {}}>
                      <p className="text-[10px] font-bold text-white/50 uppercase tracking-wider">Hasil Proyeksi Estimasi Biaya:</p>
                      <p className="text-3xl font-black tracking-tight text-white drop-shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                        Rp {calculatedEstimate.min.toLocaleString('id-ID')}
                        <span className="text-xs font-bold text-white/40 block mt-1">hingga</span>
                        Rp {calculatedEstimate.max.toLocaleString('id-ID')}
                      </p>
                    </div>

                    {/* Summary Checklist of current checkout selections */}
                    <div 
                      className="pt-4 border-t border-white/10 space-y-2 text-xs"
                      style={is3DMode ? { transform: 'translateZ(15px)' } : {}}
                    >
                      <div className="flex justify-between text-white/75">
                        <span className="text-white/45">Kategori:</span>
                        <span className="font-bold text-cyan-200">{categories.find(c => c.id === calcCategory)?.name}</span>
                      </div>
                      <div className="flex justify-between text-white/75">
                        <span className="text-white/45">Jenjang Pendidikan:</span>
                        <span className="font-bold text-indigo-200">{EDUCATION_LEVELS.find(e => e.id === calcEducation)?.name}</span>
                      </div>
                      <div className="flex justify-between text-white/75">
                        <span className="text-white/45">Deadline / Response:</span>
                        <span className="font-bold text-yellow-300">{DEADLINES.find(d => d.id === calcDeadline)?.name}</span>
                      </div>
                      <div className="flex justify-between text-white/75">
                        <span className="text-white/45">Volume Tugas:</span>
                        <span className="font-bold text-emerald-200">{calcQty} {categories.find(c => c.id === calcCategory)?.unit}</span>
                      </div>
                    </div>

                    <div 
                      className="bg-white/5 rounded-2xl p-4 border border-white/5 text-[11px] leading-relaxed text-slate-300"
                      style={is3DMode ? { transform: 'translateZ(10px)' } : {}}
                    >
                      <span className="font-bold text-amber-400">💡 Mengapa ini estimasi?</span> Harga final dapat bervariasi bergantung pada detail instruksi spesifik tugas kuliah Anda dari dosen. Tim admin kami akan memberikan konfirmasi penawaran fixed-rate dalam waktu 3 menit setelah Anda menekan tombol di bawah.
                    </div>

                  </div>

                  {/* Master WA order click trigger */}
                  <div 
                    className="mt-8 relative z-10 space-y-3"
                    style={is3DMode ? { transform: 'translateZ(30px)', transformStyle: 'preserve-3d' } : {}}
                  >
                    <button
                      onClick={() => handleOpenWhatsApp('calculated')}
                      className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 text-white font-black text-xs uppercase tracking-[0.2em] rounded-2xl flex items-center justify-center gap-2.5 transition-all shadow-xl shadow-emerald-500/20 cursor-pointer active:scale-95"
                    >
                      <Send className="w-4 h-4" /> Pesan via WhatsApp Sekarang
                    </button>
                    <p className="text-center text-[9px] text-white/40 uppercase tracking-widest">
                      Otomatis mengirimkan rincian parameter ke WhatsApp: {phoneNumber}
                    </p>
                  </div>

                </div>
              </div>

            </div>

              {/* Guarantees Summary */}
              <div className="bg-[#0c1e19]/80 border border-emerald-950/50 rounded-3xl p-5 text-slate-100 flex gap-3 text-xs backdrop-blur-md">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold leading-tight">Jaminan Perlindungan 100%</p>
                  <p className="text-emerald-400/80 leading-relaxed text-[11px] mt-0.5">Semua data tugas dan privasi dilindungi secara penuh hukum. Jika pengerjaan tugas melewati batas deadline atau tidak disetujui, dana Anda akan dikembalikan utuh tanpa potongan apapun.</p>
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
                <span className="px-2.5 py-1 bg-amber-500/10 text-amber-400 text-[10px] font-black rounded uppercase tracking-wider border border-amber-500/25">
                  🛡️ Komitmen 4 Pilar Utama
                </span>
                <h3 className="text-3xl font-black text-white tracking-tight mt-1">Kami Berikan Kepastian, Bukan Janji</h3>
                <p className="text-slate-400 text-sm">Prinsip kerja profesional yang dianut oleh seluruh jajaran asisten koder & penulis handal kami.</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {GUARANTEES.map((g, i) => (
                  <div key={i} className="bg-slate-900/60 backdrop-blur-md border border-white/[0.08] p-6 rounded-3xl shadow-sm space-y-3 hover:border-cyan-500/20 transition-colors">
                    <span className="text-3xl block">{g.icon}</span>
                    <h4 className="font-extrabold text-white leading-tight">{g.title}</h4>
                    <p className="text-slate-400 text-xs leading-relaxed">{g.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Simulated Reviews Cards */}
            <div className="pt-8 border-t border-white/[0.08]">
              
              <div className="grid lg:grid-cols-12 gap-8">
                
                {/* Left Column: Form to directly review & rate */}
                <div className="lg:col-span-4 bg-[#0a0f1d] rounded-3xl p-6 border border-white/10 space-y-4 shadow-xl h-fit">
                  <div className="space-y-1">
                    <h4 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2">
                      ✍️ Tulis Testimoni Baru
                    </h4>
                    <p className="text-[11px] text-slate-400">Bagikan pengalaman joki tugasmu bersama tim kami & bantu mahasiswa lain!</p>
                  </div>
                  
                  <form onSubmit={(e) => {
                    e.preventDefault();
                    if (!newReviewName.trim() || !newReviewText.trim()) {
                      showNotification("⚠️ Harap isi nama dan isi ulasan Anda terlebih dahulu!");
                      return;
                    }
                    const newRev = {
                      id: Date.now(),
                      name: newReviewName,
                      univ: newReviewUniv.trim() || 'Universitas Negeri',
                      task: newReviewTask.trim() || 'Tugas Kuliah',
                      review: newReviewText,
                      rating: newReviewRating
                    };
                    setReviewsList([newRev, ...reviewsList]);
                    showNotification("🎉 Testimoni Anda berhasil diposting di web secara instan!");
                    setNewReviewName('');
                    setNewReviewUniv('');
                    setNewReviewTask('Tugas Kuliah');
                    setNewReviewText('');
                    setNewReviewRating(5);
                  }} className="space-y-3">
                    
                    <div>
                      <label className="block text-[9px] font-black uppercase text-slate-400 mb-1">Nama / Alias</label>
                      <input 
                        type="text" 
                        required
                        placeholder="Contoh: Andi Wijaya" 
                        value={newReviewName}
                        onChange={(e) => setNewReviewName(e.target.value)}
                        className="w-full text-xs bg-white/[0.03] border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-cyan-400 placeholder:text-slate-600 font-bold"
                      />
                    </div>

                    <div>
                      <label className="block text-[9px] font-black uppercase text-slate-400 mb-1">Nama Kampus</label>
                      <input 
                        type="text" 
                        placeholder="Contoh: Universitas Brawijaya" 
                        value={newReviewUniv}
                        onChange={(e) => setNewReviewUniv(e.target.value)}
                        className="w-full text-xs bg-white/[0.03] border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-cyan-400 placeholder:text-slate-600 font-bold"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[9px] font-black uppercase text-slate-400 mb-1">Nama Matkul / Tugas</label>
                        <input 
                          type="text" 
                          placeholder="Contoh: UAS Python" 
                          value={newReviewTask}
                          onChange={(e) => setNewReviewTask(e.target.value)}
                          className="w-full text-xs bg-white/[0.03] border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-cyan-400 placeholder:text-slate-600 font-bold"
                        />
                      </div>

                      <div>
                        <label className="block text-[9px] font-black uppercase text-slate-400 mb-1">Bintang Rating</label>
                        <div className="flex items-center gap-1 bg-white/[0.03] border border-white/10 rounded-xl p-2.5 h-[42px] justify-between px-2">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setNewReviewRating(star)}
                              className="p-0.5 focus:outline-none cursor-pointer transition-all hover:scale-125"
                            >
                              <Star className={`w-3.5 h-3.5 ${star <= newReviewRating ? 'text-amber-400 fill-amber-400' : 'text-slate-700'}`} />
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[9px] font-black uppercase text-slate-400 mb-1">Ulasan Pengalaman</label>
                      <textarea 
                        required
                        rows={3}
                        placeholder="Ceritakan kepuasan pengerjaan tugas, kecepatan pengerjaan, atau revisi gratis..." 
                        value={newReviewText}
                        onChange={(e) => setNewReviewText(e.target.value)}
                        className="w-full text-xs bg-white/[0.03] border border-white/10 rounded-xl p-3 text-white focus:outline-none focus:border-cyan-400 resize-none placeholder:text-slate-600 font-semibold"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 bg-amber-500 hover:bg-amber-600 text-slate-950 text-[10px] font-black uppercase tracking-wider rounded-xl transition-all shadow-md cursor-pointer active:scale-95"
                    >
                      Kirim Testimoni Pengalaman ✨
                    </button>

                  </form>
                </div>

                {/* Right Columns: Review Cards List */}
                <div className="lg:col-span-8 space-y-6">
                  
                  <div className="flex items-center justify-between flex-wrap gap-4 border-b border-white/[0.05] pb-4">
                    <div>
                      <h3 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
                        <Star className="w-5 h-5 text-amber-400 fill-amber-400/40" />
                        Apa Kata Mereka? (Survey Kepuasan)
                      </h3>
                      <p className="text-slate-400 text-xs">Ulasan jujur mahasiswa yang menggunakan jasa bantu tugas terpercaya.</p>
                    </div>
                    <div className="bg-slate-900 px-3 py-1.5 rounded-xl border border-white/[0.08] flex items-center gap-2 text-xs font-bold text-slate-300 shadow-sm shrink-0">
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" /> {reviewsList.length} Ulasan Terverifikasi (4.98/5.0)
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 max-h-[520px] overflow-y-auto pr-2 custom-scrollbar">
                    {reviewsList.map((r: any) => (
                      <div key={r.id} className="bg-[#101524]/60 backdrop-blur-md border border-white/[0.08] rounded-2xl p-5 shadow-sm flex flex-col justify-between hover:border-cyan-500/20 transition-all">
                        <div className="space-y-2.5">
                          <div className="flex items-center gap-0.5">
                            {[...Array(r.rating)].map((_, i) => (
                              <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400 shrink-0" />
                            ))}
                            {[...Array(Math.max(0, 5 - r.rating))].map((_, i) => (
                              <Star key={i} className="w-3.5 h-3.5 text-slate-705 text-slate-700 shrink-0" />
                            ))}
                          </div>
                          <p className="text-[11px] text-slate-350 text-slate-300 leading-relaxed italic">"{r.review}"</p>
                        </div>

                        <div className="flex justify-between items-center mt-5 pt-3 border-t border-white/[0.08]">
                          <div>
                            <p className="font-extrabold text-[11px] text-white leading-tight">{r.name}</p>
                            <p className="text-[9px] font-bold text-slate-500 mt-0.5">{r.univ}</p>
                          </div>
                          <span className="px-2 py-0.5 bg-slate-900 border border-white/10 text-slate-300 font-mono text-[8px] font-semibold rounded">
                            {r.task}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                </div>

              </div>

            </div>

          </div>
        )}

        {/* VIEW 4: COMPREHENSIVE PROJECT DESCRIPTION (Deskripsi Projek) */}
        {activeSegment === 'about' && (
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-12"
          >
            {/* Header Deskripsi */}
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-black rounded-full uppercase tracking-wider border border-indigo-200">
                📖 Spesifikasi & Dokumentasi Sistem
              </span>
              <h3 className="text-3xl font-black text-slate-900 tracking-tight">
                Deskripsi Lengkap Projek {brandName}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                Platform manajemen promo, media promosi poster kustom interaktif, dan simulator kalkulator harga real-time berbasis rincian parameter terintegrasi WhatsApp.
              </p>
            </div>

            {/* Grid Bento Kunci Deskripsi */}
            <div className="grid md:grid-cols-3 gap-6">
              
              {/* Card 1: Pengenalan Layanan */}
              <div className="bg-slate-900/60 backdrop-blur-md border border-white/[0.08] p-6 sm:p-8 rounded-3xl shadow-sm space-y-4 hover:border-cyan-500/10 transition-all flex flex-col justify-between text-white">
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <h4 className="font-extrabold text-white text-lg">Konsep Utama & Branding</h4>
                  <p className="text-slate-400 text-xs leading-relaxed">
                    Aplikasi ini dirancang khusus untuk mempermudah operasional jasa joki atau bantuan tugas kuliah akademis secara dinamis dan transparan. Pengguna utama adalah penyedia jasa (Admin) dan mahasiswa (User).
                  </p>
                </div>
                <div className="pt-4 border-t border-white/[0.08] text-[11px] font-black uppercase text-indigo-400 tracking-wider">
                  Brand: {brandName}
                </div>
              </div>

              {/* Card 2: Portal Autentikasi */}
              <div className="bg-slate-900/60 backdrop-blur-md border border-white/[0.08] p-6 sm:p-8 rounded-3xl shadow-sm space-y-4 hover:border-cyan-500/10 transition-all flex flex-col justify-between text-white">
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                    <Lock className="w-6 h-6" />
                  </div>
                  <h4 className="font-extrabold text-white text-lg">Keamanan & Peran (Role Gate)</h4>
                  <p className="text-slate-400 text-xs leading-relaxed">
                    Sistem dilengkapi laman <strong>Login Terenskripsi</strong> untuk memisahkan fitur operasional:
                  </p>
                  <ul className="text-slate-400 text-xs space-y-1.5 list-disc pl-4 leading-relaxed font-sans">
                    <li><strong>Portal Mahasiswa (User):</strong> Memungkinkan akses simulasi kalkulator, ulasan, & desain cetak poster secara personal.</li>
                    <li><strong>Panel Admin Joki (Admin):</strong> Akses terlindung kata sandi (user: <i>admin</i>, pass: <i>admin</i>) untuk menyesuaikan parameter harga dasar dan identitas brand.</li>
                  </ul>
                </div>
                <div className="pt-4 border-t border-white/[0.08] text-[11px] font-black uppercase text-cyan-400 tracking-wider">
                  Role Keamanan: Active Session
                </div>
              </div>

              {/* Card 3: Fitur Spesifik Laprak 10 Menit */}
              <div className="bg-slate-900/60 backdrop-blur-md border border-white/[0.08] p-6 sm:p-8 rounded-3xl shadow-sm space-y-4 hover:border-cyan-500/10 transition-all flex flex-col justify-between text-white">
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
                    <Clock className="w-6 h-6" />
                  </div>
                  <h4 className="font-extrabold text-white text-lg">Kecepatan Kilat & Harga</h4>
                  <p className="text-slate-400 text-xs leading-relaxed">
                    Mendukung pengerjaan super cepat <strong>hanya dalam 10 Menit</strong> untuk kategori tugas:
                  </p>
                  <div className="p-3 bg-rose-950/20 rounded-xl border border-rose-900/40 text-slate-300 text-xs">
                    <strong className="text-white block mb-0.5 font-extrabold">Laporan Praktikum (Laprak)</strong>
                    Khusus durasi 10 menit ini, estimasi harga diotomatisasi di kisaran <strong>Rp25.000 s/d Rp30.000</strong> per laporan guna menjamin prioritas penuh.
                  </div>
                </div>
                <div className="pt-4 border-t border-white/[0.08] text-[11px] font-black uppercase text-rose-400 tracking-wider font-sans">
                  Tipe Deadline: Ekspres (10-M)
                </div>
              </div>

            </div>

            {/* Alur Sistem & Deskripsi Detail */}
            <div className="bg-slate-900/60 backdrop-blur-md border border-white/[0.08] rounded-3xl p-6 sm:p-10 shadow-sm space-y-8">
              <div>
                <h4 className="text-xl font-extrabold text-white tracking-tight flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-indigo-400" />
                  Alur Operasional Jasa Joki BeresinTugas
                </h4>
                <p className="text-slate-400 text-xs mt-1.5">Proses mulus dari personalisasi, perhitungan, hingga redundansi admin ganda.</p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 divide-y md:divide-y-0 md:divide-x divide-white/[0.08]">
                
                {/* Bagian Kiri: Alur Pengguna */}
                <div className="space-y-6 pt-6 md:pt-0 text-white">
                  <h5 className="font-extrabold text-white text-md flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-cyan-450 shrink-0 bg-cyan-400" />
                    Bagi Mahasiswa (Pelanggan)
                  </h5>
                  
                  <div className="space-y-4">
                    <div className="flex gap-3">
                      <span className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center text-[10px] font-bold text-slate-300 shrink-0 mt-0.5">1</span>
                      <div>
                        <p className="text-xs font-extrabold text-white">Login Cepat</p>
                        <p className="text-slate-400 text-[11px] leading-relaxed mt-0.5">Mengisi nama untuk mengaktifkan sesi yang disesuaikan dalam poster & chat rujukan.</p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <span className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center text-[10px] font-bold text-slate-300 shrink-0 mt-0.5">2</span>
                      <div>
                        <p className="text-xs font-extrabold text-white">Pengecekan Harga & Tenggat 10m</p>
                        <p className="text-slate-400 text-[11px] leading-relaxed mt-0.5">Menggunakan kalkulator untuk simulasi biaya tugas praktikum atau joki coding bergaransi.</p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <span className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center text-[10px] font-bold text-slate-300 shrink-0 mt-0.5">3</span>
                      <div>
                        <p className="text-xs font-extrabold text-white">Dwi WhatsApp Admin Selector</p>
                        <p className="text-slate-400 text-[11px] leading-relaxed mt-0.5 font-sans">Sistem secara otomatis menyediakan tombol hubungi. Ketika ditekan, muncul popup pemilihan Admin 1 (Utama) atau Admin 2 (Cadangan) agar redundansi pelayan berjalan sempurna tanpa delay.</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bagian Kanan: Alur Admin */}
                <div className="space-y-6 pt-6 md:pt-0 md:pl-8 text-white">
                  <h5 className="font-extrabold text-white text-md flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0" />
                    Bagi Pengelola (Administrator)
                  </h5>
                  
                  <div className="space-y-4">
                    <div className="flex gap-3">
                      <span className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center text-[10px] font-bold text-slate-300 shrink-0 mt-0.5">1</span>
                      <div>
                        <p className="text-xs font-extrabold text-white">Masuk Mode Otomasi</p>
                        <p className="text-slate-400 text-[11px] leading-relaxed mt-0.5">Login di panel admin lalu menekan tombol roda gigi setelan dinamis di pojok kanan atas layaknya super-user.</p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <span className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center text-[10px] font-bold text-slate-300 shrink-0 mt-0.5">2</span>
                      <div>
                        <p className="text-xs font-extrabold text-white">Ubah Tarif Dasar & Nomor</p>
                        <p className="text-slate-400 text-[11px] leading-relaxed mt-0.5">Mengubah nomor admin pertama atau kedua secara dinamis, serta mengeset harga dasar joki per unit secara langsung.</p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <span className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center text-[10px] font-bold text-slate-300 shrink-0 mt-0.5">3</span>
                      <div>
                        <p className="text-xs font-extrabold text-white">Unduh & Bagikan Poster Promosi</p>
                        <p className="text-slate-400 text-[11px] leading-relaxed mt-0.5">Meng-export poster promosi yang dibuat secara instan ke jejaring media sosial untuk menarik pelanggan baru.</p>
                      </div>
                    </div>
                  </div>
                </div>

              </div>

            </div>

            {/* Spesifikasi Teknis */}
            <div className="p-6 bg-slate-950 text-white rounded-3xl border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-1.5 text-center md:text-left">
                <p className="text-xs font-black text-blue-400 uppercase tracking-widest">Spesifikasi Teknologi</p>
                <p className="text-sm text-slate-300">
                  Dibangun menggunakan <strong>React 18</strong>, <strong>TypeScript</strong> premium type safety, <strong>Motion</strong> untuk transisi, dan <strong>Tailwind CSS</strong> modern. Sesi terisolasi aman dengan gateway otentikasi.
                </p>
              </div>
              <div className="shrink-0 flex items-center gap-1.5 py-1.5 px-3 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono select-none">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> PRODUCTION-READY BUILD
              </div>
            </div>

          </motion.div>
        )}

      </main>

      {/* Trust & Benefits Footer Section */}
      <footer className="bg-[#040812]/40 backdrop-blur-md border-t border-white/[0.08] py-10 mt-16 relative z-10 text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="flex items-center justify-center gap-2">
            <div className="w-8 h-8 bg-cyan-600 rounded-xl flex items-center justify-center text-white font-black text-sm shadow-[0_0_12px_rgba(6,182,212,0.4)]">TB</div>
            <span className="font-black text-white tracking-tight text-md">
              {brandName}<span className="text-cyan-400">.AI</span>
            </span>
          </div>
          
          <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
            Aplikasi poster interaktif, visualisasi flyer sosmed, & asisten estimasi kalkulator harga pengerjaan tugas kuliah tercepat di Indonesia.
          </p>

          <div className="flex justify-center flex-wrap gap-4 text-[10px] font-black uppercase tracking-wider text-slate-300 max-w-xl mx-auto">
            <span className="hover:text-cyan-400 transition-colors">Bebas Plagiasi</span>
            <span>•</span>
            <span className="hover:text-cyan-400 transition-colors">Revisi Gratis</span>
            <span>•</span>
            <span className="hover:text-cyan-400 transition-colors">24/7 Admin Service</span>
            <span>•</span>
            <span className="hover:text-cyan-400 transition-colors">Turnitin Verified</span>
          </div>

          <div className="pt-6 border-t border-white/[0.08] text-[10px] text-slate-500">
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
              className="bg-[#0b0f1a] bg-opacity-95 backdrop-blur-xl rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl border border-white/10 text-white space-y-6"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-emerald-400 fill-emerald-400/20 animate-pulse" />
                    Pilih WhatsApp Admin
                  </h3>
                  <p className="text-slate-400 text-xs mt-1">Silakan hubungi salah satu admin kami yang sedang online untuk pelayanan instan.</p>
                </div>
                <button 
                  onClick={() => setShowAdminContactModal(false)}
                  className="p-1 rounded-lg bg-white/5 border border-white/10 text-slate-400 hover:text-white transition-colors"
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
                  className="w-full p-4 rounded-2xl border border-white/10 hover:border-emerald-500/40 bg-white/[0.02] hover:bg-emerald-500/10 text-left transition-all flex items-center justify-between group"
                >
                  <div className="flex gap-3 items-center">
                    <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold shrink-0">
                      A1
                    </div>
                    <div>
                      <p className="font-extrabold text-sm text-white">Admin Utama (Fast Response)</p>
                      <p className="text-xs text-slate-400 font-mono mt-0.5">{phoneNumber}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-black bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/20 uppercase tracking-wider group-hover:scale-105 transition-transform flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Online
                  </span>
                </button>

                {/* Admin 2 Option Card */}
                <button
                  onClick={() => {
                    setShowAdminContactModal(false);
                    handleOpenWhatsApp(contactModalType, 2);
                  }}
                  className="w-full p-4 rounded-2xl border border-white/10 hover:border-cyan-500/40 bg-white/[0.02] hover:bg-cyan-500/10 text-left transition-all flex items-center justify-between group"
                >
                  <div className="flex gap-3 items-center">
                    <div className="w-10 h-10 rounded-full bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 font-bold shrink-0">
                      A2
                    </div>
                    <div>
                      <p className="font-extrabold text-sm text-white">Admin Cadangan (24/7 SIAP)</p>
                      <p className="text-xs text-slate-400 font-mono mt-0.5">{phoneNumber2}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-black bg-cyan-500/10 text-cyan-400 px-2 py-0.5 rounded-full border border-cyan-500/20 uppercase tracking-wider group-hover:scale-105 transition-transform flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Online
                  </span>
                </button>
              </div>

              <div className="text-[10px] text-slate-500 text-center leading-relaxed">
                Kedua nomor aktif dan siap memproses penawaran harga joki Anda dengan garansi 100% amanah & tepercaya.
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
