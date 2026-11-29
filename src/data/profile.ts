import { ProfileData } from '../types/portfolio';

/**
 * PERSONAL PROFILE DATA
 * Replace all bracketed placeholders (e.g. [NAMA LENGKAP]) with verified personal data.
 * No fabricated names, roles, institutions, or achievements are included here.
 */
export const PROFILE_DATA: ProfileData = {
  brandName: 'ORBIT',
  ownerName: 'Ridho Pangestu',
  roleLabel: 'MAHASISWA INFORMATIKA',
  location: '[CITY, COUNTRY]',
  availabilityStatus: 'OPEN TO COLLABORATIONS & LEARNING OPPORTUNITIES',
  currentFocus:
    'Informatics coursework, structured web architecture, and thoughtful interactive interfaces',
  heroHeadline: ['MENJELAJAHI', 'DUNIA', 'DIGITAL.'],
  heroStatement:
    'Mahasiswa Informatika yang tertarik pada pengembangan perangkat lunak, teknologi, dan eksplorasi ide menjadi solusi digital.',
  aboutLead:
    'At the intersection of disciplined engineering and restrained visual craft, I study how software can feel calm, intelligible, and enduring.',
  aboutParagraphs: [
    '[Personal Introduction Placeholder] Replace this paragraph in src/data/profile.ts with your own verified background and academic focus.',
    '[Engineering Perspective Placeholder] Document how you approach software engineering, systems thinking, and interface structure without fabricated claims.',
    '[Current Direction Placeholder] Share what you are actively studying and building next.',
  ],
  aboutExplorer: {
    eyebrow: 'TENTANG SAYA · SANG PENJELAJAH',
    headlinePrimary: 'TENTANG',
    headlineSecondaryPrefix: 'SANG',
    headlineSecondaryAccent: 'PENJELAJAH.',
    // Narasi personal berdasarkan fakta terverifikasi di src/data/profile.ts
    bio: 'Saya adalah mahasiswa Informatika di Institut Teknologi Adhi Tama Surabaya. Saya tertarik pada pengembangan perangkat lunak, teknologi, dan proses mengubah ide menjadi solusi digital.',
    isBioPlaceholder: false,
    // Isi dengan '/assets/cv-ridho-pangestu.pdf' (atau tautan eksternal) saat CV resmi tersedia
    resumeUrl: null,
    resumeLabel: 'CURRICULUM VITAE',
    contactLabel: 'HUBUNGI SAYA',
    // Placeholder karakter personal dari referensi — dapat dikonfirmasi atau disesuaikan di src/data/profile.ts
    traits: [
      {
        id: 'curious',
        icon: 'rocket',
        title: 'Ingin Tahu',
        description: 'Terus belajar hal-hal baru',
        isPlaceholder: true,
      },
      {
        id: 'analytical',
        icon: 'layers',
        title: 'Analitis',
        description: 'Mengurai masalah secara logis',
        isPlaceholder: true,
      },
      {
        id: 'detail-oriented',
        icon: 'precision',
        title: 'Teliti',
        description: 'Menjaga ketepatan dan kualitas',
        isPlaceholder: true,
      },
    ],
    background: {
      heading: 'LATAR BELAKANG',
      // Identitas akademik terverifikasi
      status: 'Mahasiswa Informatika',
      institution: 'Institut Teknologi Adhi Tama Surabaya (ITATS)',
      // Fokus pembelajaran — dapat disesuaikan lebih lanjut di src/data/profile.ts
      focusDescription:
        'Berfokus pada pembelajaran pengembangan perangkat lunak dan teknologi, dengan ketertarikan dalam mengeksplorasi ide menjadi solusi digital yang fungsional dan bermanfaat.',
      isFocusPlaceholder: true,
    },
    interests: {
      heading: 'MINAT DAN KETERTARIKAN',
      // Kategori minat terpusat — dapat disesuaikan di src/data/profile.ts
      items: [
        {
          id: 'software-development',
          icon: 'code',
          label: 'Pengembangan Perangkat Lunak',
          isPlaceholder: true,
        },
        {
          id: 'ui-ux-design',
          icon: 'hexagon',
          label: 'Desain UI/UX',
          isPlaceholder: true,
        },
        {
          id: 'product-building',
          icon: 'cube',
          label: 'Produk Digital',
          isPlaceholder: true,
        },
        {
          id: 'technology-innovation',
          icon: 'pulse',
          label: 'Teknologi & Inovasi',
          isPlaceholder: true,
        },
      ],
    },
  },
  educationSummary: {
    degree: 'Mahasiswa Informatika',
    institution: 'Institut Teknologi Adhi Tama Surabaya (ITATS)',
    period: '[Periode Studi]',
    focusAreas: [
      'Pengembangan Perangkat Lunak',
      'Desain UI/UX',
      'Produk Digital',
      'Teknologi & Inovasi',
    ],
  },
  technicalInterests: [
    'Interactive Frontend Architecture',
    'Full-Stack Web Systems',
    'Design Systems & UI Craft',
    'Data Modeling & API Design',
    'Software Performance & Accessibility',
  ],
  personalInterests: [
    '[Personal Interest 01 — Edit in src/data/profile.ts]',
    '[Personal Interest 02 — Edit in src/data/profile.ts]',
    '[Personal Interest 03 — Edit in src/data/profile.ts]',
  ],
  philosophy: [
    {
      roman: 'I',
      title: 'Clarity Over Noise',
      body: 'Every visual element and every line of code should justify its presence. Restraint creates room for meaning to register without effort.',
    },
    {
      roman: 'II',
      title: 'Structure Before Ornament',
      body: 'Sound engineering, readable data flows, and semantic hierarchy come first. Aesthetics emerge naturally when the underlying architecture is honest.',
    },
    {
      roman: 'III',
      title: 'Interaction as Craft',
      body: 'Motion and responsiveness should guide orientation rather than demand applause. Good interfaces respect attention and reward curiosity.',
    },
  ],
  portrait: {
    imageUrl: '/assets/ridho-portrait.png',
    placeholderLabel: 'POTRET PERSONAL — 3:4',
    aspectNote: 'BELUM TERISI · PERBARUI portrait.imageUrl DI src/data/profile.ts',
    caption: 'Portrait Ridho Pangestu, mahasiswa Informatika ITATS',
  },
  contact: {
    closingStatement:
      'Quiet rigor in code. Intentionality in form. The transmission channel is open.',
    closingSubnote:
      'Replace the placeholder email and social handles inside src/data/profile.ts with your verified contact channels. The message form validates locally and does not send emails until connected to a backend service.',
    email: 'your.email@domain.com',
    socials: [
      {
        id: 'github',
        label: 'GitHub',
        handle: 'github.com/[your-username]',
        href: 'https://github.com/',
        isPlaceholder: true,
      },
      {
        id: 'linkedin',
        label: 'LinkedIn',
        handle: 'linkedin.com/in/[your-profile]',
        href: 'https://linkedin.com/',
        isPlaceholder: true,
      },
      {
        id: 'x',
        label: 'X / Notes',
        handle: '@[your-handle]',
        href: 'https://x.com/',
        isPlaceholder: true,
      },
    ],
  },
};
