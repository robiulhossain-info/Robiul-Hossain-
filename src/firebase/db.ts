import { 
  collection, 
  getDocs, 
  doc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  setDoc, 
  query, 
  orderBy, 
  onSnapshot 
} from 'firebase/firestore';
import { db, isFirebaseActive, handleFirestoreError, OperationType } from './config';
import { 
  JobExperience, 
  SkillCategory, 
  ContactMessage, 
  EducationQualification, 
  Certification, 
  VolunteerExperience,
  BlogPost,
  BookItem,
  SectionConfig,
  GoogleSheetsConfig,
  ProjectItem
} from '../types';
import { 
  ROBIUL_EXPERIENCES, 
  ROBIUL_SKILL_CATEGORIES, 
  ROBIUL_EDUCATION, 
} from '../data/seedData';

// Storage Cache Keys
const STORAGE_EXP = 'portfolio_experiences';
const STORAGE_SKILLS = 'portfolio_skills';
const STORAGE_MESSAGES = 'portfolio_messages';
const STORAGE_RESUME = 'portfolio_resume_cv';
const STORAGE_BLOGS = 'portfolio_blogs';
const STORAGE_BOOKS = 'portfolio_books';
const STORAGE_SECTIONS = 'portfolio_sections_config';
const STORAGE_PROJECTS = 'portfolio_projects_v3';

// -------------------------------------------------------------------------
// REUSABLE SEEDING & DRY LOADING HELPERS
// -------------------------------------------------------------------------
function initLocalStorage() {
  if (typeof window === 'undefined') return;
  if (!localStorage.getItem(STORAGE_EXP)) {
    localStorage.setItem(STORAGE_EXP, JSON.stringify(ROBIUL_EXPERIENCES));
  }
  if (!localStorage.getItem(STORAGE_SKILLS)) {
    localStorage.setItem(STORAGE_SKILLS, JSON.stringify(ROBIUL_SKILL_CATEGORIES));
  }
  if (!localStorage.getItem(STORAGE_MESSAGES)) {
    localStorage.setItem(STORAGE_MESSAGES, JSON.stringify([]));
  }
  if (!localStorage.getItem(STORAGE_RESUME)) {
    localStorage.setItem(STORAGE_RESUME, JSON.stringify({
      pdfUrl: "",
      pdfBase64: "",
      lastUpdated: new Date().toISOString()
    }));
  }
  if (!localStorage.getItem(STORAGE_BLOGS)) {
    localStorage.setItem(STORAGE_BLOGS, JSON.stringify(INITIAL_BLOGS));
  }
  if (!localStorage.getItem(STORAGE_BOOKS)) {
    localStorage.setItem(STORAGE_BOOKS, JSON.stringify(INITIAL_BOOKS));
  }
  if (!localStorage.getItem(STORAGE_PROJECTS)) {
    localStorage.setItem(STORAGE_PROJECTS, JSON.stringify(INITIAL_PROJECTS));
  }
  if (!localStorage.getItem(STORAGE_SECTIONS)) {
    localStorage.setItem(STORAGE_SECTIONS, JSON.stringify(INITIAL_SECTIONS));
  } else {
    try {
      const stored = localStorage.getItem(STORAGE_SECTIONS);
      if (stored) {
        if (stored.includes('Hardcore Field Sales Operations & Logistics Expansion.')) {
          localStorage.setItem(STORAGE_SECTIONS, JSON.stringify(INITIAL_SECTIONS));
        } else {
          // Sync new premium headshot URL to existing local storage
          const sections: SectionConfig[] = JSON.parse(stored);
          let modified = false;
          const mapped = sections.map(sec => {
            if (sec.id === 'home' && (!sec.imageUrl || sec.imageUrl.includes('robiul_headshot') || sec.imageUrl === '')) {
              modified = true;
              return {
                ...sec,
                imageUrl: "https://plain-apac-prod-public.komododecks.com/202605/30/T8S5jC1llRtllcE1FhVt/image.png"
              };
            }
            return sec;
          });
          if (modified) {
            localStorage.setItem(STORAGE_SECTIONS, JSON.stringify(mapped));
          }
        }
      }
    } catch (e) {
      console.warn("Storage migration failed", e);
    }
  }
}

// -------------------------------------------------------------------------
// Job Experience (CRUD)
// -------------------------------------------------------------------------
export async function getExperiencesList(): Promise<JobExperience[]> {
  initLocalStorage();
  if (!isFirebaseActive || !db) {
    const list = localStorage.getItem(STORAGE_EXP);
    let parsed: JobExperience[] = list ? JSON.parse(list) : [...ROBIUL_EXPERIENCES];
    
    // Auto-migrate local storage data for "Galib's Laptop" from 2025 to 2026
    let modified = false;
    parsed = parsed.map(exp => {
      if (exp.company === "Galib's Laptop" && (exp.period === "1st May 2025 - Present" || exp.period === "1st May 2025")) {
        modified = true;
        return { ...exp, period: "1st May 2026 - Present" };
      }
      return exp;
    });
    if (modified && list) {
      localStorage.setItem(STORAGE_EXP, JSON.stringify(parsed));
    }

    return parsed.sort((a, b) => a.order - b.order);
  }

  const collPath = 'experiences';
  try {
    const q = query(collection(db, collPath));
    const snapshot = await getDocs(q);
    const list: JobExperience[] = [];
    snapshot.forEach((snapDoc) => {
      list.push({ id: snapDoc.id, ...snapDoc.data() } as JobExperience);
    });
    
    // Seed Firestore if Empty
    if (list.length === 0) {
      console.log("Seeding experiences to Firestore...");
      for (const item of ROBIUL_EXPERIENCES) {
        const { id, ...data } = item;
        await addDoc(collection(db, collPath), data);
      }
      return getExperiencesList();
    }

    // Auto-migrate Firestore instances
    for (const exp of list) {
      if (exp.company === "Galib's Laptop" && (exp.period === "1st May 2025 - Present" || exp.period === "1st May 2025")) {
        exp.period = "1st May 2026 - Present";
        try {
          await updateDoc(doc(db, collPath, exp.id), { period: "1st May 2026 - Present" });
        } catch (e) {
          console.error("Failed to auto-migrate Firestore period", e);
        }
      }
    }
    
    return list.sort((a, b) => a.order - b.order);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, collPath);
    return ROBIUL_EXPERIENCES.map(exp => {
      if (exp.company === "Galib's Laptop" && (exp.period === "1st May 2025 - Present" || exp.period === "1st May 2025")) {
        return { ...exp, period: "1st May 2026 - Present" };
      }
      return exp;
    });
  }
}

