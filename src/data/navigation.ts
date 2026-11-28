import { NavStation } from '../types/portfolio';

export const NAV_STATIONS: NavStation[] = [
  {
    id: 'home',
    index: '01',
    label: 'HOME',
    path: '/',
    subtitle: 'Solar Navigation Core',
    shortDesc: 'Orbital entry & celestial overview',
    coordinates: '00° 00′ N · SOL-01',
  },
  {
    id: 'about',
    index: '02',
    label: 'ABOUT',
    path: '/about',
    subtitle: 'Cosmic Storytelling',
    shortDesc: 'Identity, study & design philosophy',
    coordinates: '14° 22′ E · ORB-02',
  },
  {
    id: 'works',
    index: '03',
    label: 'WORKS',
    path: '/works',
    subtitle: 'Digital Exhibition',
    shortDesc: 'Selected works & active prototypes',
    coordinates: '38° 10′ E · ORB-03',
  },
  {
    id: 'skills',
    index: '04',
    label: 'SKILLS',
    path: '/skills',
    subtitle: 'Technical Constellation',
    shortDesc: 'Languages, interfaces & tools',
    coordinates: '62° 45′ E · ORB-04',
  },
  {
    id: 'journey',
    index: '05',
    label: 'JOURNEY',
    path: '/journey',
    subtitle: 'Orbital Timeline',
    shortDesc: 'Academic trajectory & milestones',
    coordinates: '88° 05′ E · ORB-05',
  },
  {
    id: 'contact',
    index: '06',
    label: 'CONTACT',
    path: '/contact',
    subtitle: 'Transmission Station',
    shortDesc: 'Direct correspondence & channels',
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
