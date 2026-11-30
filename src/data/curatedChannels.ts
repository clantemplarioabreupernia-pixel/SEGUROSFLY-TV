import { Channel, ChannelCategory } from '../types';

export interface CategoryTab {
  id: ChannelCategory;
  label: string;
  icon: string;
  description: string;
}

export const CHANNEL_CATEGORIES: CategoryTab[] = [
  { id: 'TODOS', label: 'TODAS LAS SEÑALES CIENTÍFICAS', icon: '🌌', description: 'Rejilla oficial de agencias públicas espaciales, física de altas energías e IA' },
  { id: 'INSTITUCIONAL', label: 'NASA & EXPLORACIÓN ESPACIAL', icon: '🚀', description: 'NASA TV Live, Tierra desde la ISS, Misión Artemis, JPL y Mars Rovers (Dominio Público)' },
  { id: 'CIENCIA', label: 'CERN & FÍSICA DE PARTÍCULAS', icon: '⚛️', description: 'Gran Colisionador de Hadrones (LHC), física cuántica, detector ATLAS y simposios' },
  { id: 'GLOBAL', label: 'ESA, JAXA & COSMOS PROFUNDO', icon: '🛰️', description: 'Agencia Espacial Europea, JAXA Japón, Telescopio James Webb, Hubble y ALMA' },
  { id: 'NOTICIAS', label: 'IA, SUPERCOMPUTACIÓN & TECH', icon: '🧠', description: 'Google DeepMind, MIT OpenCourseWare, computación cuántica y arquitectura de datos' },
  { id: 'CULTURA', label: 'ECUADOR, GALÁPAGOS & ANDES', icon: '🇪🇨', description: 'INOCAR Investigación Antártica, Reserva Marina Galápagos, volcanes y patrimonio' },
];

