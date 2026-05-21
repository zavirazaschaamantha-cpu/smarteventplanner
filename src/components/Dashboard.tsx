/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Calendar, Users, Ticket, CheckSquare, BarChart3, Plus, Search,
  QrCode, Trash2, Mail, MapPin, Building, Phone, Key, HelpCircle,
  FileSpreadsheet, Activity, Sparkles, Filter, LogOut, CheckCircle,
  BadgeAlert, ArrowLeftRight, Check, RefreshCw, Layers
} from 'lucide-react';
import { Event, Participant, UserAccount } from '../types';
import { INITIAL_EVENTS, INITIAL_PARTICIPANTS } from '../data';

interface DashboardProps {
  user: UserAccount;
  onLogout: () => void;
}

export default function Dashboard({ user, onLogout }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<'ringkasan' | 'event' | 'peserta' | 'registrasi' | 'scanner'>('ringkasan');
  
  // State from LocalStorage or seed data
  const [events, setEvents] = useState<Event[]>([]);
  const [participants, setParticipants] = useState<Participant[]>([]);
  
  // Form states - Event
  const [showAddEvent, setShowAddEvent] = useState<boolean>(false);
  const [newEventName, setNewEventName] = useState<string>('');
  const [newEventDate, setNewEventDate] = useState<string>('');
  const [newEventTime, setNewEventTime] = useState<string>('');
  const [newEventLocation, setNewEventLocation] = useState<string>('');
  const [newEventCategory, setNewEventCategory] = useState<string>('Seminar');
  const [newEventQuota, setNewEventQuota] = useState<number>(100);
  const [newEventDesc, setNewEventDesc] = useState<string>('');
  
  // Form states - Participant Register
  const [regEventId, setRegEventId] = useState<string>('');
  const [regFullName, setRegFullName] = useState<string>('');
  const [regEmail, setRegEmail] = useState<string>('');
  const [regPhone, setRegPhone] = useState<string>('');
  const [regInstitution, setRegInstitution] = useState<string>('');
  const [generatedTicket, setGeneratedTicket] = useState<Participant | null>(null);
  const [regError, setRegError] = useState<string>('');
  const [regSuccess, setRegSuccess] = useState<string>('');

  // Scanner States
  const [manualTicketCode, setManualTicketCode] = useState<string>('');
  const [scannerFeedback, setScannerFeedback] = useState<{ success: boolean; message: string } | null>(null);
  
  // Filter States
  const [selectedEventFilter, setSelectedEventFilter] = useState<string>('all');
  const [searchPesertaQuery, setSearchPesertaQuery] = useState<string>('');
  
  // Load data initially
  useEffect(() => {
    const savedEvents = localStorage.getItem('event_planner_events');
    const savedParts = localStorage.getItem('event_planner_participants');
    
    if (savedEvents) {
      setEvents(JSON.parse(savedEvents));
    } else {
      setEvents(INITIAL_EVENTS);
      localStorage.setItem('event_planner_events', JSON.stringify(INITIAL_EVENTS));
    }
    
    if (savedParts) {
      setParticipants(JSON.parse(savedParts));
    } else {
      setParticipants(INITIAL_PARTICIPANTS);
      localStorage.setItem('event_planner_participants', JSON.stringify(INITIAL_PARTICIPANTS));
    }
  }, []);

  // Save changes helper
  const saveEvents = (updatedEvents: Event[]) => {
    setEvents(updatedEvents);
    localStorage.setItem('event_planner_events', JSON.stringify(updatedEvents));
  };

  const saveParticipants = (updatedParts: Participant[]) => {
    setParticipants(updatedParts);
    localStorage.setItem('event_planner_participants', JSON.stringify(updatedParts));
  };

  // Add event logic
  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEventName || !newEventDate || !newEventTime || !newEventLocation) {
      alert('Mohon isi semua data wajib event.');
      return;
    }
    
    const newEventObj: Event = {
      id: 'evt-' + Math.random().toString(36).substr(2, 9),
      name: newEventName,
      date: newEventDate,
      time: newEventTime,
      location: newEventLocation,
      category: newEventCategory,
      maxParticipants: Number(newEventQuota) || 100,
      description: newEventDesc,
      createdAt: new Date().toISOString()
    };

    const updated = [newEventObj, ...events];
    saveEvents(updated);
    
    // Reset forms
    setShowAddEvent(false);
    setNewEventName('');
    setNewEventDate('');
    setNewEventTime('');
    setNewEventLocation('');
    setNewEventDesc('');
    setNewEventQuota(100);
    
    alert(`Acara "${newEventObj.name}" berhasil dibuat!`);
  };

  // Delete event logic
  const handleDeleteEvent = (id: string, name: string) => {
    if (confirm(`Apakah Anda yakin ingin menghapus Event "${name}"?\nData semua peserta di event ini juga akan terhapus.`)) {
      const updatedEvents = events.filter(e => e.id !== id);
      const updatedParts = participants.filter(p => p.eventId !== id);
      saveEvents(updatedEvents);
      saveParticipants(updatedParts);
    }
  };

  // Mock Participant Register
  const handleRegisterParticipant = (e: React.FormEvent) => {
    e.preventDefault();
    setRegError('');
    setRegSuccess('');
    setGeneratedTicket(null);

    const targetEventId = regEventId || (events[0] ? events[0].id : '');
    if (!targetEventId) {
      setRegError('Silakan pilih event terlebih dahulu.');
      return;
    }

    if (!regFullName || !regEmail || !regPhone || !regInstitution) {
      setRegError('Mohon isi seluruh data pendaftaran peserta.');
      return;
    }

    const currentEvent = events.find(ev => ev.id === targetEventId);
    if (!currentEvent) {
      setRegError('Event tidak ditemukan.');
      return;
    }

    // Check quota
    const registeredCount = participants.filter(p => p.eventId === targetEventId).length;
    if (registeredCount >= currentEvent.maxParticipants) {
      setRegError(`Maaf, pendaftaran penuh! Kuota maksimal (${currentEvent.maxParticipants}) telah dicapai.`);
      return;
    }

    // Check duplicate email in same event
    const isDup = participants.some(p => p.eventId === targetEventId && p.email.toLowerCase() === regEmail.toLowerCase());
    if (isDup) {
      setRegError('Email ini sudah terdaftar sebagai peserta untuk event ini.');
      return;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const codeInitials = currentEvent.name.substring(0, 2).toUpperCase();
    const newPart: Participant = {
      id: 'part-' + Math.random().toString(36).substr(2, 9),
      eventId: targetEventId,
      fullName: regFullName,
      email: regEmail,
      phoneNumber: regPhone,
      institution: regInstitution,
      ticketCode: `TIC-${codeInitials}-${randomCode}`,
      status: 'Belum Hadir',
      registeredAt: new Date().toISOString()
    };

    const updated = [newPart, ...participants];
    saveParticipants(updated);

    setRegSuccess(`Registrasi Sukses! Tiket e-ticket digital "${newPart.ticketCode}" diterbitkan.`);
    setGeneratedTicket(newPart);

    // Reset input fields
    setRegFullName('');
    setRegEmail('');
    setRegPhone('');
    setRegInstitution('');
  };

  // Manual Scan simulation or Quick list code scan
  const executeScan = (code: string) => {
    setScannerFeedback(null);
    if (!code) return;

    const trimmedCode = code.trim().toUpperCase();
    const pIndex = participants.findIndex(p => p.ticketCode.toUpperCase() === trimmedCode);
    
    if (pIndex === -1) {
      setScannerFeedback({
        success: false,
        message: `Tiket "${trimmedCode}" tidak terdaftar dalam database sistem.`
      });
      return;
    }

    const participant = participants[pIndex];
    if (participant.status === 'Hadir') {
      setScannerFeedback({
        success: false,
        message: `Peserta "${participant.fullName}" sudah melakukan check-in sebelumnya pada ${new Date(participant.attendedAt || '').toLocaleTimeString()} WIB.`
      });
      return;
    }

    // Mark as attended
    const updated = [...participants];
    updated[pIndex] = {
      ...participant,
      status: 'Hadir',
      attendedAt: new Date().toISOString()
    };
    saveParticipants(updated);

    // Play virtual notification beep
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(660, audioCtx.currentTime); // high tone
      gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.15);
    } catch (e) {
      // Audio context might be restricted
    }

    setScannerFeedback({
      success: true,
      message: `PRESENSI BERHASIL!\n\nNama: ${participant.fullName}\nInstansi: ${participant.institution}\nKode: ${participant.ticketCode}\nStatus: HADIR`
    });
    setManualTicketCode('');
  };

  const handleManualScanSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeScan(manualTicketCode);
  };

  // Toggle single attendance status
  const toggleAttendance = (partId: string) => {
    const updated = participants.map(p => {
      if (p.id === partId) {
        return {
          ...p,
          status: p.status === 'Hadir' ? 'Belum Hadir' as const : 'Hadir' as const,
          attendedAt: p.status === 'Hadir' ? undefined : new Date().toISOString()
        };
      }
      return p;
    });
    saveParticipants(updated);
  };

  // Delete participant
  const handleDeleteParticipant = (partId: string, name: string) => {
    if (confirm(`Apakah Anda yakin ingin mengeluarkan peserta "${name}" dari registrasi?`)) {
      const updated = participants.filter(p => p.id !== partId);
      saveParticipants(updated);
    }
  };

  // Statistics calculation
  const getStats = () => {
    // Filtered lists
    const targetParts = selectedEventFilter === 'all' 
      ? participants 
      : participants.filter(p => p.eventId === selectedEventFilter);

    const targetEvents = selectedEventFilter === 'all'
      ? events
      : events.filter(e => e.id === selectedEventFilter);

    const totalEvents = targetEvents.length;
    const totalPendaftar = targetParts.length;
    const totalHadir = targetParts.filter(p => p.status === 'Hadir').length;
    const totalBelumHadir = totalPendaftar - totalHadir;
    const persentaseHadir = totalPendaftar > 0 ? Math.round((totalHadir / totalPendaftar) * 100) : 0;
    
    // Target event quota limit
    let totalKuota = 0;
    targetEvents.forEach(e => {
      totalKuota += e.maxParticipants;
    });

    return { totalEvents, totalPendaftar, totalHadir, totalBelumHadir, persentaseHadir, totalKuota };
  };

  const stats = getStats();

  return (
    <div className="min-h-screen bg-transparent font-sans flex flex-col">
      {/* Upper Banner */}
      <div className="bg-white/5 glass rounded-none border-b border-white/5 py-4 px-6 text-white shadow-xl">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-white/10 border border-white/20 text-pink-400">
              <Calendar className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display font-black text-lg">Event Planner Ku Dashboard</h2>
              <p className="text-xs text-purple-200 font-light">
                Penyelenggara: <strong className="text-white font-semibold">{user.name}</strong> &bull; Paket: <span className="font-mono bg-pink-500/30 text-pink-200 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold border border-pink-500/40 uppercase">{user.plan} Plan</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden lg:inline-block text-xs font-mono text-purple-300">UTC: 2026-05-21 13:00:40</span>
            <button
              onClick={onLogout}
              className="px-4 py-2 rounded-xl text-xs font-semibold bg-white/5 hover:bg-white/15 text-white transition-all flex items-center gap-1.5 border border-white/10 cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" /> Keluar
            </button>
          </div>
        </div>
      </div>

      {/* Main Workspace Frame */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 w-full">
        
        {/* Navigation Sidebar Drawer */}
        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white/5 glass p-4 shadow-xl">
            <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-neutral-400 block px-3 mb-2 font-semibold">WORKSPACE MENU</span>
            <div className="space-y-1">
              <button
                onClick={() => setActiveTab('ringkasan')}
                className={`w-full py-3 px-4 rounded-xl text-left text-sm font-semibold flex items-center gap-3 transition-all cursor-pointer ${
                  activeTab === 'ringkasan' 
                    ? 'bg-white/10 text-pink-300 border-l-4 border-pink-500'
                    : 'text-neutral-300 hover:bg-white/5 hover:text-white border-l-4 border-transparent'
                }`}
              >
                <BarChart3 className="h-4.5 w-4.5 shrink-0" />
                <span>Ringkasan & Analitik</span>
              </button>

              <button
                onClick={() => setActiveTab('event')}
                className={`w-full py-3 px-4 rounded-xl text-left text-sm font-semibold flex items-center gap-3 transition-all cursor-pointer ${
                  activeTab === 'event' 
                    ? 'bg-white/10 text-pink-300 border-l-4 border-pink-500'
                    : 'text-neutral-300 hover:bg-white/5 hover:text-white border-l-4 border-transparent'
                }`}
              >
                <Calendar className="h-4.5 w-4.5 shrink-0" />
                <span>Kelola Event ({events.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('registrasi')}
                className={`w-full py-3 px-4 rounded-xl text-left text-sm font-semibold flex items-center gap-3 transition-all cursor-pointer ${
                  activeTab === 'registrasi' 
                    ? 'bg-white/10 text-pink-300 border-l-4 border-pink-500'
                    : 'text-neutral-300 hover:bg-white/5 hover:text-white border-l-4 border-transparent'
                }`}
              >
                <Ticket className="h-4.5 w-4.5 shrink-0" />
                <span>Simulasi Pendaftaran</span>
              </button>

              <button
                onClick={() => setActiveTab('peserta')}
                className={`w-full py-3 px-4 rounded-xl text-left text-sm font-semibold flex items-center gap-3 transition-all cursor-pointer ${
                  activeTab === 'peserta' 
                    ? 'bg-white/10 text-pink-300 border-l-4 border-pink-500'
                    : 'text-neutral-300 hover:bg-white/5 hover:text-white border-l-4 border-transparent'
                }`}
              >
                <Users className="h-4.5 w-4.5 shrink-0" />
                <span>Daftar Peserta ({participants.length})</span>
              </button>

              <button
                onClick={() => setActiveTab('scanner')}
                className={`w-full py-3 px-4 rounded-xl text-left text-sm font-semibold flex items-center gap-3 transition-all cursor-pointer ${
                  activeTab === 'scanner' 
                    ? 'bg-white/10 text-pink-300 border-l-4 border-pink-500'
                    : 'text-neutral-300 hover:bg-white/5 hover:text-white border-l-4 border-transparent'
                }`}
              >
                <QrCode className="h-4.5 w-4.5 shrink-0 animate-pulse text-pink-400" />
                <span className="flex items-center gap-1.5 font-semibold">
                  Scanner Kehadiran
                  <span className="bg-emerald-500 text-white text-[9px] px-1.5 py-0.5 rounded-full font-black uppercase">LIVE</span>
                </span>
              </button>
            </div>
          </div>

          {/* Quick Filters */}
          <div className="bg-white/5 glass p-4 shadow-xl text-left">
            <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-neutral-400 block px-2 mb-2 flex items-center gap-1 font-semibold">
              <Filter className="h-3 w-3 text-pink-400" /> FILTER EVENT SAAT INI
            </span>
            <select
              value={selectedEventFilter}
              onChange={(e) => setSelectedEventFilter(e.target.value)}
              className="w-full text-xs p-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 focus:border-purple-500 outline-none text-white font-medium cursor-pointer"
            >
              <option value="all" className="bg-neutral-950 text-white">Semua Event ({events.length})</option>
              {events.map(ev => (
                <option key={ev.id} value={ev.id} className="bg-neutral-950 text-white">{ev.name}</option>
              ))}
            </select>
          </div>

          <div className="p-4 bg-white/5 glass border border-white/5 shadow-lg text-left">
            <span className="text-[9px] font-mono font-bold bg-white/10 text-pink-300 py-0.5 px-2 rounded border border-white/10 uppercase tracking-widest leading-none">ANALISIS AKADEMIK</span>
            <h4 className="font-display font-bold text-sm mt-3 text-white">SmartEvent SaaS Cloud</h4>
            <p className="text-[11px] text-neutral-300 mt-1.5 leading-relaxed font-light">
              Dibuat guna menguji efisiensi penanganan data pendaftar dan sensor absensi terintegrasi untuk seminar & lokakarya.
            </p>
            <div className="mt-4 pt-3 border-t border-white/10 text-[10px] text-neutral-400 flex justify-between items-center font-light">
              <span>Zavira Zascha A. K.</span>
              <span>NIM. 3042311068</span>
            </div>
          </div>
        </div>

        {/* Dynamic Inner Workspace Panel */}
        <div className="lg:col-span-9 space-y-6">

          {/* Tab 1: Ringkasan */}
          {activeTab === 'ringkasan' && (
            <div className="space-y-6 animate-fade-in text-left">
              
              {/* Header Tab */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <h1 className="font-display font-extrabold text-2xl text-white">Analisis Real-time Acara</h1>
                  <p className="text-xs text-neutral-400 font-light font-regular">Memonitor pendaftar masuk dan log kehadiran secara instan.</p>
                </div>
                
                {/* Clear local persistence backup */}
                <button
                  onClick={() => {
                    if (confirm('Atur ulang seluruh database kembali ke cetakan awal?')) {
                      localStorage.removeItem('event_planner_events');
                      localStorage.removeItem('event_planner_participants');
                      window.location.reload();
                    }
                  }}
                  className="px-3 py-1.5 border border-dashed border-white/10 hover:border-purple-500 bg-white/5 hover:bg-white/10 rounded-lg text-xs font-mono font-bold text-purple-300 flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="h-3.5 w-3.5" /> Reset Database Demo
                </button>
              </div>

              {/* Statistics Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white/5 glass p-5 shadow-lg hover:bg-white/10 transition-colors">
                  <span className="text-[10px] font-mono font-bold text-neutral-400 block uppercase">TOTAL EVENT</span>
                  <div className="flex items-baseline justify-between mt-2">
                    <span className="text-3xl font-display font-bold text-white">{stats.totalEvents}</span>
                    <span className="h-8 w-8 flex items-center justify-center rounded-lg bg-pink-500/10 text-pink-400 border border-pink-500/20">
                      <Calendar className="h-4.5 w-4.5" />
                    </span>
                  </div>
                  <p className="text-[10px] text-neutral-400 mt-1 font-light">Kuota Terpadu: <strong className="font-medium text-white">{stats.totalKuota}</strong></p>
                </div>

                <div className="bg-white/5 glass p-5 shadow-lg hover:bg-white/10 transition-colors">
                  <span className="text-[10px] font-mono font-bold text-neutral-400 block uppercase">TOTAL PENDAFTAR</span>
                  <div className="flex items-baseline justify-between mt-2">
                    <span className="text-3xl font-display font-bold text-white">{stats.totalPendaftar}</span>
                    <span className="h-8 w-8 flex items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                      <Users className="h-4.5 w-4.5" />
                    </span>
                  </div>
                  <p className="text-[10px] text-neutral-400 mt-1 font-light">Sistem Registrasi Online</p>
                </div>

                <div className="bg-white/5 glass p-5 shadow-lg hover:bg-white/10 transition-colors">
                  <span className="text-[10px] font-mono font-bold text-emerald-400 block uppercase">PESERTA HADIR</span>
                  <div className="flex items-baseline justify-between mt-2">
                    <span className="text-3xl font-display font-bold text-emerald-400">{stats.totalHadir}</span>
                    <span className="h-8 w-8 flex items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      <CheckCircle className="h-4.5 w-4.5" />
                    </span>
                  </div>
                  <p className="text-[10px] text-neutral-400 mt-1 font-light">Selesai Scan Presensi</p>
                </div>

                <div className="bg-white/5 glass p-5 shadow-lg hover:bg-white/10 transition-colors">
                  <span className="text-[10px] font-mono font-bold text-purple-400 block uppercase">PERSENTASE HADIR</span>
                  <div className="flex items-baseline justify-between mt-2">
                    <span className="text-3xl font-display font-bold text-purple-300">{stats.persentaseHadir}%</span>
                    <span className="h-8 w-8 flex items-center justify-center rounded-lg bg-purple-500/10 text-purple-300 border border-purple-500/20">
                      <BarChart3 className="h-4.5 w-4.5" />
                    </span>
                  </div>
                  {/* Progress Line */}
                  <div className="w-full bg-white/15 h-1 rounded-full overflow-hidden mt-3.5">
                    <div 
                      className="bg-gradient-to-r from-pink-500 to-purple-600 h-1 rounded-full transition-all duration-500" 
                      style={{ width: `${stats.persentaseHadir}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Graphic Custom Line Chart SVG */}
              <div className="bg-white/5 glass p-6 shadow-lg">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h3 className="font-display font-bold text-white text-base">Metrik Kehadiran & Pendaftaran</h3>
                    <p className="text-xs text-neutral-400 font-light">Hubungan kumulatif pendaftar vs konfirmasi scanner kehadiran.</p>
                  </div>
                  <span className="text-xs font-mono font-bold py-1 px-2.5 bg-white/10 rounded-lg text-neutral-300 border border-white/5">
                    Real-time SVG Chart
                  </span>
                </div>

                {/* SVG Graph Drawing */}
                <div className="relative w-full h-64 border-b border-l border-white/10 rounded-bl-lg">
                  <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-40 text-[10px] font-mono text-neutral-400 pb-2 font-light">
                    <div className="border-b border-dashed border-white/5 pt-1">Target Kuota Maksimum</div>
                    <div className="border-b border-dashed border-white/5">Peserta Terdaftar Maksimal</div>
                    <div className="border-b border-dashed border-white/5">Setengah Kapasitas</div>
                    <div />
                  </div>

                  {/* Drawing Interactive Columns for each Event */}
                  <div className="absolute inset-x-0 bottom-0 top-12 flex justify-around items-end px-4">
                    {events.map((ev) => {
                      const allReg = participants.filter(p => p.eventId === ev.id).length;
                      const allAtt = participants.filter(p => p.eventId === ev.id && p.status === 'Hadir').length;
                      
                      // Max percent calculations
                      const regPct = Math.min((allReg / ev.maxParticipants) * 100, 100);
                      const attPct = Math.min((allAtt / ev.maxParticipants) * 100, 100);

                      return (
                        <div key={ev.id} className="flex flex-col items-center gap-2 group w-1/4">
                          <div className="flex gap-2 items-end h-32 w-full justify-center">
                            {/* Registration Column */}
                            <div 
                              className="w-6 sm:w-10 bg-gradient-to-t from-pink-400 to-pink-500 rounded-t-lg hover:opacity-95 transition-all shadow-md relative"
                              style={{ height: `${Math.max(regPct, 12)}%` }}
                            >
                              <span className="absolute -top-7 left-1/2 -translate-x-1/2 scale-0 group-hover:scale-100 bg-neutral-900 border border-white/10 text-white text-[10px] py-1 px-2 rounded-md font-mono whitespace-nowrap z-10 duration-200">
                                Pendaftar: {allReg}
                              </span>
                            </div>

                            {/* Attendance Column */}
                            <div 
                              className="w-6 sm:w-10 bg-gradient-to-t from-purple-500 to-purple-700 rounded-t-lg hover:opacity-95 transition-all shadow-md relative"
                              style={{ height: `${Math.max(attPct, 12)}%` }}
                            >
                              <span className="absolute -top-7 left-1/2 -translate-x-1/2 scale-0 group-hover:scale-100 bg-neutral-900 border border-white/10 text-white text-[10px] py-1 px-2 rounded-md font-mono whitespace-nowrap z-10 duration-200">
                                Log Hadir: {allAtt}
                              </span>
                            </div>
                          </div>

                          <span className="text-[10px] font-display font-medium text-neutral-300 truncate max-w-[120px] text-center font-light">
                            {ev.name.split(' ')[0]} {ev.name.split(' ')[1] || ''}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Grid Legend */}
                <div className="flex gap-6 justify-center items-center mt-4 text-[11px] font-sans font-light">
                  <div className="flex items-center gap-1.5 text-neutral-300">
                    <div className="h-3 w-3 bg-pink-500 rounded-sm" />
                    <span>Peserta Terdaftar / Terdaftar</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-neutral-300">
                    <div className="h-3 w-3 bg-purple-600 rounded-sm" />
                    <span>Presensi Hadir (Pintu Masuk)</span>
                  </div>
                </div>
              </div>

              {/* Bottom widgets and logs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-12">
                {/* Recent Registrations Logs */}
                <div className="bg-white/5 glass p-5 text-left shadow-lg">
                  <h3 className="font-display font-bold text-white text-sm mb-4 flex items-center gap-2">
                    <Activity className="h-4.5 w-4.5 text-pink-400" /> Log Aktivitas Pendaftaran Terkini
                  </h3>
                  <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                    {participants.slice(0, 5).map((part) => {
                      const associatedEvent = events.find(e => e.id === part.eventId);
                      return (
                        <div key={part.id} className="p-3 bg-white/5 rounded-xl border border-white/5 flex items-start justify-between">
                          <div className="text-left">
                            <h4 className="text-xs font-bold text-white">{part.fullName}</h4>
                            <p className="text-[10px] text-neutral-400 font-mono mt-0.5">{part.institution} &bull; {part.ticketCode}</p>
                            <p className="text-[10px] text-purple-300 mt-1 italic shrink-0 max-w-[180px] truncate font-light">
                              Mendaftar {associatedEvent?.name || 'Event'}
                            </p>
                          </div>
                          <span className={`text-[9px] px-2 py-0.5 font-bold rounded-full font-mono ${
                            part.status === 'Hadir' 
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                              : 'bg-white/10 text-neutral-300 border border-white/5'
                          }`}>
                            {part.status}
                          </span>
                        </div>
                      );
                    })}
                    {participants.length === 0 && (
                      <p className="text-xs text-neutral-400 text-center py-6 font-light">Belum ada pendaftar masuk.</p>
                    )}
                  </div>
                </div>

                {/* SWOT Brief Quick Reference */}
                <div className="bg-white/5 glass p-5 text-left shadow-lg flex flex-col justify-between">
                  <div>
                    <h3 className="font-display font-bold text-white text-sm mb-2 flex items-center gap-1.5">
                      <Sparkles className="h-4.5 w-4.5 text-purple-300" /> Keunggulan SmartEvent Planner
                    </h3>
                    <p className="text-xs text-neutral-400 leading-relaxed font-light">
                      Sistem basis SaaS kami memantau ketertiban pendaftaran dan absensi secara real-time. Dengan tiket digital QR, antrean panjang di pintu masuk akan berkurang hingga 95% untuk kelancaran jalannya acara seminar atau lokakarya.
                    </p>

                    <div className="my-4 border-t border-white/10" />

                    <div className="space-y-2 text-xs font-light">
                      <div className="flex items-center gap-2 text-neutral-300">
                        <Check className="h-4 w-4 text-emerald-400 shrink-0" />
                        <span>Sistem Tiket Digital Responsif</span>
                      </div>
                      <div className="flex items-center gap-2 text-neutral-300">
                        <Check className="h-4 w-4 text-emerald-400 shrink-0" />
                        <span>Ekspor Laporan Kehadiran Fleksibel</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveTab('scanner')}
                    className="w-full mt-4 py-2 px-3 bg-gradient-to-r from-fuchsia-500 to-purple-600 hover:shadow-lg hover:shadow-pink-500/20 text-white rounded-xl text-xs font-display font-bold transition-all text-center cursor-pointer"
                  >
                    Buka Simulator Scanner Presensi
                  </button>
                </div>
              </div>

            </div>
          )}

          {/* Tab 2: Kelola Event */}
          {activeTab === 'event' && (
            <div className="space-y-6 animate-fade-in text-left">
              <div className="flex justify-between items-center">
                <div>
                  <h1 className="font-display font-extrabold text-2xl text-white">Kelola Event ({events.length})</h1>
                  <p className="text-xs text-neutral-400 font-light">Buat, modifikasi, dan pantau status event seminar/workshop aktif.</p>
                </div>

                <button
                  onClick={() => setShowAddEvent(!showAddEvent)}
                  className="px-4 py-2 rounded-xl text-xs font-display font-bold text-white bg-gradient-to-r from-pink-500 to-purple-600 shadow-sm flex items-center gap-1 hover:shadow-lg cursor-pointer transition-all"
                >
                  <Plus className="h-4 w-4" /> Buat Event Baru
                </button>
              </div>

              {showAddEvent && (
                <div className="bg-white/5 glass p-6 shadow-xl relative overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-pink-500 to-purple-600" />
                  
                  <h3 className="font-display font-bold text-white text-base mb-4">Informasi Event Baru</h3>
                  <form onSubmit={handleCreateEvent} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-neutral-350 mb-1.5">Nama Event</label>
                      <input
                        type="text"
                        value={newEventName}
                        onChange={(e) => setNewEventName(e.target.value)}
                        placeholder="Contoh: Seminar Vokasi Digital Marketing"
                        className="w-full text-xs p-2.5 rounded-xl border border-white/10 bg-white/5 text-white outline-none focus:border-pink-500 focus:bg-neutral-900 transition-all font-light"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-neutral-350 mb-1.5">Kategori / Sektor</label>
                      <select
                        value={newEventCategory}
                        onChange={(e) => setNewEventCategory(e.target.value)}
                        className="w-full text-xs p-2.5 rounded-xl border border-white/10 bg-white/5 text-white outline-none focus:border-pink-500 cursor-pointer font-light [color-scheme:dark]"
                      >
                        <option value="Institusi Pendidikan" className="bg-neutral-950 text-white">Institusi Pendidikan</option>
                        <option value="Workshop Teknik" className="bg-neutral-950 text-white">Workshop Teknik</option>
                        <option value="Komunitas" className="bg-neutral-950 text-white">Komunitas</option>
                        <option value="Perusahaan" className="bg-neutral-950 text-white">Perusahaan</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-neutral-350 mb-1.5">Tanggal Pelaksanaan</label>
                      <input
                        type="date"
                        value={newEventDate}
                        onChange={(e) => setNewEventDate(e.target.value)}
                        className="w-full text-xs p-2.5 rounded-xl border border-white/10 bg-white/5 text-white outline-none focus:border-pink-500 transition-all font-light [color-scheme:dark]"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-neutral-350 mb-1.5">Waktu / Jam</label>
                      <input
                        type="text"
                        value={newEventTime}
                        onChange={(e) => setNewEventTime(e.target.value)}
                        placeholder="Contoh: 09:00 - 12:00 WIB"
                        className="w-full text-xs p-2.5 rounded-xl border border-white/10 bg-white/5 text-white outline-none focus:border-pink-500 transition-all font-light"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-neutral-350 mb-1.5">Tempat / Lokasi</label>
                      <input
                        type="text"
                        value={newEventLocation}
                        onChange={(e) => setNewEventLocation(e.target.value)}
                        placeholder="Contoh: Aula lt.3 Gedung TI"
                        className="w-full text-xs p-2.5 rounded-xl border border-white/10 bg-white/5 text-white outline-none focus:border-pink-500 transition-all font-light"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-neutral-350 mb-1.5">Maksimal Kuota Peserta</label>
                      <input
                        type="number"
                        min="1"
                        value={newEventQuota}
                        onChange={(e) => setNewEventQuota(Number(e.target.value))}
                        className="w-full text-xs p-2.5 rounded-xl border border-white/10 bg-white/5 text-white outline-none focus:border-pink-500 transition-all font-light"
                        required
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-semibold text-neutral-350 mb-1.5">Deskripsi Ringkas</label>
                      <textarea
                        value={newEventDesc}
                        onChange={(e) => setNewEventDesc(e.target.value)}
                        placeholder="Uraian rinci dasar agenda acara..."
                        rows={3}
                        className="w-full text-xs p-2.5 rounded-xl border border-white/10 bg-white/5 text-white outline-none focus:border-pink-500 transition-all font-light"
                      />
                    </div>

                    <div className="sm:col-span-2 flex justify-end gap-3 pt-4 border-t border-white/10">
                      <button
                        type="button"
                        onClick={() => setShowAddEvent(false)}
                        className="px-4 py-2 border border-white/10 hover:bg-white/10 rounded-xl text-xs font-bold text-neutral-300 cursor-pointer transition-colors"
                      >
                         Batal
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 bg-gradient-to-r from-pink-500 to-purple-600 hover:shadow-lg text-white font-bold rounded-xl text-xs cursor-pointer transition-all"
                      >
                        Simpan & Publikasikan
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Events List Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-12">
                {events.map((ev) => {
                  const evParticipants = participants.filter(p => p.eventId === ev.id);
                  const enrolledCount = evParticipants.length;
                  const attendedCount = evParticipants.filter(p => p.status === 'Hadir').length;
                  const percentOfQuota = Math.round((enrolledCount / ev.maxParticipants) * 100);

                  return (
                    <div key={ev.id} className="bg-white/5 glass p-5 shadow-lg flex flex-col justify-between h-80 relative overflow-hidden group hover:border-pink-500/50 hover:bg-white/10 transition-all duration-300">
                      
                      {/* Accent Category Tag */}
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-[9px] font-mono font-bold py-0.5 px-2.5 rounded-full border border-pink-500/20 bg-pink-500/15 text-pink-300">
                          {ev.category}
                        </span>
                        
                        <button
                          onClick={() => handleDeleteEvent(ev.id, ev.name)}
                          className="p-1.5 text-neutral-450 hover:text-red-400 hover:bg-white/10 rounded-lg transition-colors cursor-pointer"
                          title="Hapus Event ini"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      {/* Info Detail */}
                      <div className="space-y-4">
                        <div>
                          <h3 className="font-display font-bold text-white text-base group-hover:text-pink-300 transition-colors truncate-2-lines">
                            {ev.name}
                          </h3>
                          <p className="text-[11px] text-neutral-300 truncate-2-lines mt-1 font-light leading-relaxed">{ev.description || 'Tidak ada deskripsi rinci.'}</p>
                        </div>

                        <div className="grid grid-cols-2 gap-2 text-xs text-neutral-300 font-light">
                          <div className="flex items-center gap-1.5">
                            <Calendar className="h-3.5 w-3.5 text-purple-400 shrink-0" />
                            <span className="truncate">{ev.date}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5 text-pink-450 text-pink-400 shrink-0" />
                            <span className="truncate">{ev.location}</span>
                          </div>
                        </div>
                      </div>

                      {/* Quota Progress */}
                      <div className="space-y-1.5 mt-4 pt-4 border-t border-white/10">
                        <div className="flex justify-between text-xs font-medium text-neutral-300">
                          <span>Pendaftar: <strong className="text-white font-semibold">{enrolledCount}</strong> / {ev.maxParticipants} orang</span>
                          <span className="text-pink-300 font-mono text-[11px] font-bold">{percentOfQuota}%</span>
                        </div>
                        <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                          <div 
                            className="bg-gradient-to-r from-pink-500 to-purple-600 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${Math.min(percentOfQuota, 100)}%` }}
                          />
                        </div>
                        <div className="flex justify-between text-[11px] text-neutral-400 font-mono mt-1 font-light">
                          <span>Presensi Scan: <strong className="text-emerald-400">{attendedCount} Hadir</strong></span>
                          <span>Batas Kuota Event</span>
                        </div>
                      </div>

                    </div>
                  );
                })}
                {events.length === 0 && (
                  <div className="col-span-2 text-center py-12 text-neutral-400 font-light">
                    Belum terdapat agenda event terdaftar di sistem.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Tab 3: Simulasi Registrasi */}
          {activeTab === 'registrasi' && (
            <div className="space-y-6 animate-fade-in text-left">
              <div>
                <h1 className="font-display font-extrabold text-2xl text-white">Registrasi Peserta Baru</h1>
                <p className="text-xs text-neutral-400 font-light">Formulir pendaftaran digital online. Simulasikan registrasi mandiri untuk menerbitkan tiket QR.</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Form Registration Card */}
                <div className="lg:col-span-7 bg-white/5 glass p-6 sm:p-8 rounded-3xl shadow-xl relative">
                  <h3 className="font-display font-bold text-white text-base mb-6 pb-2.5 border-b border-white/10">
                    Formulir Registrasi Mandiri
                  </h3>

                  {regError && (
                    <div className="mb-4 rounded-xl bg-red-500/10 p-3 text-xs text-red-300 border border-red-500/20 font-medium">
                      {regError}
                    </div>
                  )}

                  {regSuccess && (
                    <div className="mb-4 rounded-xl bg-emerald-500/10 p-3 text-xs text-emerald-300 font-medium border border-emerald-500/20 flex items-center gap-1.5">
                      <Check className="h-4 w-4 text-emerald-400" />
                      {regSuccess}
                    </div>
                  )}

                  <form onSubmit={handleRegisterParticipant} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-neutral-300 mb-1.5">Pilih Agenda Event</label>
                      <select
                        value={regEventId}
                        onChange={(e) => setRegEventId(e.target.value)}
                        className="w-full text-xs p-2.5 rounded-xl border border-white/10 bg-white/5 text-white outline-none focus:border-pink-500 cursor-pointer font-light [color-scheme:dark]"
                      >
                        {events.map((ev) => (
                          <option key={ev.id} value={ev.id} className="bg-neutral-950 text-white">
                            {ev.name} ({participants.filter(p => p.eventId === ev.id).length}/{ev.maxParticipants} Kuota)
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-neutral-300 mb-1.5">Nama Lengkap Peserta</label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-450">
                          <Users className="h-4 w-4" />
                        </span>
                        <input
                          type="text"
                          value={regFullName}
                          onChange={(e) => setRegFullName(e.target.value)}
                          placeholder="Zavira Zascha Amantha Kurniawan"
                          className="w-full text-xs py-2.5 pl-10 pr-4 rounded-xl border border-white/10 bg-white/5 text-white outline-none focus:border-pink-500 focus:bg-neutral-900 transition-all font-light"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-neutral-300 mb-1.5">Alamat Email</label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-450">
                          <Mail className="h-4 w-4" />
                        </span>
                        <input
                          type="email"
                          value={regEmail}
                          onChange={(e) => setRegEmail(e.target.value)}
                          placeholder="zavirazaschaamantha@gmail.com"
                          className="w-full text-xs py-2.5 pl-10 pr-4 rounded-xl border border-white/10 bg-white/5 text-white outline-none focus:border-pink-500 focus:bg-neutral-900 transition-all font-light"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-neutral-300 mb-1.5">Institusi / Universitas / Korporasi</label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-450">
                          <Building className="h-4 w-4" />
                        </span>
                        <input
                          type="text"
                          value={regInstitution}
                          onChange={(e) => setRegInstitution(e.target.value)}
                          placeholder="Politeknik Negeri Bengkalis"
                          className="w-full text-xs py-2.5 pl-10 pr-4 rounded-xl border border-white/10 bg-white/5 text-white outline-none focus:border-pink-500 focus:bg-neutral-900 transition-all font-light"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-neutral-300 mb-1.5">Nomor Handphone (WhatsApp)</label>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-450">
                          <Phone className="h-4 w-4" />
                        </span>
                        <input
                          type="tel"
                          value={regPhone}
                          onChange={(e) => setRegPhone(e.target.value)}
                          placeholder="Contoh: 081373423110"
                          className="w-full text-xs py-2.5 pl-10 pr-4 rounded-xl border border-white/10 bg-white/5 text-white outline-none focus:border-pink-500 focus:bg-neutral-900 transition-all font-light"
                          required
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 px-4 font-display font-semibold text-white rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 hover:shadow-lg hover:shadow-pink-500/20 transition-all text-xs mt-2 cursor-pointer"
                    >
                      Daftar Sekarang & Terbitkan Tiket
                    </button>
                  </form>
                </div>

                {/* Printable digital ticket display */}
                <div className="lg:col-span-5 space-y-4">
                  <span className="text-[10px] font-mono font-bold text-neutral-400 block tracking-wider">HASIL TIKET ELEKTRONIK</span>
                  
                  {generatedTicket ? (
                    <div className="bg-gradient-to-br from-purple-950/80 to-neutral-950 text-white rounded-3xl p-5 shadow-2xl border border-white/15 relative overflow-hidden">
                      {/* Ticket circles cut with dark backdrop color */}
                      <div className="absolute -left-3 top-1/2 -translate-y-1/2 h-6 w-6 rounded-full bg-[#0f0720] border-r border-white/10" />
                      <div className="absolute -right-3 top-1/2 -translate-y-1/2 h-6 w-6 rounded-full bg-[#0f0720] border-l border-white/10" />
                      
                      <div className="pb-4 border-b border-dashed border-white/20 text-center relative">
                        <span className="font-mono text-[9px] uppercase tracking-wider text-pink-300 font-bold bg-pink-500/15 py-0.5 px-2 rounded border border-pink-500/20">
                          SmartEvent Planner E-Ticket
                        </span>
                        <h4 className="font-display font-black text-sm mt-3 text-white">
                          {events.find(e => e.id === generatedTicket.eventId)?.name || 'Seminar Nasional'}
                        </h4>
                      </div>

                      <div className="py-5 grid grid-cols-12 gap-4 items-center">
                        <div className="col-span-7 space-y-3 text-xs">
                          <div>
                            <span className="text-[10px] text-neutral-400 block font-light">NAMA PESERTA</span>
                            <strong className="text-white text-xs font-semibold">{generatedTicket.fullName}</strong>
                          </div>
                          <div>
                            <span className="text-[10px] text-neutral-400 block font-light">INSTITUSI</span>
                            <span className="text-white truncate block max-w-[150px] font-light">{generatedTicket.institution}</span>
                          </div>
                          <div>
                            <span className="text-[10px] text-neutral-400 block font-light">KODE UNIK TIKET</span>
                            <strong className="font-mono text-purple-300 text-xs font-semibold">{generatedTicket.ticketCode}</strong>
                          </div>
                        </div>

                        {/* QR Code Graphic Mockup */}
                        <div className="col-span-5 flex flex-col items-center gap-1 bg-white p-2.5 rounded-2xl">
                          <div className="h-20 w-20 border-2 border-slate-900 rounded bg-slate-100 flex flex-wrap items-center justify-center p-1 relative">
                            {/* Structured QR matrix block look */}
                            <div className="grid grid-cols-4 gap-1 w-full h-full opacity-90">
                              <div className="bg-slate-900 rounded-xs" />
                              <div className="bg-slate-900 rounded-xs" />
                              <div className="bg-slate-100" />
                              <div className="bg-slate-900 rounded-xs" />
                              <div className="bg-slate-100" />
                              <div className="bg-slate-900 rounded-xs" />
                              <div className="bg-slate-900 rounded-xs" />
                              <div className="bg-slate-100" />
                              <div className="bg-slate-900 rounded-xs" />
                              <div className="bg-slate-100" />
                              <div className="bg-slate-900 rounded-xs" />
                              <div className="bg-slate-900 rounded-xs" />
                              <div className="bg-slate-900 rounded-xs" />
                              <div className="bg-slate-900 rounded-xs" />
                              <div className="bg-slate-100" />
                              <div className="bg-slate-900 rounded-xs" />
                            </div>
                            <div className="absolute inset-0 m-auto h-4 w-4 bg-white rounded-md border border-neutral-200 flex items-center justify-center">
                              <Calendar className="h-2.5 w-2.5 text-pink-650 text-pink-600" />
                            </div>
                          </div>
                          <span className="text-[8px] font-mono font-bold text-neutral-800 leading-none mt-1">
                            PINDAI PINTU
                          </span>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-dashed border-white/20 flex justify-between items-center text-[10px] text-neutral-400 font-mono">
                        <span>Zavira Zascha A. K.</span>
                        <span className="text-pink-300 font-bold capitalize">{generatedTicket.status}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="border border-dashed border-white/10 bg-white/5 rounded-3xl p-8 text-center h-52 flex flex-col items-center justify-center text-neutral-400 text-xs font-light">
                      <Ticket className="h-10 w-10 text-neutral-500 mb-2" />
                      <span>Belum terdapat cetak e-ticket baru. Isilah formulir registrasi mandiri di samping untuk instan memproduksi tiket digital.</span>
                    </div>
                  )}

                  {/* QR Scan tip */}
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-xs text-neutral-350 text-left space-y-1 font-light">
                    <span className="font-bold text-pink-300 font-display block">Saran Simulasi:</span>
                    <p className="text-[11px] leading-relaxed">
                      E-Ticket ini berisikan QR Code visual. Setelah berhasil dicetak, buka tab <strong className="text-purple-300 font-medium">Scanner Kehadiran</strong> dan pilih atau salin kode tiket untuk meniru proses tap-check-in di gerbang presensi.
                    </p>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* Tab 4: Peserta */}
          {activeTab === 'peserta' && (
            <div className="space-y-6 animate-fade-in text-left">
              <div>
                <h1 className="font-display font-extrabold text-2xl text-white">Daftar Peserta Terdaftar ({participants.length})</h1>
                <p className="text-xs text-neutral-400 font-light">Melihat, menyunting, menghapus, serta mengontrol status check-in peserta terdaftar.</p>
              </div>

              {/* Table Utility Search Bar */}
              <div className="flex flex-col sm:flex-row gap-4 justify-between items-stretch">
                <div className="relative flex-1">
                  <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-neutral-400">
                    <Search className="h-4.5 w-4.5" />
                  </span>
                  <input
                    type="text"
                    value={searchPesertaQuery}
                    onChange={(e) => setSearchPesertaQuery(e.target.value)}
                    placeholder="Cari berdasarkan nama, institusi, atau kode tiket..."
                    className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pl-10 pr-4 text-xs font-light text-white outline-none focus:border-pink-500 shadow-lg font-light transition-all"
                  />
                </div>

                {/* Simulated XLS / CSV Excel Export */}
                <button
                  onClick={() => {
                    const csvContent = "Nama,Email,Institusi,Kode Tiket,Status,Jam Hadir\n" + 
                      participants.map(p => `"${p.fullName}","${p.email}","${p.institution}","${p.ticketCode}","${p.status}","${p.attendedAt || '-'}"`).join("\n");
                    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
                    const url = URL.createObjectURL(blob);
                    const link = document.createElement("a");
                    link.setAttribute("href", url);
                    link.setAttribute("download", `laporan_smartevent_${selectedEventFilter}.csv`);
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                  }}
                  className="px-4 py-2.5 rounded-xl border border-emerald-500/20 bg-emerald-500/15 text-emerald-300 font-semibold text-xs flex items-center gap-1.5 hover:bg-emerald-500/25 transition-all cursor-pointer shadow-sm"
                >
                  <FileSpreadsheet className="h-4.5 w-4.5 text-emerald-450" /> Ekspor XLS Pendaftar
                </button>
              </div>

              {/* Participants Directory Table */}
              <div className="bg-white/5 glass shadow-xl overflow-hidden rounded-3xl border border-white/10">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-white/10 border-b border-white/10 font-mono text-[10px] text-neutral-300 uppercase font-bold tracking-wider">
                        <th className="py-3.5 px-6">Peserta & Institusi</th>
                        <th className="py-3.5 px-4">Kontak & Email</th>
                        <th className="py-3.5 px-4 font-bold text-pink-300">Kode Tiket</th>
                        <th className="py-3.5 px-4 text-center">Status</th>
                        <th className="py-3.5 px-6 text-right">Opsi Operasi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5 text-xs">
                      {participants
                        .filter(p => selectedEventFilter === 'all' || p.eventId === selectedEventFilter)
                        .filter(p => !searchPesertaQuery || p.fullName.toLowerCase().includes(searchPesertaQuery.toLowerCase()) || p.institution.toLowerCase().includes(searchPesertaQuery.toLowerCase()) || p.ticketCode.toLowerCase().includes(searchPesertaQuery.toLowerCase()))
                        .map((part) => (
                          <tr key={part.id} className="hover:bg-white/5 transition-colors">
                            <td className="py-4 px-6 text-left">
                              <span className="font-semibold text-white block text-xs">{part.fullName}</span>
                              <span className="text-[10px] text-neutral-400 font-light block mt-0.5">{part.institution}</span>
                            </td>
                            <td className="py-4 px-4 text-left">
                              <span className="text-neutral-300 block font-light">{part.email}</span>
                              <span className="text-[10px] text-neutral-400 font-mono block mt-0.5 font-light">{part.phoneNumber}</span>
                            </td>
                            <td className="py-4 px-4 font-mono font-bold text-pink-300">
                              {part.ticketCode}
                            </td>
                            <td className="py-4 px-4 text-center">
                              <button 
                                onClick={() => toggleAttendance(part.id)}
                                className={`inline-flex items-center gap-1 px-3 py-1 text-[10px] font-bold rounded-full font-mono cursor-pointer border transition-all duration-150 ${
                                  part.status === 'Hadir'
                                    ? 'bg-emerald-500/20 text-emerald-355 text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/30'
                                    : 'bg-white/5 text-neutral-400 border-white/10 hover:bg-white/10'
                                }`}
                              >
                                {part.status === 'Hadir' ? (
                                  <>
                                    <Check className="h-3 w-3 shrink-0 text-emerald-400" />
                                    <span>HADIR</span>
                                  </>
                                ) : (
                                  <span>BELUM HADIR</span>
                                )}
                              </button>
                            </td>
                            <td className="py-4 px-6 text-right">
                              <div className="flex gap-2 justify-end">
                                <button
                                  onClick={() => {
                                    setNewEventCategory(events.find(e => e.id === part.eventId)?.category || '');
                                    setRegEventId(part.eventId);
                                    setGeneratedTicket(part);
                                    setActiveTab('registrasi');
                                  }}
                                  className="py-1.5 px-3 border border-white/10 hover:border-pink-500/30 rounded-lg text-[10px] font-bold text-pink-300 bg-white/5 hover:bg-white/10 transition-all font-display cursor-pointer"
                                >
                                  Melihat Tiket
                                </button>
                                <button
                                  onClick={() => handleDeleteParticipant(part.id, part.fullName)}
                                  className="p-1.5 text-neutral-450 hover:text-red-400 hover:bg-white/5 rounded-lg transition-colors border border-transparent hover:border-white/10 cursor-pointer"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>

                {participants.length === 0 && (
                  <div className="py-12 text-center text-neutral-400 bg-transparent font-light">
                    Belum ada data pendaftar seminar. Silakan coba menu Registrasi.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Tab 5: Scanner Presensi */}
          {activeTab === 'scanner' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left animate-fade-in">
              
              {/* Scan operations panel */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <h1 className="font-display font-extrabold text-2xl text-white">Scanner Kehadiran Peserta</h1>
                  <p className="text-xs text-neutral-400 font-light">Mencatat data kehadiran (Check-in) otomatis dengan mendaftarkan kode tiket unik.</p>
                </div>

                {/* Simulated Web Cam Screen */}
                <div className="p-4 rounded-3xl bg-black/40 border border-white/10 text-white shadow-2xl relative overflow-hidden aspect-video flex flex-col justify-between items-center group">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-neutral-800 via-neutral-900 to-neutral-950 opacity-90 -z-10" />
                  
                  {/* Grid overlay scanner screen */}
                  <div className="absolute inset-0 bg-linear-to-b from-transparent via-cyan-500/2 to-transparent bg-[size:100%_4px] opacity-20 pointer-events-none" />

                  {/* Top bar mockup */}
                  <div className="flex justify-between items-center w-full text-[10px] font-mono font-bold text-slate-400">
                    <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" /> SCANNER CAM_01 ACTIVE</span>
                    <span>1080p FHD &bull; AUTO FOCUS</span>
                  </div>

                  {/* Centered Scanning Reticle Frame */}
                  <div className="relative h-44 w-44 rounded-3xl border-2 border-dashed border-pink-500/80 flex items-center justify-center shadow-[0_0_20px_rgba(236,72,153,0.3)] animate-pulse">
                    <QrCode className="h-24 w-24 text-pink-400/80 group-hover:scale-105 duration-300" />
                    
                    {/* Glowing scanning laser bar */}
                    <div className="absolute left-0 right-0 h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-pink-500 rounded-full glow-pink shadow animate-[bounce_3s_infinite]" />
                  </div>

                  {/* Bottom bar info */}
                  <div className="text-[10px] font-mono bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 max-w-sm text-center text-slate-350">
                    Hadapkan Kode QR Tiket ke arah lensa kamera pendeteksi
                  </div>
                </div>

                {/* Manual Scan Code Input */}
                <div className="bg-white/5 glass p-5 rounded-3xl shadow-lg border border-white/10">
                  <h3 className="font-display font-semibold text-white text-sm mb-3">Input Manual Kode Tiket</h3>
                  
                  <form onSubmit={handleManualScanSubmit} className="flex gap-3">
                    <input
                      type="text"
                      value={manualTicketCode}
                      onChange={(e) => setManualTicketCode(e.target.value)}
                      placeholder="Contoh: TIC-AI-8291"
                      className="flex-1 text-xs px-3.5 py-3 rounded-xl border border-white/10 bg-white/5 text-white outline-none focus:border-pink-500 uppercase font-mono font-bold tracking-wider transition-all"
                    />
                    <button
                      type="submit"
                      className="px-6 py-3 rounded-xl text-xs font-display font-bold text-white bg-gradient-to-r from-pink-500 to-purple-600 hover:shadow-lg transition-all text-center cursor-pointer"
                    >
                      Pindai Kode
                    </button>
                  </form>
                </div>

                {/* Scanner visual feedback popup */}
                {scannerFeedback && (
                  <div className={`p-4 rounded-3xl border flex items-start gap-3.5 text-left transition-all ${
                    scannerFeedback.success
                      ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300'
                      : 'bg-red-500/10 border-red-500/20 text-red-300'
                  }`}>
                    <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                      scannerFeedback.success ? 'bg-emerald-500/20 text-emerald-300' : 'bg-red-500/20 text-red-300'
                    }`}>
                      {scannerFeedback.success ? <CheckCircle className="h-5.5 w-5.5" /> : <BadgeAlert className="h-5.5 w-5.5" />}
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-sm">
                        {scannerFeedback.success ? 'Log Absensi Berhasil!' : 'Pemindaian Gagal / Ditolak'}
                      </h4>
                      <p className="text-xs mt-1 whitespace-pre-line font-light leading-relaxed">
                        {scannerFeedback.message}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Fast Simulated Scan Lists - Extremely convenient to test */}
              <div className="lg:col-span-5 space-y-4">
                <span className="text-[10px] uppercase font-mono font-bold tracking-wider text-pink-400 block pb-1">FAST SIMULASI SCAN TICKETS</span>
                
                <div className="p-4 rounded-3xl bg-white/5 glass border border-white/10 text-xs text-neutral-300 leading-relaxed text-left space-y-3.5 h-auto">
                  <div>
                    <h4 className="font-display font-bold text-pink-300">Uji Coba Sekali Klik:</h4>
                    <p className="text-[11px] text-neutral-400 mt-1 font-light">
                      Di bawah adalah daftar sisa peserta terdaftar yang statusnya masih <strong className="text-pink-300">"Belum Hadir"</strong>. Silakan klik tombol <strong className="text-pink-400 font-semibold">"Simpan Tap Masuk"</strong> untuk langsung mengaktifkan modul scanning presensi di atas!
                    </p>
                  </div>

                  <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
                    {participants
                      .filter(p => p.status === 'Belum Hadir')
                      .map((part) => (
                        <div 
                          key={part.id}
                          className="p-3 bg-white/5 hover:bg-white/10 border border-white/5 rounded-xl hover:border-pink-500/30 transition-all flex items-center justify-between text-left"
                        >
                          <div className="min-w-0 flex-1 pr-2">
                            <div className="font-bold text-white text-[11px] truncate">{part.fullName}</div>
                            <div className="font-mono text-[9px] text-purple-300 mt-0.5 truncate">{part.ticketCode} &bull; {part.institution}</div>
                          </div>
                          
                          <button
                            onClick={() => executeScan(part.ticketCode)}
                            className="px-2.5 py-1.5 rounded-lg text-[9px] font-bold text-pink-300 bg-pink-500/15 border border-pink-500/20 hover:bg-pink-500/25 transition-all duration-150 shadow-2xs cursor-pointer flex items-center gap-0.5 font-display shrink-0"
                          >
                            <QrCode className="h-3 w-3 shrink-0" />
                            <span>Simpan Tap</span>
                          </button>
                        </div>
                      ))}

                    {participants.filter(p => p.status === 'Belum Hadir').length === 0 && (
                      <p className="text-[11px] text-neutral-400 text-center py-4 italic font-light">Semua pendaftar di daftar telah check-in seluruhnya!</p>
                    )}
                  </div>
                </div>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
}
