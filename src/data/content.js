const imagePath = "/photo/me.jpg";
// ── Palette ─────────────────────────────────────────────────
export const C = {
  bg:      '#faf8f0',
  surface: '#f2ede0',
  surf2:   '#ece6d6',
  border:  '#ddd6c4',
  shadow:  '#ccc4ae',
  t1:      '#2c2416',
  t2:      '#6b5e4a',
  t3:      '#9e9080',
  yellow:  '#f5c842',
  yDark:   '#b8900a',
  mint:    '#3cb88a',
  blue:    '#4a90c4',
  pink:    '#c46a9e',
}

// ── Site info ────────────────────────────────────────────────


export const INFO = {
  name:     'KRITSANAPOL PUENGPANG',
  initials: 'KP',
  siteName: 'MY-PORTFOLIO',
  role:     'Data Engineer & Developer',
  tagline: `
  🎓 B.Eng. Electronics Engineering Technology (Computer) — KMUTNB <small>(2024–Present, GPA: 3.25)</small><br>
  📋 Associate Degree in Information Technology — Samut Songkhram Technical College <small>(2022–2024, GPA: 3.93)</small><br>
  📄 Vocational Certificate in IT — Samut Songkhram Technical College <small>(2019–2022, GPA: 3.56)</small>
`,
  bio:      '22 y/o ECT student who lives on iced matcha latte 🍵 and late-night coding sessions. I build stuff that looks good AND works.',
  location: 'Bangkok, Thailand 🇹🇭',
  photo:    null,  // ← ใส่ URL รูปถ่าย
  avatar:   imagePath,  // ← ใส่ URL รูป avatar
}

// ── Contact ──────────────────────────────────────────────────
export const CONTACT = [
  { icon: '🐙', label: 'github.com/danicabeau',  href: 'https://github.com/danicabeau',   color: '#f5c842' },
  { icon: '📧', label: 'kritsanapol4554@gmail.com',    href: 'mailto:kritsanapol4554@gmail.com',color: '#3cb88a' },
  { icon: '📱', label: '+66 99 120 4554',       href: 'tel:+66991204554',      color: '#4a90c4' },
  { icon: '🎮', label: 'kit_0606 IG', href: 'https://www.instagram.com/krit_0606/',                    color: '#c46a9e' },
]

// ── Projects ─────────────────────────────────────────────────
export const PROJECTS = [
  {
    id: 'ai', title: 'ProjectFlask_Finale',
    desc: 'Project about inturnship system use Python and TyphoonOCR.',
    tags: ['TyphoonOCR', 'Python', 'JavaScript'],
    color: '#f5c842', dark: '#b8900a', repo: 'https://github.com/danicabeau/ProjectFlask.git', demo: null,
  },
  {
    id: 'dash', title: 'ProjectSelectedTopicInComputer',
    desc: 'Project about selected topic in computer.',
    tags: ['React', 'React-Native', 'MongoDB'],
    color: '#4a90c4', dark: '#2a6090', repo: 'https://github.com/danicabeau/app8_1.git', demo: null,
  },
  
]

// ── Skills ───────────────────────────────────────────────────
export const SKILLS = {
  Languages: { items: ['JavaScript', 'Java', 'Python', 'C++'],  color: '#f5c842' },
  Frontend:  { items: ['React', 'React-Native'],   color: '#4a90c4' },
  Backend:   { items: ['Node.js', 'FastAPI', 'MySQL', 'MongoDB'],  color: '#3cb88a' },
  Tools:     { items: ['Figma', 'Git', 'Docker', 'Vercel'],           color: '#c46a9e' },
}

// ── Marquee ──────────────────────────────────────────────────
export const MARQUEE_ITEMS = [
  'React','JavaScript','Python','PowerBI','Flask',
  'Docker','MySQL','RedHat','Firebase',
  'MongoDB','Pandas','C#',
]
