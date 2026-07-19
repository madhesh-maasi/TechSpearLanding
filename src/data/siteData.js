export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Technologies', path: '/technologies' },
  { label: 'Careers', path: '/careers' },
  { label: 'Contact', path: '/contact' },
]

export const STAFF_ROLES = [
  'Frontend Developer', 'Backend Developer', 'Full Stack Developer',
  'Mobile Developer', 'DevOps Engineer', 'AI/ML Engineer',
  'Cybersecurity Specialist', 'QA Engineer', 'UI/UX Designer',
  'Cloud Architect', 'Data Engineer', 'Blockchain Developer',
  'Product Manager', 'Technical Writer', 'System Administrator',
  'Database Administrator', 'Network Engineer', 'Scrum Master',
  'Solutions Architect', 'Site Reliability Engineer',
]

export const SERVICES = [
  {
    title: 'Web Development',
    desc: 'Custom web applications built with modern frameworks — React, Angular, Vue, Next.js, and Node.js ecosystems. From SPAs to enterprise portals.',
    icon: '🌐',
  },
  {
    title: 'Mobile Development',
    desc: 'Native iOS, Android, and cross-platform solutions using Swift, Kotlin, React Native, and Flutter. Performance-first mobile experiences.',
    icon: '📱',
  },
  {
    title: 'UI/UX Design',
    desc: 'Research-driven design systems, wireframes, prototypes, and polished interfaces. We design for conversion, accessibility, and delight.',
    icon: '🎨',
  },
  {
    title: 'Cloud & DevOps',
    desc: 'AWS, Azure, GCP infrastructure, CI/CD pipelines, containerization with Docker/Kubernetes, and infrastructure-as-code for scalable deployments.',
    icon: '☁️',
  },
  {
    title: 'AI & Machine Learning',
    desc: 'LLM integration, custom ML models, data pipelines, and AI-powered features. From chatbots to predictive analytics and computer vision.',
    icon: '🤖',
  },
  {
    title: 'Legacy Modernization',
    desc: 'Strategic migration of legacy systems to modern architectures. Replatform, refactor, or rebuild with confidence and minimal business disruption.',
    icon: '🔄',
  },
]

export const PORTFOLIO_ITEMS = [
  { title: 'E-Commerce Platform', category: 'Web', desc: 'Full-featured marketplace with real-time inventory, payment processing, and admin dashboard.' },
  { title: 'Health Tracking App', category: 'Mobile', desc: 'Cross-platform app with wearable integration, health metrics visualization, and AI coaching.' },
  { title: 'SaaS Dashboard', category: 'Web', desc: 'Real-time analytics platform with interactive charts, custom reports, and team collaboration.' },
  { title: 'Brand Redesign', category: 'Design', desc: 'Complete brand identity, design system, and marketing site for a fintech startup.' },
  { title: 'Legacy Migration', category: 'Migration', desc: 'Migrated monolith to microservices architecture, reducing deployment time by 90%.' },
  { title: 'Logistics Platform', category: 'Web', desc: 'End-to-end logistics management system with route optimization and real-time tracking.' },
  { title: 'Social Fitness App', category: 'Mobile', desc: 'Community-driven fitness app with workout tracking, social features, and gamification.' },
  { title: 'Design System', category: 'Design', desc: 'Comprehensive component library and design guidelines for a multi-product enterprise.' },
  { title: 'Data Pipeline', category: 'Migration', desc: 'Real-time data processing pipeline handling 10M+ events daily with sub-second latency.' },
]

export const PORTFOLIO_FILTERS = ['All', 'Web', 'Mobile', 'Design', 'Migration']

