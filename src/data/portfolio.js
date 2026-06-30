export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export const highlights = [
  'Upwork Top Rated',
  '100% Job Success Score',
  'GDG Chapter Lead',
  'A2SV DSA Training',
];

export const experience = [
  {
    role: 'Backend & Mobile Developer',
    organization: 'Upwork',
    location: 'Remote',
    period: 'Nov 2024 to Present',
    details:
      'Remote software development for clients across mobile and backend work, with emphasis on clear requirements, reliable delivery, and maintainable systems.',
  },
  {
    role: 'GDG on Campus Chapter Lead',
    organization: 'BITS College',
    location: 'Addis Ababa, Ethiopia',
    period: 'Sep 2024 to Aug 2025',
    details:
      'Led the campus developer community, organized technical sessions, and helped students build confidence around modern software development practices.',
  },
  {
    role: 'Mobile Developer Intern',
    organization: 'Micro Sun & Solutions PLC',
    location: 'Addis Ababa, Ethiopia',
    period: 'Feb 2024 to May 2024',
    details:
      'Built and refined mobile application features while collaborating with engineers on implementation details, testing, and iteration.',
  },
  {
    role: 'Backend Developer',
    organization: 'Mentor Knowledge Solutions',
    location: 'Addis Ababa, Ethiopia',
    period: 'Sep 2023 to Dec 2023',
    details:
      'Worked on backend systems and internal software projects, including Ruby on Rails development, data migration, performance improvements, and Agile delivery.',
  },
];

export const education = [
  {
    degree: 'B.Sc. Business Administration',
    school: 'University of the People',
    period: 'Graduated 2026',
    note: 'Completed fully remote coursework in finance, accounting, organizational strategy, and cross-cultural communication while delivering client work.',
    certificates: [
      { title: 'Accounting', href: '#' },
      { title: 'Finance', href: '#' },
    ],
    logo: true,
  },
  {
    degree: 'B.Sc. Software Engineering',
    school: 'BITS College',
    period: 'Expected June 2026',
    note: 'Focus areas: backend systems, databases, algorithms, mobile development, and software project management.',
    certificates: [],
    logo: false,
  },
];

export const additionalCredentials = [
  {
    title: 'Data Structures & Algorithms Training',
    issuer: 'Africa to Silicon Valley (A2SV)',
    date: 'Feb 2025',
    note: 'Trained for months in advanced data structures and algorithms.',
    href: '#',
  },
  {
    title: 'HTML, CSS & JavaScript for Web Developers',
    issuer: 'Johns Hopkins University',
    date: null,
    note: null,
    href: '#',
  },
];

export const capabilities = [
  {
    icon: 'ti-building-arch',
    title: 'System Architecture',
    description:
      'I think through data models, API boundaries, performance, and long-term maintenance before writing the first endpoint.',
  },
  {
    icon: 'ti-chart-bar',
    title: 'Business Thinking',
    description:
      'My business background helps me scope requirements, manage tradeoffs, and connect engineering decisions to product outcomes.',
  },
  {
    icon: 'ti-robot',
    title: 'AI-Augmented Delivery',
    description:
      'I use AI tools to move faster and check assumptions carefully, while keeping ownership of architecture, quality, and client context.',
  },
];

export const projects = [
  {
    name: 'ThinkFlow',
    tags: ['Chrome Extension', 'AI-assisted DSA learning'],
    description:
      'Built because watching people paste LeetCode problems directly into AI and get full answers made the learning disappear. ThinkFlow gives structured hints, not solutions.',
    href: 'https://chromewebstore.google.com/detail/thinkflow/mkiicdeengfjeeffkddengoakapnphbf?utm_source=item-share-cb',
  },
  {
    name: 'Body Fat Estimator ML App',
    tags: ['Python', 'Scikit-learn', 'Streamlit'],
    description:
      'Full ML pipeline from raw data to deployed app. Random Forest model with best RMSE/R2.',
    href: '#',
  },
  {
    name: 'BookShare API',
    tags: ['Django REST Framework', 'Docker', 'Supabase'],
    description: 'Community book-lending API with auth, CRUD, and portable Docker Compose setup.',
    href: '#',
  },
  {
    name: 'Book Recommendation Engine',
    tags: ['Python', 'Collaborative Filtering'],
    description: 'Personalized recommendations using user-item interaction patterns.',
    href: '#',
  },
];

export const skillGroups = [
  {
    name: 'Backend',
    skills: [
      'Ruby on Rails',
      'Django REST Framework',
      'REST APIs',
      'Automated testing',
      'ActiveRecord',
      'PostgreSQL',
      'MySQL',
    ],
  },
  {
    name: 'Frontend',
    skills: ['React', 'Next.js', 'JavaScript', 'React components'],
  },
  {
    name: 'Mobile',
    skills: ['Flutter', 'Dart', 'Firebase'],
  },
  {
    name: 'AI & ML',
    skills: [
      'Machine learning',
      'Collaborative filtering',
      'Streamlit',
      'Python',
      'AI-assisted development',
    ],
  },
  {
    name: 'Infrastructure',
    skills: ['Docker', 'Supabase', 'Git', 'GitHub'],
  },
  {
    name: 'Workflow',
    skills: ['Agile/Scrum', 'Remote collaboration', 'Technical documentation'],
  },
];

export const contactLinks = [
  {
    label: 'Email',
    href: 'mailto:alazar03lemma@gmail.com',
    value: 'alazar03lemma@gmail.com',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/alazarlemma02/',
    value: 'alazarlemma02',
  },
  {
    label: 'Telegram',
    href: 'https://t.me/alazar_lemma',
    value: '@alazar_lemma',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/alazarlemma02',
    value: 'alazarlemma02',
  },
  {
    label: 'Upwork',
    href: 'https://www.upwork.com/freelancers/~01f82331c91d5a0099?mp_source=share',
    value: 'View Upwork Profile',
  },
];