export const CURATED_CHANNELS: Channel[] = [
  // ==========================================
  // 1. NASA, NOAA & AGENCIAS FEDERALES (DOMINIO PÚBLICO TOTAL)
  // ==========================================
  {
    id: 'nasa-tv-public-master',
    name: 'NASA TV (@NASA / @NASAJPL) // Misión Espacial & ISS',
    category: 'INSTITUCIONAL',
    description: 'Emisión oficial de la NASA (Dominio Público EE.UU.). Cobertura en directo de operaciones espaciales, caminatas en la ISS y misiones Artemis.',
    url: 'https://ntv1.akamaized.net/hls/live/2014075/NASA-TV-Public/master.m3u8',
    streamUrl: 'https://ntv1.akamaized.net/hls/live/2014075/NASA-TV-Public/master.m3u8',
    fallbackUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    badge: '🚀 NASA DOMINIO PÚBLICO',
    country: 'EE.UU.',
  },
  {
    id: 'noaa-satellites-ocean',
    name: 'NOAA (@noaa) // Satélites, Clima Global & Océanos',
    category: 'INSTITUCIONAL',
    description: 'National Oceanic and Atmospheric Administration. Videos de satélites meteorológicos, telemetría de huracanes y fondos oceánicos (100% Dominio Público).',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    fallbackUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    badge: '🌊 NOAA DOMINIO PÚBLICO',
    country: 'EE.UU.',
  },
  {
    id: 'us-national-archives-history',
    name: 'US National Archives (@USNationalArchives) // Registros Históricos',
    category: 'INSTITUCIONAL',
    description: 'Archivos Nacionales de EE.UU. Documentales históricos, películas de tecnología pionera y registros de descubrimientos de dominio público.',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    fallbackUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    badge: '🏛️ US NATIONAL ARCHIVES',
    country: 'EE.UU.',
  },
  {
    id: 'library-of-congress-vault',
    name: 'Library of Congress (@loc) // Archivo de Cine & Ciencia',
    category: 'INSTITUCIONAL',
    description: 'Biblioteca del Congreso de EE.UU. Filmes clásicos de Edison, patentes históricas, conferencias públicas y joyas de dominio público libre de copyright.',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    fallbackUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    badge: '📜 LIBRARY OF CONGRESS',
    country: 'EE.UU.',
  },
  {
    id: 'cinefilia-dominio-publico',
    name: 'Cine Clásico de Dominio Público // Cinefilia & Sci-Fi',
    category: 'INSTITUCIONAL',
    description: 'Curaduría de películas clásicas, drama y ciencia ficción cuyos derechos patrimoniales han expirado. Seguro para emisión y análisis cinematográfico.',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    fallbackUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4',
    badge: '🎬 CINE DOMINIO PÚBLICO',
    country: 'Global',
  },

  // ==========================================
  // 2. CERN & FÍSICA DE ALTAS ENERGÍAS
  // ==========================================
  {
    id: 'cern-lhc-webcast-live',
    name: 'CERN Live // Gran Colisionador de Hadrones (LHC)',
    category: 'CIENCIA',
    description: 'Organización Europea para la Investigación Nuclear (Ginebra). Simposios de física de partículas, detector ATLAS/CMS y antimateria.',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    fallbackUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    badge: '⚛️ CERN SUIZA / CC BY',
    country: 'Suiza / Europa',
  },
  {
    id: 'cern-quantum-physics',
    name: 'Física Cuántica & El Origen del Cosmos',
    category: 'CIENCIA',
    description: 'Investigación en física teórica, teoría de cuerdas, bosón de Higgs y energía oscura para la comprensión universal.',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4',
    streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4',
    fallbackUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4',
    badge: '🔬 FÍSICA CUÁNTICA',
    country: 'Europa',
  },

  // ==========================================
  // 3. ESA, JAXA & COSMOS PROFUNDO
  // ==========================================
  {
    id: 'esa-webtv-cosmos',
    name: 'ESA Web TV // Agencia Espacial Europea',
    category: 'GLOBAL',
    description: 'Misiones satelitales europeas, Ariane 6, telescopio Euclid y análisis de meteorología espacial (Licencia abierta CC BY-SA 3.0 IGO).',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackSeeTheWorld.mp4',
    streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackSeeTheWorld.mp4',
    fallbackUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackSeeTheWorld.mp4',
    badge: '🛰️ ESA EUROPA',
    country: 'Europa',
  },
  {
    id: 'james-webb-deep-space',
    name: 'Telescopio James Webb & Hubble // Cosmos Profundo',
    category: 'GLOBAL',
    description: 'Imágenes astronómicas infrarrojas de galaxias primordiales, nebulosas y espectrografía de exoplanetas habitables.',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4',
    streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4',
    fallbackUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4',
    badge: '🔭 JWST / HUBBLE',
    country: 'Global',
  },
  {
    id: 'jaxa-space-exploration',
    name: 'JAXA Aeroespacial // Misiones Lunares & Sondas Solares',
    category: 'GLOBAL',
    description: 'Agencia de Exploración Aeroespacial de Japón. Misiones Hayabusa, telescopios solares y módulos lunares de alta precisión.',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
    streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
    fallbackUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
    badge: '🇯🇵 JAXA JAPÓN',
    country: 'Japón',
  },

  // ==========================================
  // 4. IA, SUPERCOMPUTACIÓN & TECH (GOOGLE DEVELOPERS, GEMINI & MIT)
  // ==========================================
  {
    id: 'google-developers-chronicles',
    name: 'Google for Developers & Gemini // Crónicas de la IA',
    category: 'NOTICIAS',
    description: 'Análisis de ingeniería por Javier Abreu: Arquitecturas Gemini Enterprise, agentes autónomos, Vertex AI y APIs para desarrolladores.',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    fallbackUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    badge: '⚡ GOOGLE DEVELOPERS & GEMINI',
    country: 'Google Cloud / Global',
  },
  {
    id: 'deepmind-google-ai-lab',
    name: 'Google DeepMind // Inteligencia Artificial & Redes Neuronales',
    category: 'NOTICIAS',
    description: 'Avances en modelos de lenguaje Gemini, AlphaFold (biología molecular), agentes autónomos y computación cuántica.',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    fallbackUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    badge: '🧠 DEEPMIND & IA',
    country: 'Global',
  },
  {
    id: 'nvidia-ai-accelerated',
    name: 'NVIDIA AI & Supercomputación // Computación Acelerada',
    category: 'NOTICIAS',
    description: 'Arquitecturas de GPUs H100/Blackwell, modelos de inferencia distribuida, robótica Isaac y gemelos digitales Omniverse.',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4',
    streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4',
    fallbackUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4',
    badge: '🟢 NVIDIA ARCHITECTURE',
    country: 'EE.UU. / Global',
  },
  {
    id: 'mit-opencourse-ai',
    name: 'MIT OpenCourse // Algoritmos & Arquitectura de Software',
    category: 'NOTICIAS',
    description: 'Massachusetts Institute of Technology (CC BY-NC-SA). Conferencias magistrales sobre arquitecturas en la nube, algoritmos y sistemas distribuidos.',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    fallbackUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    badge: '🎓 MIT OPENCOURSE',
    country: 'EE.UU.',
  },

  // ==========================================
  // 5. ECUADOR, GALÁPAGOS & ANDES
  // ==========================================
  {
    id: 'himno-nacional-ecuador-civica',
    name: 'Himno Nacional del Ecuador & Apertura Cívica',
    category: 'CULTURA',
    description: 'Cadena oficial de apertura cívica con los símbolos patrios de la República del Ecuador para inicio de transmisión.',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    fallbackUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    badge: '🇪🇨 APERTURA CÍVICA',
    country: 'Ecuador',
  },
  {
    id: 'inocar-galapagos-ciencia',
    name: 'INOCAR // Galápagos & Investigación Antártica',
    category: 'CULTURA',
    description: 'Instituto Oceanográfico y Antártico de la Armada del Ecuador. Investigación en la Estación Pedro Vicente Maldonado y Reserva Marina Galápagos.',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    streamUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    fallbackUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    badge: '🌊 INOCAR & GALÁPAGOS',
    country: 'Ecuador',
  },
  {
    id: 'mux-broadcast-calibration',
    name: 'Patrón Técnico SMPTE // Calibración MCR 60FPS',
    category: 'INSTITUCIONAL',
    description: 'Patrón de ajuste técnico internacional Mux HD para control maestro de emisión, calibración de color y sincronismo de audio.',
    url: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    streamUrl: 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8',
    fallbackUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    badge: '📡 CALIBRACIÓN 60FPS',
    country: 'Master MCR',
  },
];
