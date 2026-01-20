export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
  viewCount: number;
}

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  level: SkillLevel;
  icon?: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  description: string;
  startDate: string;
  endDate?: string;
  current: boolean;
  technologies: string[];
}

export interface Analytics {
  pageViews: number;
  projectClicks: Record<string, number>;
  totalVisitors: number;
  lastUpdated: string;
}

export type SkillCategory = 
  | 'frontend' 
  | 'backend' 
  | 'database' 
  | 'devops' 
  | 'tools' 
  | 'languages';

export type SkillLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert';

export type Theme = 'light' | 'dark' | 'system';

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  cached?: boolean;
  timestamp: string;
}

export interface CacheConfig {
  ttl: number;
  key: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field?: string;
  expectedGraduation?: string;
  current?: boolean;
}

export interface Certification {
  id: string;
  name: string;
  year: string;
}