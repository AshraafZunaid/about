export interface Skill {
  name: string;
  category: string;
  description?: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: string[];
  repoLink?: string;
  liveLink?: string;
  caseStudy?: string;
  cases?: {
    title: string;
    description: string;
    tags: string[];
  }[];
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
  url?: string;
}

export interface TimelineEvent {
  date: string;
  title: string;
  description: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  summary: string;
  content?: string;
  tags?: string[];
}
