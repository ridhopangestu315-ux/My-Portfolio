import { SkillCategory } from '../types/portfolio';

/**
 * KONSTELASI TEKNOLOGI — DATA KEAHLIAN RIDHO PANGESTU
 *
 * Seluruh data bersifat faktual dan jujur menggambarkan tahap belajar & eksplorasi
 * sebagai Mahasiswa Informatika (Institut Teknologi Adhi Tama Surabaya / ITATS).
 * Tanpa persentase penguasaan, rating bintang, maupun klaim tingkat keahlian.
 */
export const SKILLS_DATA: SkillCategory[] = [
  {
    id: 'programming-languages',
    index: '01',
    title: 'Bahasa Pemrograman',
    shortTitle: 'Pemrograman',
    statement:
      'Bahasa pemrograman yang sedang saya pelajari dan gunakan dalam proses belajar logika, algoritma, serta eksplorasi pengembangan perangkat lunak.',
    accent: 'gold',
    hubPos: { x: 22, y: 19 },
    connections: [
      [0, 1],
      [0, 2],
      [1, 3],
      [2, 4],
      [3, 4],
    ],
    items: [
      {
        id: 'javascript',
        name: 'JavaScript',
        description:
          'Sedang dipelajari untuk membangun interaktivitas dasar dan logika antarmuka pada pengembangan web.',
        skyPos: { x: 28, y: 16 },
        focusPos: { x: 50, y: 24 },
        starSize: 'lg',
      },
      {
        id: 'php',
        name: 'PHP',
        description:
          'Pernah digunakan dalam proses belajar pemrograman sisi server dan masih perlu pendalaman lebih lanjut.',
        skyPos: { x: 17, y: 24 },
        focusPos: { x: 24, y: 44 },
        starSize: 'md',
      },
      {
        id: 'java',
        name: 'Java',
        description:
          'Digunakan dalam pembelajaran pemrograman berorientasi objek dan terus dikembangkan pemahamannya.',
        skyPos: { x: 39, y: 24 },
        focusPos: { x: 76, y: 44 },
        starSize: 'md',
      },
      {
        id: 'cpp',
        name: 'C++',
        description:
          'Dipakai dalam proses belajar dasar algoritma, struktur data, dan logika pemrograman terstruktur.',
        skyPos: { x: 21, y: 34 },
        focusPos: { x: 34, y: 74 },
        starSize: 'md',
      },
      {
        id: 'python',
        name: 'Python',
        description:
          'Sedang dieksplorasi untuk penulisan skrip sederhana, logika pemrograman, dan kebutuhan belajar Informatika.',
        skyPos: { x: 35, y: 34 },
        focusPos: { x: 66, y: 74 },
        starSize: 'lg',
      },
    ],
  },
  {
    id: 'web-development',
    index: '02',
    title: 'Pengembangan Web',
    shortTitle: 'Web',
    statement:
      'Teknologi dasar dan pustaka web yang sedang saya pelajari dan kembangkan untuk menyusun struktur serta tampilan antarmuka.',
    accent: 'blue',
    hubPos: { x: 56, y: 15 },
    connections: [
      [0, 2],
      [1, 2],
    ],
    items: [
      {
        id: 'html',
        name: 'HTML',
        description:
          'Digunakan dalam proses belajar menyusun struktur konten dan semantik halaman web.',
        skyPos: { x: 62, y: 18 },
        focusPos: { x: 26, y: 36 },
        starSize: 'md',
      },
      {
        id: 'css',
        name: 'CSS',
        description:
          'Terus dipelajari untuk mengatur tata letak, tipografi, warna, dan tampilan responsif.',
        skyPos: { x: 82, y: 18 },
        focusPos: { x: 74, y: 36 },
        starSize: 'md',
      },
      {
        id: 'react',
        name: 'React',
        description:
          'Sedang dipelajari dan didalami untuk membangun antarmuka web berbasis komponen.',
        skyPos: { x: 72, y: 30 },
        focusPos: { x: 50, y: 68 },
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
      'Konsep basis data relasional dan penulisan kueri yang pernah digunakan dalam proses belajar serta perlu pendalaman lebih lanjut.',
    accent: 'violet',
    hubPos: { x: 84, y: 30 },
    connections: [[0, 1]],
    items: [
      {
        id: 'mysql',
        name: 'MySQL',
        description:
          'Pernah digunakan dalam proses belajar penyimpanan serta pengelolaan data relasional.',
        skyPos: { x: 77, y: 50 },
        focusPos: { x: 32, y: 50 },
        starSize: 'lg',
      },
      {
        id: 'sql',
        name: 'SQL',
        description:
          'Sedang dipelajari untuk menulis kueri dasar dan memahami pengolahan data pada tabel relasional.',
        skyPos: { x: 91, y: 50 },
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
    hubPos: { x: 80, y: 69 },
    connections: [
      [0, 1],
      [0, 3],
      [1, 2],
      [2, 3],
    ],
    items: [
      {
        id: 'figma',
        name: 'Figma',
        description:
          'Digunakan untuk eksplorasi tata letak antarmuka, komposisi visual, dan belajar perancangan desain.',
        skyPos: { x: 75, y: 74 },
        focusPos: { x: 30, y: 32 },
        starSize: 'lg',
      },
      {
        id: 'canva',
        name: 'Canva',
        description:
          'Digunakan untuk menyusun materi visual, presentasi, dan latihan eksplorasi desain grafis.',
        skyPos: { x: 89, y: 74 },
        focusPos: { x: 70, y: 32 },
        starSize: 'md',
      },
      {
        id: 'alight-motion',
        name: 'Alight Motion',
        description:
          'Digunakan untuk mengeksplorasi editing dan motion graphics sederhana dalam proses belajar kreatif.',
        skyPos: { x: 89, y: 88 },
        focusPos: { x: 72, y: 72 },
        starSize: 'md',
      },
      {
        id: 'capcut',
        name: 'CapCut',
        description:
          'Digunakan untuk mempelajari editing video, menyusun konten audiovisual, dan mengeksplorasi kreativitas dalam proses belajar.',
        skyPos: { x: 75, y: 88 },
        focusPos: { x: 28, y: 72 },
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
    hubPos: { x: 50, y: 82 },
    connections: [
      [0, 1],
      [0, 2],
      [1, 3],
    ],
    items: [
      {
        id: 'ai-idea-exploration',
        name: 'Eksplorasi Ide dengan AI',
        shortLabel: 'Eksplorasi Ide',
        description:
          'Menggunakan AI sebagai alat bantu untuk mengeksplorasi gagasan awal dan memperluas sudut pandang saat belajar.',
        skyPos: { x: 42, y: 75 },
        focusPos: { x: 30, y: 32 },
        starSize: 'lg',
      },
      {
        id: 'ai-design-collaboration',
        name: 'Kolaborasi Konsep Desain',
        shortLabel: 'Konsep Desain',
        description:
          'Berkolaborasi dengan AI dalam proses kreatif untuk mengeksplorasi dan mengembangkan konsep desain.',
        skyPos: { x: 58, y: 75 },
        focusPos: { x: 70, y: 32 },
        starSize: 'lg',
      },
      {
        id: 'ai-tech-exploration',
        name: 'Eksplorasi Solusi Teknologi',
        shortLabel: 'Solusi Teknologi',
        description:
          'Menggunakan AI untuk membantu memahami materi teknis dan mengeksplorasi alternatif solusi teknologi.',
        skyPos: { x: 38, y: 89 },
        focusPos: { x: 26, y: 72 },
        starSize: 'md',
      },
      {
        id: 'ai-creative-workflow-item',
        name: 'Alur Kerja Kreatif & Penyelesaian Tugas',
        shortLabel: 'Alur Kerja AI',
        description:
          'Memanfaatkan AI sebagai alat bantu dalam alur kerja kreatif dan penyelesaian berbagai tugas belajar.',
        skyPos: { x: 62, y: 89 },
        focusPos: { x: 74, y: 72 },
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
      'Perangkat version control dan kolaborasi yang sedang saya pelajari serta gunakan untuk mengelola repositori kode.',
    accent: 'blue',
    hubPos: { x: 20, y: 74 },
    connections: [[0, 1]],
    items: [
      {
        id: 'git',
        name: 'Git',
        description:
          'Sedang dipelajari untuk mencatat riwayat perubahan kode dan memahami alur version control.',
        skyPos: { x: 10, y: 81 },
        focusPos: { x: 32, y: 50 },
        starSize: 'lg',
      },
      {
        id: 'github',
        name: 'GitHub',
        description:
          'Digunakan untuk menyimpan proyek latihan, dokumentasi belajar, dan kolaborasi berbasis Git.',
        skyPos: { x: 25, y: 81 },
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
      'Lingkungan komputasi, sistem operasi, dan dasar jaringan yang pernah digunakan dalam perkuliahan serta terus didalami.',
    accent: 'gold',
    hubPos: { x: 17, y: 46 },
    connections: [
      [0, 1],
      [0, 2],
      [1, 2],
    ],
    items: [
      {
        id: 'matlab',
        name: 'MATLAB',
        description:
          'Pernah digunakan dalam proses belajar Pengolahan Citra Digital.',
        skyPos: { x: 17, y: 50 },
        focusPos: { x: 50, y: 30 },
        starSize: 'md',
      },
      {
        id: 'linux',
        name: 'Linux',
        description:
          'Sedang dieksplorasi untuk mengenal lingkungan sistem operasi sumber terbuka dan baris perintah.',
        skyPos: { x: 9, y: 61 },
        focusPos: { x: 26, y: 70 },
        starSize: 'lg',
      },
      {
        id: 'networking',
        name: 'Networking',
        description:
          'Sedang dipelajari pada tingkat dasar mengenai konsep jaringan komputer dan komunikasi data.',
        skyPos: { x: 26, y: 61 },
        focusPos: { x: 74, y: 70 },
        starSize: 'md',
      },
    ],
  },
];

/** Subtle decorative inter-constellation filaments shown on the full 7-cluster sky map */
export const CONSTELLATION_BRIDGES: Array<{ fromSkillId: string; toSkillId: string }> = [
  { fromSkillId: 'java', toSkillId: 'html' },
  { fromSkillId: 'react', toSkillId: 'mysql' },
  { fromSkillId: 'python', toSkillId: 'matlab' },
  { fromSkillId: 'github', toSkillId: 'ai-tech-exploration' },
  { fromSkillId: 'ai-creative-workflow-item', toSkillId: 'capcut' },
];