export async function createExperienceItem(item: Omit<JobExperience, 'id'>): Promise<string> {
  initLocalStorage();
  if (!isFirebaseActive || !db) {
    const list = JSON.parse(localStorage.getItem(STORAGE_EXP) || '[]');
    const id = 'exp_' + Date.now();
    const newItem = { id, ...item };
    list.push(newItem);
    localStorage.setItem(STORAGE_EXP, JSON.stringify(list));
    return id;
  }

  const collPath = 'experiences';
  try {
    const docRef = await addDoc(collection(db, collPath), item);
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, collPath);
    return 'error';
  }
}

export async function updateExperienceItem(id: string, item: Partial<JobExperience>): Promise<void> {
  initLocalStorage();
  if (!isFirebaseActive || !db) {
    const list: JobExperience[] = JSON.parse(localStorage.getItem(STORAGE_EXP) || '[]');
    const index = list.findIndex(x => x.id === id);
    if (index !== -1) {
      list[index] = { ...list[index], ...item };
      localStorage.setItem(STORAGE_EXP, JSON.stringify(list));
    }
    return;
  }

  const collPath = 'experiences';
  try {
    const docRef = doc(db, collPath, id);
    await setDoc(docRef, item, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `${collPath}/${id}`);
  }
}

export async function deleteExperienceItem(id: string): Promise<void> {
  initLocalStorage();
  if (!isFirebaseActive || !db) {
    const list: JobExperience[] = JSON.parse(localStorage.getItem(STORAGE_EXP) || '[]');
    const filtered = list.filter(x => x.id !== id);
    localStorage.setItem(STORAGE_EXP, JSON.stringify(filtered));
    return;
  }

  const collPath = 'experiences';
  try {
    const docRef = doc(db, collPath, id);
    await deleteDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${collPath}/${id}`);
  }
}

// -------------------------------------------------------------------------
// Interactive Skill Categories (Update & Save)
// -------------------------------------------------------------------------
export async function getSkillCategoriesList(): Promise<SkillCategory[]> {
  initLocalStorage();
  if (!isFirebaseActive || !db) {
    const list = localStorage.getItem(STORAGE_SKILLS);
    let parsed: SkillCategory[] = list ? JSON.parse(list) : [...ROBIUL_SKILL_CATEGORIES];
    
    let modified = false;
    parsed = parsed.map(cat => {
      if (cat.id === 'cat_sales_mktg') {
        let catModified = false;
        const newSkills = [...cat.skills];
        const filtered = newSkills.filter(s => s.name !== "SEO Content Strategy & Copywriting" && s.name !== "Landing Page Optimization");
        if (filtered.length !== newSkills.length) {
          catModified = true;
        }
        if (!filtered.some(s => s.name === "Marketing Funnel")) {
          filtered.push({ name: "Marketing Funnel", proficiency: 88 });
          catModified = true;
        }
        if (!filtered.some(s => s.name === "Marketing Psychology")) {
          filtered.push({ name: "Marketing Psychology", proficiency: 86 });
          catModified = true;
        }
        if (catModified) {
          modified = true;
          return { ...cat, skills: filtered };
        }
      }
      if (cat.id === 'cat_digital_tools') {
        let catModified = false;
        const newSkills = cat.skills.filter(s => s.name !== "Marketing Funnel" && s.name !== "Marketing Psychology");
        if (newSkills.length !== cat.skills.length) {
          catModified = true;
        }
        if (!newSkills.some(s => s.name === "SEO Content Strategy & Copywriting")) {
          newSkills.push({ name: "SEO Content Strategy & Copywriting", proficiency: 80 });
          catModified = true;
        }
        if (!newSkills.some(s => s.name === "Landing Page Optimization")) {
          newSkills.push({ name: "Landing Page Optimization", proficiency: 85 });
          catModified = true;
        }
        if (catModified) {
          modified = true;
          return { ...cat, skills: newSkills };
        }
      }
      return cat;
    });

    if (!parsed.some(cat => cat.id === 'cat_branding')) {
      const digitalIndex = parsed.findIndex(cat => cat.id === 'cat_digital_tools');
      const brandingCat = {
        id: "cat_branding",
        name: "Branding",
        skills: [
          { name: "Brand Strategy & Positioning", proficiency: 90 },
          { name: "Brand Identity Design", proficiency: 88 },
          { name: "Visual Storytelling", proficiency: 85 },
          { name: "Brand Messaging & Voice", proficiency: 86 }
        ]
      };
      if (digitalIndex !== -1) {
        parsed.splice(digitalIndex + 1, 0, brandingCat);
      } else {
        parsed.push(brandingCat);
      }
      modified = true;
    }

    if (modified) {
      localStorage.setItem(STORAGE_SKILLS, JSON.stringify(parsed));
    }
    return parsed;
  }

  const collPath = 'skills';
  try {
    const snapshot = await getDocs(collection(db, collPath));
    const list: SkillCategory[] = [];
    snapshot.forEach((snapDoc) => {
      list.push({ id: snapDoc.id, ...snapDoc.data() } as SkillCategory);
    });

    if (list.length === 0) {
      console.log("Seeding skill categories to Firestore...");
      for (const item of ROBIUL_SKILL_CATEGORIES) {
        const { id, ...data } = item;
        await setDoc(doc(db, collPath, id), data);
      }
      return getSkillCategoriesList();
    }

    // Auto-migrate Firestore instances
    for (const cat of list) {
      if (cat.id === 'cat_sales_mktg') {
        let catModified = false;
        const filtered = cat.skills.filter(s => s.name !== "SEO Content Strategy & Copywriting" && s.name !== "Landing Page Optimization");
        if (filtered.length !== cat.skills.length) {
          catModified = true;
        }
        if (!filtered.some(s => s.name === "Marketing Funnel")) {
          filtered.push({ name: "Marketing Funnel", proficiency: 88 });
          catModified = true;
        }
        if (!filtered.some(s => s.name === "Marketing Psychology")) {
          filtered.push({ name: "Marketing Psychology", proficiency: 86 });
          catModified = true;
        }
        if (catModified) {
          cat.skills = filtered;
          try {
            await updateDoc(doc(db, collPath, cat.id), { skills: filtered });
          } catch (e) {
            console.error("Failed to migrate sales skills in firestore", e);
          }
        }
      }
      if (cat.id === 'cat_digital_tools') {
        let catModified = false;
        const updatedSkills = cat.skills.filter(s => s.name !== "Marketing Funnel" && s.name !== "Marketing Psychology");
        if (updatedSkills.length !== cat.skills.length) {
          catModified = true;
        }
        if (!updatedSkills.some(s => s.name === "SEO Content Strategy & Copywriting")) {
          updatedSkills.push({ name: "SEO Content Strategy & Copywriting", proficiency: 80 });
          catModified = true;
        }
        if (!updatedSkills.some(s => s.name === "Landing Page Optimization")) {
          updatedSkills.push({ name: "Landing Page Optimization", proficiency: 85 });
          catModified = true;
        }
        if (catModified) {
          cat.skills = updatedSkills;
          try {
            await updateDoc(doc(db, collPath, cat.id), { skills: updatedSkills });
          } catch (e) {
            console.error("Failed to migrate digital tools in firestore", e);
          }
        }
      }
    }

    if (!list.some(cat => cat.id === 'cat_branding')) {
      const brandingCat = {
        id: "cat_branding",
        name: "Branding",
        skills: [
          { name: "Brand Strategy & Positioning", proficiency: 90 },
          { name: "Brand Identity Design", proficiency: 88 },
          { name: "Visual Storytelling", proficiency: 85 },
          { name: "Brand Messaging & Voice", proficiency: 86 }
        ]
      };
      const { id, ...data } = brandingCat;
      try {
        await setDoc(doc(db, collPath, id), data);
        const digitalIndex = list.findIndex(cat => cat.id === 'cat_digital_tools');
        if (digitalIndex !== -1) {
          list.splice(digitalIndex + 1, 0, brandingCat);
        } else {
          list.push(brandingCat);
        }
      } catch (e) {
        console.error("Failed to seed cat_branding in firestore", e);
      }
    }
    
    return list;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, collPath);
    return ROBIUL_SKILL_CATEGORIES.map(cat => {
      if (cat.id === 'cat_sales_mktg') {
        const filtered = cat.skills.filter(s => s.name !== "SEO Content Strategy & Copywriting" && s.name !== "Landing Page Optimization");
        if (!filtered.some(s => s.name === "Marketing Funnel")) {
          filtered.push({ name: "Marketing Funnel", proficiency: 88 });
        }
        if (!filtered.some(s => s.name === "Marketing Psychology")) {
          filtered.push({ name: "Marketing Psychology", proficiency: 86 });
        }
        return {
          ...cat,
          skills: filtered
        };
      }
      if (cat.id === 'cat_digital_tools') {
        const newSkills = cat.skills.filter(s => s.name !== "Marketing Funnel" && s.name !== "Marketing Psychology");
        if (!newSkills.some(s => s.name === "SEO Content Strategy & Copywriting")) {
          newSkills.push({ name: "SEO Content Strategy & Copywriting", proficiency: 80 });
        }
        if (!newSkills.some(s => s.name === "Landing Page Optimization")) {
          newSkills.push({ name: "Landing Page Optimization", proficiency: 85 });
        }
        return {
          ...cat,
          skills: newSkills
        };
      }
      return cat;
    });
  }
}

export async function saveSkillCategory(id: string, name: string, skills: { name: string; proficiency: number }[]): Promise<void> {
  initLocalStorage();
  if (!isFirebaseActive || !db) {
    const list: SkillCategory[] = JSON.parse(localStorage.getItem(STORAGE_SKILLS) || '[]');
    const index = list.findIndex(x => x.id === id);
    if (index !== -1) {
      list[index] = { id, name, skills };
    } else {
      list.push({ id, name, skills });
    }
    localStorage.setItem(STORAGE_SKILLS, JSON.stringify(list));
    return;
  }

  const collPath = 'skills';
  try {
    const docRef = doc(db, collPath, id);
    await setDoc(docRef, { name, skills }, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${collPath}/${id}`);
  }
}

