
export interface NavItem {
  label: string;
  path: string;
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category: 'Modeling' | 'Programming' | 'Policy' | 'Engineering';
}

export interface TimelineEvent {
  id: string;
  type: 'experience' | 'education';
  title: string;
  organization: string;
  location?: string;
  period: string;
  description: string[];
  icon?: string;
}

export interface ResearchProject {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  status: 'Completed' | 'Ongoing' | 'Pilot';
  thumbnail: string;
}

export interface Publication {
  id: string;
  type: 'Book Chapter' | 'Journal' | 'Conference';
  authors: string;
  year: number;
  title: string;
  journal?: string;
  doi?: string;
  url?: string;
}

export interface Stat {
  label: string;
  value: string;
  suffix?: string;
}
