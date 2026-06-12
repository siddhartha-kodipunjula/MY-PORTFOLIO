/**
 * Application-wide constants
 */

export const SITE_CONFIG = {
  name: 'SK Portfolio',
  title: 'Kodipunjula Siddhartha - Software Engineer & AI/Data Science Student',
  description:
    'Modern professional portfolio of Kodipunjula Siddhartha - Software Engineer with expertise in AI, Machine Learning, and Full Stack Development.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  author: 'Kodipunjula Siddhartha',
  email: 'your.email@gmail.com',
};

export const THEME_COLORS = {
  primary: '#2563EB',
  secondary: '#0F172A',
  accent: '#38BDF8',
  light: '#FFFFFF',
  dark: '#0F172A',
};

export const BREAKPOINTS = {
  xs: '320px',
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px',
};

export const ANIMATION_DURATION = {
  fast: 0.2,
  normal: 0.3,
  slow: 0.5,
  slower: 0.8,
  slowest: 1,
};

export const ROUTES = {
  home: '/#home',
  about: '/#about',
  skills: '/#skills',
  projects: '/#projects',
  experience: '/#experience',
  certifications: '/#certifications',
  education: '/#education',
  achievements: '/#achievements',
  contact: '/#contact',
};

export const EXTERNAL_LINKS = {
  github: 'https://github.com/yourusername',
  linkedin: 'https://linkedin.com/in/yourusername',
  email: 'mailto:your.email@gmail.com',
  resume: '/resume.pdf',
};

export const SCROLL_OFFSET = {
  navbar: 80,
  section: 0,
};

export const CACHE_CONFIG = {
  maxAge: 31536000, // 1 year
  sMaxAge: 86400, // 1 day
  staleWhileRevalidate: 604800, // 1 week
};
