export interface JobExperience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  achievements: string[];
  order: number;
}

export interface SkillCategory {
  id: string;
  name: string; // e.g., "Sales & Marketing", "Digital Marketing Tools"
  skills: { name: string; proficiency: number }[]; // proficiency: 0-100
}

export interface EducationQualification {
  id: string;
  degree: string;
  institution: string;
  group?: string;
  periodOrYear: string;
  gpaOrStatus: string;
  order: number;
}

export interface Certification {
  id: string;
  title: string;
  institution: string;
  duration: string;
  skillsGained: string[];
  description?: string;
  credentialId?: string;
}

export interface VolunteerExperience {
  id: string;
  role: string;
  organization: string;
  descriptions: string[];
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: Date | string;
  isRead: boolean;
  country?: string;
}

export interface PersonalInfo {
  birthDate: string;
  gender: string;
  maritalStatus: string;
  nationality: string;
  religion: string;
  bloodGroup: string;
  height: string;
  weight: string;
  address: string;
}

export interface ReferenceInfo {
  id: string;
  name: string;
  role: string;
  companyOrCollege: string;
  phone: string;
  email?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  readTime: string;
  category: string;
  summary: string;
  content: string[];
  likes: number;
  featured: boolean;
  imageUrl?: string;
  videoUrl?: string;
}

export interface BookItem {
  id: string;
  title: string;
  author: string;
  category: string;
  takeaway: string;
  relevance: string;
  imageUrl?: string;
  buyUrl?: string; // For custom layout redirection links
  videoUrl?: string; // Embed options
}

export interface SectionConfig {
  id: string; // 'home' | 'experience' | 'education' | 'skills' | 'projects' | 'tools' | 'book' | 'blogs' | 'about' | 'contact'
  badge: string;
  title: string;
  description: string;
  bullets: string[];
  videoUrl?: string; // YouTube/Vimeo/Self-hosted embed
  imageUrl?: string; // Absolute image URL or asset helper path
  alignment: 'left' | 'center' | 'right';
  layoutStyle: 'split' | 'centered' | 'split-reversed' | 'grid';
  fontFamily: 'sans' | 'mono' | 'serif' | 'space' | 'grotesk';
  backgroundColor: string; // e.g. '#020617' or slate classes
  customStyles?: {
    textColor?: string;
    accentColor?: string;
    paddingY?: string; // py-24 etc
    animationType?: 'fade' | 'slide' | 'zoom' | 'none';
  };
  order?: number;
  visible?: boolean;
}

export interface GoogleSheetsConfig {
  scriptUrl: string;
  sheetUrl: string;
  enabled: boolean;
  lastUpdated?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  role: string;
  organization: string;
  period: string;
  bullets: string[];
  metrics?: string;
  category: 'lead_gen' | 'project_mgmt' | 'leadership' | string;
  imageUrl?: string;
  videoUrl?: string;
  visualHighlight?: {
    type: 'metric' | 'chart' | 'lead' | 'map' | 'logo' | string;
    value: string;
    label: string;
  };
  order: number;
}


