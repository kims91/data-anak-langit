```react
import React, { useState, useEffect, useMemo, useRef } from 'react';

/**
 * Error Boundary untuk mencegah white screen jika terjadi error runtime
 */
class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, errorMessage: error?.message || 'Terjadi kesalahan tampilan.' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200 max-w-md w-full p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto mb-3 font-bold text-xl">
              !
            </div>
            <h2 className="text-lg font-bold text-slate-900 mb-1">Terjadi Kendala Tampilan</h2>
            <p className="text-sm text-slate-500 mb-4">{this.state.errorMessage}</p>
            <button
              onClick={() => {
                localStorage.removeItem('dal_yabulyatama_v4');
                window.location.reload();
              }}
              className="w-full py-2.5 px-4 bg-blue-700 hover:bg-blue-800 text-white font-semibold rounded-xl text-sm transition"
            >
              Muat Ulang & Reset Data Aplikasi
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

/**
 * Kumpulan Ikon SVG Inline (Bebas ketergantungan eksternal agar selalu tampil tajam)
 */
const Icon = ({ name, className = 'w-5 h-5' }) => {
  const props = {
    className,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  };

  switch (name) {
    case 'menu':
      return (
        <svg {...props}>
          <line x1="4" y1="6" x2="20" y2="6" />
          <line x1="4" y1="12" x2="20" y2="12" />
          <line x1="4" y1="18" x2="20" y2="18" />
        </svg>
      );
    case 'shield-check':
      return (
        <svg {...props}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case 'bell':
      return (
        <svg {...props}>
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
      );
    case 'x':
      return (
        <svg {...props}>
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      );
    case 'grid':
      return (
        <svg {...props}>
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
        </svg>
      );
    case 'clipboard':
      return (
        <svg {...props}>
          <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
          <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
        </svg>
      );
    case 'file-plus':
      return (
        <svg {...props}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="12" y1="18" x2="12" y2="12" />
          <line x1="9" y1="15" x2="15" y2="15" />
        </svg>
      );
    case 'calendar':
      return (
        <svg {...props}>
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      );
    case 'megaphone':
      return (
        <svg {...props}>
          <path d="m3 11 18-5v12L3 14v-3z" />
          <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
        </svg>
      );
    case 'heart':
      return (
        <svg {...props}>
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      );
    case 'users':
      return (
        <svg {...props}>
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case 'map-pin':
      return (
        <svg {...props}>
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      );
    case 'file-text':
      return (
        <svg {...props}>
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
          <polyline points="10 9 9 9 8 9" />
        </svg>
      );
    case 'log-out':
      return (
        <svg {...props}>
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <polyline points="16 17 21 12 16 7" />
          <line x1="21" y1="12" x2="9" y2="12" />
        </svg>
      );
    case 'search':
      return (
        <svg {...props}>
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      );
    case 'refresh':
      return (
        <svg {...props}>
          <polyline points="23 4 23 10 17 10" />
          <polyline points="1 20 1 14 7 14" />
          <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
        </svg>
      );
    case 'upload':
      return (
        <svg {...props}>
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="17 8 12 3 7 8" />
          <line x1="12" y1="3" x2="12" y2="15" />
        </svg>
      );
    case 'download':
      return (
        <svg {...props}>
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
      );
    case 'check':
      return (
        <svg {...props}>
          <polyline points="20 6 9 17 4 12" />
        </svg>
      );
    case 'check-circle':
      return (
        <svg {...props}>
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
      );
    case 'x-circle':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="10" />
          <line x1="15" y1="9" x2="9" y2="15" />
          <line x1="9" y1="9" x2="15" y2="15" />
        </svg>
      );
    case 'clock':
      return (
        <svg {...props}>
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      );
    case 'alert-triangle':
      return (
        <svg {...props}>
          <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
          <line x1="12" y1="9" x2="12" y2="13" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      );
    case 'arrow-left':
      return (
        <svg {...props}>
          <line x1="19" y1="12" x2="5" y2="12" />
          <polyline points="12 19 5 12 12 5" />
        </svg>
      );
    case 'arrow-right':
      return (
        <svg {...props}>
          <line x1="5" y1="12" x2="19" y2="12" />
          <polyline points="12 5 19 12 12 19" />
        </svg>
      );
    case 'scan':
      return (
        <svg {...props}>
          <path d="M3 7V5a2 2 0 0 1 2-2h2" />
          <path d="M17 3h2a2 2 0 0 1 2 2v2" />
          <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
          <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
          <line x1="7" y1="12" x2="17" y2="12" />
        </svg>
      );
    case 'send':
      return (
        <svg {...props}>
          <line x1="22" y1="2" x2="11" y2="13" />
          <polygon points="22 2 15 22 11 13 2 9 22 2" />
        </svg>
      );
    case 'share':
      return (
        <svg {...props}>
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
          <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
        </svg>
      );
    case 'edit':
      return (
        <svg {...props}>
          <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
          <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
        </svg>
      );
    case 'trash':
      return (
        <svg {...props}>
          <polyline points="3 6 5 6 21 6" />
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        </svg>
      );
    case 'lock':
      return (
        <svg {...props}>
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
      );
    case 'copy':
      return (
        <svg {...props}>
          <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
      );
    case 'plus':
      return (
        <svg {...props}>
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      );
    case 'award':
      return (
        <svg {...props}>
          <circle cx="12" cy="8" r="7" />
          <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
        </svg>
      );
    default:
      return null;
  }
};

/**
 * Helper Tanggal Relatif untuk Demonstrasi Akurat Aturan 2 Minggu (14 Hari) Volunteer
 */
const getRelativeISODate = (offsetDays) => {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split('T')[0];
};

const formatDateID = (isoDate) => {
  if (!isoDate) return '-';
  try {
    const [y, m, d] = isoDate.split('-');
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    return `${parseInt(d, 10)} ${months[parseInt(m, 10) - 1]} ${y}`;
  } catch {
    return isoDate;
  }
};

const getNowTimestampID = () => {
  const now = new Date();
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const dd = String(now.getDate()).padStart(2, '0');
  const mmm = months[now.getMonth()];
  const yyyy = now.getFullYear();
  const hh = String(now.getHours()).padStart(2, '0');
  const min = String(now.getMinutes()).padStart(2, '0');
  return `${dd} ${mmm} ${yyyy}, ${hh}.${min}`;
};

/**
 * Evaluasi status akses Volunteer berdasarkan aturan:
 * Hanya bisa mengakses Program yang sedang berlangsung saja,
 * bila sudah selesai maka tidak bisa akses lagi 2 Minggu (14 hari) setelah acara selesai.
 */
const evaluateVolunteerProgramAccess = (agenda) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (agenda.status === 'Akan Berlangsung') {
    return {
      canAccess: false,
      reason: 'Acara belum dimulai (Akan Berlangsung). Akses Volunteer dibuka saat acara berlangsung.',
      badge: 'Belum Dimulai',
      badgeColor: 'bg-amber-100 text-amber-800',
      daysRemaining: null,
    };
  }

  if (agenda.status === 'Sedang Berlangsung') {
    return {
      canAccess: true,
      reason: 'Program sedang berlangsung. Akses penuh aktif.',
      badge: 'Sedang Berlangsung',
      badgeColor: 'bg-emerald-100 text-emerald-800',
      daysRemaining: 14,
    };
  }

  // Status === 'Selesai': hitung selisih hari sejak tanggalSelesai
  const endDate = new Date(agenda.tanggalSelesai);
  endDate.setHours(0, 0, 0, 0);
  const diffDays = Math.floor((today.getTime() - endDate.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays <= 14) {
    const remaining = Math.max(0, 14 - diffDays);
    return {
      canAccess: true,
      reason: `Masa tenggang pelaporan pasca-acara (${remaining} hari tersisa sebelum akses ditutup otomatis).`,
      badge: `Selesai (${remaining} Hari Lagi Terkunci)`,
      badgeColor: 'bg-blue-100 text-blue-800',
      daysRemaining: remaining,
    };
  }

  return {
    canAccess: false,
    reason: `Akses ditutup otomatis karena sudah lebih dari 2 minggu (${diffDays} hari) setelah acara selesai.`,
    badge: 'Terkunci (> 2 Minggu Selesai)',
    badgeColor: 'bg-red-100 text-red-700',
    daysRemaining: 0,
  };
};

/**
 * Data Awal Lengkap Sesuai Video + Fitur Baru
 */
const INITIAL_DATA = {
  wilayahList: [
    { id: 'w1', code: 'DIY-YGY', name: 'Yogyakarta', province: 'DI YOGYAKARTA' },
    { id: 'w2', code: 'JKT-SEL', name: 'Jakarta Selatan', province: 'DKI JAKARTA' },
    { id: 'w3', code: 'JKT-PUS', name: 'Jakarta Pusat', province: 'DKI JAKARTA' },
    { id: 'w4', code: 'JBR-BDG', name: 'Bandung', province: 'JAWA BARAT' },
    { id: 'w5', code: 'JBR-BGR', name: 'Bogor', province: 'JAWA BARAT' },
    { id: 'w6', code: 'JTG-SMG', name: 'Semarang', province: 'JAWA TENGAH' },
    { id: 'w7', code: 'JTM-MLG', name: 'Malang', province: 'JAWA TIMUR' },
    { id: 'w8', code: 'JTM-SBY', name: 'Surabaya', province: 'JAWA TIMUR' },
    { id: 'w9', code: 'RGS-RGS', name: 'Ragasakti', province: 'RAGASAKTI' },
    { id: 'w10', code: 'SLS-MKS', name: 'Makassar', province: 'SULAWESI SELATAN' },
    { id: 'w11', code: 'SMU-MDN', name: 'Medan', province: 'SUMATERA UTARA' },
  ],
  orphans: [
    {
      id: 'o1',
      nama: 'SYAKILA EMIRA TUNGGA DEWI',
      nik: '3208185504150003',
      noKk: '3208180902065128',
      tempatLahir: 'RAGASAKTI',
      tanggalLahir: '15/04/2015',
      usia: 11,
      jenisKelamin: 'Perempuan',
      sekolah: 'SDN 2 Ragasakti',
      kelas: '5 SD',
      jenjang: 'SD/MI',
      kategori: 'Yatim',
      statusAktif: 'Aktif',
      statusVerifikasi: 'Ditolak',
      statusBinaan: 'Yatim Binaan',
      programBerlangsung: '',
      namaAyah: 'HENDRA WIJAYA',
      nikAyah: '3208181001800001',
      tglWafatAyah: '12/03/2023',
      namaIbu: 'SITI AMINAH',
      nikIbu: '3208185205850002',
      alamat: 'JL. MERDEKA NO. 12',
      rtRw: '002/001',
      kelurahan: 'RAGASAKTI',
      kecamatan: 'RAGASAKTI',
      kota: 'RAGASAKTI',
      provinsi: 'RAGASAKTI',
      kodePos: '45551',
      wilayah: 'Ragasakti',
      tanggalDaftar: '22 Juni 2026',
      catatan: 'Berkas surat keterangan sekolah perlu diperjelas.',
    },
    {
      id: 'o2',
      nama: 'ALI IHSANUDIN',
      nik: '3208181408030002',
      noKk: '3208180902065127',
      tempatLahir: 'KUNINGAN',
      tanggalLahir: '14/08/2003',
      usia: 14,
      jenisKelamin: 'Laki-laki',
      sekolah: 'SDN 1 cipari',
      kelas: '4 sd',
      jenjang: 'SD/MI',
      kategori: 'Yatim',
      statusAktif: 'Aktif',
      statusVerifikasi: 'Menunggu Verifikasi',
      statusBinaan: 'Yatim Binaan',
      programBerlangsung: '',
      namaAyah: 'DENDANG',
      nikAyah: '—',
      tglWafatAyah: '',
      namaIbu: 'IRUN RUMIATI',
      nikIbu: '—',
      alamat: 'LINGK. MUSIUM',
      rtRw: '013/004',
      kelurahan: 'CIPARI',
      kecamatan: 'CIGUGUR',
      kota: 'KUNINGAN',
      provinsi: 'JAWA BARAT',
      kodePos: '45552',
      wilayah: 'Bandung',
      tanggalDaftar: '24 Nov 2026, 15.46',
      catatan: '',
    },
    {
      id: 'o3',
      nama: 'ADITTIYA HERDIYANTO',
      nik: '3208090301040005',
      noKk: '3208091203010009',
      tempatLahir: 'KUNINGAN',
      tanggalLahir: '03/01/2013',
      usia: 13,
      jenisKelamin: 'Laki-laki',
      sekolah: 'SDN 3 Kuningan',
      kelas: '6 SD',
      jenjang: 'SD/MI',
      kategori: 'Yatim',
      statusAktif: 'Aktif',
      statusVerifikasi: 'Menunggu Verifikasi',
      statusBinaan: 'Bukan Binaan',
      programBerlangsung: 'Yatim Fest Nasional 2026',
      namaAyah: 'HERDIYANTO',
      nikAyah: '3208090101780004',
      tglWafatAyah: '08/08/2022',
      namaIbu: 'NANI SURYANI',
      nikIbu: '3208094506820002',
      alamat: 'DUSUN PAHING',
      rtRw: '004/002',
      kelurahan: 'KUNINGAN',
      kecamatan: 'KUNINGAN',
      kota: 'KUNINGAN',
      provinsi: 'JAWA BARAT',
      kodePos: '45511',
      wilayah: 'Bandung',
      tanggalDaftar: '22 Jun 2026, 21.44',
      catatan: 'Peserta non-binaan program Yatim Fest.',
    },
    {
      id: 'o4',
      nama: 'SULTHAN HAIDIR IMANI',
      nik: '3273011205140001',
      noKk: '3273010809100004',
      tempatLahir: 'BANDUNG',
      tanggalLahir: '12/05/2014',
      usia: 12,
      jenisKelamin: 'Laki-laki',
      sekolah: 'MI Al-Hidayah Bandung',
      kelas: '6 MI',
      jenjang: 'SD/MI',
      kategori: 'Yatim',
      statusAktif: 'Aktif',
      statusVerifikasi: 'Disetujui',
      statusBinaan: 'Yatim Binaan',
      programBerlangsung: '',
      namaAyah: 'IMANI RAHMAT',
      nikAyah: '3273010504800003',
      tglWafatAyah: '19/01/2024',
      namaIbu: 'RATNA DEWI',
      nikIbu: '3273014807840002',
      alamat: 'JL. BUAH BATU NO. 45',
      rtRw: '003/005',
      kelurahan: 'TURANGGA',
      kecamatan: 'LENGKONG',
      kota: 'BANDUNG',
      provinsi: 'JAWA BARAT',
      kodePos: '40264',
      wilayah: 'Bandung',
      tanggalDaftar: '15 Nov 2026, 11.12',
      catatan: 'Terverifikasi lengkap.',
    },
    {
      id: 'o5',
      nama: 'FAUZAN AL-GHIFARI',
      nik: '3471021809130002',
      noKk: '3471020504090001',
      tempatLahir: 'YOGYAKARTA',
      tanggalLahir: '18/09/2013',
      usia: 13,
      jenisKelamin: 'Laki-laki',
      sekolah: '-',
      kelas: '-',
      jenjang: 'Tidak diisi',
      kategori: 'Belum dikategorikan',
      statusAktif: 'Aktif',
      statusVerifikasi: 'Ditolak',
      statusBinaan: 'Bukan Binaan',
      programBerlangsung: 'Belanja Bareng Yatim & Dhuafa',
      namaAyah: 'AHMAD FAUZI',
      nikAyah: '—',
      tglWafatAyah: '',
      namaIbu: 'NURUL HIDAYAH',
      nikIbu: '—',
      alamat: 'JL. MALIOBORO GG. 2',
      rtRw: '001/002',
      kelurahan: 'SOSROMENDURAN',
      kecamatan: 'GEDONGTENGEN',
      kota: 'YOGYAKARTA',
      provinsi: 'DI YOGYAKARTA',
      kodePos: '55271',
      wilayah: 'Yogyakarta',
      tanggalDaftar: '15 Nov 2026, 09.54',
      catatan: 'Data sekolah belum diisi.',
    },
    {
      id: 'o6',
      nama: 'RAMDANI',
      nik: '3573042107150004',
      noKk: '3573041102110008',
      tempatLahir: 'MALANG',
      tanggalLahir: '21/07/2015',
      usia: 11,
      jenisKelamin: 'Laki-laki',
      sekolah: '-',
      kelas: '-',
      jenjang: 'Tidak diisi',
      kategori: 'Belum dikategorikan',
      statusAktif: 'Aktif',
      statusVerifikasi: 'Disetujui',
      statusBinaan: 'Yatim Binaan',
      programBerlangsung: '',
      namaAyah: 'SUPRIYADI',
      nikAyah: '3573040203790001',
      tglWafatAyah: '10/10/2023',
      namaIbu: 'SRI WAHYUNI',
      nikIbu: '3573045508830002',
      alamat: 'JL. SOEKARNO HATTA NO. 19',
      rtRw: '005/003',
      kelurahan: 'MOJOLANGU',
      kecamatan: 'LOWOKWARU',
      kota: 'MALANG',
      provinsi: 'JAWA TIMUR',
      kodePos: '65142',
      wilayah: 'Malang',
      tanggalDaftar: '22 Jun 2026, 21.43',
      catatan: '',
    },
  ],
  // Database alumni peserta Yatim Fest sebelumnya (bisa ditambah lewat upload Excel/CSV)
  yatimFestAlumni: [
    {
      id: 'yf1',
      nama: 'ADITTIYA HERDIYANTO',
      nik: '3208090301040005',
      tahunEvent: 'Yatim Fest 2025',
      wilayah: 'Bandung',
    },
    {
      id: 'yf2',
      nama: 'IDA MEIDA AL-QORNI',
      nik: '3208185411950002',
      tahunEvent: 'Yatim Fest 2024',
      wilayah: 'Bandung',
    },
  ],
  // Agenda Acara Yayasan yang dikelola Super Admin
  agendaAcara: [
    {
      id: 'ag1',
      namaAcara: 'Yatim Fest Nasional 2026',
      kategori: 'Yatim Fest',
      tanggalMulai: getRelati
