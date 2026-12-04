// src/types/index.ts

export interface FooterData {
  name: string;
  role: string;
  copyright: string;
}

export interface ContactData {
  email: string;
  phone: string;
  location: string;
  availability: string;
}


export interface PersonalInfo {
  name: string;
  roles: string[];
  introduction: string;
  status: string;
  imageUrl: string;
  projectsLink: string;
  contactLink: string;
}

export interface SocialLink {
  id: number;
  name: string;
  url: string;
}

export interface AboutData {
  bio: string;
  longBio: string;
  focusAreas: string[];
}

export interface Stat {
  id: number;
  value: string;
  label: string;
}

export interface Achievement {
  id: number;
  title: string;
  description: string;
}

export interface Education {
  id: number;
  degree: string;
  institution: string;
  year: string;
  description: string;
}

export interface Experience {
  id: number;
  role: string;
  company: string;
  year: string;
  description: string;
}

export interface Skill {
  id: number;
  name: string;
  percentage: number;
}

export interface Service {
  id: number;
  title: string;
  description: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
}

export interface Metric {
  label: string;
  value: string;
}

export interface Project {
  id: number;
  order: number;
  title: string;
  category: string;
  image: string;
  slug: string;
  description: string;
  fullDescription: string;
  problem: string;
  solution: string;
  year: string;
  techStack: string[];
  metrics: Metric[];
  images: string[];
  videos: string[];
}
