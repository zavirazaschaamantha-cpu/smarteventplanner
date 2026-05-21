/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Event, Participant, SWOTItem, UserAccount } from './types';

export const INITIAL_EVENTS: Event[] = [
  {
    id: 'evt-1',
    name: 'Seminar Nasional AI & Karir Masa Depan',
    date: '2026-06-15',
    time: '09:00 - 12:00 WIB',
    location: 'Auditorium Utama Politeknik',
    description: 'Seminar kolaboratif membahas pemanfaatan kecerdasan buatan dalam ketenagakerjaan modern beserta potensi risikonya di masa depan.',
    maxParticipants: 150,
    category: 'Institusi Pendidikan',
    createdAt: '2026-05-20T08:00:00Z',
  },
  {
    id: 'evt-2',
    name: 'Workshop Flutter & Cloud Integration',
    date: '2026-06-22',
    time: '13:00 - 17:00 WIB',
    location: 'Lab Komputer Rekayasa Perangkat Lunak',
    description: 'Praktek langsung pembuatan aplikasi mobile berbasis Flutter dengan integrasi database cloud real-time.',
    maxParticipants: 60,
    category: 'Workshop Teknik',
    createdAt: '2026-05-21T02:30:00Z',
  },
  {
    id: 'evt-3',
    name: 'Meetup Komunitas Kreatif Bengkalis',
    date: '2026-07-05',
    time: '19:30 - 22:00 WIB',
    location: 'Ruang Kolaborasi Hub Kreatif',
    description: 'Temu wicara santai antar pegiat industri kreatif lokal dan pelaku bisnis guna meningkatkan penetrasi pasar digital.',
    maxParticipants: 80,
    category: 'Komunitas',
    createdAt: '2026-05-21T06:15:00Z',
  }
];

export const INITIAL_PARTICIPANTS: Participant[] = [
  // Event 1 Participants
  {
    id: 'part-1',
    eventId: 'evt-1',
    fullName: 'Rizwan Saputra',
    email: 'rizwan@gmail.com',
    phoneNumber: '081234567890',
    institution: 'Politeknik Bengkalis',
    ticketCode: 'TIC-AI-8291',
    status: 'Hadir',
    registeredAt: '2026-05-21T03:10:00Z',
    attendedAt: '2026-05-21T09:05:00Z',
  },
  {
    id: 'part-2',
    eventId: 'evt-1',
    fullName: 'Amanda Larasati',
    email: 'amanda.l@yahoo.com',
    phoneNumber: '082345678123',
    institution: 'Universitas Riau',
    ticketCode: 'TIC-AI-4712',
    status: 'Belum Hadir',
    registeredAt: '2026-05-21T04:20:00Z',
  },
  {
    id: 'part-3',
    eventId: 'evt-1',
    fullName: 'Bambang Jayanto',
    email: 'bambang.j@outlook.com',
    phoneNumber: '085298765432',
    institution: 'Dinas Komunikasi & Informasi',
    ticketCode: 'TIC-AI-9031',
    status: 'Hadir',
    registeredAt: '2026-05-21T05:05:00Z',
    attendedAt: '2026-05-21T09:12:00Z',
  },
  {
    id: 'part-4',
    eventId: 'evt-1',
    fullName: 'Desi Rahmawati',
    email: 'desi.rahma@live.com',
    phoneNumber: '089678123456',
    institution: 'SMAN 1 Bengkalis',
    ticketCode: 'TIC-AI-1156',
    status: 'Hadir',
    registeredAt: '2026-05-21T06:33:00Z',
    attendedAt: '2026-05-22T09:01:00Z',
  },
  {
    id: 'part-5',
    eventId: 'evt-1',
    fullName: 'Zavira Zascha Amantha Kurniawan',
    email: 'zavirazaschaamantha@gmail.com',
    phoneNumber: '081373423110',
    institution: 'Institut Teknologi Keuangan',
    ticketCode: 'TIC-AI-3042',
    status: 'Hadir',
    registeredAt: '2026-05-21T07:11:00Z',
    attendedAt: '2026-05-21T09:15:00Z',
  },

  // Event 2 Participants
  {
    id: 'part-6',
    eventId: 'evt-2',
    fullName: 'Hendrik Pratama',
    email: 'hendrik.p@mail.com',
    phoneNumber: '081122334455',
    institution: 'Politeknik Bengkalis',
    ticketCode: 'TIC-FL-5541',
    status: 'Hadir',
    registeredAt: '2026-05-21T08:00:00Z',
    attendedAt: '2026-05-21T13:10:00Z',
  },
  {
    id: 'part-7',
    eventId: 'evt-2',
    fullName: 'Siti Kurniati',
    email: 'siti.kurnia@gmail.com',
    phoneNumber: '082233445566',
    institution: 'UMRI',
    ticketCode: 'TIC-FL-9238',
    status: 'Belum Hadir',
    registeredAt: '2026-05-21T09:15:00Z',
  },
  {
    id: 'part-8',
    eventId: 'evt-2',
    fullName: 'Adi Nugroho',
    email: 'adinug@coding.id',
    phoneNumber: '083344556677',
    institution: 'Freelance Developer',
    ticketCode: 'TIC-FL-1082',
    status: 'Hadir',
    registeredAt: '2026-05-21T10:45:00Z',
    attendedAt: '2026-05-21T13:15:00Z',
  },

  // Event 3 Participants
  {
    id: 'part-9',
    eventId: 'evt-3',
    fullName: 'Dilan Prasetya',
    email: 'dilanku@gmail.com',
    phoneNumber: '087766554433',
    institution: 'Komunitas Seni Rupawan',
    ticketCode: 'TIC-CR-3349',
    status: 'Belum Hadir',
    registeredAt: '2026-05-21T11:00:00Z',
  }
];

