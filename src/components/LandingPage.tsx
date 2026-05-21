/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Calendar, Ticket, CheckSquare, BarChart3, AlertCircle, 
  MapPin, ShieldAlert, Award, Star, ArrowRight, Activity, 
  BookOpen, Users, Briefcase, Zap, Check, ChevronRight, GraduationCap
} from 'lucide-react';
import { SWOT_DATA, TARGET_MARKETS, SUBSCRIPTION_PLANS } from '../data';
import { SWOTItem } from '../types';

interface LandingPageProps {
  onOpenAuth: () => void;
  onSelectPlan: (planName: 'Free' | 'Basic' | 'Pro') => void;
}

export default function LandingPage({ onOpenAuth, onSelectPlan }: LandingPageProps) {
  const [activeSwot, setActiveSwot] = useState<'Strength' | 'Weakness' | 'Opportunity' | 'Threat'>('Strength');
  const [selectedTarget, setSelectedTarget] = useState<string>('target-edu');
  
  const swotColors = {
    Strength: 'border-emerald-500 bg-emerald-50 text-emerald-800',
    Weakness: 'border-amber-500 bg-amber-50 text-amber-800',
    Opportunity: 'border-blue-500 bg-blue-50 text-blue-800',
    Threat: 'border-rose-500 bg-rose-50 text-rose-800'
  };

  const getSwotIcon = (type: string) => {
    switch (type) {
      case 'Strength': return <Star className="h-5 w-5 text-emerald-600" />;
      case 'Weakness': return <ShieldAlert className="h-5 w-5 text-amber-600" />;
      case 'Opportunity': return <Zap className="h-5 w-5 text-blue-600" />;
      case 'Threat': return <AlertCircle className="h-5 w-5 text-rose-600" />;
      default: return <Star className="h-5 w-5" />;
    }
  };

  return (
    <div className="min-h-screen text-white select-none">
      
      {/* Dynamic Nav Header */}
      <header className="sticky top-0 z-40 bg-black/30 backdrop-blur-lg border-b border-white/10 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-pink-500 to-purple-600 text-white shadow-md">
              <Calendar className="h-5.5 w-5.5" />
            </div>
            <div>
              <span className="font-display font-bold text-lg md:text-xl text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">
                Event Planner Ku
              </span>
              <span className="hidden sm:inline-block ml-2 text-xs font-mono px-2 py-0.5 rounded-full glass-pill font-semibold align-middle">
                SmartEvent SaaS
              </span>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-neutral-300">
            <a href="#pendahuluan" className="hover:text-pink-400 transition-colors">Pendahuluan</a>
            <a href="#permasalahan" className="hover:text-pink-400 transition-colors">Masalah & Solusi</a>
            <a href="#target" className="hover:text-pink-400 transition-colors">Target Pasar</a>
            <a href="#swot" className="hover:text-pink-400 transition-colors">Analisis SWOT</a>
            <a href="#harga" className="hover:text-pink-400 transition-colors">Paket Layanan</a>
            <a href="#pengembang" className="hover:text-pink-400 transition-colors">Pengembang</a>
          </nav>

          <button 
            onClick={onOpenAuth}
            className="px-5 py-2 text-sm font-display font-semibold transition-all rounded-xl text-white bg-gradient-to-r from-fuchsia-500 to-purple-600 hover:shadow-lg hover:shadow-pink-500/20 active:scale-95 cursor-pointer border border-white/10"
          >
            Masuk / Buat Akun
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 md:py-24">
        {/* Glow Spheres */}
        <div className="absolute top-1/4 -left-12 -z-10 h-72 w-72 rounded-full bg-purple-500 opacity-20 blur-3xl animate-pulse" />
        <div className="absolute top-1/3 -right-20 -z-10 h-80 w-80 rounded-full bg-pink-500 opacity-20 blur-3xl animate-pulse" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-pink-500/30 glass bg-pink-500/10 text-xs font-semibold text-pink-300">
                <span className="flex h-2 w-2 rounded-full bg-pink-500 animate-pulse" />
                SaaS Manajemen Acara Digital No #1 Indonesia
              </div>
              
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl tracking-tight text-white leading-tight">
                Kelola Agenda Anda Lebih <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">Cerdas & Rapi</span>
              </h1>
              
              <p className="text-neutral-300 text-base sm:text-lg leading-relaxed max-w-2xl font-light">
                Tinggalkan pencatatan manual di kertas atau spreadsheet yang membingungkan. <strong className="text-pink-400 font-semibold">SmartEvent Planner</strong> hadir sebagai solusi berbasis cloud terpadu untuk merancang sistem pendaftaran online, memproduksi e-tiket QR Code, dan memindai kehadiran secara instan.
              </p>

              {/* Developer Metadata Accent */}
              <div className="flex flex-wrap items-center gap-3 py-2 text-xs md:text-sm font-mono text-neutral-300">
                <span className="px-3 py-1 rounded-md bg-white/5 flex items-center gap-1.5 border border-white/10 glass-light">
                  <GraduationCap className="h-4 w-4 text-pink-400" />
                  <strong>Zavira Zascha Amantha Kurniawan</strong>
                </span>
                <span className="px-3 py-1 rounded-md bg-white/5 border border-white/10 glass-light">
                  NIM: <strong>3042311068</strong>
                </span>
              </div>

              <div className="pt-4 flex flex-wrap gap-4">
                <button
                  onClick={onOpenAuth}
                  className="px-8 py-3.5 font-display font-bold text-base text-white rounded-xl bg-gradient-to-r from-fuchsia-500 to-purple-600 hover:shadow-lg hover:shadow-pink-500/20 transition-all flex items-center gap-2 transform active:scale-95 cursor-pointer border border-white/10"
                >
                  Mulai Desain Event <ChevronRight className="h-5 w-5" />
                </button>
                <a
                  href="#pendahuluan"
                  className="px-6 py-3.5 font-display font-semibold text-base text-pink-300 bg-white/5 hover:bg-white/10 rounded-xl transition-all flex items-center justify-center border border-white/10 glass-light"
                >
                  Pelajari Fitur
                </a>
              </div>
            </div>

            {/* Right Banner Image */}
            <div className="lg:col-span-5 relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/25 to-purple-600/25 rounded-3xl transform rotate-3 blur-sm" />
              <div className="relative bg-white/5 glass p-3.5 rounded-3xl overflow-hidden group">
                <img
                  src="/src/assets/images/hero_event_planner_1779368483382.png"
                  alt="SmartEvent Planner Dashboard Preview"
                  referrerPolicy="no-referrer"
                  className="rounded-2xl w-full object-cover shadow-md hover:scale-[1.01] transition-transform duration-500 opacity-90"
                />
                
                {/* Floating Micro UI Mock Widget */}
                <div className="absolute bottom-6 left-6 right-6 bg-[#0f0720]/90 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex items-center justify-between text-white shadow-xl">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 flex items-center justify-center bg-emerald-500 text-white rounded-xl">
                      <Ticket className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-emerald-400 font-mono font-bold">Proses Scanner</p>
                      <h4 className="text-sm font-bold">QR Tiket Dipindai</h4>
                    </div>
                  </div>
                  <span className="text-xs px-2.5 py-1 bg-emerald-500/20 text-emerald-300 rounded-full font-semibold border border-emerald-500/40">
                    Hadir +1
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Introduksi (Section I & II) */}
      <section id="pendahuluan" className="py-20 bg-black/10 border-y border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-pink-400">Dokumen Analisis Pasar</span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white mt-2">
              Transformasi Seminar & Workshop ke Era Digital
            </h2>
            <div className="h-1.5 w-20 bg-gradient-to-r from-pink-500 to-purple-600 mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Brief Doc */}
            <div className="space-y-6">
              <div className="text-left">
                <span className="text-xs font-mono px-3 py-1.5 rounded-full glass-pill font-bold">
                  I. Pendahuluan
                </span>
                <p className="text-neutral-300 text-base leading-relaxed mt-4 font-light">
                  Perkembangan teknologi digital membuat kegiatan seminar, workshop, dan pelatihan semakin krusial dilaksanakan. Namun, panitia sering kali masih terhambat dengan sistem manual lembar tanda tangan fisik dan lembar excel rumit yang rentan salah tulis, antrean pelaporan panjang, hingga ketidakpastian persentase kehadiran riil.
                </p>
              </div>

              <div className="text-left pt-2">
                <span className="text-xs font-mono px-3 py-1.5 rounded-full glass-pill font-bold">
                  II. Deskripsi Produk
                </span>
                <p className="text-neutral-300 text-base leading-relaxed mt-4 font-light">
                  <strong>SmartEvent Planner (Event Planner Ku)</strong> adalah aplikasi SaaS berbasis cloud yang bertindak sebagai jembatan simplifikasi registrasi, manajemen tiket elektronik dengan QR Code, serta visualisasi laporan pendaftar terpadu yang dapat diakses di mana pun secara waktu nyata (real-time).
                </p>
              </div>
            </div>

            {/* Core Features Grid cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-5 rounded-2xl glass flex flex-col justify-between text-left h-44 shadow-xs">
                <div className="h-10 w-10 flex items-center justify-center bg-pink-500/10 rounded-xl border border-pink-500/20 text-pink-400">
                  <span className="font-bold text-lg font-display">1</span>
                </div>
                <div>
                  <h4 className="font-display font-bold text-white text-base">Registrasi Online</h4>
                  <p className="text-xs text-neutral-400 mt-1">Formulir pendaftaran digital cepat bebas kendala typo.</p>
                </div>
              </div>

              <div className="p-5 rounded-2xl glass flex flex-col justify-between text-left h-44 shadow-xs">
                <div className="h-10 w-10 flex items-center justify-center bg-purple-500/10 rounded-xl border border-purple-500/20 text-purple-400">
                  <span className="font-bold text-lg font-display">2</span>
                </div>
                <div>
                  <h4 className="font-display font-bold text-white text-base">Digital Ticketing</h4>
                  <p className="text-xs text-neutral-400 mt-1">Produksi tiket elektronik berisikan QR Code unik.</p>
                </div>
              </div>

              <div className="p-5 rounded-2xl glass flex flex-col justify-between text-left h-44 shadow-xs">
                <div className="h-10 w-10 flex items-center justify-center bg-purple-500/10 rounded-xl border border-purple-500/20 text-purple-400">
                  <span className="font-bold text-lg font-display">3</span>
                </div>
                <div>
                  <h4 className="font-display font-bold text-white text-base">Pindai Absensi</h4>
                  <p className="text-xs text-neutral-400 mt-1">Sertifikasi check-in cepat sekali klik / pindai kamera.</p>
                </div>
              </div>

              <div className="p-5 rounded-2xl glass flex flex-col justify-between text-left h-44 shadow-xs">
                <div className="h-10 w-10 flex items-center justify-center bg-pink-500/10 rounded-xl border border-pink-500/20 text-pink-400">
                  <span className="font-bold text-lg font-display">4</span>
                </div>
                <div>
                  <h4 className="font-display font-bold text-white text-base">Laporan Real-time</h4>
                  <p className="text-xs text-neutral-400 mt-1">Sajian diagram interaktif dari jumlah pendaftar ke hadir.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Target Market Section (Section VI) */}
      <section id="target" className="py-20 bg-black/20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left explanatory */}
            <div className="lg:col-span-4 space-y-4">
              <span className="font-mono text-xs font-bold px-3 py-1 rounded-full glass-pill">
                VI. Target Segmen Pasar
              </span>
              <h2 className="font-display font-extrabold text-3xl text-white">
                Dirancang untuk Segala Komunitas & Lembaga
              </h2>
              <p className="text-neutral-300 text-sm leading-relaxed font-light">
                SmartEvent Planner siap menjadi andalan di berbagai sektor produktif yang memerlukan ketertiban presensi tanpa batas. Klik target di samping untuk melihat kesesuaian operasional.
              </p>
              
              <div className="p-4 rounded-2xl glass-light text-xs text-neutral-300 flex items-start gap-2.5">
                <Award className="h-5 w-5 text-pink-400 shrink-0 mt-0.5" />
                <div>
                  <strong>Model Bisnis Matang:</strong> Solusi handal yang didasari efisiensi alur registrasi panitia yang didesain secara adaptif.
                </div>
              </div>
            </div>

            {/* Right target switch table */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {TARGET_MARKETS.map((tgt) => {
                const isSelected = selectedTarget === tgt.id;
                return (
                  <div
                    key={tgt.id}
                    onClick={() => setSelectedTarget(tgt.id)}
                    className={`cursor-pointer p-6 rounded-2xl border transition-all text-left flex flex-col justify-between h-72 ${
                      isSelected 
                        ? 'border-fuchsia-500/80 bg-white/10 shadow-xl glow-purple ring-2 ring-fuchsia-500/20'
                        : 'border-white/5 bg-white/5 hover:border-purple-500/40 hover:shadow-md'
                    }`}
                  >
                    <div>
                      {tgt.id === 'target-edu' && <GraduationCap className={`h-8 w-8 mb-4 ${isSelected ? 'text-pink-400' : 'text-neutral-400'}`} />}
                      {tgt.id === 'target-comm' && <Users className={`h-8 w-8 mb-4 ${isSelected ? 'text-pink-400' : 'text-neutral-400'}`} />}
                      {tgt.id === 'target-corp' && <Briefcase className={`h-8 w-8 mb-4 ${isSelected ? 'text-pink-400' : 'text-neutral-400'}`} />}
                      
                      <h3 className="font-display font-bold text-white text-lg">{tgt.title}</h3>
                      <p className="text-xs text-neutral-400 mt-1 font-medium">{tgt.subtitle}</p>
                      <p className="text-xs text-neutral-300 truncate-3-lines mt-3 leading-relaxed font-light">
                        {tgt.description}
                      </p>
                    </div>

                    <div className={`mt-4 pt-4 border-t border-dashed text-xs font-semibold ${isSelected ? 'text-pink-400 border-white/15' : 'text-neutral-400 border-white/5'}`}>
                      {tgt.metrics}
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </section>

      {/* Permasalahan & Solusi (Section III & IV) */}
      <section id="permasalahan" className="py-20 bg-black/10 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-pink-400">III & IV. Komparasi Kendala vs Solusi</span>
            <h2 className="font-display font-extrabold text-3xl text-white mt-2">
              Beralih dari Cara Lama ke Masa Depan Digital
            </h2>
            <p className="text-neutral-300 text-sm mt-2 font-light">Identifikasi kendala kritis yang kerap menghantui penyelenggaraan seminar tradisional dan bagaimana formulasi smart kami mereformasi segalanya.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Permasalahan */}
            <div className="space-y-4 text-left">
              <h3 className="font-display font-bold text-xl text-white flex items-center gap-2">
                <AlertCircle className="h-6 w-6 text-red-400" />
                Masalah Operasional Tradisional
              </h3>
              
              <div className="space-y-3 mt-4">
                <div className="p-4 rounded-2xl glass bg-red-500/5 hover:bg-red-500/10 border-red-500/10 transition-colors">
                  <h4 className="font-display font-semibold text-red-300 text-sm">1. Kesalahan Input Data</h4>
                  <p className="text-xs text-neutral-300 mt-1 font-light">Kertas presensi manual yang kotor, basah, atau tulisan pendaftar yang tidak terbaca mengakibatkan salah pencatatan nama dan sertifikat.</p>
                </div>

                <div className="p-4 rounded-2xl glass bg-red-500/5 hover:bg-red-500/10 border-red-500/10 transition-colors">
                  <h4 className="font-display font-semibold text-red-300 text-sm">2. Proses Absensi Lambat</h4>
                  <p className="text-xs text-neutral-300 mt-1 font-light">Harus mencari nama satu per satu di kover dokumen besar, mengakibatkan antrean mengular panjang saat seminar akan segera dimulai.</p>
                </div>

                <div className="p-4 rounded-2xl glass bg-red-500/5 hover:bg-red-500/10 border-red-500/10 transition-colors">
                  <h4 className="font-display font-semibold text-red-300 text-sm">3. Data Tidak Real-time</h4>
                  <p className="text-xs text-neutral-300 mt-1 font-light">Panitia di dalam aula kebingungan berapa jumlah kursi sisa karena data absensi fisik belum selesai direkapitulasi secara manual.</p>
                </div>

                <div className="p-4 rounded-2xl glass bg-red-500/5 hover:bg-red-500/10 border-red-500/10 transition-colors">
                  <h4 className="font-display font-semibold text-red-300 text-sm">4. Pembuatan Laporan Berhari-hari</h4>
                  <p className="text-xs text-neutral-300 mt-1 font-light">Mengetik ulang ratusan baris data pasca acara usai menghabiskan jam produktif panitia yang tersisa.</p>
                </div>
              </div>
            </div>

            {/* Solusi Modern */}
            <div className="space-y-4 text-left bg-white/5 glass p-6 lg:p-8 rounded-3xl text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 h-40 w-40 bg-pink-500/10 rounded-full blur-2xl" />
              
              <h3 className="font-display font-bold text-xl text-white flex items-center gap-2 relative">
                <CheckSquare className="h-6 w-6 text-pink-400" />
                Solusi Unggul SmartEvent Planner
              </h3>

              <div className="space-y-4 mt-6 relative animate-fade-in">
                <div className="flex items-start gap-3">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-pink-500/20 text-pink-300 border border-pink-500/30">
                    <Check className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-sm text-pink-200">Formulir Pendaftaran Cloud Mandiri</h4>
                    <p className="text-xs text-neutral-300 mt-0.5 font-light">Peserta menginput informasi pribadinya secara langsung. Data disimpan rapi untuk mencegah kehilangan dokumen fisik.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-pink-500/20 text-pink-300 border border-pink-500/30">
                    <Check className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-sm text-pink-200">E-Tiket dengan Validasi QR Instan</h4>
                    <p className="text-xs text-neutral-300 mt-0.5 font-light">Setelah mendaftar, tiket otomatis dikirimkan ke dasbor. Verifikasi kehadiran hanya menelan waktu 1-3 detik per orang.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-pink-500/20 text-pink-300 border border-pink-500/30">
                    <Check className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-sm text-pink-200">Monitor Grafik Laporan Waktu Riil</h4>
                    <p className="text-xs text-neutral-300 mt-0.5 font-light">Dashboard menyuguhkan bar chart dan live ticker pendaftar terkini yang langsung terintegrasi dengan petugas pintu gerbang.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-pink-500/20 text-pink-300 border border-pink-500/30">
                    <Check className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-sm text-pink-200">Ekspor XLS Instan dan Cepat</h4>
                    <p className="text-xs text-neutral-300 mt-0.5 font-light">Unduh data kehadiran berisikan jam check-in orisinil dari dashboard hanya dengan memencet satu buah tombol.</p>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 mt-6 text-center">
                <button
                  onClick={onOpenAuth}
                  className="w-full py-3 px-4 font-display font-bold text-white bg-gradient-to-r from-fuchsia-500 to-purple-600 hover:shadow-lg hover:shadow-pink-500/20 rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg active:scale-95 border border-white/10"
                >
                  Buktikan Sendiri Sekarang <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SWOT Analysis Section (Section VII) */}
      <section id="swot" className="py-20 bg-black/20 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-pink-400">VII. Formulasi Penilaian</span>
            <h2 className="font-display font-extrabold text-3xl text-white mt-2">
              Analisis SWOT Strategis Layanan
            </h2>
            <p className="text-sm text-neutral-300 mt-2 font-light">Pemetaan kondisi internal dan eksternal proyek guna menjamin kesiapan berkompetisi di skala SaaS nasional secara berkelanjutan.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            
            {/* Interactive SWOT Matrix Selector */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              {SWOT_DATA.map((item) => {
                const isActive = activeSwot === item.type;
                let colorClass = '';
                
                if (item.type === 'Strength') colorClass = isActive ? 'bg-emerald-600 text-white shadow-emerald-500/20 shadow-lg border-emerald-500/30' : 'bg-white/5 glass hover:bg-emerald-500/10 text-neutral-200 border-white/5';
                if (item.type === 'Weakness') colorClass = isActive ? 'bg-amber-600 text-white shadow-amber-500/20 shadow-lg border-amber-500/30' : 'bg-white/5 glass hover:bg-amber-500/10 text-neutral-200 border-white/5';
                if (item.type === 'Opportunity') colorClass = isActive ? 'bg-blue-600 text-white shadow-blue-500/20 shadow-lg border-blue-500/30' : 'bg-white/5 glass hover:bg-blue-500/10 text-neutral-200 border-white/5';
                if (item.type === 'Threat') colorClass = isActive ? 'bg-rose-600 text-white shadow-rose-500/20 shadow-lg border-rose-500/30' : 'bg-white/5 glass hover:bg-rose-500/10 text-neutral-200 border-white/5';

                return (
                  <button
                    key={item.type}
                    onClick={() => setActiveSwot(item.type)}
                    className={`p-5 rounded-2xl border text-left flex flex-col justify-between h-40 transition-all font-display ${colorClass} cursor-pointer`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="text-xs uppercase tracking-wider font-mono font-bold opacity-80">{item.type}</span>
                      <div className="h-8 w-8 rounded-lg bg-black/10 flex items-center justify-center">
                        {getSwotIcon(item.type)}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-bold text-sm lg:text-base">{item.title.split(' ')[0]}</h4>
                      <p className="text-[10px] opacity-75 mt-0.5 truncate">Lihat poin ulasan</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* SWOT Detail panel */}
            <div className="lg:col-span-7 flex">
              <div className="p-6 sm:p-8 rounded-3xl bg-white/5 glass shadow-lg flex flex-col justify-between w-full text-left">
                <div>
                  <div className="flex items-center gap-3 border-b border-white/10 pb-4 mb-6">
                    <div className="h-10 w-10 flex items-center justify-center bg-purple-500/10 rounded-xl text-purple-300 border border-purple-500/20">
                      {getSwotIcon(activeSwot)}
                    </div>
                    <div>
                      <h3 className="font-display font-extrabold text-lg sm:text-xl text-white">
                        {SWOT_DATA.find((s) => s.type === activeSwot)?.title}
                      </h3>
                      <p className="text-xs text-neutral-400 font-mono">Faktor {activeSwot === 'Strength' || activeSwot === 'Weakness' ? 'Internal Proyek' : 'Eksternal Pasar'}</p>
                    </div>
                  </div>

                  <ul className="space-y-4">
                    {SWOT_DATA.find((s) => s.type === activeSwot)?.points.map((point, index) => (
                      <li key={index} className="flex items-start gap-3 text-sm text-neutral-300 leading-relaxed font-light animate-fade-in">
                        <div className={`mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 ${
                          activeSwot === 'Strength' ? 'bg-emerald-400' :
                          activeSwot === 'Weakness' ? 'bg-amber-400' :
                          activeSwot === 'Opportunity' ? 'bg-blue-400' : 'bg-rose-400'
                        }`} />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 text-xs text-neutral-400 font-sans italic flex items-center gap-2 font-light">
                  <span>* Hasil formulasi akademik dirancang secara kredibel dan tepat sasaran.</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Model Bisnis Subscription (Section VIII) */}
      <section id="harga" className="py-20 bg-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-pink-400">VIII. Skema Berlangganan SaaS</span>
            <h2 className="font-display font-extrabold text-3xl text-white mt-2">
              Paket Layanan yang Fleksibel & Ekonomis
            </h2>
            <p className="text-sm text-neutral-300 mt-2 font-light">Tanpa komitmen jangka panjang. Mulai pengelolaan event pertama secara gratis, dan tingkatkan paket sesuai tuntutan audiensi kapan saja.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch pt-6 max-w-5xl mx-auto">
            {SUBSCRIPTION_PLANS.map((plan) => {
              const isBasic = plan.id === 'plan-basic';
              
              return (
                <div
                  key={plan.id}
                  className={`relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between text-left transition-all ${
                    isBasic 
                      ? 'bg-white/10 glass shadow-2xl ring-2 ring-pink-500/80 scale-105 z-10' 
                      : 'bg-white/5 glass text-white border-white/5 hover:border-purple-500/30 shadow-md'
                  }`}
                >
                  {isBasic && (
                    <span className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-mono font-bold text-[10px] tracking-widest uppercase shadow">
                      REKOMENDASI
                    </span>
                  )}
                  
                  <div>
                    {/* Header */}
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-mono font-bold px-3 py-1 rounded-full ${
                        isBasic ? 'bg-pink-500/25 text-pink-300 border border-pink-500/30' : 'bg-purple-500/15 text-purple-300 border border-purple-500/25 glass-pill'
                      }`}>
                        {plan.name}
                      </span>
                      <span className={`text-[10px] font-sans font-bold px-2 py-0.5 rounded-full ${
                        isBasic ? 'bg-white/20 text-white' : 'bg-white/10 text-neutral-300'
                      }`}>
                        {plan.badge}
                      </span>
                    </div>

                    {/* Price */}
                    <div className="mt-5 flex items-baseline">
                      <span className="text-xs font-semibold mr-1 text-pink-300">Rp</span>
                      <span className="text-3xl sm:text-4xl font-display font-black tracking-tight text-white">{plan.price}</span>
                      <span className={`text-xs ml-1 ${isBasic ? 'text-neutral-400' : 'text-neutral-400 font-light'}`}>/ {plan.period}</span>
                    </div>

                    <p className="text-xs mt-3 text-neutral-300 leading-relaxed font-light">
                      {plan.description}
                    </p>

                    <div className="h-px bg-white/10 my-6" />

                    {/* Features list */}
                    <ul className="space-y-3.5">
                      {plan.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2.5 text-xs">
                          <Check className="h-4 w-4 shrink-0 mt-0.5 text-pink-400" />
                          <span className="text-neutral-300 font-light">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-4">
                    <button
                      onClick={() => {
                        onSelectPlan(plan.id === 'plan-free' ? 'Free' : plan.id === 'plan-basic' ? 'Basic' : 'Pro');
                        onOpenAuth();
                      }}
                      className={`w-full py-3 px-4 font-display font-medium rounded-xl text-center text-xs transition-all cursor-pointer shadow-xs active:scale-95 ${
                        isBasic 
                          ? 'bg-gradient-to-r from-pink-500 to-purple-600 hover:shadow-lg hover:shadow-pink-500/20 text-white font-bold' 
                          : 'bg-white/10 hover:bg-white/20 border border-white/10 text-white'
                      }`}
                    >
                      Mulai Sekarang
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Creator/Pengembang Profile Section (Mandatory Metadata Display) */}
      <section id="pengembang" className="py-20 bg-black/20 relative border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 font-light">
          <div className="max-w-4xl mx-auto rounded-3xl bg-white/5 glass border border-white/5 shadow-2xl overflow-hidden text-left grid grid-cols-1 md:grid-cols-12">
            
            {/* Visual avatar/graphic */}
            <div className="md:col-span-4 bg-gradient-to-br from-purple-900/60 via-purple-950/60 to-pink-800/40 p-8 flex flex-col justify-between text-white relative border-r border-white/5">
              <div className="absolute inset-0 bg-grid-pattern opacity-10" />
              <div className="relative">
                <span className="font-mono text-[10px] tracking-widest font-black uppercase text-pink-400 bg-pink-400/10 px-2 py-0.5 rounded border border-pink-400/20">
                  DEVELOPER / PENDIRI
                </span>
                <h3 className="font-display font-bold text-2xl mt-4">Zascha</h3>
                <p className="text-xs text-purple-200 mt-1">SaaS Architect & Student</p>
              </div>

              <div className="relative mt-12 bg-white/5 glass-light rounded-2xl p-4 border border-white/10">
                <p className="text-[11px] text-neutral-200 italic leading-snug">
                  "Menyediakan solusi digital manajemen event dengan performa tinggi, QR Code aman, serta presensi absensi yang akurat."
                </p>
              </div>
            </div>

            {/* Profile Info */}
            <div className="md:col-span-8 p-6 sm:p-8 space-y-6">
              <div>
                <span className="font-mono text-xs font-bold text-pink-400 block">Profil Kreator Aplikasi</span>
                <h3 className="font-display font-black text-2xl sm:text-3xl text-white mt-1">
                  Zavira Zascha Amantha Kurniawan
                </h3>
                <p className="text-sm font-mono text-purple-300 mt-1 font-bold">NIM. 3042311068 &bull; Rekayasa Informasi Digital</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/10">
                <div className="p-3 bg-white/5 glass-light rounded-xl border border-white/5">
                  <span className="text-[10px] font-mono text-neutral-400 block uppercase">Spesialisasi</span>
                  <span className="text-xs font-bold text-white mt-0.5 block font-medium">Full-Stack Cloud SaaS Web</span>
                </div>
                <div className="p-3 bg-white/5 glass-light rounded-xl border border-white/5">
                  <span className="text-[10px] font-mono text-neutral-400 block uppercase">Almamater Akademik</span>
                  <span className="text-xs font-bold text-white mt-0.5 block font-medium">Politeknik Negeri Bengkalis</span>
                </div>
              </div>

              <p className="text-xs text-neutral-300 leading-relaxed font-light">
                SmartEvent Planner dirancang atas komitmen kepedulian terhadap efektivitas kepanitiaan lokal maupun korporasi. Dengan standardisasi kode modern, pendaftaran peserta dikompilasi ke dalam sistem QR eksklusif, memudahkan pengawasan data pendaftar terkini secara aman dan terstruktur.
              </p>

              <div className="pt-4 flex items-center justify-between text-xs text-neutral-400 border-t border-white/10">
                <span>Versi Stabil: <strong>v1.0.1 (Web Cloud)</strong></span>
                <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" /> Server Berjalan Normal</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/30 border-t border-white/5 text-white py-12 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 bg-pink-500/5 rounded-full blur-3xl -z-10" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex items-center justify-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-pink-500 text-white">
              <Calendar className="h-4.5 w-4.5" />
            </div>
            <span className="font-display font-bold text-lg">Event Planner Ku</span>
          </div>

          <p className="text-xs text-neutral-300 max-w-md mx-auto leading-relaxed font-light">
            Sistem Terintegrasi Pendaftaran, Tiket Digital QR-Code, Presensi Scanner Kehadiran, & Real-time Pelaporan Web Cloud.
          </p>

          <div className="h-px bg-white/5 max-w-lg mx-auto" />

          <p className="text-xs text-neutral-400 font-light">
            &copy; 2026 Event Planner Ku - SmartEvent Planner. Dibuat oleh <strong>Zavira Zascha Amantha Kurniawan (NIM 3042311068)</strong>. Semua Hak Cipta Dilindungi.
          </p>
        </div>
      </footer>

    </div>
  );
}
