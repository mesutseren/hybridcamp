const ENV_APP_NAME =
  typeof import.meta !== 'undefined' &&
  import.meta.env &&
  typeof import.meta.env.VITE_APP_NAME === 'string' &&
  import.meta.env.VITE_APP_NAME.trim()
    ? import.meta.env.VITE_APP_NAME.trim()
    : 'HYBRID CAMP';

export const BRAND_CONFIG = {
  /** Marka adı — tescilli markalardan bağımsız, tek yerden özelleştirilebilir */
  name: ENV_APP_NAME,
  shortName: ENV_APP_NAME,
  tagline: 'Fonksiyonel Antrenman, Kuvvet & Kondisyon Rehberi',
  description:
    'Başlangıçtan uzmana 4 kademeli fonksiyonel antrenman (WOD) programları, animasyonlu hareket kütüphanesi, rehberli mobilite ve esneme akışları, akıllı dinlenme ve interval zamanlayıcısı, 1RM & plaka hesaplayıcı.',
  version: '2.1.0',
} as const;
