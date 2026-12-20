export type Category = "fullstack" | "mobile";
export type Link = { label: string; href: string };
export type ProjectFeature = { title: string; desc: string };
export type Project = {
  id?: string;
  title: string;
  desc: string;
  cat: Category | "all";
  chips: string[];
  links: Link[];
  span: string;
  layout: "featured" | "stack" | "text";
  image?: { src: string; alt: string; w: number; h: number; aspect: string; fit: string };
  badge?: string;
  note?: string;
  features?: ProjectFeature[];
};

export const profile = {
  name: "Ceyda Ateşoğlu",
  email: "ceydaatesoglu6@gmail.com",
  github: "https://github.com/atescey",
  linkedin: "https://www.linkedin.com/in/ceyda-ate%C5%9Fo%C4%9Flu/",
  linkedinLabel: "linkedin.com/in/ceyda-ateşoğlu",
};

export const experience = [
  { company: "Printhere", role: "Software Development Intern (Full-Stack Developer)", tag: "Full-Stack", dot: "bg-primary", roleColor: "text-primary",
    text: "Building end-to-end web platforms that pair a Next.js and TypeScript frontend with a .NET 10 Web API backend. Focused on performance, scalability and responsive design." },
  { company: "Enoca", role: "Mobile Application Development Intern", tag: "Mobile", dot: "bg-secondary", roleColor: "text-on-secondary-container",
    text: "Developed cross-platform mobile apps with React Native and Expo. Worked on UI optimization, RESTful API integration and version control workflows." },
  { company: "KAF Teknoloji", role: "Software Team Member", tag: "AI / Vision", dot: "bg-primary/70", roleColor: "text-primary",
    text: "Developed computer vision and object detection algorithms with YOLOv8 and OpenCV, and integrated them into team projects." },
];

export const communities = [
  { name: "HSD Karabük", role: "R&D and Projects Committee Member" },
  { name: "Bilimtey Science Club", role: "Organization Committee Member" },
];

