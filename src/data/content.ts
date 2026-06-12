export const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com/siddhartha-kodipunjula',
    icon: 'FaGithub',
    color: '#000000',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/kodipunjula-siddhartha',
    icon: 'FaLinkedin',
    color: '#0077b5',
  },
  {
    name: 'Email',
    url: 'mailto:kodipunjulasiddu27.email@gmail.com',
    icon: 'FaEnvelope',
    color: '#EA4335',
  },
  {
    name: 'LeetCode',
    url: 'https://leetcode.com/u/K_Siddhartha_217',
    icon: 'SiLeetcode',
    color: '#FFA500',
  },
];

export const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' },
];

export const skills = {
  'Programming Languages': [
    { name: 'Python', level: 90 },
    { name: 'Java', level: 85 },
    { name: 'JavaScript', level: 88 },
    { name: 'SQL', level: 87 },
  ],
  'AI & Data Science': [
    { name: 'Machine Learning', level: 85 },
    { name: 'Deep Learning', level: 82 },
    { name: 'Data Analytics', level: 84 },
    { name: 'Statistics', level: 83 },
    { name: 'Pandas', level: 86 },
    { name: 'NumPy', level: 85 },
    { name: 'Scikit-Learn', level: 84 },
  ],
  'Web Development': [
    { name: 'HTML', level: 87 },
    { name: 'CSS', level: 88 },
    { name: 'Tailwind CSS', level: 88 },
    { name: 'React', level: 82 },
    { name: 'Next.js', level: 79 },
    { name: 'Node.js', level: 80 },
  ],
  'Databases': [
    { name: 'MySQL', level: 88 },
    { name: 'MongoDB', level: 85 },
  ],
  'Tools': [
    { name: 'Git', level: 88 },
    { name: 'GitHub', level: 88 },
    { name: 'VS Code', level: 92 },
    { name: 'Postman', level: 85 },
  ],
};

export const projects = [
  {
    id: 1,
    title: 'Human Digital Twin for Personal Wellness Optimization',
    description: 'AI-powered platform providing health predictions and personalized wellness insights using machine learning.',
    image: null,
    technologies: ['Python', 'TensorFlow', 'LSTM', 'Flask', 'React'],
    features: [
      'Health prediction models',
      'ML-based insights',
      'LSTM implementation',
      'Personalized recommendations',
    ],
    github: 'https://github.com/siddhartha-kodipunjula/human-digital-twin',
    demo: 'https://digital-twin-demo.com',
    featured: true,
  },
  {
    id: 2,
    title: 'Evolve and Learn Platform',
    description: 'Adaptive learning platform with personalized recommendations and career guidance for students.',
    image: null,
    technologies: ['Python', 'React', 'Node.js', 'MongoDB', 'Machine Learning'],
    features: [
      'Adaptive learning paths',
      'Personalized recommendations',
      'Career guidance system',
      'Student progression tracking',
    ],
    github: 'https://github.com/siddhartha-kodipunjula/evolve-learn',
    demo: 'https://student-twin-demo.com',
    featured: true,
  },
  {
    id: 3,
    title: 'FitTwin 3D Fitness Website',
    description: '3D fitness platform with AI recommendations and interactive visualization for workout optimization.',
    image: null,
    technologies: ['Three.js', 'Python', 'React', 'TensorFlow', 'Node.js'],
    features: [
      '3D human model visualization',
      'AI fitness recommendations',
      'Fitness analytics dashboard',
      'Interactive workout guidance',
    ],
    github: 'https://github.com/siddhartha-kodipunjula/fittwin',
    demo: 'https://fittwin-demo.com',
    featured: true,
  },
];