// -------------------------------------------------------------------------
// Resume & PDF Configurations
// -------------------------------------------------------------------------
export interface ResumeConfig {
  pdfUrl: string;       // Public hosted link URL (Google Drive/Dropbox etc)
  pdfBase64: string;    // Raw Base64 string for direct offline file generation
  lastUpdated: string;
}

export async function getResumeConfig(): Promise<ResumeConfig> {
  initLocalStorage();
  const fallback: ResumeConfig = {
    pdfUrl: "https://www.linkedin.com/in/robiulhossain-info",
    pdfBase64: "", // Store raw base64 if wanted
    lastUpdated: new Date().toISOString()
  };

  if (!isFirebaseActive || !db) {
    const item = localStorage.getItem(STORAGE_RESUME);
    return item ? JSON.parse(item) : fallback;
  }

  const collPath = 'resume_config';
  const docId = 'singleton';
  try {
    const snapshot = await getDocs(collection(db, collPath));
    let config: ResumeConfig | null = null;
    snapshot.forEach((snapDoc) => {
      if (snapDoc.id === docId) {
        config = snapDoc.data() as ResumeConfig;
      }
    });

    if (!config) {
      await setDoc(doc(db, collPath, docId), fallback);
      return fallback;
    }
    return config;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `${collPath}/${docId}`);
    return fallback;
  }
}

export async function saveResumeConfig(config: ResumeConfig): Promise<void> {
  initLocalStorage();
  if (!isFirebaseActive || !db) {
    localStorage.setItem(STORAGE_RESUME, JSON.stringify(config));
    return;
  }

  const collPath = 'resume_config';
  const docId = 'singleton';
  try {
    await setDoc(doc(db, collPath, docId), config, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${collPath}/${docId}`);
  }
}

// -------------------------------------------------------------------------
// Contacts & Lead Viewer Message Form
// -------------------------------------------------------------------------
export async function getContactMessages(): Promise<ContactMessage[]> {
  initLocalStorage();
  if (!isFirebaseActive || !db) {
    const list = localStorage.getItem(STORAGE_MESSAGES);
    return list ? JSON.parse(list) : [];
  }

  const collPath = 'messages';
  try {
    const snapshot = await getDocs(collection(db, collPath));
    const list: ContactMessage[] = [];
    snapshot.forEach((snapDoc) => {
      const data = snapDoc.data();
      list.push({ 
        id: snapDoc.id, 
        ...data,
        createdAt: data.createdAt?.seconds ? new Date(data.createdAt.seconds * 1000).toISOString() : data.createdAt 
      } as ContactMessage);
    });
    return list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, collPath);
    return [];
  }
}

export async function addContactMessage(msg: Omit<ContactMessage, 'id' | 'createdAt' | 'isRead'>): Promise<string> {
  initLocalStorage();
  const parsedMsg = {
    ...msg,
    createdAt: new Date().toISOString(),
    isRead: false
  };

  if (!isFirebaseActive || !db) {
    const list = JSON.parse(localStorage.getItem(STORAGE_MESSAGES) || '[]');
    const id = 'msg_' + Date.now();
    list.unshift({ id, ...parsedMsg });
    localStorage.setItem(STORAGE_MESSAGES, JSON.stringify(list));
    return id;
  }

  const collPath = 'messages';
  try {
    const docRef = await addDoc(collection(db, collPath), parsedMsg);
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, collPath);
    return 'error';
  }
}

export async function toggleMessageReadStatus(id: string, isRead: boolean): Promise<void> {
  initLocalStorage();
  if (!isFirebaseActive || !db) {
    const list: ContactMessage[] = JSON.parse(localStorage.getItem(STORAGE_MESSAGES) || '[]');
    const index = list.findIndex(x => x.id === id);
    if (index !== -1) {
      list[index].isRead = isRead;
      localStorage.setItem(STORAGE_MESSAGES, JSON.stringify(list));
    }
    return;
  }

  const collPath = 'messages';
  try {
    const docRef = doc(db, collPath, id);
    await updateDoc(docRef, { isRead });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `${collPath}/${id}`);
  }
}

export async function deleteMessage(id: string): Promise<void> {
  initLocalStorage();
  if (!isFirebaseActive || !db) {
    const list: ContactMessage[] = JSON.parse(localStorage.getItem(STORAGE_MESSAGES) || '[]');
    const filtered = list.filter(x => x.id !== id);
    localStorage.setItem(STORAGE_MESSAGES, JSON.stringify(filtered));
    return;
  }

  const collPath = 'messages';
  try {
    const docRef = doc(db, collPath, id);
    await deleteDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${collPath}/${id}`);
  }
}

