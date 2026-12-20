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
  { title: "ModuKeys", cat: "fullstack", layout: "featured", span: "md:col-span-8", badge: "1st Place Hackathon Winner",
    desc: "An e-commerce platform for custom mechanical keyboards and keycaps, built from scratch with my team during a hackathon. It has an interactive 3D hero, a product catalog, a cart, user profiles and orders, an admin panel, a keyboard customizer and a reward game that earns discounts.",
    chips: ["Python", "3D Web", "E-Commerce"], links: [{ label: "Live Demo", href: "https://keyra-proje.vercel.app" }],
    image: { src: "/images/modukeys.jpg", alt: "ModuKeys home page showing a 3D RGB mechanical keyboard", w: 1300, h: 720, aspect: "aspect-video", fit: "object-cover" } },
  { title: "Ceyflix", cat: "mobile", layout: "stack", span: "md:col-span-4",
    desc: "Cross-platform app for discovering movies and series with the TMDB API. Includes detail pages, trailer playback, favorites and infinite scrolling.",
    chips: ["React Native", "Expo", "TMDB API"], links: [{ label: "GitHub", href: "https://github.com/atescey/Ceyflix-App" }],
    image: { src: "/images/ceyflix.jpg", alt: "Ceyflix login, home and movie detail screens", w: 1000, h: 678, aspect: "aspect-[3/2]", fit: "object-contain" } },
  { title: "Akıllı İK System", cat: "fullstack", layout: "text", span: "md:col-span-4", note: "University team project",
    desc: "A smart HR system built with classmates that matches job postings with CVs and checks how well a candidate fits the role.",
    chips: ["PHP", "Team Project"],
    links: [{ label: "Team repository", href: "https://github.com/Akilli-IK-Team/Akilli-IK-System" }, { label: "Smart-IK repository", href: "https://github.com/atescey/Smart-IK" }] },
  { id: "coach", title: "Coach — Student Coaching & Study Tracker (PWA)", cat: "fullstack", layout: "featured", span: "md:col-span-8", badge: "Full-Stack Web / PWA",
    desc: "A full-stack student coaching and study tracking PWA to monitor study sessions, daily question logs, and mock exam scores with streaks, badges, and reward gamification. Features a background-safe Pomodoro/stopwatch timer powered by timestamp calculations and localStorage, PostgreSQL RLS policies, automated SQL triggers, and a role-based admin panel.",
    chips: ["Next.js", "Supabase", "PostgreSQL (RLS)", "TypeScript", "Tailwind CSS", "PWA", "Vercel"],
    links: [
      { label: "Live Demo", href: "https://coach-study-tracker.vercel.app" },
      { label: "GitHub", href: "https://github.com/atescey/coach-study-tracker" },
    ],
    image: { src: "/images/projects/coach-showcase.png", alt: "Coach — Student Coaching & Study Tracker (PWA) interface", w: 1344, h: 756, aspect: "aspect-video", fit: "object-cover" },
    features: [
      { title: "Background-Safe Timer", desc: "Date.now()-based Pomodoro and stopwatch that never freezes when minimized on mobile or desktop." },
      { title: "Gamification System", desc: "Daily study streaks, freeze protection, auto-earned badges (e.g., \"Minik Erkenci Kuş\" for starting before 08:00), and reward claims." },
      { title: "Weekly Leaderboard", desc: "Real-time weekly progress comparison of study minutes and questions solved." },
      { title: "Admin Panel", desc: "Student statistics, schedule tracking, and reward approval workflows." },
      { title: "Database Architecture", desc: "Supabase PostgreSQL with Row Level Security (RLS) and automated SQL triggers for real-time scoring." },
    ] },
  { title: "Cey-Core Studio", cat: "fullstack", layout: "stack", span: "md:col-span-4",
    desc: "A concept game studio website with original visuals, a showcase of game projects (Project: Chronos, Realm of Echos, The Last Artifact) and custom studio branding.",
    chips: ["HTML", "CSS", "JavaScript", "Studio Branding"], links: [{ label: "GitHub", href: "https://github.com/atescey/Cey-Core-Studio-Web" }],
    image: { src: "/images/cey-core.jpg", alt: "Cey-Core Studio games: Project Chronos, Realm of Echos and The Last Artifact", w: 2752, h: 1536, aspect: "aspect-video", fit: "object-cover" } },
  { title: "EventPulse", cat: "mobile", layout: "stack", span: "md:col-span-4",
    desc: "Find events worldwide through the Ticketmaster API, explore them on a map, keep QR tickets in a digital wallet and get proactive reminders.",
    chips: ["React Native", "Expo", "Ticketmaster API", "react-native-maps", "expo-notifications"], links: [{ label: "GitHub", href: "https://github.com/atescey/EventPulseApp" }],
    image: { src: "/images/eventpulse.jpg", alt: "EventPulse home, map, ticket and QR wallet screens", w: 1200, h: 545, aspect: "aspect-[2.2/1]", fit: "object-cover object-top" } },
  { title: "Gezelim Görelim", cat: "mobile", layout: "stack", span: "md:col-span-4",
    desc: "A travel app for discovering, planning and sharing trips across Türkiye. It has a discovery feed with category filters, a map with place pins, a travel journal timeline with privacy filters, and a traveler profile.",
    chips: ["Mobile App", "Travel", "UI Design"], links: [{ label: "GitHub", href: "https://github.com/atescey/GezelimGorelim" }],
    image: { src: "/images/gezelim.jpg", alt: "Gezelim Görelim app screens: discover, map, travel journal and profile", w: 2752, h: 1536, aspect: "aspect-video", fit: "object-cover" } },
  { title: "Telemetry Client-Server", cat: "fullstack", layout: "text", span: "md:col-span-6", note: "Systems & Networking",
    desc: "A real-time client-server telemetry application built to collect, transmit, and monitor live system or sensor metrics over the network with structured message handling and reliable communication.",
    chips: ["Client-Server", "Networking", "Real-Time Telemetry", "Backend"],
    links: [{ label: "GitHub", href: "https://github.com/atescey/Telemetry-Client-Server" }] },
  { title: "ParkMateApp", cat: "mobile", layout: "text", span: "md:col-span-6", note: "Mobile Development",
    desc: "A cross-platform mobile parking assistant application designed to help users discover, track, and manage parking spots with a clean, intuitive mobile interface.",
    chips: ["React Native", "Expo", "Mobile App", "Cross-Platform"],
    links: [{ label: "GitHub", href: "https://github.com/atescey/ParkMateApp" }] },
  { title: "FinanceFlow — Expense Tracker App", cat: "mobile", layout: "stack", span: "md:col-span-6",
    desc: "An offline-first personal finance and expense tracking mobile app featuring multi-currency support (TRY, USD, EUR, GBP), detailed income/expense filtering, interactive category analytics, dark mode, and biometric lock security.",
    chips: ["React Native", "Expo", "Offline-First", "Multi-Currency", "Biometric Lock"],
    links: [{ label: "GitHub", href: "https://github.com/atescey/Expense-Tracker-App" }],
    image: { src: "/images/projects/financeflow-showcase.png", alt: "FinanceFlow personal finance and expense tracker app screens", w: 1344, h: 756, aspect: "aspect-video", fit: "object-cover" } },
  { title: "PetAdoption — Pet Adoption App", cat: "mobile", layout: "stack", span: "md:col-span-6",
    desc: "A cross-platform pet adoption mobile app allowing users to browse nearby pets by category, search breeds and ages, save favorites, and explore available animals on an interactive map view.",
    chips: ["React Native", "Expo", "Interactive Map", "Cross-Platform"],
    links: [{ label: "GitHub", href: "https://github.com/atescey/PetAdoption-App" }],
    image: { src: "/images/projects/petadoption-showcase.png", alt: "PetAdoption mobile app screens with interactive map", w: 1344, h: 756, aspect: "aspect-video", fit: "object-cover" } },
];

export const moreRepos = ["RickMortyUniverse", "memory-card-game", "PetAdoption-App"];

export const skills = {
  languages: ["Java", "C", "C#", "Python", "JavaScript", "TypeScript"],
  web: ["Next.js", ".NET 10 Web API", "Node.js", "HTML5", "CSS3", "SQL", "PostgreSQL", "MSSQL", "MySQL", "Supabase (RLS & Triggers)", "RESTful API"],
  mobile: ["React Native", "Expo", "Cross-Platform Architecture"],
  ai: ["YOLOv8", "OpenCV"],
  tools: ["Git", "GitHub", "Docker", "Vercel", "Database Modeling"],
};
