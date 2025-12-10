import { Video } from './types';

export const CATEGORIES = [
  "Tümü", "Oyun", "Müzik", "Canlı", "Mix'ler", "Teknoloji", "Yapay Zeka", "Futbol", "Yemek", "Seyahat"
];

export const MOCK_VIDEOS: Video[] = [
  {
    id: '1',
    title: "İstanbul'da Bir Gün: Sokak Lezzetleri Turu",
    thumbnail: "https://picsum.photos/id/1015/640/360",
    channelName: "Gezgin Gurme",
    channelAvatar: "https://picsum.photos/id/1005/100/100",
    views: "1.2Mn",
    timestamp: "2 gün önce",
    duration: "14:20",
    description: "İstanbul'un tarihi sokaklarında kaybolduk ve en iyi sokak lezzetlerini denedik. Simit, kestane ve daha fazlası!",
    category: "Seyahat"
  },
  {
    id: '2',
    title: "React ve TypeScript ile Modern Web Geliştirme Ders 1",
    thumbnail: "https://picsum.photos/id/0/640/360",
    channelName: "Kod Dünyası",
    channelAvatar: "https://picsum.photos/id/1/100/100",
    views: "85B",
    timestamp: "5 saat önce",
    duration: "45:10",
    description: "Sıfırdan React öğreniyoruz. Bu derste component yapısı ve TypeScript entegrasyonuna bakacağız.",
    category: "Teknoloji"
  },
  {
    id: '3',
    title: "Doğa Yürüyüşü ve Kamp: Sessizliğin Sesi ASMR",
    thumbnail: "https://picsum.photos/id/10/640/360",
    channelName: "Doğa Tutkunu",
    channelAvatar: "https://picsum.photos/id/1011/100/100",
    views: "450B",
    timestamp: "1 hafta önce",
    duration: "22:15",
    description: "Şehrin gürültüsünden uzak, sadece kuş sesleri ve rüzgar. Rahatlatıcı bir kamp videosu.",
    category: "Seyahat"
  },
  {
    id: '4',
    title: "Cyberpunk 2077: Yeni Güncelleme İncelemesi",
    thumbnail: "https://picsum.photos/id/96/640/360",
    channelName: "Oyun Delisi",
    channelAvatar: "https://picsum.photos/id/88/100/100",
    views: "2.1Mn",
    timestamp: "3 gün önce",
    duration: "18:05",
    description: "Yeni gelen patch ile oyun nasıl değişti? Performans testleri ve grafik karşılaştırmaları.",
    category: "Oyun"
  },
  {
    id: '5',
    title: "Ev Yapımı İtalyan Pizzası Nasıl Yapılır?",
    thumbnail: "https://picsum.photos/id/225/640/360",
    channelName: "Şefin Mutfağı",
    channelAvatar: "https://picsum.photos/id/292/100/100",
    views: "300B",
    timestamp: "1 gün önce",
    duration: "12:30",
    description: "Taş fırın tadında ev yapımı pizza tarifi. Hamur mayalama teknikleri ve sosun sırrı.",
    category: "Yemek"
  },
  {
    id: '6',
    title: "Yapay Zeka Dünyayı Ele mi Geçirecek? Gemini Analizi",
    thumbnail: "https://picsum.photos/id/201/640/360",
    channelName: "Gelecek Bilimi",
    channelAvatar: "https://picsum.photos/id/237/100/100",
    views: "900B",
    timestamp: "12 saat önce",
    duration: "28:45",
    description: "LLM modellerinin gelişimi ve gelecekteki etkileri üzerine derinlemesine bir sohbet.",
    category: "Yapay Zeka"
  },
   {
    id: '7',
    title: "Lo-Fi Hip Hop Radio - Beats to Relax/Study to",
    thumbnail: "https://picsum.photos/id/319/640/360",
    channelName: "ChilledCow Clone",
    channelAvatar: "https://picsum.photos/id/338/100/100",
    views: "Canlı",
    timestamp: "Şimdi",
    duration: "CANLI",
    description: "Ders çalışırken veya dinlenirken dinleyebileceğiniz en iyi beatler.",
    category: "Müzik"
  }
];