// -------------------------------------------------------------------------
// Seed data for Blogs, Books and Sections
// -------------------------------------------------------------------------
export const INITIAL_BLOGS: BlogPost[] = [
  {
    id: 'blog_1',
    title: 'Cracking the FMCG Secondary Pipeline',
    date: 'May 12, 2026',
    readTime: '6 min read',
    category: 'FMCG & Sales',
    summary: 'An operational breakdown of secondary distribution in high-density urban markets, exploring credit cycles and route efficiencies.',
    content: [
      "In fast-moving consumer goods (FMCG) markets like Dhaka, the primary pipeline (factory to distributor) is often efficient, but the secondary pipeline (distributor to individual retailer) is where critical friction occurs.",
      "Over nearly four years on the ground, I have audit-mapped hundreds of wholesalers. The typical barrier isn't brand awareness—it is logistics execution, retail shelf-share capture, and credit control. When a distributor's cash cycle is tied up in outstanding retailer invoices, supply-chain delivery freezes.",
      "By implementing dynamic secondary-routing frameworks, balancing field collection targets, and enforcing rigorous ledger updates via platforms like TallyPrime, we can unlock up to 15% hidden route velocity. Accelerating the collection period ensures fresh capital is immediately deployed to keep inventory stock levels fluid."
    ],
    likes: 48,
    featured: true
  },
  {
    id: 'blog_2',
    title: 'Bypassing Browser Blocks with Meta Server-Side GTM',
    date: 'April 28, 2026',
    readTime: '8 min read',
    category: 'Digital Tracking Architecture',
    summary: 'A step-by-step review describing why cookie blockages weaken traditional browser pixels and how to integrate standard GTM server-side CAPI.',
    content: [
      "Traditional browser-side tracking pixels are steadily dying. Modern ad-blockers, iOS privacy profiles, and the impending death of third-party cookie parameters mean standard browser triggers often miss up to 25% of absolute buyer purchase data.",
      "Deploying standard server-to-server Meta Conversion API (CAPI) helps recover lost data. High-quality events are fed directly from standard databases or application servers into our GTM Server container, ensuring absolute compliance and unblocked tracking.",
      "In our recent operations at Galib's Laptop, we mapped the Event Match Quality metrics by introducing server-side triggers for deep user data reconciliation. Reconciling user hashes prior to dispatch resulted in an Event Match Quality score of >90%, lowering ad spending overheads by up to 12%."
    ],
    likes: 32,
    featured: false
  },
  {
    id: 'blog_3',
    title: 'Robust Prompts for Business Prediction',
    date: 'March 15, 2026',
    readTime: '5 min read',
    category: 'Generative AI Operations',
    summary: 'Practical system prompt paradigms to turn raw sales spreadsheet datasets into high-fidelity territory action guides with Gemini API.',
    content: [
      "Many FMCG managers make the mistake of asking AI models generic questions such as 'how do I increase sales?'. This results in generic, low-value responses that do not fit local market realities.",
      "The secret to building high-fidelity AI tools lies in role-based system prompts paired with structural input parameters. By instructing the model to act as a 'Dhaka Old-Town FMCG Market Analyst' and providing formatted ledger arrays, the resulting forecasts are immediately actionable.",
      "By coupling Gemini models with local spreadsheet data, a manager can instantly convert chaotic daily collection records into prioritized field action plans for their representatives—transforming unmanaged spreadsheet clutter into systematic commercial success."
    ],
    likes: 19,
    featured: false
  }
];

export const INITIAL_BOOKS: BookItem[] = [
  {
    id: 'book_1',
    title: 'Influence: The Psychology of Persuasion',
    author: 'Robert B. Cialdini',
    category: 'Psychology & Sales',
    takeaway: 'Six key principles (Reciprocity, Commitment, Social Proof, Authority, Liking, Scarcity) drive human behavior and choices.',
    relevance: 'Essential for understanding customer behavior in FMCG and crafting conversion-oriented digital funnels.'
  },
  {
    id: 'book_2',
    title: 'Sell or Be Sold',
    author: 'Grant Cardone',
    category: 'Sales Strategy',
    takeaway: 'Everything in life involves selling, and mastering the art of positioning and persistence is critical to survival in any career.',
    relevance: 'Directly applicable to territory distribution expansion, securing corporate distributors, and field operations.'
  },
  {
    id: 'book_3',
    title: 'Contagious: Why Things Catch On',
    author: 'Jonah Berger',
    category: 'Marketing & Growth',
    takeaway: 'Details the STEPPS framework (Social currency, Triggers, Emotion, Public, Practical value, Stories) behind viral products/ideas.',
    relevance: 'Helps design high-converting Meta and Google campaigns that trigger brand action and consumer word-of-mouth.'
  },
  {
    id: 'book_4',
    title: 'Atomic Habits',
    author: 'James Clear',
    category: 'Productivity & Execution',
    takeaway: 'Tiny, 1% daily changes compound over time, showing that systems are far more important than arbitrary goals.',
    relevance: 'Core to maintaining rigorous daily operational audits, ledger keeping consistency, and field tracking schedules.'
  }
];

