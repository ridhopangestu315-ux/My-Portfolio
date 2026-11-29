import { NavStation } from '../types/portfolio';

export const NAV_STATIONS: NavStation[] = [
  {
    id: 'home',
    index: '01',
    label: 'BERANDA',
    path: '/',
    subtitle: 'Pusat Navigasi Orbit',
    shortDesc: 'Halaman utama & peta tata surya',
    coordinates: '00° 00′ N · SOL-01',
  },
  {
    id: 'about',
    index: '02',
    label: 'TENTANG SAYA',
    path: '/about',
    subtitle: 'Kisah & Profil Penjelajah',
    shortDesc: 'Identitas, latar belakang & minat',
    coordinates: '14° 22′ E · ORB-02',
  },
  {
    id: 'works',
    index: '03',
    label: 'KARYA',
    path: '/works',
    subtitle: 'Pameran Proyek Digital',
    shortDesc: 'Proyek pilihan & prototipe aktif',
    coordinates: '38° 10′ E · ORB-03',
  },
  {
    id: 'skills',
    index: '04',
    label: 'KEAHLIAN',
    path: '/skills',
    subtitle: 'Konstelasi Teknis',
    shortDesc: 'Bahasa pemrograman, antarmuka & alat',
    coordinates: '62° 45′ E · ORB-04',
  },
  {
    id: 'journey',
    index: '05',
    label: 'PERJALANAN',
    path: '/journey',
    subtitle: 'Linimasa Pembelajaran',
    shortDesc: 'Jejak akademik & pencapaian belajar',
    coordinates: '88° 05′ E · ORB-05',
  },
  {
    id: 'contact',
    index: '06',
    label: 'KONTAK',
    path: '/contact',
    subtitle: 'Stasiun Transmisi',
    shortDesc: 'Korespondensi & kanal terhubung',
    coordinates: '112° 30′ E · ORB-06',
  },
];

export function findStationByPath(pathname: string): NavStation | null {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return NAV_STATIONS.find((s) => s.path === clean) ?? null;
}

export function getStationByPath(pathname: string): NavStation {
  return findStationByPath(pathname) ?? NAV_STATIONS[0];
}
