import { SkillCategory } from '../types/portfolio';

/**
 * KONSTELASI TEKNOLOGI — DATA KEAHLIAN RIDHO PANGESTU
 *
 * Seluruh data bersifat faktual berdasarkan informasi yang dikonfirmasi pemilik
 * (Mahasiswa Informatika — Institut Teknologi Adhi Tama Surabaya / ITATS).
 * Tidak mencantumkan persentase, rating bintang, atau klaim tingkat penguasaan
 * yang belum memiliki dasar pengukuran.
 */
export const SKILLS_DATA: SkillCategory[] = [
  {
    id: 'programming-languages',
    index: '01',
    title: 'Bahasa Pemrograman',
    shortTitle: 'Pemrograman',
    statement:
      'Bahasa pemrograman yang saya pelajari dan gunakan dalam eksplorasi logika, pemrograman terstruktur, serta pengembangan perangkat lunak.',
    accent: 'gold',
    hubPos: { x: 22, y: 20 },
    connections: [
      [0, 1],
      [1, 2],
      [0, 3],
      [3, 4],
      [1, 4],
    ],
    items: [
      {
        id: 'javascript',
        name: 'JavaScript',
        description:
          'Bahasa pemrograman yang digunakan untuk membangun interaktivitas dan logika pada pengembangan web.',
        skyPos: { x: 11, y: 20 },
        focusPos: { x: 18, y: 34 },
        starSize: 'lg',
      },
      {
        id: 'php',
        name: 'PHP',
        description:
          'Bahasa pemrograman sisi server yang dipelajari untuk mendukung pengembangan aplikasi web dinamis.',
        skyPos: { x: 21, y: 13 },
        focusPos: { x: 44, y: 24 },
        starSize: 'md',
      },
      {
        id: 'java',
        name: 'Java',
        description:
          'Bahasa pemrograman berorientasi objek yang digunakan dalam pembelajaran algoritma dan struktur program.',
        skyPos: { x: 32, y: 18 },
        focusPos: { x: 78, y: 30 },
        starSize: 'md',
      },
      {
        id: 'python',
        name: 'Python',
        description:
          'Bahasa pemrograman serbaguna yang digunakan untuk penulisan skrip, logika pemrograman, dan eksplorasi komputasi.',
        skyPos: { x: 15, y: 32 },
        focusPos: { x: 30, y: 68 },
        starSize: 'lg',
      },
      {
        id: 'cpp',
        name: 'C++',
        description:
          'Bahasa pemrograman yang dipelajari untuk memahami dasar algoritma, struktur data, dan logika sistem.',
        skyPos: { x: 27, y: 30 },
        focusPos: { x: 66, y: 66 },
        starSize: 'md',
      },
    ],
  },
  {
    id: 'web-development',
    index: '02',
    title: 'Pengembangan Web',
    shortTitle: 'Web',
    statement:
      'Teknologi dasar dan pustaka antarmuka yang saya gunakan untuk menyusun struktur, tampilan, dan interaksi halaman web.',
    accent: 'blue',
    hubPos: { x: 56, y: 16 },
    connections: [
      [0, 1],
      [1, 2],
      [0, 2],
    ],
    items: [
      {
        id: 'html',
        name: 'HTML',
        description:
          'Bahasa markah standar untuk menyusun struktur konten dan semantik halaman web.',
        skyPos: { x: 46, y: 16 },
        focusPos: { x: 24, y: 36 },
        starSize: 'md',
      },
      {
        id: 'css',
        name: 'CSS',
        description:
          'Bahasa gaya untuk mengatur tata letak, tipografi, warna, dan responsivitas tampilan web.',
        skyPos: { x: 55, y: 27 },
        focusPos: { x: 52, y: 66 },
        starSize: 'md',
      },
      {
        id: 'react',
        name: 'React',
        description:
          'Pustaka JavaScript berbasis komponen untuk membangun antarmuka web yang terstruktur dan interaktif.',
        skyPos: { x: 64, y: 15 },
        focusPos: { x: 78, y: 34 },
        starSize: 'lg',
      },
    ],
  },
  {
    id: 'database',
    index: '03',
    title: 'Basis Data',
    shortTitle: 'Basis Data',
    statement:
      'Pengelolaan basis data relasional dan penulisan kueri untuk mendukung penyimpanan informasi yang terstruktur.',
    accent: 'violet',
    hubPos: { x: 84, y: 28 },
    connections: [[0, 1]],
    items: [
      {
        id: 'mysql',
        name: 'MySQL',
        description:
          'Sistem manajemen basis data relasional yang digunakan untuk menyimpan dan mengelola data terstruktur.',
        skyPos: { x: 78, y: 17 },
        focusPos: { x: 32, y: 48 },
        starSize: 'lg',
      },
      {
        id: 'sql',
        name: 'SQL',
        description:
          'Bahasa kueri terstruktur untuk mendefinisikan skema tabel, mengambil, dan mengelola data relasional.',
        skyPos: { x: 89, y: 28 },
        focusPos: { x: 68, y: 50 },
        starSize: 'md',
      },
    ],
  },
  {
    id: 'design-editing',
    index: '04',
    title: 'Desain dan Editing',
    shortTitle: 'Desain & Editing',
    statement:
      'Perangkat kreatif yang saya gunakan untuk mengeksplorasi desain visual, editing, dan pengembangan konten kreatif.',
    accent: 'gold',
    hubPos: { x: 18, y: 52 },
    connections: [
      [0, 1],
      [0, 2],
      [1, 2],
    ],
    items: [
      {
        id: 'figma',
        name: 'Figma',
        description:
          'Perangkat desain antarmuka yang digunakan untuk mengeksplorasi tata letak, komposisi visual, dan purwarupa.',
        skyPos: { x: 11, y: 51 },
        focusPos: { x: 22, y: 36 },
        starSize: 'lg',
      },
      {
        id: 'canva',
        name: 'Canva',
        description:
          'Perangkat desain grafis untuk menyusun materi visual, presentasi, dan eksplorasi konten kreatif.',
        skyPos: { x: 26, y: 50 },
        focusPos: { x: 78, y: 34 },
        starSize: 'md',
      },
      {
        id: 'alight-motion',
        name: 'Alight Motion',
        description:
          'Aplikasi editing dan motion graphics yang digunakan untuk mengeksplorasi animasi serta konten visual bergerak.',
        skyPos: { x: 18, y: 65 },
        focusPos: { x: 50, y: 68 },
        starSize: 'md',
      },
    ],
  },
  {
    id: 'ai-creative-workflow',
    index: '05',
    title: 'AI dan Kolaborasi Kreatif',
    shortTitle: 'AI & Kolaborasi',
    statement:
      'Saya senang mengeksplorasi teknologi AI dan memanfaatkannya sebagai rekan kolaborasi dalam proses kreatif, pengembangan ide, serta penyelesaian berbagai pekerjaan.',
    accent: 'violet',
    hubPos: { x: 52, y: 48 },
    connections: [
      [0, 1],
      [0, 2],
      [1, 3],
      [2, 3],
      [0, 3],
    ],
    items: [
      {
        id: 'ai-idea-exploration',
        name: 'Eksplorasi Ide dengan AI',
        shortLabel: 'Eksplorasi Ide',
        description:
          'Menggunakan AI sebagai alat bantu untuk mengeksplorasi gagasan awal, sudut pandang baru, dan kemungkinan konsep.',
        usageNote: 'Bagian dari alur kerja eksplorasi dan adaptasi terhadap perkembangan teknologi.',
        skyPos: { x: 44, y: 46 },
        focusPos: { x: 25, y: 32 },
        starSize: 'lg',
      },
      {
        id: 'ai-design-collaboration',
        name: 'Kolaborasi Konsep Desain',
        shortLabel: 'Konsep Desain',
        description:
          'Berkolaborasi dengan AI dalam proses kreatif untuk menyusun arahan visual dan mengembangkan konsep desain.',
        usageNote: 'Digunakan sebagai rekan diskusi kreatif tanpa menggantikan pertimbangan desain personal.',
        skyPos: { x: 63, y: 44 },
        focusPos: { x: 75, y: 30 },
        starSize: 'lg',
      },
      {
        id: 'ai-creative-workflow-item',
        name: 'Alur Kerja Kreatif & Penyelesaian Tugas',
        shortLabel: 'Alur Kerja AI',
        description:
          'Memanfaatkan AI dalam proses kreatif, penyusunan alur kerja, dan penyelesaian berbagai tugas secara terstruktur.',
        usageNote: 'Berfokus pada efisiensi kolaborasi dalam pengerjaan sehari-hari.',
        skyPos: { x: 46, y: 65 },
        focusPos: { x: 28, y: 70 },
        starSize: 'md',
      },
      {
        id: 'ai-tech-exploration',
        name: 'Eksplorasi Solusi Teknologi',
        shortLabel: 'Solusi Teknologi',
        description:
          'Menggunakan AI untuk membantu memahami konsep teknis dan mengeksplorasi alternatif solusi teknologi.',
        usageNote: 'Mendukung proses belajar mandiri sebagai mahasiswa Informatika.',
        skyPos: { x: 66, y: 62 },
        focusPos: { x: 73, y: 68 },
        starSize: 'md',
      },
    ],
  },
  {
    id: 'tools-collaboration',
    index: '06',
    title: 'Perangkat dan Tools',
    shortTitle: 'Perangkat & Tools',
    statement:
      'Perangkat version control dan kolaborasi untuk mencatat riwayat perubahan serta mengelola repositori kode.',
    accent: 'blue',
    hubPos: { x: 26, y: 80 },
    connections: [[0, 1]],
    items: [
      {
        id: 'git',
        name: 'Git',
        description:
          'Sistem version control terdistribusi untuk melacak perubahan dan mengelola riwayat pengembangan kode.',
        skyPos: { x: 15, y: 84 },
        focusPos: { x: 32, y: 48 },
        starSize: 'lg',
      },
      {
        id: 'github',
        name: 'GitHub',
        description:
          'Platform hosting repositori untuk menyimpan kode, dokumentasi, dan berkolaborasi berbasis Git.',
        skyPos: { x: 31, y: 82 },
        focusPos: { x: 68, y: 50 },
        starSize: 'md',
      },
    ],
  },
  {
    id: 'technology-systems',
    index: '07',
    title: 'Teknologi dan Sistem',
    shortTitle: 'Teknologi & Sistem',
    statement:
      'Lingkungan komputasi, sistem operasi, dan dasar jaringan yang saya pelajari dalam perjalanan studi Informatika.',
    accent: 'gold',
    hubPos: { x: 76, y: 76 },
    connections: [
      [0, 1],
      [1, 2],
      [0, 2],
    ],
    items: [
      {
        id: 'matlab',
        name: 'MATLAB',
        description:
          'Lingkungan komputasi numerik yang digunakan untuk pemodelan matematis dan analisis teknis.',
        skyPos: { x: 72, y: 85 },
        focusPos: { x: 24, y: 36 },
        starSize: 'md',
      },
      {
        id: 'linux',
        name: 'Linux',
        description:
          'Sistem operasi berbasis sumber terbuka yang digunakan untuk mengenal lingkungan sistem dan baris perintah.',
        skyPos: { x: 81, y: 74 },
        focusPos: { x: 52, y: 66 },
        starSize: 'lg',
      },
      {
        id: 'networking',
        name: 'Networking',
        description:
          'Pemahaman dasar mengenai konsep jaringan komputer, komunikasi data, dan konektivitas sistem.',
        skyPos: { x: 89, y: 86 },
        focusPos: { x: 78, y: 34 },
        starSize: 'md',
      },
    ],
  },
];

/** Subtle decorative inter-constellation filaments shown on the full 7-cluster sky map */
export const CONSTELLATION_BRIDGES: Array<{ fromSkillId: string; toSkillId: string }> = [
  { fromSkillId: 'java', toSkillId: 'html' },
  { fromSkillId: 'react', toSkillId: 'mysql' },
  { fromSkillId: 'canva', toSkillId: 'ai-idea-exploration' },
  { fromSkillId: 'css', toSkillId: 'ai-design-collaboration' },
  { fromSkillId: 'github', toSkillId: 'ai-creative-workflow-item' },
  { fromSkillId: 'ai-tech-exploration', toSkillId: 'linux' },
];