export const INITIAL_SECTIONS: SectionConfig[] = [
  {
    id: 'home',
    badge: 'FMCG SALES & OPERATIONS SPECIALIST',
    title: 'Driving **Business Growth** through Digital Innovation.',
    description: "Results-driven FMCG Sales Professional and Digital Growth Manager with nearly 4 years of experience driving revenue, building retail networks, and managing high-performing marketing workflows. Expert in digital sales operations, strategic growth, and business management.",
    bullets: [],
    alignment: 'left',
    layoutStyle: 'split',
    fontFamily: 'sans',
    backgroundColor: '#020617',
    imageUrl: "https://plain-apac-prod-public.komododecks.com/202605/30/T8S5jC1llRtllcE1FhVt/image.png",
    customStyles: {
      textColor: 'text-slate-100',
      accentColor: 'from-cyan-400 to-[#00F0FF]',
      paddingY: 'pt-32 pb-20',
      animationType: 'fade'
    },
    order: 1,
    visible: true
  },
  {
    id: 'experience',
    badge: '01 // Work Experience',
    title: 'Professional Career Timeline',
    description: 'VERIFIED POSITIONS OF ENGAGEMENT // RE-ARRANGED & COMPLIED CHRONOLOGICALLY',
    bullets: [
      'Direct secondary sales routing',
      'Wholesaler map auditing',
      'Ledger audits via TallyPrime',
      'Team management & field KPI goals'
    ],
    alignment: 'left',
    layoutStyle: 'split',
    fontFamily: 'sans',
    backgroundColor: '#020617',
    customStyles: {
      textColor: 'text-slate-100',
      accentColor: 'from-cyan-400 to-sky-400',
      paddingY: 'py-24',
      animationType: 'fade'
    },
    order: 2,
    visible: true
  },
  {
    id: 'education',
    badge: '02 // Academic Credentials',
    title: 'Academic Profile & Qualifications',
    description: 'CHRONOLOGICAL RECORDS OF COMPLETED DEGREES AND ACADEMIC STANDINGS',
    bullets: [
      'Higher Secondary Certificate (Science group)',
      'Secondary School Certificate (Science group)',
      'Verified academic references'
    ],
    alignment: 'left',
    layoutStyle: 'split',
    fontFamily: 'sans',
    backgroundColor: '#020617',
    customStyles: {
      textColor: 'text-slate-100',
      accentColor: 'from-cyan-400 to-sky-400',
      paddingY: 'py-24',
      animationType: 'fade'
    },
    order: 3,
    visible: true
  },
  {
    id: 'skills',
    badge: '03 // Expertises Matrix',
    title: 'FMCG Business & Sales Competence',
    description: 'GRANULAR DOMAIN CAPABILITIES AND REAL-WORLD FIELD KNOWLEDGE LEVELS',
    bullets: [
      'Sales Operations & Channel Distribution',
      'Digital Marketing & Meta Conversion API config',
      'Operational Auditing & Financial Ledgers'
    ],
    alignment: 'left',
    layoutStyle: 'split',
    fontFamily: 'sans',
    backgroundColor: '#020617',
    customStyles: {
      textColor: 'text-slate-100',
      accentColor: 'from-cyan-400 to-sky-450',
      paddingY: 'py-24',
      animationType: 'fade'
    },
    order: 4,
    visible: true
  },
  {
    id: 'projects',
    badge: '04 // Strategic Highlights',
    title: 'Featured Business Case Studies',
    description: 'REAL-WORLD GROWTH INTERVENTIONS, SALES ROUTE MAPS, AUDITING RUNS',
    bullets: [
      'Secondary Route Mapping & Wholesaler Density Optimization',
      'High-converting Lead Generation Funnels & conversion logs',
      'TallyPrime Distribution Ledger Auditing setup'
    ],
    alignment: 'left',
    layoutStyle: 'split',
    fontFamily: 'sans',
    backgroundColor: '#020617',
    customStyles: {
      textColor: 'text-slate-100',
      accentColor: 'from-cyan-400 to-sky-400',
      paddingY: 'py-24',
      animationType: 'fade'
    },
    order: 5,
    visible: true
  },
  {
    id: 'tools',
    badge: '05 // Technical Enablers',
    title: 'Verified Digital Toolkit Stack',
    description: 'PROFESSIONAL HARDWARE AND DATA CONVERSIONS API SUITES FOR GROUND SALES GROWTH',
    bullets: [
      'TallyPrime Finance Ledger Keeping',
      'Meta Concert Conversions Server Ground API tracking',
      'Gemini Operational System Prompt Engineering'
    ],
    alignment: 'left',
    layoutStyle: 'split',
    fontFamily: 'sans',
    backgroundColor: '#020617',
    customStyles: {
      textColor: 'text-slate-100',
      accentColor: 'from-cyan-400 to-sky-400',
      paddingY: 'py-24',
      animationType: 'fade'
    },
    order: 6,
    visible: true
  },
  {
    id: 'book',
    badge: '06 // Professional Library',
    title: 'Curating Growth Psychology & Sales Literature.',
    description: 'Reviewing critical operational read files, behavioral economics principles, and target collection guidelines that influence territory-wide consumer choices.',
    bullets: [
      'Influence — Cialdini\'s Psychology of Persuasion',
      'Sell or Be Sold — Grant Cardone\'s Closing Tactics',
      'Contagious & Atomic Habits — Behavioral Economics'
    ],
    alignment: 'left',
    layoutStyle: 'split',
    fontFamily: 'sans',
    backgroundColor: '#020617',
    customStyles: {
      textColor: 'text-slate-100',
      accentColor: 'from-cyan-400 to-sky-400',
      paddingY: 'py-24',
      animationType: 'fade'
    },
    order: 7,
    visible: true
  },
  {
    id: 'blogs',
    badge: '07 // Operational Journal',
    title: 'Tactical Insights & Performance Blogs.',
    description: 'Synthesizing first-hand distributor audits, real-time pixel integrations, and high-fidelity prompt designs to boost operations and territory sales volumes.',
    bullets: [
      'FMCG distribution strategies & channel audits',
      'Meta Conversions API & Server tracking bypasses',
      'Practical business prompt engineering tactics'
    ],
    alignment: 'left',
    layoutStyle: 'split',
    fontFamily: 'sans',
    backgroundColor: '#020617',
    customStyles: {
      textColor: 'text-slate-100',
      accentColor: 'from-cyan-400 to-sky-400',
      paddingY: 'py-24',
      animationType: 'fade'
    },
    order: 8,
    visible: true
  },
  {
    id: 'about',
    badge: '08 // Biography Hub',
    title: 'Resilient Growth Professional Profile Records.',
    description: 'Determined FMCG operations and tech-integration specialist. Integrating raw ground commercial experience with high-impact community relief operations coordination at the famous As-Sunnah Foundation.',
    bullets: [
      'Emergency Relief Volunteer (As-Sunnah Foundation)',
      'Robust identity index: Blood group AB(+), transparent bio records',
      'Verified expert local commercial references'
    ],
    alignment: 'left',
    layoutStyle: 'split',
    fontFamily: 'sans',
    backgroundColor: '#020617',
    customStyles: {
      textColor: 'text-slate-100',
      accentColor: 'from-cyan-400 to-sky-400',
      paddingY: 'py-24',
      animationType: 'fade'
    },
    order: 9,
    visible: true
  },
  {
    id: 'contact',
    badge: '09 // Collaboration Hub',
    title: 'Initiate Professional Connection Logs',
    description: 'GET IN TOUCH FOR FMCG DISTRIBUTION CONSULTING, CAMPAIGNS PILOTS, AND TEAMS BUILDING MANAGEMENT',
    bullets: [
      '24-hour response SLA on operations messages',
      'Ground consulting inquiries accepted globally',
      'Comprehensive on-ground ledger reviews'
    ],
    alignment: 'left',
    layoutStyle: 'split',
    fontFamily: 'sans',
    backgroundColor: '#020617',
    customStyles: {
      textColor: 'text-slate-100',
      accentColor: 'from-cyan-400 to-sky-400',
      paddingY: 'py-24',
      animationType: 'fade'
    },
    order: 10,
    visible: true
  }
];

