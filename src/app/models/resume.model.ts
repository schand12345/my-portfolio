export interface Experience {
    role: string;
    company: string;
    period: string;
    location?: string;
    bullets: string[];
  }
  
  export interface Project {
    name: string;
    desc: string;
    tech?: string[];
  }
  
  export interface ServiceProvided {
    title: string; desc: string; icon?: string;
  }

  export interface Resume {
    name: string;
    title: string;
    location: string;
    phone: string;
    email: string;
    linkedin: string;
    github: string;
    summary: string;
    services: ServiceProvided[];
    experiences: Experience[];
    skills: string[];
    projects: Project[];
    education?: { school: string; degree: string; period: string; details?: string }[];
    awards?: string[];
  }
  