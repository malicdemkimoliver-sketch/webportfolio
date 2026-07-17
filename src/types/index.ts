export interface NavLink {
  label: string;
  href: string;
}

export interface Service {
  icon: string; // lucide-react icon name
  title: string;
  description: string;
  outcome: string;
  tools: string[];
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  dates: string;
  location?: string;
  bullets: string[];
  tech: string[];
}

export interface DashboardProject {
  id: string;
  image: string;
  title: string;
  context: string;
  focus: string[];
  tools: string[];
}

export interface PersonalProjectData {
  title: string;
  tagline: string;
  problem: string;
  dataSource: string;
  objectives: string[];
  methodology: string[];
  tools: string[];
  analysisAreas: string[];
  findings: string[];
  recommendations: string[];
  images: { src: string; alt: string }[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  summary: string;
  email: string;
  phone?: string;
  location: string;
  linkedin: string;
  github?: string;
  resumeUrl: string;
  resumeLastUpdated?: string;
  photo?: string;
}
