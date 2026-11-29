import { TimelineEntry } from '../types/portfolio';

/**
 * COSMIC JOURNEY TIMELINE — DATA PERJALANAN RIDHO PANGESTU
 *
 * Seluruh tahapan disusun secara jujur berdasarkan fakta yang diketahui:
 * - Mahasiswa Informatika di Institut Teknologi Adhi Tama Surabaya (ITATS) sejak 2024.
 * - Proses belajar dan eksplorasi teknologi, desain, editing, serta AI masih berlangsung.
 * - Tidak mengarang semester, IPK, tahun lulus, pengalaman kerja, magang, organisasi,
 *   prestasi, sertifikasi, ataupun tanggal kegiatan yang belum dikonfirmasi.
 */
export const EXPERIENCE_DATA: TimelineEntry[] = [
  {
    id: 'journey-01',
    number: '01',
    period: '2024',
    kind: 'Perjalanan Akademik',
    phase: 'recorded',
    accent: 'gold',
    title: '2024 — Memulai Perjalanan Informatika',
    shortTitle: 'Awal Informatika',
    organization: 'Institut Teknologi Adhi Tama Surabaya (ITATS)',
    location: 'Surabaya, Indonesia',
    summary:
      'Memulai perjalanan akademik di bidang Informatika dan mulai mengenal berbagai konsep teknologi, pemrograman, serta pengembangan perangkat lunak.',
    highlights: [
      'Menempuh studi sebagai Mahasiswa Informatika di Institut Teknologi Adhi Tama Surabaya (ITATS).',
      'Membangun fondasi awal dalam memahami logika komputasi, dasar pemrograman, dan dunia teknologi digital.',
    ],
    tags: ['Informatika', 'ITATS', '2024'],
  },
  {
    id: 'journey-02',
    number: '02',
    period: 'Proses Belajar',
    kind: 'Proses Belajar',
    phase: 'ongoing',
    accent: 'blue',
    title: 'Eksplorasi Teknologi & Pemrograman',
    shortTitle: 'Eksplorasi Teknologi',
    organization: 'Pembelajaran Mandiri & Perkuliahan',
    summary:
      'Mempelajari dasar bahasa pemrograman, pengembangan web, basis data, serta pengenalan sistem secara bertahap. Seluruh bidang ini masih terus saya pelajari dan dalami.',
    highlights: [
      'Bahasa Pemrograman: mulai mempelajari dan melatih dasar JavaScript, PHP, Java, Python, serta C++.',
      'Pengembangan Web & Basis Data: mengenal HTML, CSS, React, MySQL, dan SQL dalam latihan pengembangan antarmuka serta data.',
      'Perangkat & Sistem: mulai membiasakan penggunaan Git dan GitHub, serta mengenal MATLAB, Linux, dan dasar Networking.',
    ],
    tags: ['Bahasa Pemrograman', 'Pengembangan Web', 'Basis Data', 'Teknologi dan Sistem'],
  },
  {
    id: 'journey-03',
    number: '03',
    period: 'Eksplorasi',
    kind: 'Eksplorasi',
    phase: 'ongoing',
    accent: 'gold',
    title: 'Kreativitas Digital: Desain & Editing',
    shortTitle: 'Kreativitas Digital',
    organization: 'Eksplorasi Visual & Audiovisual',
    summary:
      'Selain teknologi, saya juga tertarik mengeksplorasi desain visual dan editing sebagai bagian dari proses kreatif.',
    highlights: [
      'Menggunakan Figma dan Canva untuk mengeksplorasi tata letak antarmuka, komposisi visual, dan materi desain.',
      'Mempelajari editing video, motion graphics, dan penyusunan konten audiovisual melalui Alight Motion serta CapCut.',
    ],
    tags: ['Figma', 'Canva', 'Alight Motion', 'CapCut'],
  },
  {
    id: 'journey-04',
    number: '04',
    period: 'Eksplorasi',
    kind: 'Eksplorasi',
    phase: 'ongoing',
    accent: 'violet',
    title: 'Kolaborasi dengan AI dalam Proses Kreatif',
    shortTitle: 'Kolaborasi AI',
    organization: 'Alur Kerja Berbantuan AI',
    summary:
      'Saya mulai memanfaatkan AI sebagai alat bantu untuk mengeksplorasi ide, mengembangkan konsep desain, memahami teknologi, dan membantu proses penyelesaian tugas.',
    highlights: [
      'Menjadikan AI sebagai rekan kolaborasi saat menggali sudut pandang baru dan menyusun arahan konsep desain.',
      'Memanfaatkan AI untuk membantu memahami materi teknis serta mendukung alur kerja belajar sehari-hari.',
    ],
    tags: ['Eksplorasi Ide', 'Konsep Desain', 'Alur Kerja AI'],
  },
  {
    id: 'journey-05',
    number: '05',
    period: 'Sedang Berlangsung',
    kind: 'Sedang Berlangsung',
    phase: 'ongoing',
    accent: 'blue',
    title: 'Fokus Saat Ini',
    shortTitle: 'Fokus Saat Ini',
    organization: 'Proses Belajar Berkelanjutan',
    summary:
      'Saat ini saya masih terus belajar, mencoba berbagai teknologi, dan memperdalam kemampuan yang telah saya eksplorasi. Saya percaya proses belajar merupakan bagian penting dari perkembangan diri.',
    highlights: [
      'Terus melatih ulang dasar-dasar Informatika, pemrograman, dan pengembangan web yang masih memerlukan pendalaman lebih lanjut.',
      'Menjaga keseimbangan antara pembelajaran teknis, kreativitas desain-editing, dan adaptasi terhadap perkembangan teknologi.',
    ],
    tags: ['Sedang Berlangsung', 'Pendalaman Kemampuan', 'Eksplorasi'],
  },
  {
    id: 'journey-06',
    number: '06',
    period: 'Rencana Berikutnya',
    kind: 'Rencana Berikutnya',
    phase: 'upcoming',
    accent: 'gold',
    title: 'Langkah Berikutnya',
    shortTitle: 'Langkah Berikutnya',
    organization: 'Aspirasi & Arah Pengembangan Diri',
    summary:
      'Terus belajar, memperluas eksplorasi teknologi, dan mengembangkan kemampuan untuk menghasilkan karya digital yang lebih baik.',
    highlights: [
      'Memperdalam pemahaman pengembangan perangkat lunak dan desain antarmuka secara bertahap dan konsisten.',
      'Mengolah berbagai ide yang dieksplorasi menjadi karya digital yang fungsional, rapi, dan bermanfaat.',
    ],
    tags: ['Aspirasi', 'Rencana Berikutnya', 'Karya Digital'],
  },
];