export const SWOT_DATA: SWOTItem[] = [
  {
    type: 'Strength',
    title: 'Strength (Kekuatan)',
    points: [
      'Sistem berbasis cloud yang dapat diakses secara fleksibel dari mana saja.',
      'Tampilan antarmuka aplikasi berkelas, modern, simpel, dan sangat mudah dipahami.',
      'Proses presensi absensi berbasis QR Code membuat pendaftaran di tempat jauh lebih cepat, tertib, dan bebas antrean lama.'
    ]
  },
  {
    type: 'Weakness',
    title: 'Weakness (Kelemahan)',
    points: [
      'Sangat bergantung pada stabilitas koneksi internet untuk sinkronisasi cloud real-time.',
      'Fitur saat ini dioptimalkan khusus untuk format seminar, workshop, dan pelatihan, belum mengakomodasi acara berskala mega-konsert.'
    ]
  },
  {
    type: 'Opportunity',
    title: 'Opportunity (Peluang)',
    points: [
      'Tingkat pertumbuhan kegiatan seminar, diklat mandiri, dan edukasi terus bertambah pesat pasca adaptasi digital.',
      'Masyarakat dan instansi semakin menyukai solusi berbasis digital yang praktis, paperless, dan tidak rumit.',
      'Banyaknya tim kepanitiaan tradisional yang sangat ingin beralih dari cara pencatatan manual ke sistem digital modern.'
    ]
  },
  {
    type: 'Threat',
    title: 'Threat (Ancaman)',
    points: [
      'Telah beredar berbagai kompetitor aplikasi sejenis yang mapan di pasar SaaS nasional.',
      'Evolusi arsitektur teknologi web dan seluler yang berkembang sangat dinamis menuntut inovasi kecepatan tinggi.'
    ]
  }
];

export const TARGET_MARKETS = [
  {
    id: 'target-edu',
    title: 'Institusi Pendidikan',
    subtitle: 'Kampus, Sekolah, Lembaga Kursus',
    description: 'Sangat cocok untuk penyelenggaraan seminar akademik, workshop vokasional, pelatihan mahasiswa, dan orientasi kampus yang membutuhkan rekapitulasi data pendaftar serta sertifikat kehadiran teratur.',
    metrics: 'Meningkatkan produktivitas rekap absensi hingga 95%'
  },
  {
    id: 'target-comm',
    title: 'Komunitas & Organisasi',
    subtitle: 'Paguyuban, Club, Komunitas Kreatif',
    description: 'Membantu organisasi independen mengadakan kopdar rutin, diskusi panel, temu komunitas, atau pameran kecil dengan alur distribusi tiket digital langsung ke email tanpa perlu menyewa sistem IT yang mahal.',
    metrics: 'Alur registrasi mandiri dalam < 2 menit'
  },
  {
    id: 'target-corp',
    title: 'Perusahaan & Instansi',
    subtitle: 'Corporate Event & Sosialisasi Karyawan',
    description: 'Solusi tertata bagi divisi HRD atau Public Relations korporat untuk menyelenggarakan kegiatan pelatihan internal, rapat umum pemegang saham (RUPS), sosialisasi SOP, hingga gathering luar kantor karyawan.',
    metrics: 'Kehadiran terpantau real-time terpusat'
  }
];

export const SUBSCRIPTION_PLANS = [
  {
    id: 'plan-free',
    name: 'Free Plan',
    price: '0',
    period: 'Selamanya',
    description: 'Sangat ideal untuk penyelenggaraan acara kecil bagi komunitas lokal atau kelompok belajar mandiri.',
    features: [
      'Maksimal 1 event per bulan',
      'Fitur dasar formulir pendaftaran online',
      'Daftar nama peserta interaktif',
      'Ekspor data pendaftar ke dokumen xls'
    ],
    badge: 'Mulai Gratis',
    color: 'from-pink-100 to-purple-100 text-purple-700 hover:scale-105 transition-transform duration-300 shadow bg-white/80'
  },
  {
    id: 'plan-basic',
    name: 'Basic Plan',
    price: '49.000',
    period: 'Bulan',
    description: 'Sempurna bagi lembaga kursus, instansi, atau komunitas aktif yang menggelar seminar bulanan.',
    features: [
      'Jumlah Event Tanpa Batas',
      'Sistem Tiket Elektronik Kustom',
      'Pindai QR Code Absensi via Simulator & Kamera',
      'Fitur download Laporan Data Kehadiran lengkap',
      'Kapasitas hingga 300 peserta per event'
    ],
    badge: 'Terpopuler',
    color: 'from-pink-500 to-purple-600 text-white hover:scale-105 transition-transform duration-300 shadow-xl ring-2 ring-pink-350 scale-105'
  },
  {
    id: 'plan-pro',
    name: 'Pro Plan',
    price: '99.000',
    period: 'Bulan',
    description: 'Pilihan mutakhir bagi penyelenggara profesional, lembaga event organizer, dan kampus berskala besar.',
    features: [
      'Semua fitur dalam Paket Basic',
      'Dashboard Analytics & Laporan Grafik Lanjut',
      'Layanan bantuan & dukungan tim prioritas 24/7',
      'Kustomisasi e-tiket dengan logo penyelenggara',
      'Kapasitas tanpa batas peserta per event'
    ],
    badge: 'Fitur Komplit',
    color: 'from-purple-800 to-pink-700 text-white hover:scale-105 transition-transform duration-300 shadow bg-[#2b1055]/95'
  }
];