export const TECHNOLOGIES = [
  { name: 'React', category: 'Frontend', color: '#61DAFB' },
  { name: 'Angular', category: 'Frontend', color: '#DD0031' },
  { name: 'Vue', category: 'Frontend', color: '#4FC08D' },
  { name: 'Next.js', category: 'Frontend', color: '#000000' },
  { name: 'TypeScript', category: 'Language', color: '#3178C6' },
  { name: 'Node.js', category: 'Backend', color: '#339933' },
  { name: 'Python', category: 'Backend', color: '#3776AB' },
  { name: 'Go', category: 'Backend', color: '#00ADD8' },
  { name: 'Rust', category: 'Backend', color: '#000000' },
  { name: 'AWS', category: 'Cloud', color: '#FF9900' },
  { name: 'Azure', category: 'Cloud', color: '#0078D4' },
  { name: 'GCP', category: 'Cloud', color: '#4285F4' },
  { name: 'Docker', category: 'DevOps', color: '#2496ED' },
  { name: 'Kubernetes', category: 'DevOps', color: '#326CE5' },
  { name: 'GraphQL', category: 'API', color: '#E10098' },
  { name: 'PostgreSQL', category: 'Database', color: '#4169E1' },
  { name: 'MongoDB', category: 'Database', color: '#47A248' },
  { name: 'Redis', category: 'Database', color: '#FF4438' },
  { name: 'Swift', category: 'Mobile', color: '#F05138' },
  { name: 'Kotlin', category: 'Mobile', color: '#7F52FF' },
  { name: 'React Native', category: 'Mobile', color: '#61DAFB' },
  { name: 'Flutter', category: 'Mobile', color: '#02569B' },
  { name: 'TensorFlow', category: 'AI/ML', color: '#FF6F00' },
  { name: 'PyTorch', category: 'AI/ML', color: '#EE4C2C' },
]

export const CAREERS = [
  {
    title: 'Senior React Developer',
    location: 'Remote / Austin, TX',
    type: 'Full-time',
    skills: ['React', 'TypeScript', 'Node.js', 'GraphQL', 'AWS'],
    desc: 'Build and maintain complex frontend applications. Mentor junior developers and contribute to our design system.',
  },
  {
    title: 'Python Backend Engineer',
    location: 'Remote / Austin, TX',
    type: 'Full-time',
    skills: ['Python', 'Django', 'PostgreSQL', 'Docker', 'Redis'],
    desc: 'Design and implement scalable backend services, REST APIs, and data processing pipelines.',
  },
  {
    title: 'DevOps / SRE',
    location: 'Remote',
    type: 'Full-time',
    skills: ['Kubernetes', 'Terraform', 'AWS', 'CI/CD', 'Linux'],
    desc: 'Own infrastructure reliability, automate deployments, and optimize cloud costs across our platform.',
  },
  {
    title: 'UI/UX Designer',
    location: 'Remote / Austin, TX',
    type: 'Contract',
    skills: ['Figma', 'Design Systems', 'Prototyping', 'User Research', 'Motion Design'],
    desc: 'Create intuitive, beautiful interfaces. Conduct user research and translate insights into polished designs.',
  },
  {
    title: 'AI/ML Engineer',
    location: 'Remote',
    type: 'Full-time',
    skills: ['TensorFlow', 'PyTorch', 'NLP', 'Computer Vision', 'MLOps'],
    desc: 'Develop and deploy machine learning models. Work on cutting-edge AI features for our product suite.',
  },
  {
    title: 'QA Automation Engineer',
    location: 'Remote / Austin, TX',
    type: 'Full-time',
    skills: ['Cypress', 'Selenium', 'Playwright', 'JavaScript', 'API Testing'],
    desc: 'Build and maintain automated test suites. Ensure quality across web and mobile platforms.',
  },
]

export const CLIENTS = [
  'TechCorp', 'DataFlow', 'CloudNine', 'CodeBridge',
  'NexGen', 'PixelWorks', 'StreamLine', 'AlphaDev',
]

export const HOW_TO_START = [
  { step: 1, title: 'Ask', desc: 'Tell us about your project needs, timeline, and team requirements.' },
  { step: 2, title: 'We Proceed', desc: 'We match you with pre-vetted talent and propose the ideal team composition.' },
  { step: 3, title: 'Negotiate', desc: 'Finalize scope, budget, and timelines with complete transparency.' },
  { step: 4, title: 'You Get', desc: 'Your dedicated team starts delivering. We handle HR, payroll, and retention.' },
]

export const PILLARS = [
  {
    icon: '🏗️',
    title: 'Architect',
    desc: 'We design the technical foundation — team structure, tech stack, and roadmap aligned to your business goals.',
  },
  {
    icon: '⚙️',
    title: 'Engineer',
    desc: 'We build with precision. Clean code, rigorous testing, and continuous delivery at enterprise scale.',
  },
  {
    icon: '🔄',
    title: 'ReEngineer',
    desc: 'We optimize and evolve. Scale your team, refactor legacy systems, and adopt emerging technologies.',
  },
]