// -------------------------------------------------------------------------
// Blogs CRUD APIs
// -------------------------------------------------------------------------
export async function getBlogsList(): Promise<BlogPost[]> {
  initLocalStorage();
  if (!isFirebaseActive || !db) {
    const list = localStorage.getItem(STORAGE_BLOGS);
    return list ? JSON.parse(list) : [...INITIAL_BLOGS];
  }
  const collPath = 'blogs';
  try {
    const snapshot = await getDocs(collection(db, collPath));
    const list: BlogPost[] = [];
    snapshot.forEach((snapDoc) => {
      list.push({ id: snapDoc.id, ...snapDoc.data() } as BlogPost);
    });
    if (list.length === 0) {
      for (const item of INITIAL_BLOGS) {
        const { id, ...data } = item;
        await setDoc(doc(db, collPath, id), data);
      }
      return getBlogsList();
    }
    return list;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, collPath);
    return INITIAL_BLOGS;
  }
}

export async function createBlogItem(item: Omit<BlogPost, 'id'>): Promise<string> {
  initLocalStorage();
  if (!isFirebaseActive || !db) {
    const list = JSON.parse(localStorage.getItem(STORAGE_BLOGS) || '[]');
    const id = 'blog_' + Date.now();
    const newItem = { id, ...item };
    list.push(newItem);
    localStorage.setItem(STORAGE_BLOGS, JSON.stringify(list));
    return id;
  }
  const collPath = 'blogs';
  try {
    const docRef = await addDoc(collection(db, collPath), item);
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, collPath);
    return 'error';
  }
}

export async function updateBlogItem(id: string, item: Partial<BlogPost>): Promise<void> {
  initLocalStorage();
  if (!isFirebaseActive || !db) {
    const list: BlogPost[] = JSON.parse(localStorage.getItem(STORAGE_BLOGS) || '[]');
    const index = list.findIndex(x => x.id === id);
    if (index !== -1) {
      list[index] = { ...list[index], ...item };
      localStorage.setItem(STORAGE_BLOGS, JSON.stringify(list));
    }
    return;
  }
  const collPath = 'blogs';
  try {
    await setDoc(doc(db, collPath, id), item, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `${collPath}/${id}`);
  }
}

export async function deleteBlogItem(id: string): Promise<void> {
  initLocalStorage();
  if (!isFirebaseActive || !db) {
    const list: BlogPost[] = JSON.parse(localStorage.getItem(STORAGE_BLOGS) || '[]');
    const filtered = list.filter(x => x.id !== id);
    localStorage.setItem(STORAGE_BLOGS, JSON.stringify(filtered));
    return;
  }
  const collPath = 'blogs';
  try {
    await deleteDoc(doc(db, collPath, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${collPath}/${id}`);
  }
}

// -------------------------------------------------------------------------
// Books (Ebooks) CRUD APIs
// -------------------------------------------------------------------------
export async function getBooksList(): Promise<BookItem[]> {
  initLocalStorage();
  if (!isFirebaseActive || !db) {
    const list = localStorage.getItem(STORAGE_BOOKS);
    return list ? JSON.parse(list) : [...INITIAL_BOOKS];
  }
  const collPath = 'books';
  try {
    const snapshot = await getDocs(collection(db, collPath));
    const list: BookItem[] = [];
    snapshot.forEach((snapDoc) => {
      list.push({ id: snapDoc.id, ...snapDoc.data() } as BookItem);
    });
    if (list.length === 0) {
      for (const item of INITIAL_BOOKS) {
        const { id, ...data } = item;
        await setDoc(doc(db, collPath, id), data);
      }
      return getBooksList();
    }
    return list;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, collPath);
    return INITIAL_BOOKS;
  }
}

export async function createBookItem(item: Omit<BookItem, 'id'>): Promise<string> {
  initLocalStorage();
  if (!isFirebaseActive || !db) {
    const list = JSON.parse(localStorage.getItem(STORAGE_BOOKS) || '[]');
    const id = 'book_' + Date.now();
    const newItem = { id, ...item };
    list.push(newItem);
    localStorage.setItem(STORAGE_BOOKS, JSON.stringify(list));
    return id;
  }
  const collPath = 'books';
  try {
    const docRef = await addDoc(collection(db, collPath), item);
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, collPath);
    return 'error';
  }
}

export async function updateBookItem(id: string, item: Partial<BookItem>): Promise<void> {
  initLocalStorage();
  if (!isFirebaseActive || !db) {
    const list: BookItem[] = JSON.parse(localStorage.getItem(STORAGE_BOOKS) || '[]');
    const index = list.findIndex(x => x.id === id);
    if (index !== -1) {
      list[index] = { ...list[index], ...item };
      localStorage.setItem(STORAGE_BOOKS, JSON.stringify(list));
    }
    return;
  }
  const collPath = 'books';
  try {
    await setDoc(doc(db, collPath, id), item, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `${collPath}/${id}`);
  }
}

export async function deleteBookItem(id: string): Promise<void> {
  initLocalStorage();
  if (!isFirebaseActive || !db) {
    const list: BookItem[] = JSON.parse(localStorage.getItem(STORAGE_BOOKS) || '[]');
    const filtered = list.filter(x => x.id !== id);
    localStorage.setItem(STORAGE_BOOKS, JSON.stringify(filtered));
    return;
  }
  const collPath = 'books';
  try {
    await deleteDoc(doc(db, collPath, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${collPath}/${id}`);
  }
}

// -------------------------------------------------------------------------
// Section Configuration APIs (Dynamic layout and elements management)
// -------------------------------------------------------------------------
export async function getSectionsConfigList(): Promise<SectionConfig[]> {
  initLocalStorage();
  
  const mergeMissingSections = (list: SectionConfig[]): SectionConfig[] => {
    const merged = [...list];
    let changed = false;
    for (const initial of INITIAL_SECTIONS) {
      const found = merged.find(x => x.id === initial.id);
      if (!found) {
        merged.push(initial);
        changed = true;
      } else {
        if (found.order === undefined) {
          found.order = initial.order;
          changed = true;
        }
        if (found.visible === undefined) {
          found.visible = initial.visible;
          changed = true;
        }
      }
    }
    return merged.sort((a, b) => (a.order || 99) - (b.order || 99));
  };

  if (!isFirebaseActive || !db) {
    const listStr = localStorage.getItem(STORAGE_SECTIONS);
    const rawList = listStr ? JSON.parse(listStr) : [];
    const merged = mergeMissingSections(rawList);
    localStorage.setItem(STORAGE_SECTIONS, JSON.stringify(merged));
    return merged;
  }
  
  const collPath = 'sections_config';
  try {
    const snapshot = await getDocs(collection(db, collPath));
    const list: SectionConfig[] = [];
    snapshot.forEach((snapDoc) => {
      list.push({ id: snapDoc.id, ...snapDoc.data() } as SectionConfig);
    });
    
    if (list.length === 0) {
      for (const item of INITIAL_SECTIONS) {
        const { id, ...data } = item;
        await setDoc(doc(db, collPath, id), data);
      }
      return getSectionsConfigList();
    }
    
    // Check if we need to back-seed any newly added sections to Firestore
    let updateNeeded = false;
    const merged = [...list];
    for (const initial of INITIAL_SECTIONS) {
      const found = merged.find(x => x.id === initial.id);
      if (!found) {
        const { id, ...data } = initial;
        await setDoc(doc(db, collPath, id), data);
        merged.push(initial);
        updateNeeded = true;
      } else {
        if (
          found.order === undefined || 
          found.visible === undefined || 
          (found.id === 'home' && (!found.imageUrl || found.imageUrl.includes('robiul_headshot') || found.imageUrl === ''))
        ) {
          found.order = found.order ?? initial.order;
          found.visible = found.visible ?? initial.visible;
          found.imageUrl = found.imageUrl || initial.imageUrl;
          const { id, ...data } = found;
          await setDoc(doc(db, collPath, id), data, { merge: true });
          updateNeeded = true;
        }
      }
    }
    
    return merged.sort((a, b) => (a.order || 99) - (b.order || 99));
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, collPath);
    return INITIAL_SECTIONS;
  }
}