export const projects: Project[] = [
  { id: "coach", title: "Coach — Öğrenci Koçluğu & Çalışma Takip Uygulaması (PWA)", cat: "fullstack", layout: "featured", span: "md:col-span-12", badge: "Full-Stack Web / PWA",
    desc: "Öğrencilerin çalışma oturumlarını, günlük soru sayılarını ve deneme netlerini takip edebildiği; seri (streak), rozet ve ödül oyunlaştırma mekaniklerine sahip tam kapsamlı bir web/PWA uygulaması. Zaman damgası tabanlı hesaplamalar ve localStorage kalıcılığı ile arka planda kesintisiz çalışan Pomodoro/kronometre zamanlayıcısı, PostgreSQL RLS güvenlik politikaları, otomatik SQL trigger'ları ve rol tabanlı yönetici paneli (admin) mimarisi.",
    chips: ["Next.js", "Supabase", "PostgreSQL (RLS)", "TypeScript", "Tailwind CSS", "PWA", "Vercel"],
    links: [
      { label: "Canlı Siteyi Gör", href: "https://coach-study-tracker.vercel.app" },
      { label: "GitHub İncele", href: "https://github.com/atescey/coach-study-tracker" },
    ],
    image: { src: "/images/projects/coach-showcase.png", alt: "Coach — Öğrenci Koçluğu & Çalışma Takip Uygulaması (PWA) arayüzü", w: 1344, h: 756, aspect: "aspect-video", fit: "object-cover" },
    features: [
      { title: "Arka Plan Uyumlu Zamanlayıcı", desc: "Mobil/tablet arka plana alındığında dahi dondurulmayan, Date.now() tabanlı Pomodoro ve Kronometre modülü." },
      { title: "Gamification (Oyunlaştırma)", desc: "Günlük çalışma serisi (streak), seri koruma dondurma hakkı, otomatik kazanılan rozetler (ör. 08:00 öncesi için \"Minik Erkenci Kuş\") ve ödül talep sistemi." },
      { title: "Kardeşler Arası Haftalık Pota", desc: "Öğrencilerin birbirlerinin çalışma sürelerini ve soru sayılarını görerek rekabet ettiği canlı liderlik tablosu." },
      { title: "Gelişmiş Admin Paneli", desc: "Öğrenci istatistikleri, çalışma takvimi yönetimi, ödül onay/red süreçleri ve sistem yönetimi." },
      { title: "Veritabanı Mimarisi", desc: "Supabase PostgreSQL üzerinde Row Level Security (RLS) kuralları, otomatik puan/seri güncelleyen SQL trigger'ları ve fonksiyonlar." },
    ] },
  { title: "ModuKeys", cat: "fullstack", layout: "featured", span: "md:col-span-8", badge: "1st Place Hackathon Winner",
    desc: "An e-commerce platform for custom mechanical keyboards and keycaps, built from scratch with my team during a hackathon. It has an interactive 3D hero, a product catalog, a cart, user profiles and orders, an admin panel, a keyboard customizer and a reward game that earns discounts.",
    chips: ["Python", "3D Web", "E-Commerce"], links: [{ label: "View live demo", href: "https://keyra-proje.vercel.app" }],
    image: { src: "/images/modukeys.jpg", alt: "ModuKeys home page showing a 3D RGB mechanical keyboard", w: 1300, h: 720, aspect: "aspect-video", fit: "object-cover" } },
  { title: "Ceyflix", cat: "mobile", layout: "stack", span: "md:col-span-4",
    desc: "Cross-platform app for discovering movies and series with the TMDB API. Includes detail pages, trailer playback, favorites and infinite scrolling.",
    chips: ["React Native", "Expo", "TMDB API"], links: [{ label: "View on GitHub", href: "https://github.com/atescey/Ceyflix-App" }],
    image: { src: "/images/ceyflix.jpg", alt: "Ceyflix login, home and movie detail screens", w: 1000, h: 678, aspect: "aspect-[3/2]", fit: "object-contain" } },
  { title: "Cey-Core Studio", cat: "fullstack", layout: "stack", span: "md:col-span-7",
    desc: "A concept game studio website with original visuals, a showcase of game projects (Project: Chronos, Realm of Echos, The Last Artifact) and custom studio branding.",
    chips: ["HTML", "CSS", "JavaScript", "Studio Branding"], links: [{ label: "View on GitHub", href: "https://github.com/atescey/Cey-Core-Studio-Web" }],
    image: { src: "/images/cey-core.jpg", alt: "Cey-Core Studio games: Project Chronos, Realm of Echos and The Last Artifact", w: 2752, h: 1536, aspect: "aspect-video", fit: "object-cover" } },
  { title: "EventPulse", cat: "mobile", layout: "stack", span: "md:col-span-5",
    desc: "Find events worldwide through the Ticketmaster API, explore them on a map, keep QR tickets in a digital wallet and get proactive reminders.",
    chips: ["React Native", "Expo", "Ticketmaster API", "react-native-maps", "expo-notifications"], links: [{ label: "View on GitHub", href: "https://github.com/atescey/EventPulseApp" }],
    image: { src: "/images/eventpulse.jpg", alt: "EventPulse home, map, ticket and QR wallet screens", w: 1200, h: 545, aspect: "aspect-[2.2/1]", fit: "object-cover object-top" } },
  { title: "Gezelim Görelim", cat: "mobile", layout: "stack", span: "md:col-span-7",
    desc: "A travel app for discovering, planning and sharing trips across Türkiye. It has a discovery feed with category filters, a map with place pins, a travel journal timeline with privacy filters, and a traveler profile.",
    chips: ["Mobile App", "Travel", "UI Design"], links: [{ label: "View on GitHub", href: "https://github.com/atescey/GezelimGorelim" }],
    image: { src: "/images/gezelim.jpg", alt: "Gezelim Görelim app screens: discover, map, travel journal and profile", w: 2752, h: 1536, aspect: "aspect-video", fit: "object-cover" } },
  { title: "Akıllı İK System", cat: "fullstack", layout: "text", span: "md:col-span-5", note: "University team project",
    desc: "A smart HR system built with classmates that matches job postings with CVs and checks how well a candidate fits the role.",
    chips: ["PHP", "Team Project"],
    links: [{ label: "Team repository", href: "https://github.com/Akilli-IK-Team/Akilli-IK-System" }, { label: "Smart-IK repository", href: "https://github.com/atescey/Smart-IK" }] },
];

export const moreRepos = ["RickMortyUniverse", "memory-card-game", "PetAdoption-App"];

export const skills = {
  languages: ["Java", "C", "Python", "JavaScript", "TypeScript"],
  web: ["Next.js", ".NET 10 Web API", "HTML5", "CSS3", "SQL", "Supabase", "RESTful API"],
  mobile: ["React Native", "Expo", "Cross-Platform Architecture"],
  ai: ["YOLOv8", "OpenCV"],
  tools: ["Git", "GitHub", "Database Modeling"],
};
