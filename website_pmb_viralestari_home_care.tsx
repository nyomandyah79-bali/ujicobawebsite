import React, { useState, useEffect } from 'react';
import { 
  Heart, 
  Shield, 
  Clock, 
  Home, 
  Phone, 
  Calendar, 
  MapPin, 
  CheckCircle, 
  User, 
  Award, 
  ChevronDown, 
  Menu, 
  X, 
  DollarSign, 
  Activity, 
  Check, 
  MessageCircle,
  HelpCircle,
  Share2,
  Copy,
  Info
} from 'lucide-react';

// Pricing Data from the Brochure
const pricingData = {
  harian: {
    '6 jam': { price: 250000, label: 'Rp 250.000 / Hari' },
    '12 jam': { price: 375000, label: 'Rp 375.000 / Hari' },
    '24 jam': { price: 625000, label: 'Rp 625.000 / Hari' }
  },
  mingguan: {
    '6 jam': { price: 1650000, label: 'Rp 1.650.000 / Minggu' },
    '12 jam': { price: 2525000, label: 'Rp 2.525.000 / Minggu' },
    '24 jam': { price: 4275000, label: 'Rp 4.275.000 / Minggu' }
  },
  bulanan: {
    '6 jam': { price: 6300000, label: 'Rp 6.300.000 / Bulan' },
    '12 jam': { price: 9800000, label: 'Rp 9.800.000 / Bulan' },
    '24 jam': { price: 16800000, label: 'Rp 16.800.000 / Bulan' }
  }
};