export async function saveSectionConfig(id: string, item: SectionConfig): Promise<void> {
  initLocalStorage();
  if (!isFirebaseActive || !db) {
    const list: SectionConfig[] = JSON.parse(localStorage.getItem(STORAGE_SECTIONS) || '[]');
    const index = list.findIndex(x => x.id === id);
    if (index !== -1) {
      list[index] = item;
    } else {
      list.push(item);
    }
    localStorage.setItem(STORAGE_SECTIONS, JSON.stringify(list));
    return;
  }
  const collPath = 'sections_config';
  try {
    await setDoc(doc(db, collPath, id), item, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${collPath}/${id}`);
  }
}

export async function deleteSectionConfig(id: string): Promise<void> {
  initLocalStorage();
  if (!isFirebaseActive || !db) {
    const list: SectionConfig[] = JSON.parse(localStorage.getItem(STORAGE_SECTIONS) || '[]');
    const filtered = list.filter(x => x.id !== id);
    localStorage.setItem(STORAGE_SECTIONS, JSON.stringify(filtered));
    return;
  }
  const collPath = 'sections_config';
  try {
    await deleteDoc(doc(db, collPath, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${collPath}/${id}`);
  }
}

const STORAGE_GOOGLESHEETS = 'portfolio_googlesheets_config';

export async function getGoogleSheetsConfig(): Promise<GoogleSheetsConfig> {
  initLocalStorage();
  const fallback: GoogleSheetsConfig = {
    scriptUrl: "https://script.google.com/macros/s/AKfycbxL52K2GcMZUt-hiIGHIdfbwHo9UFtzlx6O-zferRfOHuL20s5Ak3pY0VfdJc-ZtA1OwA/exec",
    sheetUrl: "https://docs.google.com/spreadsheets/d/1Vjx-ncoicxpVBWJBaRCJZMmtpYEtsC6dBOI3ISoptEc/edit?gid=0#gid=0",
    enabled: true,
    lastUpdated: new Date().toISOString()
  };

  if (!isFirebaseActive || !db) {
    const item = localStorage.getItem(STORAGE_GOOGLESHEETS);
    if (item) {
      const parsed = JSON.parse(item);
      if (!parsed.scriptUrl) {
        const merged = { ...fallback, ...parsed, scriptUrl: fallback.scriptUrl, enabled: true };
        localStorage.setItem(STORAGE_GOOGLESHEETS, JSON.stringify(merged));
        return merged;
      }
      return parsed;
    }
    return fallback;
  }

  const collPath = 'googlesheets_config';
  const docId = 'singleton';
  try {
    const snapshot = await getDocs(collection(db, collPath));
    let config: GoogleSheetsConfig | null = null;
    snapshot.forEach((snapDoc) => {
      if (snapDoc.id === docId) {
        config = snapDoc.data() as GoogleSheetsConfig;
      }
    });

    if (!config) {
      await setDoc(doc(db, collPath, docId), fallback);
      return fallback;
    }

    if (!(config as GoogleSheetsConfig).scriptUrl) {
      const merged = { ...fallback, ...config, scriptUrl: fallback.scriptUrl, enabled: true };
      await setDoc(doc(db, collPath, docId), merged, { merge: true });
      return merged;
    }

    return config;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `${collPath}/${docId}`);
    return fallback;
  }
}

