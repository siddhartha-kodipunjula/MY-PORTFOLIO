/**
 * TypeScript type definitions
 */

export interface Skill {
  name: string;
  level: number;
}

export interface SkillCategory {
  [category: string]: Skill[];
}

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  features: string[];
  github: string;
  demo: string;
  featured?: boolean;
}

export interface Experience {
  title: string;
  company: string;
  duration: {
    start: string;
    end: string;
  };
  description: string;
  highlights: string[];
}

export interface Certification {
  title: string;
  organization: string;
  date: string;
  credentialUrl: string;
  credentialId: string;
}

export interface Education {
  degree: string;
  school: string;
  duration: {
    start: string;
    end: string;
  };
  cgpa?: string;
  percentage?: string;
  description: string;
}

export interface Achievement {
  title: string;
  count: number;
  icon: string;
}

export interface NavItem {
  name: string;
  href: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
  color?: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
}

export interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface FormValidationError {
  [key: string]: string;
}

export interface AnimationVariant {
  initial: Record<string, any>;
  animate: Record<string, any>;
  transition?: Record<string, any>;
}