const servicesList = [
  {
    id: 'bayi-ibu',
    title: 'Perawatan Bayi & Ibu',
    desc: 'Layanan holistik pasca melahirkan, memandikan bayi baru lahir, pijat bayi sehat, edukasi laktasi, dan pemantauan kesehatan ibu nifas.',
    icon: '👶'
  },
  {
    id: 'lansia',
    title: 'Perawatan Lansia (Geriatri)',
    desc: 'Pendampingan aktivitas harian lansia dengan penuh kasih sayang, pengaturan nutrisi, stimulasi kognitif, serta menjaga kenyamanan emosional lansia.',
    icon: '🧓'
  },
  {
    id: 'kronis',
    title: 'Perawatan Pasien Kronis',
    desc: 'Perawatan berkelanjutan bagi pasien dengan penyakit jangka panjang seperti diabetes, pasca-stroke, jantung, dengan pemantauan ketat.',
    icon: '❤️'
  },
  {
    id: 'medis',
    title: 'Perawatan Medis',
    desc: 'Tindakan keperawatan profesional seperti perawatan luka pasca operasi, perawatan luka diabetes, kateterisasi, dan manajemen terapi obat.',
    icon: '🩺'
  },
  {
    id: 'kesehatan-rutin',
    title: 'Pemeriksaan Kesehatan Rutin',
    desc: 'Skrining kesehatan berkala di rumah Anda, termasuk pemeriksaan tekanan darah, gula darah sewaktu, kolesterol, dan asam urat.',
    icon: '📊'
  },
  {
    id: 'iv-therapy',
    title: 'Pemasangan IV Home Care',
    desc: 'Pemberian terapi cairan infus dan obat injeksi di rumah sesuai instruksi dan pengawasan dokter penanggung jawab.',
    icon: '💧'
  }
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  
  // Interactive Calculator State
  const [calcDuration, setCalcDuration] = useState('6 jam');
  const [calcPackage, setCalcPackage] = useState('harian');
  
  // Booking Form State
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'Perawatan Lansia (Geriatri)',
    duration: '12 Jam',
    packageType: 'Harian',
    address: '',
    date: '',
    notes: ''
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [faqOpen, setFaqOpen] = useState({});

  // Super simple & clean shortlink customized for Indonesian users
  const [customHostUrl, setCustomHostUrl] = useState("https://s.id/PMBViralestari");
  const [isEditingUrl, setIsEditingUrl] = useState(false);
  
  const shareMessage = `Halo! Butuh layanan Home Care profesional & tepercaya di Bali? \n\nSaya merekomendasikan *PMB VIRALESTARI* (Bidan Ida Ayu Viralestari, S.Keb., Bd.). Melayani asuhan bayi, lansia, pasien pasca-stroke, hingga tindakan medis langsung di rumah.\n\nCek daftar layanan & hitung biaya transparan di sini: ${customHostUrl}`;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const calculateSavings = () => {
    const dailyPrice = pricingData.harian[calcDuration].price;
    const selectedPrice = pricingData[calcPackage][calcDuration].price;
    
    if (calcPackage === 'mingguan') {
      const fullDailyCost = dailyPrice * 7;
      const savings = fullDailyCost - selectedPrice;
      return savings > 0 ? savings : 0;
    } else if (calcPackage === 'bulanan') {
      const fullDailyCost = dailyPrice * 30;
      const savings = fullDailyCost - selectedPrice;
      return savings > 0 ? savings : 0;
    }
    return 0;
  };

  const triggerWhatsApp = (e) => {
    e.preventDefault();
    const phoneNumber = '6281246998696'; // Ida Ayu Viralestari, S.Keb., Bd.
    
    const message = `Halo PMB Viralestari,\n\nSaya ingin berkonsultasi mengenai Layanan Home Care:\n` +
      `- Nama: ${formData.name}\n` +
      `- No. HP: ${formData.phone}\n` +
      `- Layanan: ${formData.service}\n` +
      `- Durasi: ${formData.duration} (${formData.packageType})\n` +
      `- Lokasi (Bali): ${formData.address}\n` +
      `- Rencana Mulai: ${formData.date}\n` +
      `- Catatan Tambahan: ${formData.notes || '-'}\n\n` +
      `Mohon info ketersediaan perawat/bidan dan tata cara reservasi. Terima kasih.`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    // Open in new tab
    window.open(whatsappUrl, '_blank');
    setIsSubmitted(true);
  };

  const triggerDirectCalcWhatsApp = () => {
    const phoneNumber = '6281246998696';
    const priceText = formatRupiah(pricingData[calcPackage][calcDuration].price);
    const message = `Halo PMB Viralestari,\n\nSaya tertarik untuk memesan paket home care berikut:\n` +
      `- Durasi: ${calcDuration}\n` +
      `- Paket Layanan: ${calcPackage.toUpperCase()}\n` +
      `- Estimasi Tarif: ${priceText}\n\n` +
      `Mohon informasi lebih lanjut mengenai cara pemesanan dan jadwal perawat yang tersedia di wilayah Bali. Terima kasih!`;
    
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
  };

  const formatRupiah = (num) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(num);
  };

  const toggleFaq = (index) => {
    setFaqOpen(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  // Safe clipboard copy mechanism for iframe
  const handleCopyText = () => {
    const textArea = document.createElement("textarea");
    textArea.value = shareMessage;
    textArea.style.top = "0";
    textArea.style.left = "0";
    textArea.style.position = "fixed";
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
      document.execCommand('copy');
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch (err) {
      console.error('Gagal menyalin teks', err);
    }
    document.body.removeChild(textArea);
  };

  const handleShareWhatsApp = () => {
    const encodedText = encodeURIComponent(shareMessage);
    window.open(`https://wa.me/?text=${encodedText}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased selection:bg-[#58226b]/20 selection:text-[#58226b]">
      
      {/* Top Notification Bar */}
      <div className="bg-[#58226b] text-white text-xs sm:text-sm py-2 px-4 text-center font-medium flex flex-wrap justify-center items-center gap-x-6 gap-y-1">
        <span className="flex items-center gap-1.5">
          <MapPin size={14} className="text-pink-300" /> Layanan Profesional di Seluruh Bali
        </span>
        <span className="hidden md:inline">|</span>
        <span className="flex items-center gap-1.5">
          <Shield size={14} className="text-pink-300" /> Terpercaya, Aman & Berlisensi Resmi
        </span>
      </div>

      {/* Modern Header / Navigation */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md shadow-sm border-b border-pink-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          
          {/* Logo Brand */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-full bg-pink-100 flex items-center justify-center border border-pink-200">
              {/* Lotus / Care Flower SVG */}
              <svg viewBox="0 0 24 24" className="w-8 h-8 text-[#58226b] fill-current" xmlns="http://www.w3.org/2000/svg">
                <path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4M12,18C8.69,18 6,15.31 6,12C6,10.15 6.85,8.5 8.2,7.4L9.8,8.8C8.7,9.6 8,10.7 8,12C8,14.2 9.8,16 12,16C14.2,16 16,14.2 16,12C16,10.7 15.3,9.6 14.2,8.8L15.8,7.4C17.15,8.5 18,10.15 18,12C18,15.31 15.31,18 12,18Z" />
              </svg>
            </div>
            <div>
              <span className="block font-bold text-lg tracking-tight text-[#58226b] leading-tight">PMB VIRALESTARI</span>
              <span className="block text-xs uppercase font-semibold text-amber-600 tracking-widest">Home Care Bali</span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 font-medium">
            <a href="#hero" className="text-slate-600 hover:text-[#58226b] transition-colors">Beranda</a>
            <a href="#keunggulan" className="text-slate-600 hover:text-[#58226b] transition-colors">Keunggulan</a>
            <a href="#layanan" className="text-slate-600 hover:text-[#58226b] transition-colors">Layanan Kami</a>
            <a href="#tarif" className="text-slate-600 hover:text-[#58226b] transition-colors">Tarif & Kalkulator</a>
            <a href="#faq" className="text-slate-600 hover:text-[#58226b] transition-colors">FAQ</a>
          </nav>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <button 
              onClick={() => setIsShareModalOpen(true)}
              className="p-2.5 text-slate-600 hover:text-[#58226b] hover:bg-pink-50 rounded-full transition-colors flex items-center gap-1.5 text-sm font-semibold"
              title="Bagikan Website"
            >
              <Share2 size={18} />
              <span className="hidden xl:inline">Bagikan</span>
            </button>
            <a 
              href="#hubungi" 
              className="px-5 py-2.5 bg-gradient-to-r from-[#58226b] to-[#7f3499] text-white font-medium rounded-full hover:shadow-lg hover:shadow-purple-900/15 transform hover:-translate-y-0.5 transition-all text-sm flex items-center gap-2"
            >
              <MessageCircle size={18} /> Hubungi Sekarang
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="lg:hidden p-2 text-slate-700 hover:text-[#58226b] transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation Panel */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-pink-100 py-4 px-6 space-y-3 shadow-inner animate-fadeIn">
            <a 
              href="#hero" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-slate-700 font-medium hover:text-[#58226b]"
            >
              Beranda
            </a>
            <a 
              href="#keunggulan" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-slate-700 font-medium hover:text-[#58226b]"
            >
              Keunggulan
            </a>
            <a 
              href="#layanan" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-slate-700 font-medium hover:text-[#58226b]"
            >
              Layanan Kami
            </a>
            <a 
              href="#tarif" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-slate-700 font-medium hover:text-[#58226b]"
            >
              Tarif & Kalkulator
            </a>
            <a 
              href="#faq" 
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-slate-700 font-medium hover:text-[#58226b]"
            >
              FAQ
            </a>
            <button 
              onClick={() => { setMobileMenuOpen(false); setIsShareModalOpen(true); }}
              className="w-full text-left py-2 text-slate-700 font-medium hover:text-[#58226b] flex items-center gap-2"
            >
              <Share2 size={18} /> Bagikan Website
            </button>
            <div className="pt-4 border-t border-slate-100">
              <a 
                href="#hubungi" 
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center block py-3 bg-[#58226b] text-white rounded-xl font-bold"
              >
                Konsultasi WhatsApp
              </a>
            </div>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <section id="hero" className="relative bg-gradient-to-br from-white via-pink-50/40 to-purple-50/30 overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Column: Info Text */}
            <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
              
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-pink-100 text-[#58226b] font-semibold text-xs sm:text-sm tracking-wide shadow-sm border border-pink-200">
                <Heart size={14} className="fill-[#58226b]" /> Karena Mereka Sangat Berharga
              </div>
              
              {/* Title & Tagline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 leading-tight tracking-tight">
                Home <span className="text-[#58226b] relative">Care
                  <span className="absolute left-0 bottom-1 w-full h-2 bg-pink-200 -z-10 rounded-full"></span>
                </span>
                <span className="block text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-700 mt-3 sm:mt-4">
                  Perawatan Profesional & Kasih Sayang di Rumah Anda
                </span>
              </h1>

              {/* Subtext */}
              <p className="text-slate-600 text-base sm:text-lg lg:text-xl max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Kami hadir di seluruh Bali untuk memberikan perawatan kesehatan terbaik bagi orang tersayang Anda dengan nyaman, aman, dan penuh empati langsung dari kehangatan rumah sendiri.
              </p>

              {/* Call to Actions */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
                <a 
                  href="#hubungi" 
                  className="w-full sm:w-auto px-8 py-4 bg-[#58226b] hover:bg-[#481a57] text-white text-center font-bold rounded-2xl shadow-xl hover:shadow-purple-900/20 transform hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
                >
                  <Phone size={18} /> Hubungi Konsultasi
                </a>
                <a 
                  href="#tarif" 
                  className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-slate-50 text-slate-700 text-center font-bold rounded-2xl shadow-md border border-slate-200 transition-all flex items-center justify-center gap-2"
                >
                  <Activity size={18} className="text-[#58226b]" /> Lihat Hitung Biaya
                </a>
              </div>

              {/* Trusted Indicators */}
              <div className="pt-4 border-t border-slate-200 grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0 text-center">
                <div>
                  <span className="block text-2xl font-black text-[#58226b]">100%</span>
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Perawat Terlatih</span>
                </div>
                <div className="border-x border-slate-200">
                  <span className="block text-2xl font-black text-[#58226b]">Bali</span>
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Cakupan Wilayah</span>
                </div>
                <div>
                  <span className="block text-2xl font-black text-[#58226b]">24 Jam</span>
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Siap Siaga</span>
                </div>
              </div>

            </div>

            {/* Right Column: Visual Poster Highlight */}
            <div className="lg:col-span-5 relative flex justify-center">
              
              {/* Background Glow */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-pink-300 to-purple-400 rounded-full filter blur-3xl opacity-20 animate-pulse"></div>
              
              {/* Image Frame resembling Brochure Graphic with rich colors */}
              <div className="relative bg-white p-4 rounded-3xl shadow-2xl border border-pink-100 max-w-sm sm:max-w-md overflow-hidden transform hover:scale-[1.01] transition-transform">
                
                {/* Visual header */}
                <div className="relative h-64 sm:h-80 rounded-2xl overflow-hidden bg-purple-50 flex items-center justify-center">
                  {/* Styled SVG Illustrating Family & Caregiver */}
                  <svg viewBox="0 0 400 300" className="w-full h-full object-cover">
                    <defs>
                      <linearGradient id="purpleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#8a30ab" />
                        <stop offset="100%" stopColor="#58226b" />
                      </linearGradient>
                      <linearGradient id="warmGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#FFF0F5" />
                        <stop offset="100%" stopColor="#FCE7F3" />
                      </linearGradient>
                    </defs>
                    
                    {/* Background */}
                    <rect width="400" height="300" fill="url(#warmGrad)" />
                    <circle cx="200" cy="230" r="140" fill="#fbcfe8" opacity="0.4" />
                    
                    {/* Minimalistic Care Scene Vector Graphics */}
                    {/* Old Person representation */}
                    <circle cx="160" cy="140" r="28" fill="#FBBF24" />
                    <path d="M120,220 C120,170 200,170 200,220" fill="#D97706" />
                    
                    {/* Caregiver representation */}
                    <circle cx="240" cy="110" r="24" fill="#F472B6" />
                    <path d="M200,180 C200,140 280,140 280,180" fill="url(#purpleGrad)" />
                    
                    {/* Big Heart in background */}
                    <path d="M200,70 C190,50 160,50 160,75 C160,105 200,130 200,130 C200,130 240,105 240,75 C240,50 210,50 200,70 Z" fill="#EC4899" opacity="0.8" />
                  </svg>
                  
                  {/* Floating Mini Overlay Badge */}
                  <div className="absolute top-4 right-4 bg-[#58226b] text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-md">
                    <Check size={12} className="text-pink-300" /> Bali Melayani
                  </div>

                  {/* Floating Brand Badge */}
                  <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm border border-pink-200 px-3 py-2 rounded-xl shadow-md">
                    <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Bidan Penanggung Jawab</p>
                    <p className="text-xs font-bold text-slate-800">Ida Ayu Viralestari, S.Keb., Bd.</p>
                  </div>
                </div>

                {/* Card Content reflecting the real brochure text */}
                <div className="pt-6 pb-2 px-2 text-center">
                  <h3 className="text-xl font-bold text-[#58226b]">PMB Viralestari Home Care</h3>
                  <p className="text-sm text-slate-500 mt-1">"Kami bukan sekadar merawat, kami hadir dengan hati."</p>
                  
                  {/* Special Yellow Gold Badge inside poster */}
                  <div className="mt-5 inline-flex items-center gap-2 p-3 rounded-2xl bg-gradient-to-r from-amber-50 to-amber-100 border border-amber-300 text-amber-900 text-xs font-bold text-left">
                    <Award className="text-amber-600 flex-shrink-0" size={24} />
                    <div>
                      <p className="text-amber-800 font-extrabold uppercase tracking-wider text-[10px]">Komitmen Utama</p>
                      <p className="text-amber-950 font-bold">KEPUASAN KELUARGA ADALAH PRIORITAS KAMI</p>
                    </div>
                  </div>
                </div>

              </div>

            </div>

          </div>
        </div>
      </section>

      {/* WHY CHOOSE US / KEUNGGULAN SECTION */}
      <section id="keunggulan" className="py-20 bg-white border-y border-pink-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <p className="text-[#58226b] uppercase font-bold tracking-widest text-sm">Mengapa Memilih Kami?</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              Kenapa Pilih PMB Viralestari?
            </h2>
            <div className="h-1.5 w-24 bg-[#58226b] mx-auto rounded-full"></div>
            <p className="text-slate-600">
              Kami merancang pelayanan terbaik untuk menjamin kenyamanan fisik dan ketenangan emosional bagi pasien serta keluarga tercinta.
            </p>
          </div>

          {/* 4 Cards following the brochure columns */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            
            {/* Card 1: Tenaga Terlatih */}
            <div className="bg-slate-50 hover:bg-white hover:shadow-xl hover:shadow-[#58226b]/5 p-8 rounded-3xl border border-slate-100 transition-all duration-300 group hover:-translate-y-1">
              <div className="w-14 h-14 rounded-2xl bg-purple-100 text-[#58226b] flex items-center justify-center mb-6 group-hover:bg-[#58226b] group-hover:text-white transition-colors">
                <Shield size={28} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">TENAGA TERLATIH</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Perawat & caregiver berpengalaman, berlisensi kompeten, dan bersertifikat medis resmi.
              </p>
            </div>

            {/* Card 2: Layanan Penuh Empati */}
            <div className="bg-slate-50 hover:bg-white hover:shadow-xl hover:shadow-[#58226b]/5 p-8 rounded-3xl border border-slate-100 transition-all duration-300 group hover:-translate-y-1">
              <div className="w-14 h-14 rounded-2xl bg-pink-100 text-[#58226b] flex items-center justify-center mb-6 group-hover:bg-[#58226b] group-hover:text-white transition-colors">
                <Heart size={28} className="fill-current" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">LAYANAN PENUH EMPATI</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Mengutamakan kenyamanan, keamanan fisik, serta menjunjung tinggi martabat setiap pasien.
              </p>
            </div>

            {/* Card 3: Nyaman Di Rumah */}
            <div className="bg-slate-50 hover:bg-white hover:shadow-xl hover:shadow-[#58226b]/5 p-8 rounded-3xl border border-slate-100 transition-all duration-300 group hover:-translate-y-1">
              <div className="w-14 h-14 rounded-2xl bg-amber-100 text-[#58226b] flex items-center justify-center mb-6 group-hover:bg-[#58226b] group-hover:text-white transition-colors">
                <Home size={28} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">NYAMAN DI RUMAH</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Pasien mendapatkan perawatan intensif berkualitas tinggi tanpa perlu keluar dari kehangatan rumah.
              </p>
            </div>

            {/* Card 4: Fleksibel */}
            <div className="bg-slate-50 hover:bg-white hover:shadow-xl hover:shadow-[#58226b]/5 p-8 rounded-3xl border border-slate-100 transition-all duration-300 group hover:-translate-y-1">
              <div className="w-14 h-14 rounded-2xl bg-sky-100 text-[#58226b] flex items-center justify-center mb-6 group-hover:bg-[#58226b] group-hover:text-white transition-colors">
                <Clock size={28} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">FLEXIBEL</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Pilihan durasi layanan fleksibel mulai dari 6, 12, hingga 24 jam penuh yang sepenuhnya dapat disesuaikan dengan kebutuhan Anda.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* DETAILED SERVICES / LAYANAN KAMI */}
      <section id="layanan" className="py-20 bg-[#fbf8fd]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <p className="text-[#58226b] uppercase font-bold tracking-widest text-sm">Pelayanan Terbaik Kami</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              6 Layanan Utama Home Care
            </h2>
            <div className="h-1.5 w-24 bg-[#58226b] mx-auto rounded-full"></div>
            <p className="text-slate-600">
              Kami menghadirkan perawat ahli dengan lisensi kompeten untuk melayani berbagai kebutuhan perawatan khusus di rumah.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesList.map((service, index) => (
              <div 
                key={service.id} 
                className="bg-white rounded-3xl p-8 border border-purple-100 shadow-md hover:shadow-xl transition-all duration-300 relative overflow-hidden group flex flex-col justify-between"
              >
                {/* Background graphic effect */}
                <div className="absolute right-0 top-0 w-24 h-24 bg-purple-50 rounded-bl-full -z-0 group-hover:bg-[#58226b]/10 transition-colors"></div>
                
                <div className="relative z-10 space-y-5">
                  <div className="text-4xl w-14 h-14 rounded-2xl bg-purple-50 flex items-center justify-center">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">{service.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{service.desc}</p>
                </div>
                
                {/* Book Link inside Service card */}
                <div className="pt-6 mt-6 border-t border-slate-100 flex justify-between items-center relative z-10">
                  <span className="text-xs font-semibold uppercase text-slate-400 tracking-wider">Didukung Bidan & Perawat</span>
                  <a 
                    href="#hubungi" 
                    onClick={() => setFormData(prev => ({ ...prev, service: service.title }))}
                    className="text-sm font-bold text-[#58226b] hover:text-[#7f3499] flex items-center gap-1 transition-colors"
                  >
                    Pilih Layanan &rarr;
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Highlight Quote with beautiful illustration styling */}
          <div className="mt-16 bg-gradient-to-r from-[#58226b] to-[#7c3098] rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
            <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-white/5 rounded-full"></div>
            <div className="absolute -left-12 -top-12 w-64 h-64 bg-white/5 rounded-full"></div>
            <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
              <span className="text-5xl font-serif text-pink-300">“</span>
              <p className="text-xl sm:text-2xl font-semibold italic leading-relaxed text-pink-50">
                Kami bukan sekadar merawat, kami hadir dengan hati.
              </p>
              <div className="h-0.5 w-16 bg-pink-300 mx-auto rounded-full"></div>
              <p className="text-xs sm:text-sm tracking-widest uppercase font-bold text-pink-200">
                - PMB Viralestari Home Care Team
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* DYNAMIC TARIF & PRICING CALCULATOR SECTION */}
      <section id="tarif" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <p className="text-[#58226b] uppercase font-bold tracking-widest text-sm">Transparan & Terjangkau</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              Pilihan Durasi & Estimasi Tarif
            </h2>
            <div className="h-1.5 w-24 bg-[#58226b] mx-auto rounded-full"></div>
            <p className="text-slate-600">
              Sesuaikan dengan kebutuhan anggaran keluarga. Kami menyediakan paket harian mandiri, mingguan hemat, dan bulanan intensif.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Interactive Calculator (6, 12, 24 Jam) */}
            <div className="lg:col-span-7 bg-gradient-to-br from-[#fdfafd] to-[#fbf7fd] rounded-3xl p-6 sm:p-8 border border-pink-100 shadow-xl space-y-8">
              
              <div>
                <h3 className="text-xl font-bold text-[#58226b] flex items-center gap-2">
                  <Activity size={22} /> Kalkulator Biaya Home Care
                </h3>
                <p className="text-slate-500 text-xs sm:text-sm mt-1">
                  Pilih durasi dan jenis paket untuk melihat tarif resmi di brosur kami.
                </p>
              </div>

              {/* Step 1: Choose Duration */}
              <div className="space-y-3">
                <label className="block text-xs font-bold uppercase text-slate-500 tracking-wider">1. Pilih Durasi Kerja (Per Hari)</label>
                <div className="grid grid-cols-3 gap-3">
                  {['6 jam', '12 jam', '24 jam'].map((duration) => (
                    <button
                      key={duration}
                      type="button"
                      onClick={() => setCalcDuration(duration)}
                      className={`py-3 px-2 rounded-2xl text-xs sm:text-sm font-bold border transition-all text-center ${
                        calcDuration === duration 
                          ? 'bg-[#58226b] text-white border-[#58226b] shadow-md shadow-purple-900/10' 
                          : 'bg-white text-slate-600 border-slate-200 hover:border-[#58226b]/40'
                      }`}
                    >
                      {duration.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Choose Package Option */}
              <div className="space-y-3">
                <label className="block text-xs font-bold uppercase text-slate-500 tracking-wider">2. Pilih Jangka Waktu Paket</label>
                <div className="grid grid-cols-3 gap-3">
                  {['harian', 'mingguan', 'bulanan'].map((pkg) => (
                    <button
                      key={pkg}
                      type="button"
                      onClick={() => setCalcPackage(pkg)}
                      className={`py-3 px-2 rounded-2xl text-xs sm:text-sm font-bold border transition-all text-center ${
                        calcPackage === pkg 
                          ? 'bg-[#58226b] text-white border-[#58226b] shadow-md shadow-purple-900/10' 
                          : 'bg-white text-slate-600 border-slate-200 hover:border-[#58226b]/40'
                      }`}
                    >
                      {pkg.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              {/* Calculated Output Box */}
              <div className="bg-white rounded-2xl p-6 border border-pink-100 shadow-inner flex flex-col sm:flex-row justify-between items-center gap-6">
                <div className="space-y-1.5 text-center sm:text-left">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Total Estimasi Tarif</span>
                  <p className="text-3xl sm:text-4xl font-black text-[#58226b]">
                    {formatRupiah(pricingData[calcPackage][calcDuration].price)}
                  </p>
                  
                  {/* Saving Banner for non-daily packages */}
                  {calculateSavings() > 0 && (
                    <p className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full inline-block mt-2">
                      🎉 Anda menghemat {formatRupiah(calculateSavings())} dibanding tarif harian!
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={triggerDirectCalcWhatsApp}
                  className="w-full sm:w-auto px-6 py-4 bg-[#58226b] hover:bg-[#451954] text-white font-extrabold text-sm rounded-2xl shadow-lg transition-all flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <MessageCircle size={18} /> Pesan Sekarang
                </button>
              </div>

              {/* Direct share option inside calculator page */}
              <div className="bg-gradient-to-r from-pink-50 to-purple-50 p-4 rounded-2xl border border-pink-100 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
                <div className="flex items-center gap-2">
                  <span className="p-2 bg-pink-100 text-[#58226b] rounded-full">
                    <Share2 size={16} />
                  </span>
                  <div>
                    <p className="font-bold text-slate-800">Bantu Keluarga & Rekan Tersayang</p>
                    <p className="text-slate-500 font-medium">Bagikan info tarif Home Care PMB VIRALESTARI ini.</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsShareModalOpen(true)}
                  className="px-4 py-2 bg-white text-[#58226b] hover:bg-pink-50 font-bold border border-pink-200 rounded-xl shadow-sm transition-all text-xs"
                >
                  Bagikan Sekarang
                </button>
              </div>

              <div className="text-[11px] text-slate-400 leading-relaxed space-y-1">
                <p>* Tarif diatas sudah termasuk seluruh biaya perawatan profesional, transportasi, dan jaminan penempatan perawat.</p>
                <p>* Untuk tindakan khusus (seperti pemasangan kateter, perawatan luka berat, infus), harga di luar tarif harian dasar.</p>
              </div>

            </div>

            {/* Right Column: Pricing Tables directly corresponding to the Brochure */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Table Card */}
              <div className="bg-white rounded-3xl border border-slate-100 shadow-lg overflow-hidden">
                <div className="bg-[#58226b] text-white px-6 py-4">
                  <h4 className="font-bold text-sm uppercase tracking-wider">Tabel Tarif Resmi Brosur</h4>
                  <p className="text-xs text-pink-200">Simpan info harga paket mingguan & bulanan</p>
                </div>

                <div className="divide-y divide-slate-100">
                  
                  {/* Harian (extracted highlights) */}
                  <div className="p-4 sm:p-6 space-y-3">
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-purple-700 bg-purple-50 px-2.5 py-1 rounded-md">PAKET HARIAN</span>
                    <div className="grid grid-cols-3 gap-2 text-center">
                      <div className="bg-slate-50 p-2 rounded-xl">
                        <span className="block text-[10px] font-semibold text-slate-400">6 Jam</span>
                        <span className="block text-sm font-bold text-slate-800">Rp 250k</span>
                      </div>
                      <div className="bg-slate-50 p-2 rounded-xl">
                        <span className="block text-[10px] font-semibold text-slate-400">12 Jam</span>
                        <span className="block text-sm font-bold text-slate-800">Rp 375k</span>
                      </div>
                      <div className="bg-[#58226b]/5 p-2 rounded-xl border border-pink-200">
                        <span className="block text-[10px] font-semibold text-[#58226b]">24 Jam</span>
                        <span className="block text-sm font-bold text-[#58226b]">Rp 625k</span>
                      </div>
                    </div>
                  </div>

                  {/* Mingguan */}
                  <div className="p-4 sm:p-6 space-y-3">
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-pink-700 bg-pink-50 px-2.5 py-1 rounded-md">PAKET MINGGUAN (Hemat 7 Hari)</span>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm items-center">
                        <span className="text-slate-600 font-medium">Mingguan - 6 jam/hari</span>
                        <span className="font-bold text-slate-800">Rp 1.650.000</span>
                      </div>
                      <div className="flex justify-between text-sm items-center">
                        <span className="text-slate-600 font-medium">Mingguan - 12 jam/hari</span>
                        <span className="font-bold text-slate-800">Rp 2.525.000</span>
                      </div>
                      <div className="flex justify-between text-sm items-center">
                        <span className="text-slate-[#58226b] font-bold">Mingguan - 24 jam/hari</span>
                        <span className="font-extrabold text-[#58226b]">Rp 4.275.000</span>
                      </div>
                    </div>
                  </div>

                  {/* Bulanan */}
                  <div className="p-4 sm:p-6 space-y-3">
                    <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2.5 py-1 rounded-md">PAKET BULANAN (Hemat 30 Hari)</span>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm items-center">
                        <span className="text-slate-600 font-medium">Bulanan - 6 jam/hari</span>
                        <span className="font-bold text-slate-800">Rp 6.300.000</span>
                      </div>
                      <div className="flex justify-between text-sm items-center">
                        <span className="text-slate-600 font-medium">Bulanan - 12 jam/hari</span>
                        <span className="font-bold text-slate-800">Rp 9.800.000</span>
                      </div>
                      <div className="flex justify-between text-sm items-center">
                        <span className="text-[#58226b] font-bold">Bulanan - 24 jam/hari</span>
                        <span className="font-extrabold text-[#58226b]">Rp 16.800.000</span>
                      </div>
                    </div>
                  </div>

                </div>

                <div className="bg-slate-50 p-4 text-center border-t border-slate-100">
                  <span className="text-xs font-bold text-amber-600 flex items-center justify-center gap-1.5">
                    ★ Layanan Menjangkau Seluruh Kabupaten di Bali
                  </span>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* DETAILED BOOKING & CONSULTATION FORM */}
      <section id="hubungi" className="py-20 bg-gradient-to-br from-[#fcf7fd] via-slate-50 to-[#faf3fb]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          
          <div className="bg-white rounded-3xl shadow-xl border border-pink-100 overflow-hidden">
            <div className="grid md:grid-cols-12">
              
              {/* Form left banner info */}
              <div className="md:col-span-4 bg-[#58226b] text-white p-8 flex flex-col justify-between relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-bl-full"></div>
                
                <div className="space-y-6 relative z-10">
                  <span className="text-xs font-bold tracking-widest uppercase text-pink-300">Hubungi Kami</span>
                  <h3 className="text-2xl font-black leading-tight">Konsultasi Kesehatan Gratis</h3>
                  <p className="text-xs text-pink-100 leading-relaxed">
                    Butuh diskusi seputar kebutuhan pasien di rumah? Tanyakan apa saja kepada penanggung jawab kami.
                  </p>
                </div>

                <div className="space-y-4 pt-12 relative z-10 text-xs">
                  <div className="flex items-start gap-2.5">
                    <User className="text-pink-300 flex-shrink-0 mt-0.5" size={16} />
                    <div>
                      <p className="font-bold">Ida Ayu Viralestari</p>
                      <p className="text-pink-200">S.Keb., Bd. (Bidan)</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="text-pink-300 flex-shrink-0" size={16} />
                    <p className="font-bold">+62 812 4699 8696</p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <MapPin className="text-pink-300 flex-shrink-0 mt-0.5" size={16} />
                    <p className="text-pink-100">Seluruh Wilayah Provinsi Bali, Indonesia</p>
                  </div>
                </div>
              </div>

              {/* Form right fields */}
              <div className="md:col-span-8 p-8 sm:p-10 space-y-6">
                
                {isSubmitted ? (
                  <div className="text-center py-12 space-y-4 animate-fadeIn">
                    <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-md">
                      <CheckCircle size={36} />
                    </div>
                    <h4 className="text-2xl font-bold text-slate-800">Permintaan Terkirim!</h4>
                    <p className="text-slate-600 text-sm max-w-sm mx-auto">
                      Detail reservasi Anda telah kami siapkan di template chat WhatsApp. Silakan lanjutkan pengiriman pesan melalui aplikasi WhatsApp Anda.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="text-xs font-bold text-[#58226b] hover:underline"
                    >
                      Kirim Formulir Lain
                    </button>
                  </div>
                ) : (
                  <form onSubmit={triggerWhatsApp} className="space-y-5">
                    <div className="space-y-1">
                      <h4 className="text-lg font-bold text-slate-800">Isi Formulir Reservasi</h4>
                      <p className="text-slate-500 text-xs">Informasi Anda dijamin aman & hanya digunakan untuk koordinasi perawat.</p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      {/* Name input */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-500" htmlFor="name">Nama Lengkap Pemesan *</label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          placeholder="Contoh: Ketut Astawa"
                          value={formData.name}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#58226b] transition-all"
                        />
                      </div>

                      {/* Phone input */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-500" htmlFor="phone">Nomor WA / HP *</label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          required
                          placeholder="Contoh: 0812XXXXXXXX"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#58226b] transition-all"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      {/* Service selector */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-500" htmlFor="service">Layanan yang Dibutuhkan</label>
                        <select
                          id="service"
                          name="service"
                          value={formData.service}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#58226b] transition-all bg-white"
                        >
                          <option>Perawatan Lansia (Geriatri)</option>
                          <option>Perawatan Bayi & Ibu</option>
                          <option>Perawatan Pasien Kronis</option>
                          <option>Perawatan Medis</option>
                          <option>Pemeriksaan Kesehatan Rutin</option>
                          <option>Pemasangan IV Home Care</option>
                        </select>
                      </div>

                      {/* Duration selector */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-500" htmlFor="duration">Durasi & Jangka Paket</label>
                        <div className="grid grid-cols-2 gap-2">
                          <select
                            name="duration"
                            value={formData.duration}
                            onChange={handleInputChange}
                            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-[#58226b] transition-all bg-white"
                          >
                            <option>6 Jam</option>
                            <option>12 Jam</option>
                            <option>24 Jam</option>
                          </select>
                          <select
                            name="packageType"
                            value={formData.packageType}
                            onChange={handleInputChange}
                            className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-[#58226b] transition-all bg-white"
                          >
                            <option>Harian</option>
                            <option>Mingguan</option>
                            <option>Bulanan</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      {/* Address */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-500" htmlFor="address">Lokasi / Alamat di Bali *</label>
                        <input
                          type="text"
                          id="address"
                          name="address"
                          required
                          placeholder="Contoh: Sanur, Denpasar Selatan"
                          value={formData.address}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#58226b] transition-all"
                        />
                      </div>

                      {/* Start Date */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-semibold text-slate-500" htmlFor="date">Tanggal Mulai Perawatan *</label>
                        <input
                          type="date"
                          id="date"
                          name="date"
                          required
                          value={formData.date}
                          onChange={handleInputChange}
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#58226b] transition-all"
                        />
                      </div>
                    </div>

                    {/* Additional Notes */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-500" htmlFor="notes">Catatan Tambahan (Kondisi Khusus Pasien)</label>
                      <textarea
                        id="notes"
                        name="notes"
                        rows="2"
                        placeholder="Contoh: Pasien pasca stroke perlu bantuan mobilitas total dari kasur."
                        value={formData.notes}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#58226b] transition-all"
                      ></textarea>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full py-4 bg-[#58226b] hover:bg-[#481a57] text-white text-sm font-bold rounded-xl shadow-lg hover:shadow-purple-900/25 transition-all flex items-center justify-center gap-2"
                    >
                      <MessageCircle size={18} /> Kirim & Hubungkan ke WhatsApp
                    </button>
                  </form>
                )}

              </div>

            </div>
          </div>

        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS (FAQ) */}
      <section id="faq" className="py-20 bg-white border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <p className="text-[#58226b] uppercase font-bold tracking-widest text-sm">Informasi Penting</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
              Pertanyaan yang Sering Diajukan
            </h2>
            <div className="h-1.5 w-24 bg-[#58226b] mx-auto rounded-full"></div>
            <p className="text-slate-600">
              Menjawab seluruh rasa ingin tahu Anda mengenai operasional, keamanan, dan administrasi layanan kami.
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "Bagaimana cara memastikan kualitas dan keabsahan izin perawat?",
                a: "Seluruh perawat dan bidan di PMB Viralestari dikoordinasikan langsung oleh Ibu Ida Ayu Viralestari, S.Keb., Bd. Perawat kami telah lulus uji kompetensi, memiliki Surat Tanda Registrasi (STR) aktif, serta berpengalaman klinis."
              },
              {
                q: "Apakah wilayah layanan mencakup seluruh Bali?",
                a: "Ya! Kami menjangkau seluruh kabupaten di Bali mulai dari Denpasar, Badung, Gianyar, Tabanan, Klungkung, Karangasem, Bangli, Jembrana, hingga Buleleng. Hubungi admin untuk konfirmasi penempatan cepat."
              },
              {
                q: "Apakah tarif di atas sudah bersih atau ada biaya tambahan?",
                a: "Tarif yang tertera di brosur (6, 12, 24 jam) adalah tarif dasar jasa asuhan perawatan rutin. Biaya medis sekali pakai (seperti kasa steril, obat-obatan, selang infus, cairan infus, kateter baru) disiapkan oleh keluarga pasien atau dibeli terpisah."
              },
              {
                q: "Bagaimana jika perawat yang ditempatkan kurang cocok?",
                a: "Kenyamanan keluarga adalah komitmen utama kami. Apabila ada ketidakcocokan komunikasi atau cara kerja, kami memberikan garansi penggantian perawat pendamping secepatnya tanpa biaya tambahan administrasi."
              },
              {
                q: "Apakah bisa melakukan reservasi mendadak di hari yang sama?",
                a: "Kami menyarankan pemesanan minimal 1-2 hari sebelum layanan dimulai untuk penyesuaian rekam medis pasien. Namun, untuk kondisi darurat (pasca-RS), silakan hubungi WhatsApp kami langsung untuk tindakan tanggap cepat."
              }
            ].map((item, idx) => (
              <div 
                key={idx} 
                className="border border-slate-200 rounded-2xl overflow-hidden transition-all duration-200 bg-slate-50/50"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full px-6 py-5 flex justify-between items-center text-left hover:bg-[#58226b]/5 transition-colors"
                >
                  <span className="font-bold text-slate-800 text-sm sm:text-base flex items-center gap-2">
                    <HelpCircle size={18} className="text-[#58226b] flex-shrink-0" />
                    {item.q}
                  </span>
                  <ChevronDown 
                    size={20} 
                    className={`text-slate-400 transition-transform ${faqOpen[idx] ? 'transform rotate-180 text-[#58226b]' : ''}`} 
                  />
                </button>
                
                {faqOpen[idx] && (
                  <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-slate-600 border-t border-slate-100 bg-white leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* TRUST BADGES / STICKY FOOTER ACCENTS */}
      <section className="bg-gradient-to-r from-pink-50 to-purple-50 border-y border-pink-100 py-6 text-slate-600 text-xs font-bold">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center items-center gap-x-12 gap-y-3">
          <span className="flex items-center gap-2 text-[#58226b]">
            <Check size={16} className="bg-[#58226b] text-white rounded-full p-0.5" /> Aman & Terpercaya
          </span>
          <span className="flex items-center gap-2 text-[#58226b]">
            <Check size={16} className="bg-[#58226b] text-white rounded-full p-0.5" /> Layanan di Seluruh Bali
          </span>
          <span className="flex items-center gap-2 text-[#58226b]">
            <Check size={16} className="bg-[#58226b] text-white rounded-full p-0.5" /> Kami Peduli, Kami Melayani
          </span>
        </div>
      </section>

      {/* RICH FOOTER */}
      <footer className="bg-slate-900 text-slate-400 pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">
            
            {/* Column 1: Brand & Desc */}
            <div className="md:col-span-5 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 text-pink-300 fill-current" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4M12,18C8.69,18 6,15.31 6,12C6,10.15 6.85,8.5 8.2,7.4L9.8,8.8C8.7,9.6 8,10.7 8,12C8,14.2 9.8,16 12,16C14.2,16 16,14.2 16,12C16,10.7 15.3,9.6 14.2,8.8L15.8,7.4C17.15,8.5 18,10.15 18,12C18,15.31 15.31,18 12,18Z" />
                  </svg>
                </div>
                <div>
                  <span className="block font-bold text-white text-base tracking-wider leading-none">PMB VIRALESTARI</span>
                  <span className="block text-[10px] text-pink-400 uppercase tracking-widest font-semibold mt-1">Home Care Professional</span>
                </div>
              </div>
              
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed max-w-sm">
                Pelayanan kesehatan profesional yang dihadirkan langsung ke rumah Anda dengan balutan rasa sayang, keamanan medis yang terjamin, serta harga yang transparan untuk kebahagiaan keluarga tercinta.
              </p>

              <div className="inline-flex items-center gap-2 p-3.5 bg-slate-800 rounded-2xl border border-slate-700/60">
                <Award className="text-amber-500" size={24} />
                <div className="text-left">
                  <p className="text-slate-300 text-[10px] font-bold uppercase tracking-wider">Garansi Layanan</p>
                  <p className="text-white text-xs font-bold">Kepuasan Keluarga Prioritas Kami</p>
                </div>
              </div>
            </div>

            {/* Column 2: Navigation Links */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="text-white font-bold text-sm uppercase tracking-wider">Pintasan Link</h4>
              <ul className="space-y-2.5 text-xs sm:text-sm">
                <li><a href="#hero" className="hover:text-white transition-colors">Beranda</a></li>
                <li><a href="#keunggulan" className="hover:text-white transition-colors">Kenapa Pilih Kami</a></li>
                <li><a href="#layanan" className="hover:text-white transition-colors">Daftar Layanan Kami</a></li>
                <li><a href="#tarif" className="hover:text-white transition-colors">Kalkulator Tarif Paket</a></li>
                <li><a href="#faq" className="hover:text-white transition-colors">Pertanyaan Umum</a></li>
              </ul>
            </div>

            {/* Column 3: Contact & Legals */}
            <div className="md:col-span-4 space-y-4">
              <h4 className="text-white font-bold text-sm uppercase tracking-wider">Kontak Utama & Penanggung Jawab</h4>
              
              <div className="space-y-3.5 text-xs sm:text-sm">
                <div className="flex items-start gap-2.5">
                  <User className="text-pink-300 flex-shrink-0 mt-0.5" size={16} />
                  <div>
                    <p className="text-white font-bold">Ida Ayu Viralestari, S.Keb., Bd.</p>
                    <p className="text-slate-400 text-xs">Penanggung Jawab Medis (Bidan)</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <Phone className="text-pink-300 flex-shrink-0" size={16} />
                  <div>
                    <p className="text-white font-bold">+62 812 4699 8696</p>
                    <p className="text-slate-400 text-xs">Hubungi via Chat / Telepon</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <MapPin className="text-pink-300 flex-shrink-0 mt-0.5" size={16} />
                  <div>
                    <p className="text-white font-semibold">Cakupan Seluruh Bali</p>
                    <p className="text-slate-400 text-xs">Denpasar, Badung, Gianyar, Tabanan & sekitarnya</p>
                  </div>
                </div>
              </div>

              {/* Secure badges */}
              <div className="pt-4 border-t border-slate-800 flex gap-3 text-[10px] text-slate-500 font-semibold uppercase tracking-wider">
                <span>✓ STR Aktif</span>
                <span>•</span>
                <span>✓ Izin Praktik Resmi</span>
              </div>
            </div>

          </div>

          {/* Copyright Divider */}
          <div className="border-t border-slate-800 pt-8 mt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 gap-4">
            <p>&copy; {new Date().getFullYear()} PMB Viralestari Home Care Bali. Seluruh hak cipta dilindungi.</p>
            <p className="text-[10px]">Didesain secara khusus berdasarkan panduan brosur resmi layanan Bali.</p>
          </div>

        </div>
      </footer>

      {/* SHARE MODAL */}
      {isShareModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-pink-100 overflow-hidden transform scale-100 transition-transform">
            
            {/* Modal Header */}
            <div className="bg-[#58226b] text-white px-6 py-5 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Share2 size={20} className="text-pink-300" />
                <h3 className="font-extrabold text-base tracking-wide">Bagikan PMB VIRALESTARI</h3>
              </div>
              <button 
                onClick={() => setIsShareModalOpen(false)}
                className="text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors"
                aria-label="Tutup"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4">
              <p className="text-xs text-slate-500 leading-relaxed">
                Kirim pesan rekomendasi kustom ini kepada kerabat, grup keluarga, atau teman Anda yang berada di Bali dan memerlukan asuhan kesehatan tepercaya:
              </p>

              {/* URL Customization Box (Editable for Real Deployment) */}
              <div className="p-3 bg-pink-50/50 rounded-2xl border border-pink-100 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-bold text-[#58226b] uppercase tracking-wider flex items-center gap-1">
                    <Info size={12} /> Tautan Berbagi Aktif
                  </span>
                  <button 
                    type="button"
                    onClick={() => setIsEditingUrl(!isEditingUrl)}
                    className="text-[10px] font-extrabold text-slate-600 hover:text-[#58226b] underline"
                  >
                    {isEditingUrl ? "Selesai Mengedit" : "Ganti Alamat Web"}
                  </button>
                </div>
                {isEditingUrl ? (
                  <input 
                    type="text"
                    value={customHostUrl}
                    onChange={(e) => setCustomHostUrl(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg border border-pink-200 text-xs focus:outline-none focus:ring-1 focus:ring-[#58226b]"
                    placeholder="Masukkan URL hosting asli Anda"
                  />
                ) : (
                  <p className="text-xs font-mono font-bold text-slate-700 bg-white px-3 py-2 rounded-xl border border-slate-100 select-all">
                    {customHostUrl}
                  </p>
                )}
              </div>

              {/* Message Box Preview */}
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-slate-700 text-xs leading-relaxed max-h-40 overflow-y-auto font-mono select-all">
                {shareMessage.split('\n').map((line, i) => (
                  <p key={i} className={line === "" ? "h-2" : ""}>{line}</p>
                ))}
              </div>

              {/* Feedback Success Toast */}
              {copied && (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl px-4 py-2 text-xs font-bold text-center flex items-center justify-center gap-2 animate-pulse">
                  <CheckCircle size={14} className="text-emerald-600" />
                  Berhasil menyalin pesan ke clipboard!
                </div>
              )}

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleCopyText}
                  className="py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-1.5 border border-slate-300"
                >
                  <Copy size={16} /> Salin Pesan
                </button>
                <button
                  type="button"
                  onClick={handleShareWhatsApp}
                  className="py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-md shadow-emerald-600/15"
                >
                  <MessageCircle size={16} /> Kirim WhatsApp
                </button>
              </div>

              {/* Educational / Setup Guidance Tip */}
              <div className="bg-amber-50 p-3.5 rounded-2xl border border-amber-200 text-[11px] text-amber-900 leading-relaxed space-y-1">
                <p className="font-extrabold uppercase text-[9px] tracking-wider text-amber-800">💡 Cara Mengaktifkan Tautan s.id Anda:</p>
                <ol className="list-decimal pl-4 space-y-1 font-medium text-amber-950">
                  <li>Publikasikan file website Anda ini ke hosting (misal: Netlify atau Vercel).</li>
                  <li>Daftar akun gratis di <a href="https://s.id" target="_blank" rel="noopener noreferrer" className="font-bold underline text-[#58226b]">s.id</a>.</li>
                  <li>Buat tautan pendek baru dan beri nama kustom: <span className="font-mono bg-white px-1 py-0.5 rounded border border-amber-200">PMBViralestari</span>.</li>
                  <li>Arahkan tautan pendek tersebut ke alamat hosting website Anda.</li>
                </ol>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="bg-slate-50 px-6 py-4 text-center border-t border-slate-100">
              <p className="text-[10px] text-slate-400 font-medium">
                PMB VIRALESTARI • Pelayanan Profesional & Kasih Sayang di Bali
              </p>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}