export async function saveGoogleSheetsConfig(item: GoogleSheetsConfig): Promise<void> {
  initLocalStorage();
  const updatedItem = {
    ...item,
    lastUpdated: new Date().toISOString()
  };

  if (!isFirebaseActive || !db) {
    localStorage.setItem(STORAGE_GOOGLESHEETS, JSON.stringify(updatedItem));
    return;
  }

  const collPath = 'googlesheets_config';
  const docId = 'singleton';
  try {
    await setDoc(doc(db, collPath, docId), updatedItem, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${collPath}/${docId}`);
  }
}

export async function getProjectsList(): Promise<ProjectItem[]> {
  initLocalStorage();
  if (!isFirebaseActive || !db) {
    const list = localStorage.getItem(STORAGE_PROJECTS);
    return list ? JSON.parse(list) : [...INITIAL_PROJECTS];
  }
  const collPath = 'projects';
  try {
    const snapshot = await getDocs(collection(db, collPath));
    const list: ProjectItem[] = [];
    snapshot.forEach((snapDoc) => {
      list.push({ id: snapDoc.id, ...snapDoc.data() } as ProjectItem);
    });
    if (list.length === 0) {
      for (const item of INITIAL_PROJECTS) {
        const { id, ...data } = item;
        await setDoc(doc(db, collPath, id), data);
      }
      return getProjectsList();
    }
    return list.sort((a, b) => a.order - b.order);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, collPath);
    return INITIAL_PROJECTS;
  }
}

export async function createProjectItem(item: Omit<ProjectItem, 'id'>): Promise<string> {
  initLocalStorage();
  if (!isFirebaseActive || !db) {
    const list = JSON.parse(localStorage.getItem(STORAGE_PROJECTS) || '[]');
    const id = 'project_' + Date.now();
    const newItem = { id, ...item };
    list.push(newItem);
    localStorage.setItem(STORAGE_PROJECTS, JSON.stringify(list));
    return id;
  }
  const collPath = 'projects';
  try {
    const docRef = await addDoc(collection(db, collPath), item);
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, collPath);
    return 'error';
  }
}

export async function updateProjectItem(id: string, item: Partial<ProjectItem>): Promise<void> {
  initLocalStorage();
  if (!isFirebaseActive || !db) {
    const list: ProjectItem[] = JSON.parse(localStorage.getItem(STORAGE_PROJECTS) || '[]');
    const index = list.findIndex(x => x.id === id);
    if (index !== -1) {
      list[index] = { ...list[index], ...item };
      localStorage.setItem(STORAGE_PROJECTS, JSON.stringify(list));
    }
    return;
  }
  const collPath = 'projects';
  try {
    await setDoc(doc(db, collPath, id), item, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `${collPath}/${id}`);
  }
}

export async function deleteProjectItem(id: string): Promise<void> {
  initLocalStorage();
  if (!isFirebaseActive || !db) {
    const list: ProjectItem[] = JSON.parse(localStorage.getItem(STORAGE_PROJECTS) || '[]');
    const filtered = list.filter(x => x.id !== id);
    localStorage.setItem(STORAGE_PROJECTS, JSON.stringify(filtered));
    return;
  }
  const collPath = 'projects';
  try {
    await deleteDoc(doc(db, collPath, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${collPath}/${id}`);
  }
}

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'lead_retail_acquisition',
    title: 'Targeted Retail Partner Lead System',
    role: 'Lead Strategist',
    organization: 'FMCG & Sales Networks',
    period: '2024 - Active',
    bullets: [
      'Leveraged localized digital footprinting and physical maps search to profile prospective high-turnover retailers.',
      'Formulated streamlined B2B outreach pipelines that identified and activated high-yield partner merchants.',
      'Optimized lead capture parameters to ensure high sales-readiness index for the on-field validation teams.'
    ],
    metrics: 'Acquired 150+ high-value active partner profiles in strategic wholesale routes.',
    category: 'lead_gen',
    visualHighlight: {
      type: 'lead',
      value: '150+',
      label: 'Retail Leads Secured'
    },
    order: 1
  },
  {
    id: 'lead_b2b_funnels',
    title: 'B2B Digital Advertising Outreach',
    role: 'Growth Specialist',
    organization: 'Digital Initiatives',
    period: 'Completed Deployment',
    bullets: [
      'Crafted highly efficient Meta / Facebook lead acquisition funnels optimized for merchant signup conversions.',
      'Introduced structured micro-qualification surveys that automatically filtered out low-intent responses.',
      'Nurtured cold wholesale inquiries via custom-automated lead verification sequences prior to sales hand-off.'
    ],
    metrics: 'Achieved a massive 4.5x CTR improvement on B2B promotional signups.',
    category: 'lead_gen',
    visualHighlight: {
      type: 'metric',
      value: '4.5x',
      label: 'CTR Funnel Multiplier'
    },
    order: 2
  },
  {
    id: 'pm_server_tracking',
    title: 'Server-Side Event Attribution Integration',
    role: 'Operations & Growth Manager',
    organization: "Galib's Laptop",
    period: '2025 - Present',
    bullets: [
      'Integrated standard server-to-server Meta Conversion API tracking with primary web servers.',
      'Bypassed local browser cookie-blocks and tracking shielding protocols to recover 20%+ lost marketing tracking data.',
      'Ensured seamless tracking reliability using server diagnostics, and resolved cross-origin identification mismatches.'
    ],
    metrics: 'Achieved >90% Purchase Event Match Quality score inside Ad Managers.',
    category: 'project_mgmt',
    visualHighlight: {
      type: 'chart',
      value: '90%+',
      label: 'CAPI Match Quality'
    },
    order: 3
  },
  {
    id: 'pm_fmcg_logistics',
    title: 'Territory Micro-Routing & Ledger Re-mapping',
    role: 'Area Sales & Operations Expert',
    organization: 'FMCG Distribution Systems',
    period: 'Completed System Plan',
    bullets: [
      'Remapped wholesale secondary distribution routers within dense old Dhaka retail territory segments.',
      'Set up automated reconciliation sheets tracking daily credit collection targets matching distributor invoices.',
      'Assessed route frequencies and delivery lags to eliminate redundancy patterns across urban networks.'
    ],
    metrics: 'Recovered lost route overlaps to reduce retail turnaround times by 12%.',
    category: 'project_mgmt',
    visualHighlight: {
      type: 'map',
      value: '12%',
      label: 'Turnaround Lags Cut'
    },
    order: 4
  },
  {
    id: 'lead_assunnah',
    title: 'Humanitarian Relief & Logistics Coordination',
    role: 'Active Volunteer',
    organization: 'As-Sunnah Foundation',
    period: 'Ongoing Volunteer Work',
    bullets: [
      'Coordinated massive food distribution programs during seasonal events.',
      'Organized efficient logistics for high-profile community sports activities.',
      'Delegated specific local sector responsibilities and transport lines to junior volunteers to speed up item drops.'
    ],
    metrics: 'Distributed relief support and items to hundreds of target recipients securely.',
    category: 'leadership',
    visualHighlight: {
      type: 'logo',
      value: 'Active',
      label: 'As-Sunnah Foundation'
    },
    order: 6
  },
  {
    id: 'lead_team_activation',
    title: 'Area Sales Team Performance Directorship',
    role: 'Team Lead & Mentor',
    organization: 'FMCG Growth Partners',
    period: 'Ongoing Mentorship',
    bullets: [
      'Managed and mentored a local group of territory field sales representatives raising overall pipeline velocity.',
      'Chaired weekly strategic alignment meetings to focus regional teams on critical distributor conversion numbers.',
      'Transferred field-tested physical sales methodologies and modern digital lead tools to onboarded executives.'
    ],
    metrics: 'Maintained 100% regional target consistency throughout seasonal sales shifts.',
    category: 'leadership',
    visualHighlight: {
      type: 'metric',
      value: '100%',
      label: 'Regional Target Met'
    },
    order: 5
  }
];

