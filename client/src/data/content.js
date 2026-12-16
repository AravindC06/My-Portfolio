// Single source of truth for portfolio content.
// - The client uses it as a fallback when the API is unreachable.
// - server/src/seed.js imports it to populate MongoDB.
// Lines marked PLACEHOLDER should be replaced with real details.

export const profile = {
  name: 'Aravind C',
  firstName: 'Aravind',
  role: 'Full-Stack Developer',
  title: 'Team Lead',
  location: 'Coimbatore, India',
  email: 'caravind023@gmail.com',
  socials: [
    { label: 'GitHub', url: 'https://github.com/AravindC06' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/' }, // PLACEHOLDER
  ],
  intro:
    'I build production-grade web products end to end — from pixel-perfect React interfaces to queue-driven Node back-ends — and lead the teams that ship them.',
  story: [
    'I started freelancing in 2022, shipping websites for real businesses with React, WordPress and Laravel.',
    'Today I lead a team at Infygain, building a full-stack platform on a monorepo front-end and a modular-monolith back-end.',
    'I care about the invisible parts: background jobs with BullMQ, real-time sockets, clean APIs and systems that scale.',
    'And about the visible ones — interfaces that feel fast, intentional and alive.',
  ],
  stats: [
    { value: '4+', label: 'Years building for the web' },
    { value: '10+', label: 'Production sites shipped' },
    { value: '1', label: 'Team led, end to end' },
  ],
  education: { degree: 'B.E. Electronics & Communication', school: 'SNS College of Engineering', year: '2019' },
  certification: 'MERN Stack Developer',
};

export const skills = [
  { group: 'Frontend', items: ['React', 'JavaScript', 'TypeScript', 'Redux', 'Tailwind CSS', 'Material UI', 'Framer Motion', 'SASS'], order: 1 },
  { group: 'Backend', items: ['Node.js', 'Express', 'REST APIs', 'Laravel', 'PHP'], order: 2 },
  { group: 'Systems', items: ['Monorepo', 'Modular Monolith', 'System Design', 'BullMQ', 'Redis', 'WebSockets'], order: 3 },
  { group: 'Data', items: ['MongoDB', 'MySQL'], order: 4 },
  { group: 'Tooling', items: ['Git', 'GitHub', 'npm', 'WordPress'], order: 5 },
];

export const experience = [
  {
    role: 'Team Lead / Full-Stack Developer',
    company: 'Infygain',
    location: 'Coimbatore',
    period: 'Jul 2025 — Present',
    highlights: [
      'Lead a team of developers delivering a React + Node.js platform',
      'Designed the front-end monorepo architecture for maintainability',
      'Built a modular-monolith back-end with clear domain separation',
      'Implemented BullMQ background jobs and WebSocket real-time features',
    ],
    order: 1,
  },
  {
    role: 'Full-Stack Developer',
    company: 'Infygain',
    location: 'Coimbatore',
    period: 'Jan 2025 — Jun 2025',
    highlights: [
      'Shipped React front-end and Node.js back-end features',
      'Built REST APIs with validation and error handling',
      'Worked across MongoDB and MySQL; debugged production issues',
    ],
    order: 2,
  },
  {
    role: 'Freelance Web Developer',
    company: 'Self-employed',
    location: 'Remote',
    period: '2022 — 2024',
    highlights: [
      'Delivered websites for businesses using React, WordPress and Laravel',
      'Built responsive, performance-tuned interfaces and Node.js APIs',
      'Owned deployments and long-term maintenance',
    ],
    order: 3,
  },
];

// Descriptions are PLACEHOLDERS — replace with what you actually built.
export const projects = [
  {
    slug: 'makoto',
    title: 'Makoto',
    tagline: 'MERN e-commerce platform',
    description:
      'A full e-commerce experience — catalogue, cart, checkout and order management — built on MongoDB, Express, React and Node.',
    role: 'Full-stack development',
    year: '2024',
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
    url: 'https://makoto.in',
    accent: '#e8a33d',
    featured: true,
    order: 1,
  },
  {
    slug: 'artiststyle-salon',
    title: 'ArtistStyle Salon',
    tagline: 'Brand site for a premium salon',
    description: 'A polished, responsive brand website showcasing services and driving appointment enquiries.',
    role: 'Design & development',
    year: '2023',
    stack: ['React', 'Responsive UI'],
    url: 'https://artiststylesalon.com',
    accent: '#c96f5a',
    featured: true,
    order: 2,
  },
  {
    slug: 'pelpl',
    title: 'pelpl',
    tagline: 'Business web presence',
    description: 'A fast, maintainable company website with a focus on clarity and performance.',
    role: 'Development',
    year: '2023',
    stack: ['WordPress', 'Performance'],
    url: 'https://pelpl.com',
    accent: '#6f9bd1',
    featured: true,
    order: 3,
  },
  {
    slug: 'the-white-technologies',
    title: 'The White Technologies',
    tagline: 'Technology company website',
    description: 'A corporate website presenting services and capabilities with a clean, modern interface.',
    role: 'Development',
    year: '2022',
    stack: ['Laravel', 'PHP'],
    url: 'https://thewhitetechnologies.com',
    accent: '#9aa5b1',
    featured: true,
    order: 4,
  },
  { slug: 'selsia', title: 'Selsia', tagline: 'Business website', description: '', role: 'Development', year: '2022', stack: ['WordPress'], url: '', accent: '#b48ead', featured: false, order: 5 },
  { slug: 'annaitex', title: 'AnnaiTex', tagline: 'Textile business website', description: '', role: 'Development', year: '2022', stack: ['WordPress'], url: '', accent: '#a3be8c', featured: false, order: 6 },
  { slug: 'fly-birds', title: 'Fly Birds', tagline: 'Business website', description: '', role: 'Development', year: '2022', stack: ['React'], url: '', accent: '#88c0d0', featured: false, order: 7 },
];