export const experiences = [
  {
    title: 'JAVA Developer Intern',
    company: 'CODSOFT',
    duration: { start: 'May 2026', end: 'June 2026' },
    description: 'Built Java applications and strengthened software development skills through practical projects.',
    highlights: [
      'Developed Java applications using OOP concepts.',
      'Built projects including ATM System, Quiz App, and Student Management System.',
      'Improved problem-solving and debugging skills.',
    ],
    image: '/certificates/codsoft-java.jpg',
  },
  {
    title: 'AI/ML Intern',
    company: 'NELIT Virtual Academy',
    duration: { start: 'January 2024', end: 'March 2024' },
    description: 'Applied AI/ML techniques to real-world datasets using Python for predictive modeling and analysis.',
    highlights: [
      'Worked on Machine Learning models using Python.',
      'Performed data preprocessing and model evaluation.',
      'Gained hands-on experience with AI/ML workflows.',
    ],
    image: '/certificates/aimlintern.pdf',
  },
];

export const certifications = [
  {
    title: 'AI Tools Workshop',
    organization: 'be10x',
    date: 'April 27th, 2025',
    image: '/certificates/aitools.pdf',
  },
  {
    title: 'Basics of Python',
    organization: 'Infosys Springboard',
    date: 'January 6, 2024',
    image: '/certificates/basicspy.pdf',
  },
  {
    title: 'C Programming Course',
    organization: 'Infosys Springboard',
    date: 'December 31, 2023',
    image: '/certificates/cprogcourse.pdf',
  },
  {
    title: 'Cybersecurity Analyst Job Simulation',
    organization: 'Forage - TATA',
    date: 'July 7th, 2025',
    image: '/certificates/csyjob.pdf',
  },
  {
    title: 'Data Analysis and Exploration with Pandas',
    organization: 'Infosys Springboard',
    date: 'February 7, 2025',
    image: '/certificates/daexploinpd.pdf',
  },
  {
    title: 'Data Analytics with Python',
    organization: 'NPTEL - IIT Roorkee',
    date: 'Jan-Apr 2025',
    image: '/certificates/dainpy.pdf',
  },
  {
    title: 'Data Science & Analytics',
    organization: 'HP LIFE',
    date: '10/18/2024',
    image: '/certificates/HPLIFE.pdf',
  },
  {
    title: 'Oracle Database Administration',
    organization: 'Vardhaman College of Engineering',
    date: '30-12-2024 to 23-04-2025',
    image: '/certificates/oraclecertifiacte%20.jpeg',
  },
  {
    title: 'Power BI Job Simulation',
    organization: 'Forage - PwC',
    date: 'February 12th, 2025',
    image: '/certificates/PowerBISimulation.pdf',
  },
  {
    title: 'Data Analytics Using POWER BI Workshop',
    organization: 'TechTip24',
    date: '09/02/2025',
    image: '/certificates/POWERBI.pdf',
  },
  {
    title: 'Programming in Java',
    organization: 'NPTEL - IIT Kharagpur',
    date: 'Jul-Oct 2024',
    image: '/certificates/javaprog.pdf',
  },
];

export const education = [
  {
    degree: "B.Tech - Computer Science & Data Science Engineering",
    school: "Vardhaman College of Engineering",
    duration: { start: '2023', end: '2027' },
    cgpa: '8.97/10',
    description: '4th Year Student',
  },
  {
    degree: 'Intermediate (12th Grade)',
    school: 'Narayana Junior College',
    duration: { start: '2021', end: '2023' },
    percentage: '85.7%',
    description: 'MPC Stream, State Board',
  },
  {
    degree: 'CBSE (10th Grade)',
    school: 'Jawahar Navodaya Vidyalaya',
    duration: { start: '2016', end: '2021' },
    percentage: '7.8',
    description: 'CBSE Board',
  },
];

export const achievements = [
  {
    title: 'Certifications Completed',
    count: 12,
    icon: 'FaCertificate',
  },
  {
    title: 'Projects Built',
    count: 6,
    icon: 'FaCode',
  },
  {
    title: 'Internships',
    count: 2,
    icon: 'FaGithub',
  },
  {
    title: 'Hackathons Participated',
    count: 3,
    icon: 'FaTrophy',
  },
];

export const contactInfo = {
  email: 'kodipunjulasiddu27@gmail.com',
  phone: '+91 8522883512',
  location: 'Mancherial, Telangana, India',
  linkedin: 'https://www.linkedin.com/in/kodipunjula-siddhartha',
  github: 'https://github.com/siddhartha-kodipunjula',
};
