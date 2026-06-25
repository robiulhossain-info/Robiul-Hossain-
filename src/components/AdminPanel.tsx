import React, { useState, useEffect } from 'react';
import { 
  X, 
  ShieldCheck, 
  Plus, 
  Trash2, 
  Edit, 
  Save, 
  Mail, 
  AlertTriangle, 
  FileBox, 
  Settings, 
  Sparkles, 
  UploadCloud, 
  CheckCircle,
  Eye,
  EyeOff,
  ArrowUp,
  ArrowDown,
  LogOut,
  Calendar,
  Layers,
  ChevronRight,
  RefreshCw,
  MailOpen,
  Layout,
  BookOpen,
  Book,
  Maximize2,
  FileText,
  Clock,
  ThumbsUp,
  Link2,
  Building,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  isFirebaseActive, 
  auth 
} from '../firebase/config';
import { 
  signInWithPopup, 
  GoogleAuthProvider, 
  signOut, 
  onAuthStateChanged,
  User as FirebaseUser
} from 'firebase/auth';
import { 
  JobExperience, 
  SkillCategory, 
  ContactMessage,
  BlogPost,
  BookItem,
  SectionConfig,
  GoogleSheetsConfig,
  ProjectItem
} from '../types';
import { 
  getExperiencesList, 
  createExperienceItem, 
  updateExperienceItem, 
  deleteExperienceItem,
  getSkillCategoriesList,
  saveSkillCategory,
  getContactMessages,
  toggleMessageReadStatus,
  deleteMessage,
  getResumeConfig,
  saveResumeConfig,
  ResumeConfig,
  getBlogsList,
  createBlogItem,
  updateBlogItem,
  deleteBlogItem,
  getBooksList,
  createBookItem,
  updateBookItem,
  deleteBookItem,
  getSectionsConfigList,
  saveSectionConfig,
  deleteSectionConfig,
  getGoogleSheetsConfig,
  saveGoogleSheetsConfig,
  getProjectsList,
  createProjectItem,
  updateProjectItem,
  deleteProjectItem
} from '../firebase/db';

interface AdminPanelProps {
  onClose: () => void;
  onDataChange: () => void; // Trigger a refresh in the main portfolio
}

type TabType = 'experience' | 'skills' | 'resume' | 'leads' | 'builder' | 'blogs' | 'ebooks';

export default function AdminPanel({ onClose, onDataChange }: AdminPanelProps) {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [isDemoUser, setIsDemoUser] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<TabType>('experience');
  
  // Dynamic Datastates
  const [experiences, setExperiences] = useState<JobExperience[]>([]);
  const [skillsCategories, setSkillsCategories] = useState<SkillCategory[]>([]);
  const [leads, setLeads] = useState<ContactMessage[]>([]);
  const [resumeConfig, setResumeConfig] = useState<ResumeConfig>({ pdfUrl: '', pdfBase64: '', lastUpdated: '' });

  // Google Sheets Integration states
  const [sheetsConfig, setSheetsConfig] = useState<GoogleSheetsConfig>({
    scriptUrl: '',
    sheetUrl: 'https://docs.google.com/spreadsheets/d/1Vjx-ncoicxpVBWJBaRCJZMmtpYEtsC6dBOI3ISoptEc/edit?gid=0#gid=0',
    enabled: false
  });
  const [isSheetsSaving, setIsSheetsSaving] = useState(false);
  const [sheetsSaveSuccess, setSheetsSaveSuccess] = useState(false);
  const [sheetsError, setSheetsError] = useState('');
  const [isSyncingPastLeads, setIsSyncingPastLeads] = useState(false);
  const [syncStatusMsg, setSyncStatusMsg] = useState('');
  const [showScriptCode, setShowScriptCode] = useState(false);
  
  // Page Builder States
  const [blogsList, setBlogsList] = useState<BlogPost[]>([]);
  const [booksList, setBooksList] = useState<BookItem[]>([]);
  const [projectsList, setProjectsList] = useState<ProjectItem[]>([]);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [projectForm, setProjectForm] = useState({
    title: '',
    role: '',
    organization: '',
    period: '',
    bulletsRaw: '',
    metrics: '',
    category: 'lead_gen',
    imageUrl: '',
    videoUrl: '',
    order: 1
  });
  const [sectionsConfig, setSectionsConfig] = useState<Record<string, SectionConfig>>({});
  const [currentBuilderSection, setCurrentBuilderSection] = useState<string>('home');

  // Load Statuses
  const [isLoading, setIsLoading] = useState(false);
  const [saveStatus, setSaveStatus] = useState<{[key: string]: 'idle' | 'saving' | 'success'}>({});
  const [authError, setAuthError] = useState('');

  // Custom non-blocking interactive states
  const [deleteConfirmation, setDeleteConfirmation] = useState<{
    title: string;
    description: string;
    onConfirm: () => void | Promise<void>;
  } | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const showErrorToast = (msg: string) => {
    setErrorMessage(msg);
    setTimeout(() => {
      setErrorMessage(null);
    }, 4500);
  };

  const showSuccessToast = (msg: string) => {
    setSuccessMessage(msg);
    setTimeout(() => {
      setSuccessMessage(null);
    }, 4500);
  };

  // Experience form state
  const [selectedExp, setSelectedExp] = useState<JobExperience | null>(null);
  const [expForm, setExpForm] = useState({
    role: '',
    company: '',
    location: '',
    period: '',
    order: 5,
    descriptionRaw: '',
    achievementsRaw: ''
  });

  // Skills Category editing states
  const [selectedCat, setSelectedCat] = useState<SkillCategory | null>(null);
  const [newSkillForm, setNewSkillForm] = useState({ name: '', proficiency: 85 });

  // Blog post manager form states
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);
  const [blogForm, setBlogForm] = useState({
    title: '',
    category: '',
    readTime: '5 min read',
    date: '',
    summary: '',
    contentRaw: '',
    featured: false,
    imageUrl: '',
    videoUrl: ''
  });

  // Book/Ebook recommendation manager states
  const [selectedBook, setSelectedBook] = useState<BookItem | null>(null);
  const [bookForm, setBookForm] = useState({
    title: '',
    author: '',
    category: 'Sales Strategy',
    takeaway: '',
    relevance: '',
    buyUrl: ''
  });

  // Track Firebase Auth state changes
  useEffect(() => {
    if (isFirebaseActive && auth) {
      const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
        if (firebaseUser) {
          const email = firebaseUser.email || '';
          if (email === 'robiulhossain460@gmail.com' || email === 'robiulhossain.contact@gmail.com' || email.includes('admin')) {
            setUser(firebaseUser);
            setIsDemoUser(false);
            setAuthError('');
          } else {
            setAuthError(`Authorized access only. Your connected handle (${email}) lacks admin credentials.`);
            signOut(auth);
          }
        } else {
          setUser(null);
        }
      });
      return () => unsubscribe();
    }
  }, []);

  // Fetch all collections once logged in
  useEffect(() => {
    if (user || isDemoUser) {
      loadAllAdminData();
    }
  }, [user, isDemoUser]);

  const loadAllAdminData = async () => {
    setIsLoading(true);
    try {
      const [exps, cats, msgs, resConfig, blogs, books, configs, sheetCfg, prjs] = await Promise.all([
        getExperiencesList(),
        getSkillCategoriesList(),
        getContactMessages(),
        getResumeConfig(),
        getBlogsList(),
        getBooksList(),
        getSectionsConfigList(),
        getGoogleSheetsConfig(),
        getProjectsList()
      ]);
      setExperiences(exps);
      setSkillsCategories(cats);
      setLeads(msgs);
      setResumeConfig(resConfig);
      setBlogsList(blogs);
      setBooksList(books);
      setSheetsConfig(sheetCfg);
      setProjectsList(prjs);
      const configMap: Record<string, SectionConfig> = {};
      configs.forEach(c => {
        configMap[c.id] = c;
      });
      setSectionsConfig(configMap);
    } catch (e) {
      console.error("Failed to load backend admin data panels.", e);
    } finally {
      setIsLoading(false);
    }
  };

  // Google popup Auth triggering
  const handleGoogleSignIn = async () => {
    if (!isFirebaseActive || !auth) return;
    setAuthError('');
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
    } catch (err) {
      setAuthError('OAuth authentication request canceled or network failed.');
    }
  };

  const handleDemoSignIn = () => {
    setIsDemoUser(true);
    setAuthError('');
  };

  const handleLogOut = async () => {
    if (isFirebaseActive && auth) {
      await signOut(auth);
    }
    setUser(null);
    setIsDemoUser(false);
  };

  // -------------------------------------------------------------------------
  // Experience CRUD Handlers
  // -------------------------------------------------------------------------
  const startEditExperience = (exp: JobExperience) => {
    setSelectedExp(exp);
    setExpForm({
      role: exp.role,
      company: exp.company,
      location: exp.location,
      period: exp.period,
      order: exp.order,
      descriptionRaw: exp.description.join('\n'),
      achievementsRaw: exp.achievements.join('\n')
    });
  };

  const startNewExperience = () => {
    setSelectedExp({
      id: '',
      role: '',
      company: '',
      location: 'Dhaka, Bangladesh',
      period: '1st May 2026 - Present',
      order: experiences.length + 1,
      description: [],
      achievements: []
    });
    setExpForm({
      role: '',
      company: '',
      location: 'Dhaka, Bangladesh',
      period: '1st May 2026 - Present',
      order: experiences.length + 1,
      descriptionRaw: '',
      achievementsRaw: ''
    });
  };

  const saveExperienceForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedExp) return;

    setSaveStatus({ experience: 'saving' });

    const updatedData: Partial<JobExperience> = {
      role: expForm.role,
      company: expForm.company,
      location: expForm.location,
      period: expForm.period,
      order: Number(expForm.order),
      description: expForm.descriptionRaw.split('\n').filter(line => line.trim() !== ''),
      achievements: expForm.achievementsRaw.split('\n').filter(line => line.trim() !== '')
    };

    try {
      if (selectedExp.id) {
        await updateExperienceItem(selectedExp.id, updatedData);
      } else {
        await createExperienceItem(updatedData as JobExperience);
      }

      setSaveStatus({ experience: 'success' });
      setSelectedExp(null);
      await loadAllAdminData();
      onDataChange();
      setTimeout(() => setSaveStatus({}), 3000);
    } catch (err) {
      console.error("Could not write Job experience fields: ", err);
      setSaveStatus({ experience: 'idle' });
    }
  };

  const removeExperience = async (id: string) => {
    setDeleteConfirmation({
      title: "Delete Experience Item?",
      description: "Delete this positioning completely? This is irreversible and will permanently remove it from your portfolio.",
      onConfirm: async () => {
        try {
          await deleteExperienceItem(id);
          await loadAllAdminData();
          onDataChange();
          showSuccessToast("Experience positioning permanently removed.");
        } catch (err) {
          console.error("Could not delete job experience:", err);
          showErrorToast("Error: Could not delete job experience. Permission is restricted.");
        }
      }
    });
  };

  // -------------------------------------------------------------------------
  // Projects & Case Archives Handlers
  // -------------------------------------------------------------------------
  const startEditProject = (project: ProjectItem) => {
    setSelectedProject(project);
    setProjectForm({
      title: project.title,
      role: project.role,
      organization: project.organization,
      period: project.period,
      bulletsRaw: project.bullets.join('\n'),
      metrics: project.metrics || '',
      category: project.category || 'lead_gen',
      imageUrl: project.imageUrl || '',
      videoUrl: project.videoUrl || '',
      order: project.order || 1
    });
  };

  const startNewProject = () => {
    setSelectedProject({
      id: '',
      title: '',
      role: '',
      organization: '',
      period: 'Jan 2024 - Active',
      bullets: [],
      metrics: '',
      category: 'lead_gen',
      imageUrl: '',
      videoUrl: '',
      order: projectsList.length + 1
    });
    setProjectForm({
      title: '',
      role: '',
      organization: '',
      period: 'Jan 2024 - Active',
      bulletsRaw: '',
      metrics: '',
      category: 'lead_gen',
      imageUrl: '',
      videoUrl: '',
      order: projectsList.length + 1
    });
  };

  const handleProjectMediaUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    // Check size limit (max 2.5MB for storage stability)
    if (file.size > 2.5 * 1024 * 1024) {
      showErrorToast("File is too large. Please limit uploads to 2.5 MB.");
      return;
    }
    
    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      setProjectForm(prev => ({ ...prev, imageUrl: base64 }));
      showSuccessToast("Project preview image uploaded successfully!");
    };
    reader.readAsDataURL(file);
  };

  const saveProjectForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProject) return;
    setSaveStatus({ projects: 'saving' });

    const updatedData: Partial<ProjectItem> = {
      title: projectForm.title,
      role: projectForm.role,
      organization: projectForm.organization,
      period: projectForm.period,
      bullets: projectForm.bulletsRaw.split('\n').filter(line => line.trim() !== ''),
      metrics: projectForm.metrics,
      category: projectForm.category,
      imageUrl: projectForm.imageUrl,
      videoUrl: projectForm.videoUrl,
      order: Number(projectForm.order)
    };

    try {
      if (selectedProject.id) {
        await updateProjectItem(selectedProject.id, updatedData);
        showSuccessToast("Project updated successfully!");
      } else {
        await createProjectItem(updatedData as ProjectItem);
        showSuccessToast("New project registered successfully!");
      }

      setSaveStatus({ projects: 'success' });
      setSelectedProject(null);
      await loadAllAdminData();
      onDataChange();
      setTimeout(() => setSaveStatus({}), 3000);
    } catch (err) {
      console.error("Could not write Project details fields: ", err);
      setSaveStatus({ projects: 'idle' });
      showErrorToast("Error: Could not save project item.");
    }
  };

  const removeProjectItem = async (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setDeleteConfirmation({
      title: "Delete Case Study Project?",
      description: "Delete this case project from your dynamic portfolio? This is a permanent and irreversible action.",
      onConfirm: async () => {
        try {
          await deleteProjectItem(id);
          await loadAllAdminData();
          onDataChange();
          showSuccessToast("Project was permanently deleted.");
        } catch (err) {
          console.error("Could not delete project study:", err);
          showErrorToast("Error: Could not delete project study. Permission is restricted.");
        }
      }
    });
  };

  // -------------------------------------------------------------------------
  // Skills Categories Handlers
  // -------------------------------------------------------------------------
  const startEditCategory = (cat: SkillCategory) => {
    setSelectedCat(JSON.parse(JSON.stringify(cat))); // Deep clone for local editing comfort
  };

  const saveEditedCategoryData = async () => {
    if (!selectedCat) return;
    setSaveStatus({ skills: 'saving' });
    try {
      await saveSkillCategory(selectedCat.id, selectedCat.name, selectedCat.skills);
      setSaveStatus({ skills: 'success' });
      setSelectedCat(null);
      await loadAllAdminData();
      onDataChange();
      setTimeout(() => setSaveStatus({}), 3000);
    } catch (err) {
      console.error("Failed to write skills configurations.", err);
      setSaveStatus({ skills: 'idle' });
    }
  };

  const handleAddNewSkillToLoadedCat = () => {
    if (!selectedCat || !newSkillForm.name.trim()) return;
    const skillsList = [...selectedCat.skills];
    skillsList.push({
      name: newSkillForm.name.trim(),
      proficiency: Number(newSkillForm.proficiency)
    });
    setSelectedCat({
      ...selectedCat,
      skills: skillsList
    });
    setNewSkillForm({ name: '', proficiency: 85 });
  };

  const handleRemoveSkillFromLoadedCat = (idx: number) => {
    if (!selectedCat) return;
    const skillsList = [...selectedCat.skills];
    skillsList.splice(idx, 1);
    setSelectedCat({
      ...selectedCat,
      skills: skillsList
    });
  };

  // -------------------------------------------------------------------------
  // PDF Resume/CV Configuration Handlers
  // -------------------------------------------------------------------------
  const saveResumeRemoteUrl = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveStatus({ resume: 'saving' });
    try {
      const updatedConfig = {
        ...resumeConfig,
        pdfUrl: resumeConfig.pdfUrl,
        lastUpdated: new Date().toISOString()
      };
      await saveResumeConfig(updatedConfig);
      setResumeConfig(updatedConfig);
      onDataChange();
      setSaveStatus({ resume: 'success' });
      setTimeout(() => setSaveStatus({}), 3000);
    } catch (error) {
      console.error("Resume write error", error);
      setSaveStatus({ resume: 'idle' });
    }
  };

  const handlePdfFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      showErrorToast("This document exceeds our file limit size (Max 2MB allowed).");
      return;
    }

    setSaveStatus({ resume: 'saving' });
    const reader = new FileReader();
    reader.onload = async () => {
      const baseString = reader.result as string;
      const updatedConfig = {
        ...resumeConfig,
        pdfBase64: baseString,
        lastUpdated: new Date().toISOString()
      };
      await saveResumeConfig(updatedConfig);
      setResumeConfig(updatedConfig);
      onDataChange();
      setSaveStatus({ resume: 'success' });
      setTimeout(() => setSaveStatus({}), 3000);
    };
    reader.readAsDataURL(file);
  };

  // -------------------------------------------------------------------------
  // Leads Handlers
  // -------------------------------------------------------------------------
  const handleToggleLeadRead = async (leadId: string, currentRead: boolean) => {
    try {
      await toggleMessageReadStatus(leadId, !currentRead);
      await loadAllAdminData();
      showSuccessToast(`Lead marked as ${!currentRead ? "read" : "unread"}.`);
    } catch (error: any) {
      console.error("Error toggling lead read status:", error);
      showErrorToast("Error: Could not update lead status. Restricted to authorized admins.");
    }
  };

  const handleDeleteLead = async (leadId: string) => {
    setDeleteConfirmation({
      title: "Delete Lead/Inbound Message?",
      description: "Are you sure you want to remove this contact log permanently? This change cannot be reverted.",
      onConfirm: async () => {
        try {
          await deleteMessage(leadId);
          await loadAllAdminData();
          showSuccessToast("Inbound contact lead removed successfully.");
        } catch (error: any) {
          console.error("Error deleting lead:", error);
          showErrorToast("Error: Could not delete lead. Deletion is restricted to authorized admin users.");
        }
      }
    });
  };

  // -------------------------------------------------------------------------
  // Google Sheets Integration Handlers
  // -------------------------------------------------------------------------
  const handleSaveSheetsConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSheetsSaving(true);
    setSheetsSaveSuccess(false);
    setSheetsError('');
    try {
      await saveGoogleSheetsConfig(sheetsConfig);
      setSheetsSaveSuccess(true);
      onDataChange();
      setTimeout(() => setSheetsSaveSuccess(false), 3500);
    } catch (err: any) {
      console.error("Failed to save sheets configuration: ", err);
      setSheetsError(err?.message || "Verification fail. Could not write settings to database.");
    } finally {
      setIsSheetsSaving(false);
    }
  };

  const handleRetroactiveSync = async () => {
    if (leads.length === 0) {
      setSyncStatusMsg("Operation Cancelled: No visitor leads detected in database.");
      return;
    }
    if (!sheetsConfig.scriptUrl) {
      setSheetsError("Integration Error: Google Apps Script URL has not been configured.");
      return;
    }

    setIsSyncingPastLeads(true);
    setSyncStatusMsg("Preparing batch routing queue...");
    setSheetsError('');

    let successCount = 0;
    let failCount = 0;

    for (let i = 0; i < leads.length; i++) {
      const lead = leads[i];
      setSyncStatusMsg(`Syncing message ${i + 1} of ${leads.length} (${lead.name})...`);
      try {
        const activeCountry = lead.country || 'Bangladesh';
        const sheetRes = await fetch(sheetsConfig.scriptUrl, {
          method: 'POST',
          mode: 'cors',
          headers: {
            'Content-Type': 'text/plain;charset=utf-8'
          },
          body: JSON.stringify({
            name: lead.name,
            country: activeCountry,
            email: lead.email,
            message: lead.message
          })
        });
        const result = await sheetRes.json();
        if (result && (result.success || result.status === 'success')) {
          successCount++;
        } else {
          failCount++;
        }
      } catch (err) {
        console.error(`Failed to sync message ID ${lead.id}:`, err);
        failCount++;
      }
    }

    setIsSyncingPastLeads(false);
    if (failCount === 0) {
      setSyncStatusMsg(`Batch Synchronization Completed! All ${successCount} leads appended successfully.`);
    } else {
      setSyncStatusMsg(`Batch Synchronized with partial failure: ${successCount} appended, ${failCount} failed.`);
    }
    setTimeout(() => setSyncStatusMsg(''), 6000);
  };

  // -------------------------------------------------------------------------
  // PAGE BUILDER ELEMENTOR CONTROL PANEL HANDLERS
  // -------------------------------------------------------------------------
  const saveSectionChanges = async (sectionId: string) => {
    const configToSave = sectionsConfig[sectionId];
    if (!configToSave) return;
    setSaveStatus({ [sectionId]: 'saving' });
    try {
      await saveSectionConfig(sectionId, configToSave);
      setSaveStatus({ [sectionId]: 'success' });
      onDataChange();
      setTimeout(() => setSaveStatus({}), 3000);
    } catch (err) {
      console.error("Failed to write Section Config changes: ", err);
      setSaveStatus({ [sectionId]: 'idle' });
    }
  };

  const updateBuilderProperty = (sectionId: string, field: keyof SectionConfig, value: any) => {
    setSectionsConfig(prev => {
      const current = prev[sectionId] || { id: sectionId };
      return {
        ...prev,
        [sectionId]: {
          ...current,
          [field]: value
        }
      };
    });
  };

  const handleUpdateBulletText = (sectionId: string, index: number, value: string) => {
    const list = [...(sectionsConfig[sectionId]?.bullets || [])];
    list[index] = value;
    updateBuilderProperty(sectionId, 'bullets', list);
  };

  const handleAddBulletRow = (sectionId: string) => {
    const list = [...(sectionsConfig[sectionId]?.bullets || [])];
    list.push('New Bullet Item');
    updateBuilderProperty(sectionId, 'bullets', list);
  };

  const handleRemoveBulletRow = (sectionId: string, index: number) => {
    const list = [...(sectionsConfig[sectionId]?.bullets || [])];
    list.splice(index, 1);
    updateBuilderProperty(sectionId, 'bullets', list);
  };

  const handleSectionImageUpload = (e: React.ChangeEvent<HTMLInputElement>, secId: string) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      showErrorToast("This image exceeds our file limit size (Max 2MB allowed).");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const baseString = reader.result as string;
      updateBuilderProperty(secId, 'imageUrl', baseString);
    };
    reader.readAsDataURL(file);
  };

  // -------------------------------------------------------------------------
  // BLOGS CRUD HANDLERS
  // -------------------------------------------------------------------------
  const startEditBlog = (blog: BlogPost) => {
    setSelectedBlog(blog);
    setBlogForm({
      title: blog.title,
      category: blog.category,
      readTime: blog.readTime || '5 min read',
      date: blog.date || new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      summary: blog.summary,
      contentRaw: blog.content.join('\n'),
      featured: !!blog.featured,
      imageUrl: blog.imageUrl || '',
      videoUrl: blog.videoUrl || ''
    });
  };

  const startNewBlog = () => {
    const randomId = 'blog_' + Date.now();
    setSelectedBlog({
      id: randomId,
      title: '',
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      readTime: '6 min read',
      category: 'Operations Strategy',
      summary: '',
      content: [],
      likes: 0,
      featured: false,
      imageUrl: '',
      videoUrl: ''
    });
    setBlogForm({
      title: '',
      category: 'Operations Strategy',
      readTime: '6 min read',
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      summary: '',
      contentRaw: '',
      featured: false,
      imageUrl: '',
      videoUrl: ''
    });
  };

  const saveBlogForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBlog) return;

    setSaveStatus({ blogs: 'saving' });

    const rawId = selectedBlog.id;
    const dataToWrite: BlogPost = {
      id: rawId,
      title: blogForm.title,
      category: blogForm.category,
      readTime: blogForm.readTime,
      date: blogForm.date,
      summary: blogForm.summary,
      content: blogForm.contentRaw.split('\n').filter(line => line.trim() !== ''),
      likes: selectedBlog.likes || 0,
      featured: blogForm.featured,
      imageUrl: blogForm.imageUrl,
      videoUrl: blogForm.videoUrl
    };

    try {
      await updateBlogItem(rawId, dataToWrite);

      setSaveStatus({ blogs: 'success' });
      setSelectedBlog(null);
      await loadAllAdminData();
      onDataChange();
      setTimeout(() => setSaveStatus({}), 3000);
    } catch (err) {
      console.error("Failed to save blog post:", err);
      setSaveStatus({ blogs: 'idle' });
    }
  };

  const handleRemoveBlog = async (id: string, event: React.MouseEvent) => {
    event.stopPropagation();
    setDeleteConfirmation({
      title: "Delete Dynamic Blog Post?",
      description: "Verify: are you sure you want to delete this dynamic blog post permanently list? This is irreversible.",
      onConfirm: async () => {
        try {
          await deleteBlogItem(id);
          await loadAllAdminData();
          onDataChange();
          showSuccessToast("Dynamic blog post removed successfully.");
        } catch (err) {
          console.error("Could not remove blog item:", err);
          showErrorToast("Error: Could not delete blog post. Permission is restricted.");
        }
      }
    });
  };

  // -------------------------------------------------------------------------
  // EBOOKS READS LIBRARY CRUD HANDLERS
  // -------------------------------------------------------------------------
  const startEditBook = (book: BookItem) => {
    setSelectedBook(book);
    setBookForm({
      title: book.title,
      author: book.author,
      category: book.category,
      takeaway: book.takeaway,
      relevance: book.relevance,
      buyUrl: book.buyUrl || ''
    });
  };

  const startNewBook = () => {
    setSelectedBook({
      id: 'book_' + Date.now(),
      title: '',
      author: '',
      category: 'Sales Strategy',
      takeaway: '',
      relevance: '',
      buyUrl: ''
    });
    setBookForm({
      title: '',
      author: '',
      category: 'Sales Strategy',
      takeaway: '',
      relevance: '',
      buyUrl: ''
    });
  };

  const saveBookForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBook) return;

    setSaveStatus({ ebooks: 'saving' });

    const rawId = selectedBook.id;
    const dataToWrite: BookItem = {
      id: rawId,
      title: bookForm.title,
      author: bookForm.author,
      category: bookForm.category,
      takeaway: bookForm.takeaway,
      relevance: bookForm.relevance,
      buyUrl: bookForm.buyUrl
    };

    try {
      await updateBookItem(rawId, dataToWrite);

      setSaveStatus({ ebooks: 'success' });
      setSelectedBook(null);
      await loadAllAdminData();
      onDataChange();
      setTimeout(() => setSaveStatus({}), 3000);
    } catch (err) {
      console.error("Failed to save book/Ebook element:", err);
      setSaveStatus({ ebooks: 'idle' });
    }
  };

  const handleRemoveBook = async (id: string, event: React.MouseEvent) => {
    event.stopPropagation();
    setDeleteConfirmation({
      title: "Eliminate Recommended Book/Piece?",
      description: "Verify: eliminate this Ebook/Recommended piece permanently? This will remove it from the recommended list.",
      onConfirm: async () => {
        try {
          await deleteBookItem(id);
          await loadAllAdminData();
          onDataChange();
          showSuccessToast("Recommended book piece removed successfully.");
        } catch (err) {
          console.error("Could not remove book item:", err);
          showErrorToast("Error: Could not eliminate book. Permission is restricted.");
        }
      }
    });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/90 backdrop-blur-md flex items-center justify-center p-2 sm:p-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-[#121212] border border-zinc-800 w-full max-w-6xl rounded-3xl overflow-hidden shadow-2xl flex flex-col h-full max-h-[92vh] sm:max-h-[90vh]"
      >
        {/* Dashboard Header Bar */}
        <div className="bg-zinc-950 border-b border-zinc-900 px-6 py-5 flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-3 text-left">
            <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-xl">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm sm:text-lg font-black text-white tracking-tight">WordPress Builder Admin Dashboard</h2>
              <p className="text-[10px] sm:text-xs text-zinc-500 font-mono mt-0.5">
                {isFirebaseActive ? 'Live Cloud Storage Connected' : 'Local Storage Sandbox Mode'}
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-400 hover:text-white transition-all hover:bg-zinc-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Dynamic Inner Layout */}
        <div className="flex-1 overflow-hidden flex flex-col md:flex-row">
          
          {/* SECURED ACCESS PORT (No User signed in) */}
          {!user && !isDemoUser ? (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-6 max-h-[60vh] my-auto">
              {/* Shield Guard logo */}
              <div className="p-5 bg-emerald-500/5 rounded-full border border-emerald-500/10 relative">
                <div className="absolute inset-0 bg-emerald-500/10 blur-xl rounded-full"></div>
                <ShieldCheck className="w-12 h-12 text-emerald-400 relative" />
              </div>

              <div className="space-y-2 max-w-sm font-sans">
                <h3 className="text-xl font-bold text-white tracking-tight">Credentials Verification Required</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Only the portfolio owner has access to update dynamic sections, blogs, ebooks, and configs.
                </p>
              </div>

              {/* Developer Bypass message for terms */}
              {!isFirebaseActive && (
                <div className="bg-[#1A1108] border border-amber-500/20 p-4 rounded-2xl text-left text-xs text-amber-300 max-w-md flex items-start space-x-3 font-sans">
                  <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block mb-0.5">Local Development Sandbox active</span>
                    Firebase is currently in Emulation mode. You can use the local Sandbox Mode bypass to directly explore and edit details in `localStorage`.
                  </div>
                </div>
              )}

              {/* Error messages block */}
              {authError && (
                <div className="bg-red-950/40 text-red-400 border border-red-500/20 text-xs px-4 py-3 rounded-xl max-w-md font-sans">
                  {authError}
                </div>
              )}

              {/* Logins operations */}
              <div className="flex flex-col sm:flex-row gap-4 w-full justify-center max-w-md">
                {isFirebaseActive ? (
                  <button
                    onClick={handleGoogleSignIn}
                    className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-black py-3 px-6 rounded-xl font-bold text-sm tracking-wide transition-all shadow-lg cursor-pointer"
                  >
                    Authenticate with Google Accounts
                  </button>
                ) : (
                  <>
                    <button
                      onClick={handleDemoSignIn}
                      className="flex-1 bg-emerald-500/10 hover:bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 py-3 px-6 rounded-xl font-bold text-sm tracking-wide transition-all cursor-pointer"
                    >
                      Authenticate Sandbox Bypass
                    </button>
                    <button
                      disabled
                      className="flex-1 bg-zinc-900 border border-zinc-800 text-zinc-650 py-3 px-6 rounded-xl font-semibold text-sm transition-all cursor-not-allowed opacity-40"
                    >
                      Google Auth (Offline)
                    </button>
                  </>
                )}
              </div>
            </div>
          ) : (
            
            // ADMIN HOME DASHBOARD CONTENT (LoggedIn or Demo Active)
            <>
              {/* Dashboard Sidebar Navigation (Tabs) */}
              <div className="w-full md:w-60 bg-zinc-950 px-4 py-6 border-b md:border-b-0 md:border-r border-zinc-900 flex flex-row md:flex-col justify-start md:space-y-1.5 shrink-0 overflow-x-auto gap-2 md:gap-0 select-none">
                <span className="hidden md:block text-[10px] font-mono tracking-widest text-zinc-600 uppercase font-bold mb-4 px-3 w-fit">
                  Administration
                </span>
                
                {[
                  { id: 'builder', label: 'Page Designer' },
                  { id: 'projects', label: 'Case Projects' },
                  { id: 'experience', label: 'Work History' },
                  { id: 'skills', label: 'Skill Matrix' },
                  { id: 'resume', label: 'Resume & CV' },
                  { id: 'leads', label: 'Visitor Leads' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => { setActiveTab(tab.id as TabType); setSelectedExp(null); setSelectedCat(null); setSelectedBlog(null); setSelectedBook(null); setSelectedProject(null); }}
                    className={`flex-1 md:flex-initial text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all uppercase shrink-0 ${
                      activeTab === tab.id
                        ? 'bg-zinc-850 text-white border-l-2 border-emerald-400 font-black'
                        : 'text-zinc-450 hover:text-white hover:bg-zinc-900/60'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}

                <button
                  onClick={handleLogOut}
                  className="flex items-center space-x-2 bg-red-950/20 border border-red-500/10 hover:bg-red-955 px-3 py-2.5 rounded-xl text-[10px] font-mono tracking-wide text-red-400 uppercase mt-auto cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Logout Admin</span>
                </button>
              </div>

              {/* Dashboard Central Panel Layout */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8">
                
                {isLoading ? (
                  <div className="h-full flex flex-col items-center justify-center space-y-3">
                    <RefreshCw className="w-8 h-8 text-emerald-400 animate-spin" />
                    <span className="text-xs font-mono text-zinc-500">Querying DB layers...</span>
                  </div>
                ) : (
                  <>
                    {/* -----------------------------------------------------------------
                        TAB: ELEMENTOR PAGE DESIGNER
                        ----------------------------------------------------------------- */}
                    {activeTab === 'builder' && (
                      <div className="space-y-6 text-left font-sans">
                        <div className="border-b border-zinc-900 pb-4">
                          <h3 className="text-xl font-bold text-white flex items-center gap-2">
                            <Layout className="w-5 h-5 text-emerald-400" />
                            <span>Elementor Workspace Designer</span>
                          </h3>
                          <p className="text-xs text-zinc-500">Live, dynamic formatting, alignment rules, background colors, text layouts, and badges for each page section.</p>
                        </div>

                        {/* Section Tab select slider */}
                        <div className="flex items-center space-x-2 bg-zinc-900/30 border border-zinc-850 p-1.5 rounded-xl text-xs font-mono select-none w-fit">
                          {['home', 'about'].map(sec => (
                            <button
                              key={sec}
                              onClick={() => setCurrentBuilderSection(sec)}
                              className={`px-4 py-1.5 rounded-lg uppercase tracking-wider transition-all font-bold ${
                                currentBuilderSection === sec 
                                  ? 'bg-zinc-855 text-cyan-400 shadow-sm' 
                                  : 'text-zinc-400 hover:text-white'
                              }`}
                            >
                              {sec === 'home' ? 'Hero Folder' : sec === 'book' ? 'Ebooks Library' : sec}
                            </button>
                          ))}
                        </div>

                        {(() => {
                          const secId = currentBuilderSection;
                          const config = sectionsConfig[secId] || {
                            id: secId,
                            badge: '',
                            title: '',
                            description: '',
                            bullets: [],
                            layoutStyle: 'split',
                            alignment: 'left',
                            backgroundColor: '#020617',
                            fontFamily: 'sans'
                          };

                          return (
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-2">
                              {/* Left parameters panels */}
                              <div className="lg:col-span-12">
                                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-0">
                                  {/* Left parameters panels */}
                                  <div className="lg:col-span-7 space-y-5">
                                    <div className="space-y-2">
                                      <label className="text-[10.5px] font-mono uppercase tracking-widest text-zinc-600 block">Section Pills Badge / Accent Index</label>
                                      <input
                                        type="text"
                                        value={config.badge || ''}
                                        onChange={(e) => updateBuilderProperty(secId, 'badge', e.target.value)}
                                        className="w-full bg-zinc-900 border border-zinc-800 p-2.5 rounded-xl text-xs text-white"
                                        placeholder="e.g. 01 // Career Overview"
                                      />
                                    </div>

                                    <div className="space-y-2">
                                      <label className="text-[10.5px] font-mono uppercase tracking-widest text-zinc-600 block">Bold Section Title (Supports inline builder props)</label>
                                      <textarea
                                        value={config.title || ''}
                                        onChange={(e) => updateBuilderProperty(secId, 'title', e.target.value)}
                                        rows={2}
                                        className="w-full bg-zinc-900 border border-zinc-800 p-2.5 rounded-xl text-xs text-white leading-relaxed font-sans"
                                        placeholder="e.g. Hardcore Distribution & logistics Operations..."
                                      />
                                    </div>

                                    <div className="space-y-2">
                                      <label className="text-[10.5px] font-mono uppercase tracking-widest text-zinc-600 block">Detailed description / Paragraph text block</label>
                                      <textarea
                                        value={config.description || ''}
                                        onChange={(e) => updateBuilderProperty(secId, 'description', e.target.value)}
                                        rows={4}
                                        className="w-full bg-zinc-900 border border-zinc-800 p-2.5 rounded-xl text-xs text-white leading-relaxed"
                                        placeholder="e.g. Dynamic secondary sales route mapper and on-field auditing leader..."
                                      />
                                    </div>

                                    {/* Highlights bullets management section */}
                                    <div className="space-y-3 bg-zinc-900/10 border border-zinc-850 p-5 rounded-2xl">
                                      <div className="flex items-center justify-between">
                                        <span className="text-[10.5px] font-mono uppercase tracking-widest text-zinc-600 font-bold block">Highlights Checkbox List</span>
                                        <button
                                          type="button"
                                          onClick={() => handleAddBulletRow(secId)}
                                          className="text-[10px] font-mono text-emerald-450 hover:text-emerald-300 font-bold flex items-center space-x-1"
                                        >
                                          <Plus className="w-3.5 h-3.5" />
                                          <span>Add Highlight Row</span>
                                        </button>
                                      </div>

                                      {(config.bullets || []).length === 0 ? (
                                        <p className="text-zinc-550 text-[11px] font-mono">No checklist bullets added to this section yet.</p>
                                      ) : (
                                        <div className="space-y-2 max-h-[180px] overflow-y-auto pr-1">
                                          {(config.bullets || []).map((bullet, idx) => (
                                            <div key={idx} className="flex items-center space-x-2">
                                              <input
                                                type="text"
                                                value={bullet}
                                                onChange={(e) => handleUpdateBulletText(secId, idx, e.target.value)}
                                                className="flex-1 bg-zinc-900/60 border border-zinc-800 px-3 py-1.5 rounded-lg text-xs text-white"
                                              />
                                              <button
                                                type="button"
                                                onClick={() => handleRemoveBulletRow(secId, idx)}
                                                className="p-1.5 text-zinc-500 hover:text-red-400 transition-colors"
                                                title="Delete row"
                                              >
                                                <Trash2 className="w-4 h-4" />
                                              </button>
                                            </div>
                                          ))}
                                        </div>
                                      )}
                                    </div>
                                  </div>

                                  {/* Right parameters panel: layouts, typography, backgrounds, media elements */}
                                  <div className="lg:col-span-5 space-y-5">
                                    <div className="bg-zinc-950 border border-zinc-900 p-5 rounded-2xl space-y-5 text-xs">
                                      <span className="text-[10.5px] font-mono uppercase tracking-widest text-zinc-500 font-bold block">Display Layout &amp; Theme Styles</span>

                                      {/* Layout selection */}
                                      <div className="space-y-2">
                                        <label className="text-[10px] text-zinc-450 font-semibold block uppercase">Layout Style (Alignment grid)</label>
                                        <select
                                          value={config.layoutStyle || 'split'}
                                          onChange={(e) => updateBuilderProperty(secId, 'layoutStyle', e.target.value)}
                                          className="w-full bg-zinc-900 border border-zinc-800 p-2.5 rounded-lg text-xs text-white"
                                        >
                                          <option value="split">Two Columns (Standard Image Right)</option>
                                          <option value="split-reversed">Two Columns (Reversed Image Left)</option>
                                          <option value="centered">Fully Centered Column (Page focus)</option>
                                        </select>
                                      </div>

                                      {/* Text alignment selection */}
                                      <div className="space-y-2">
                                        <label className="text-[10px] text-zinc-450 font-semibold block uppercase">Flow Text Alignment</label>
                                        <select
                                          value={config.alignment || 'left'}
                                          onChange={(e) => updateBuilderProperty(secId, 'alignment', e.target.value)}
                                          className="w-full bg-zinc-900 border border-zinc-800 p-2.5 rounded-lg text-xs text-white"
                                        >
                                          <option value="left">Left Aligned Flow</option>
                                          <option value="center">Center Block Aligned</option>
                                          <option value="right">Right Side Aligned</option>
                                        </select>
                                      </div>

                                      {/* Fonts selection */}
                                      <div className="space-y-2">
                                        <label className="text-[10px] text-zinc-455 font-semibold block uppercase">Section Typographic Family</label>
                                        <select
                                          value={config.fontFamily || 'sans'}
                                          onChange={(e) => updateBuilderProperty(secId, 'fontFamily', e.target.value)}
                                          className="w-full bg-zinc-900 border border-zinc-800 p-2.5 rounded-lg text-xs text-white"
                                        >
                                          <option value="sans">Inter Sans Serif (Modern &amp; Legible)</option>
                                          <option value="mono">JetBrains Mono (Technical / Structured)</option>
                                          <option value="serif">Playfair Serif (Classic &amp; Editorial)</option>
                                          <option value="space">Space Grotesk (Tech Accent Look)</option>
                                          <option value="grotesk">Bold Display Typeface (Impactful)</option>
                                        </select>
                                      </div>

                                      {/* Interactive Background Color */}
                                      <div className="space-y-2">
                                        <label className="text-[10px] text-zinc-450 font-semibold block uppercase">Interactive Background Color</label>
                                        <div className="flex items-center space-x-2.5">
                                          <input
                                            type="color"
                                            value={config.backgroundColor || '#020617'}
                                            onChange={(e) => updateBuilderProperty(secId, 'backgroundColor', e.target.value)}
                                            className="w-9 h-9 bg-transparent border-0 outline-none cursor-pointer shrink-0 rounded-lg"
                                          />
                                          <input
                                            type="text"
                                            value={config.backgroundColor || '#020617'}
                                            onChange={(e) => updateBuilderProperty(secId, 'backgroundColor', e.target.value)}
                                            className="flex-1 bg-zinc-900 border border-zinc-800 p-2 rounded-lg text-xs text-white font-mono"
                                            placeholder="#020617"
                                          />
                                        </div>
                                        <div className="flex items-center gap-1.5 pt-1.5">
                                          {['#020617', '#030712', '#090514', '#060a16', '#022c22'].map(col => (
                                            <button
                                              key={col}
                                              type="button"
                                              onClick={() => updateBuilderProperty(secId, 'backgroundColor', col)}
                                              className="w-4 h-4 rounded-full border border-zinc-800"
                                              style={{ backgroundColor: col }}
                                              title={col}
                                            />
                                          ))}
                                        </div>
                                      </div>

                                      {/* Direct Visual File Upload for Section Media */}
                                      <div className="space-y-2 pt-2 border-t border-zinc-900 text-left">
                                        <label className="text-[10px] text-zinc-450 font-semibold block uppercase tracking-wider">
                                          Section Image / Headshot (Direct File Upload)
                                        </label>
                                        {config.imageUrl ? (
                                          <div className="space-y-2.5 text-left">
                                            <div className="relative w-full aspect-[4/3] bg-slate-900/60 rounded-xl overflow-hidden border border-zinc-800 group">
                                              <img
                                                src={config.imageUrl}
                                                alt="Section headshot preview"
                                                referrerPolicy="no-referrer"
                                                className="w-full h-full object-cover"
                                              />
                                              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                <span className="text-[9px] text-white uppercase font-mono font-bold tracking-wider">Active Base64 Stream</span>
                                              </div>
                                            </div>
                                            <div className="flex gap-2">
                                              <button
                                                type="button"
                                                onClick={() => {
                                                  const el = document.getElementById(`section-file-input-${secId}`);
                                                  if (el) el.click();
                                                }}
                                                className="bg-zinc-900 hover:bg-zinc-855 border border-zinc-800 text-zinc-300 py-1.5 px-3 rounded-lg text-[9px] font-bold uppercase transition cursor-pointer"
                                              >
                                                Replace Image
                                              </button>
                                              <button
                                                type="button"
                                                onClick={() => updateBuilderProperty(secId, 'imageUrl', '')}
                                                className="border border-red-500/20 bg-red-955/20 hover:bg-red-955/40 text-red-400 py-1.5 px-3 rounded-lg text-[9px] font-bold uppercase transition cursor-pointer"
                                              >
                                                Remove Image
                                              </button>
                                            </div>
                                          </div>
                                        ) : (
                                          <div 
                                            onClick={() => {
                                              const el = document.getElementById(`section-file-input-${secId}`);
                                              if (el) el.click();
                                            }}
                                            className="border border-dashed border-zinc-800 hover:border-zinc-700 hover:bg-[#111111]/30 transition-all rounded-xl p-5 text-center cursor-pointer select-none"
                                          >
                                            <UploadCloud className="w-7 h-7 text-zinc-500 mx-auto mb-1.5" />
                                            <span className="text-[10px] font-bold text-zinc-400 block uppercase tracking-wider">Upload Local Image</span>
                                            <span className="text-[8px] text-zinc-550 block mt-0.5">Accepts PNG, JPG, WebP. Max 2MB stream limit.</span>
                                          </div>
                                        )}
                                        <input
                                          id={`section-file-input-${secId}`}
                                          type="file"
                                          accept="image/*"
                                          onChange={(e) => handleSectionImageUpload(e, secId)}
                                          className="hidden"
                                        />
                                      </div>

                                      <div className="space-y-2">
                                        <label className="text-[10px] text-zinc-450 font-semibold block uppercase flex items-center justify-between">
                                          <span>YouTube/Video Embed URL</span>
                                          <span className="text-[8px] font-mono text-cyan-400">Optional Accent</span>
                                        </label>
                                        <input
                                          type="text"
                                          value={config.videoUrl || ''}
                                          onChange={(e) => updateBuilderProperty(secId, 'videoUrl', e.target.value)}
                                          className="w-full bg-zinc-900 border border-zinc-800 p-2 rounded-lg text-[11px] text-white font-mono"
                                          placeholder="e.g. https://www.youtube.com/embed/..."
                                        />
                                        <span className="text-[8px] text-zinc-550 block leading-tight">Provide standard `embed` paths so frames render securely without sandbox blockers.</span>
                                      </div>
                                    </div>

                                    <button
                                      type="button"
                                      onClick={() => saveSectionChanges(secId)}
                                      className="w-full bg-gradient-to-r from-emerald-450 to-teal-500 text-black py-3.5 rounded-xl text-xs font-black tracking-widest uppercase transition-all flex items-center justify-center space-x-2 shadow-lg shadow-emerald-500/10 cursor-pointer active:translate-y-0.5"
                                    >
                                      <Save className="w-4 h-4" />
                                      <span>
                                        {saveStatus[secId] === 'saving' ? 'Publishing config changes...' : 'Publish Layout Changes'}
                                      </span>
                                    </button>
                                    {saveStatus[secId] === 'success' && (
                                      <div className="p-2.5 bg-emerald-550/10 border border-[#10B981]/25 rounded-xl text-center text-xs text-emerald-400 font-bold font-mono mt-3">
                                        Section layout synchronized successfully.
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </div>
                          );
                        })()}
                      </div>
                    )}

                    {/* -----------------------------------------------------------------
                        TAB: BLOGS DATABASE CRUD
                        ----------------------------------------------------------------- */}
                    {activeTab === 'blogs' && (
                      <div className="space-y-6 text-left font-sans">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-zinc-900 pb-4">
                          <div>
                            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                              <BookOpen className="w-5 h-5 text-emerald-400" />
                              <span>Blogs Publications Database</span>
                            </h3>
                            <p className="text-xs text-zinc-500 font-mono mt-0.5">CRUD: Add, rewrite, or archive weekly insights and ground audit write-ups.</p>
                          </div>

                          {!selectedBlog && (
                            <button
                              type="button"
                              onClick={startNewBlog}
                              className="bg-emerald-500 hover:bg-emerald-600 text-black font-bold px-4 py-2.5 rounded-xl text-xs flex items-center space-x-1.5 transition-all cursor-pointer"
                            >
                              <Plus className="w-4 h-4" />
                              <span>Compose Article</span>
                            </button>
                          )}
                        </div>

                        {selectedBlog ? (
                          // Blog editing form
                          <form onSubmit={saveBlogForm} className="space-y-5 bg-zinc-900/10 border border-zinc-850 p-6 rounded-2xl">
                            <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
                              <h4 className="font-bold text-white text-base">
                                {blogForm.title ? `Edit: ${blogForm.title}` : 'Compose New Article'}
                              </h4>
                              <button
                                type="button"
                                onClick={() => setSelectedBlog(null)}
                                className="text-zinc-500 hover:text-white"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
                              <div className="space-y-2">
                                <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 font-bold block">Document Title</label>
                                <input
                                  type="text"
                                  value={blogForm.title}
                                  onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                                  className="w-full bg-zinc-900 border border-zinc-850 p-2.5 rounded-xl text-white font-bold"
                                  placeholder="e.g. Cracking the FMCG Secondary Pipeline"
                                  required
                                />
                              </div>

                              <div className="space-y-2">
                                <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 font-bold block">Category / Domain Flag</label>
                                <input
                                  type="text"
                                  value={blogForm.category}
                                  onChange={(e) => setBlogForm({ ...blogForm, category: e.target.value })}
                                  className="w-full bg-zinc-900 border border-zinc-850 p-2.5 rounded-xl text-white font-mono"
                                  placeholder="e.g. FMCG &amp; Logistics"
                                  required
                                />
                              </div>

                              <div className="space-y-2">
                                <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 font-bold block">Expected Reading Period</label>
                                <input
                                  type="text"
                                  value={blogForm.readTime}
                                  onChange={(e) => setBlogForm({ ...blogForm, readTime: e.target.value })}
                                  className="w-full bg-zinc-900 border border-zinc-850 p-2.5 rounded-xl text-zinc-300"
                                  placeholder="e.g. 6 min read"
                                />
                              </div>

                              <div className="space-y-2">
                                <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 font-bold block">Publication Date stamp</label>
                                <input
                                  type="text"
                                  value={blogForm.date}
                                  onChange={(e) => setBlogForm({ ...blogForm, date: e.target.value })}
                                  className="w-full bg-zinc-900 border border-zinc-850 p-2.5 rounded-xl text-zinc-300"
                                  placeholder="e.g. May 12, 2026"
                                />
                              </div>
                            </div>

                            <div className="space-y-2 text-xs">
                              <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 font-bold block">Short Abstract Summary (For catalog cards)</label>
                              <textarea
                                value={blogForm.summary}
                                onChange={(e) => setBlogForm({ ...blogForm, summary: e.target.value })}
                                rows={2}
                                className="w-full bg-zinc-900 border border-zinc-850 p-2.5 rounded-xl text-zinc-300"
                                placeholder="Give a crisp tagline summary of research highlights"
                                required
                              />
                            </div>

                            <div className="space-y-2 text-xs">
                              <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 font-bold block flex items-center justify-between">
                                <span>Article Content Paragraphs (ONE paragraph per line)</span>
                                <span className="text-[#00F0FF] font-sans">Multi-line inputs</span>
                              </label>
                              <textarea
                                value={blogForm.contentRaw}
                                onChange={(e) => setBlogForm({ ...blogForm, contentRaw: e.target.value })}
                                rows={6}
                                className="w-full bg-zinc-900 border border-zinc-850 p-2.5 rounded-xl text-xs text-slate-300 leading-normal font-sans"
                                placeholder="Write the narrative paragraphs. Each line/return constitutes a separate paragraph chunk."
                                required
                              />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                              <div className="space-y-1">
                                <label className="text-[10.5px] font-mono uppercase tracking-widest text-zinc-650 block">Cover Media Image URL (Optional)</label>
                                <input
                                  type="text"
                                  value={blogForm.imageUrl}
                                  onChange={(e) => setBlogForm({ ...blogForm, imageUrl: e.target.value })}
                                  className="w-full bg-zinc-900 border border-zinc-850 p-2.5 rounded-xl text-xs text-white"
                                  placeholder="https://images.unsplash.com/... (Displays inline when expanded)"
                                />
                              </div>

                              <div className="space-y-1">
                                <label className="text-[10.5px] font-mono uppercase tracking-widest text-zinc-650 block">In-post Video link embed (Optional)</label>
                                <input
                                  type="text"
                                  value={blogForm.videoUrl}
                                  onChange={(e) => setBlogForm({ ...blogForm, videoUrl: e.target.value })}
                                  className="w-full bg-zinc-900 border border-zinc-850 p-2.5 rounded-xl text-xs text-white"
                                  placeholder="https://www.youtube.com/embed/..."
                                />
                              </div>
                            </div>

                            <div className="flex items-center space-x-3 text-xs pt-1.5">
                              <input
                                type="checkbox"
                                id="chk-featured"
                                checked={blogForm.featured}
                                onChange={(e) => setBlogForm({ ...blogForm, featured: e.target.checked })}
                                className="w-4 h-4 bg-zinc-900 border-zinc-800 rounded outline-none"
                              />
                              <label htmlFor="chk-featured" className="text-zinc-300 font-bold uppercase tracking-wide">Highlight as Featured Publication Card</label>
                            </div>

                            <div className="flex justify-end gap-3 pt-3 border-t border-zinc-900">
                              <button
                                type="button"
                                onClick={() => setSelectedBlog(null)}
                                className="px-5 py-2.5 bg-zinc-950 border border-zinc-850 rounded-xl text-xs text-zinc-400 hover:text-white"
                              >
                                Cancel
                              </button>
                              <button
                                type="submit"
                                className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 font-bold text-black rounded-xl text-xs flex items-center space-x-1"
                              >
                                <Save className="w-4 h-4" />
                                <span>{saveStatus.blogs === 'saving' ? 'Publishing...' : 'Save Article'}</span>
                              </button>
                            </div>
                          </form>
                        ) : (
                          // List existing articles
                          <div className="space-y-3">
                            {blogsList.length === 0 ? (
                              <div className="h-36 flex flex-col items-center justify-center border border-dashed border-zinc-850 rounded-2xl font-mono text-zinc-550 text-xs">
                                <span>No dynamic blogs published yet. Add your first article.</span>
                              </div>
                            ) : (
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {blogsList.map(blog => (
                                  <div
                                    key={blog.id}
                                    onClick={() => startEditBlog(blog)}
                                    className="p-5 bg-zinc-950 hover:bg-[#111111]/80 border border-zinc-900 hover:border-zinc-800 rounded-2xl flex flex-col justify-between transition-all cursor-pointer relative group text-left"
                                  >
                                    <div className="space-y-2">
                                      <div className="flex justify-between items-start gap-2">
                                        <span className="px-2 py-0.5 text-[8.5px] font-mono bg-zinc-900 border border-zinc-800 text-cyan-400 font-black rounded uppercase">
                                          {blog.category}
                                        </span>
                                        <button
                                          type="button"
                                          onClick={(e) => handleRemoveBlog(blog.id, e)}
                                          className="p-1 text-zinc-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                                          title="Delete post"
                                        >
                                          <Trash2 className="w-4 h-4" />
                                        </button>
                                      </div>
                                      <h5 className="font-extrabold text-white text-sm tracking-tight group-hover:text-emerald-400 leading-snug transition-colors line-clamp-1">{blog.title}</h5>
                                      <p className="text-[11px] text-zinc-450 line-clamp-2 leading-relaxed">{blog.summary}</p>
                                    </div>

                                    <div className="flex items-center justify-between text-[10px] font-mono text-zinc-550 mt-4 pt-3.5 border-t border-zinc-900/60">
                                      <span>{blog.date} • {blog.readTime}</span>
                                      <span className="flex items-center gap-1">
                                        <ThumbsUp className="w-3 h-3 text-cyan-400" />
                                        <span>{blog.likes || 0} claps</span>
                                      </span>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    )}

                    {/* -----------------------------------------------------------------
                        TAB: EBOOKS & BOOKS RECOMMENDATIONS CRUD
                        ----------------------------------------------------------------- */}
                    {activeTab === 'ebooks' && (
                      <div className="space-y-6 text-left font-sans">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-zinc-900 pb-4">
                          <div>
                            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                              <Book className="w-5 h-5 text-emerald-400" />
                              <span>Ebooks &amp; recommended books catalog</span>
                            </h3>
                            <p className="text-xs text-zinc-500 mt-0.5 font-mono">CRUD: Dynamically feature literature pieces, bullet points, takeaways, and purchase parameters.</p>
                          </div>

                          {!selectedBook && (
                            <button
                              type="button"
                              onClick={startNewBook}
                              className="bg-emerald-500 hover:bg-emerald-600 text-black font-bold px-4 py-2.5 rounded-xl text-xs flex items-center space-x-1.5 transition-all cursor-pointer"
                            >
                              <Plus className="w-4 h-4" />
                              <span>Recommend Book</span>
                            </button>
                          )}
                        </div>

                        {selectedBook ? (
                          // Book editing form
                          <form onSubmit={saveBookForm} className="space-y-5 bg-zinc-900/10 border border-zinc-850 p-6 rounded-2xl">
                            <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
                              <h4 className="font-bold text-white text-base">
                                {bookForm.title ? `Edit: ${bookForm.title}` : 'Recommend New Book'}
                              </h4>
                              <button
                                type="button"
                                onClick={() => setSelectedBook(null)}
                                className="text-zinc-500 hover:text-white"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
                              <div className="space-y-2">
                                <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 font-bold block">Book Title</label>
                                <input
                                  type="text"
                                  value={bookForm.title}
                                  onChange={(e) => setBookForm({ ...bookForm, title: e.target.value })}
                                  className="w-full bg-zinc-900 border border-zinc-850 p-2.5 rounded-xl text-white font-bold"
                                  placeholder="e.g. Influence: Psychology of Persuasion"
                                  required
                                />
                              </div>

                              <div className="space-y-2">
                                <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 font-bold block">Author name</label>
                                <input
                                  type="text"
                                  value={bookForm.author}
                                  onChange={(e) => setBookForm({ ...bookForm, author: e.target.value })}
                                  className="w-full bg-zinc-900 border border-zinc-850 p-2.5 rounded-xl text-white font-semibold"
                                  placeholder="e.g. Robert B. Cialdini"
                                  required
                                />
                              </div>

                              <div className="space-y-2">
                                <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 font-bold block">Literature Category</label>
                                <input
                                  type="text"
                                  value={bookForm.category}
                                  onChange={(e) => setBookForm({ ...bookForm, category: e.target.value })}
                                  className="w-full bg-zinc-900 border border-zinc-850 p-2.5 rounded-xl text-zinc-300"
                                  placeholder="e.g. Psychology or Sales"
                                  required
                                />
                              </div>

                              <div className="space-y-2">
                                <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 font-bold block">External buy/review redirect URL (Optional)</label>
                                <input
                                  type="text"
                                  value={bookForm.buyUrl}
                                  onChange={(e) => setBookForm({ ...bookForm, buyUrl: e.target.value })}
                                  className="w-full bg-zinc-900 border border-zinc-850 p-2.5 rounded-xl text-zinc-300 font-mono"
                                  placeholder="e.g. https://amazon.com/dp/..."
                                />
                              </div>
                            </div>

                            <div className="space-y-2 text-xs">
                              <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 font-bold block">Chief Takeaway lesson (Summarized briefly)</label>
                              <textarea
                                value={bookForm.takeaway}
                                onChange={(e) => setBookForm({ ...bookForm, takeaway: e.target.value })}
                                rows={2}
                                className="w-full bg-zinc-900 border border-zinc-850 p-2.5 rounded-xl text-slate-300"
                                placeholder="Explain the key learning principle in 2 sentences"
                                required
                              />
                            </div>

                            <div className="space-y-2 text-xs">
                              <label className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 font-bold block">Practical Relevance (Direct tie-in to Robiul's operational skills)</label>
                              <textarea
                                value={bookForm.relevance}
                                onChange={(e) => setBookForm({ ...bookForm, relevance: e.target.value })}
                                rows={2}
                                className="w-full bg-zinc-900 border border-zinc-850 p-2.5 rounded-xl text-slate-300"
                                placeholder="Why is this book useful for field tactics? e.g. Core for on-ground channel map structures..."
                                required
                              />
                            </div>

                            <div className="flex justify-end gap-3 pt-3 border-t border-zinc-900">
                              <button
                                type="button"
                                onClick={() => setSelectedBook(null)}
                                className="px-5 py-2.5 bg-zinc-950 border border-zinc-850 rounded-xl text-xs text-zinc-400 hover:text-white"
                              >
                                Cancel
                              </button>
                              <button
                                type="submit"
                                className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 font-bold text-black rounded-xl text-xs flex items-center space-x-1"
                              >
                                <Save className="w-4 h-4" />
                                <span>{saveStatus.ebooks === 'saving' ? 'Publishing...' : 'Publish Book'}</span>
                              </button>
                            </div>
                          </form>
                        ) : (
                          // List existing catalog recommendations
                          <div className="space-y-3">
                            {booksList.length === 0 ? (
                              <div className="h-36 flex flex-col items-center justify-center border border-dashed border-zinc-850 rounded-2xl font-mono text-zinc-550 text-xs">
                                <span>No recommended pieces cataloged. Click Recommend above.</span>
                              </div>
                            ) : (
                              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {booksList.map(book => (
                                  <div
                                    key={book.id}
                                    onClick={() => startEditBook(book)}
                                    className="p-5 bg-zinc-950 hover:bg-[#111111]/80 border border-zinc-900 hover:border-zinc-800 rounded-2xl flex flex-col justify-between transition-all cursor-pointer relative group text-left"
                                  >
                                    <div className="space-y-2">
                                      <div className="flex justify-between items-start gap-2">
                                        <span className="px-2 py-0.5 text-[8.5px] font-mono bg-zinc-900 border border-zinc-805 text-amber-450 font-bold rounded uppercase">
                                          {book.category}
                                        </span>
                                        <button
                                          type="button"
                                          onClick={(e) => handleRemoveBook(book.id, e)}
                                          className="p-1 text-zinc-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                                          title="Remove book recommendation"
                                        >
                                          <Trash2 className="w-4 h-4" />
                                        </button>
                                      </div>
                                      <h5 className="font-extrabold text-white text-sm tracking-tight leading-snug group-hover:text-amber-450 transition-colors line-clamp-1">{book.title}</h5>
                                      <span className="text-[10px] font-mono text-zinc-500 block">By {book.author}</span>
                                      <p className="text-[11px] text-zinc-400 line-clamp-2 leading-normal italic">"{book.takeaway}"</p>
                                    </div>

                                    {book.buyUrl && (
                                      <div className="flex items-center space-x-1 mt-4 pt-2.5 border-t border-zinc-900 text-[9px] font-mono text-cyan-400 font-bold uppercase">
                                        <Link2 className="w-3 h-3 text-cyan-400" />
                                        <span>Buy / portal URL active</span>
                                      </div>
                                    )}
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    )}

                    {/* -----------------------------------------------------------------
                        TAB: PROJECTS & CASE STUDIES (CRUD)
                        ----------------------------------------------------------------- */}
                    {activeTab === 'projects' && (
                      <div className="space-y-6 text-left font-sans col-span-1 md:col-span-9">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-900 pb-4">
                          <div>
                            <h3 className="text-xl font-bold text-white flex items-center gap-2">
                              <Building className="w-5 h-5 text-emerald-400" />
                              <span>Dynamic Case Projects</span>
                            </h3>
                            <p className="text-xs text-zinc-500 font-mono mt-0.5 font-bold">CRUD: MANAGE LIVE PORTFOLIOS, IMAGE/VIDEO SECURE ATTACHMENTS.</p>
                          </div>
                          
                          {!selectedProject && (
                            <button
                              onClick={startNewProject}
                              className="flex items-center space-x-1.5 bg-emerald-500 hover:bg-emerald-600 text-black px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer"
                            >
                              <Plus className="w-4 h-4" />
                              <span>Add New Project Case</span>
                            </button>
                          )}
                        </div>

                        {selectedProject ? (
                          <form onSubmit={saveProjectForm} className="space-y-5 bg-zinc-900/10 border border-zinc-850 p-6 rounded-2xl">
                            <div className="flex items-center justify-between border-b border-zinc-900 pb-3">
                              <h4 className="font-bold text-white text-base">
                                {selectedProject.id ? `Edit Case: ${projectForm.title}` : 'Dynamic Case Deployment'}
                              </h4>
                              <button
                                type="button"
                                onClick={() => setSelectedProject(null)}
                                className="text-zinc-500 hover:text-white"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
                              <div className="space-y-2">
                                <label className="text-[11px] font-mono text-zinc-400 uppercase">Project Title</label>
                                <input 
                                  type="text" 
                                  value={projectForm.title}
                                  onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                                  className="w-full bg-zinc-900 border border-zinc-805 p-2.5 rounded-xl text-white font-medium"
                                  placeholder="e.g. Territory Logistics Secondary Mapping"
                                  required
                                />
                              </div>

                              <div className="space-y-2">
                                <label className="text-[11px] font-mono text-zinc-400 uppercase">Role / Operational Position</label>
                                <input 
                                  type="text" 
                                  value={projectForm.role}
                                  onChange={(e) => setProjectForm({ ...projectForm, role: e.target.value })}
                                  className="w-full bg-zinc-900 border border-zinc-805 p-2.5 rounded-xl text-white font-medium"
                                  placeholder="e.g. Lead Route Strategist"
                                  required
                                />
                              </div>

                              <div className="space-y-2">
                                <label className="text-[11px] font-mono text-zinc-400 uppercase">Company / Organization / Client</label>
                                <input 
                                  type="text" 
                                  value={projectForm.organization}
                                  onChange={(e) => setProjectForm({ ...projectForm, organization: e.target.value })}
                                  className="w-full bg-zinc-900 border border-zinc-805 p-2.5 rounded-xl text-white font-medium"
                                  placeholder="e.g. FMCG Distribution Network / As-Sunnah Foundation"
                                  required
                                />
                              </div>

                              <div className="space-y-2">
                                <label className="text-[11px] font-mono text-zinc-400 uppercase">In-service Period / Duration</label>
                                <input 
                                  type="text" 
                                  value={projectForm.period}
                                  onChange={(e) => setProjectForm({ ...projectForm, period: e.target.value })}
                                  className="w-full bg-zinc-900 border border-zinc-805 p-2.5 rounded-xl text-white font-medium"
                                  placeholder="e.g. Seasonal 2024 / Ongoing Operations"
                                  required
                                />
                              </div>

                              <div className="space-y-2">
                                <label className="text-[11px] font-mono text-zinc-400 uppercase">Placement Category</label>
                                <select
                                  value={projectForm.category}
                                  onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })}
                                  className="w-full bg-zinc-900 border border-zinc-805 p-2.5 rounded-xl text-white font-medium cursor-pointer"
                                >
                                  <option value="lead_gen">Lead Generation (lead_gen)</option>
                                  <option value="project_mgmt">Project Management (project_mgmt)</option>
                                  <option value="leadership">Leadership (leadership)</option>
                                  <option value="custom">Custom Dynamic Category...</option>
                                </select>
                                {projectForm.category === 'custom' || !['lead_gen', 'project_mgmt', 'leadership'].includes(projectForm.category) ? (
                                  <input 
                                    type="text"
                                    value={projectForm.category === 'custom' ? '' : projectForm.category}
                                    onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })}
                                    className="w-full bg-zinc-900 border border-zinc-805 p-2 ml-0 mt-2 rounded-xl text-white font-mono placeholder:text-zinc-650"
                                    placeholder="Enter custom category slug (e.g. food_distribution)"
                                  />
                                ) : null}
                              </div>

                              <div className="space-y-2">
                                <label className="text-[11px] font-mono text-zinc-400 uppercase">Sort Sequence Order</label>
                                <input 
                                  type="number" 
                                  value={projectForm.order}
                                  onChange={(e) => setProjectForm({ ...projectForm, order: Number(e.target.value) })}
                                  className="w-full bg-zinc-900 border border-zinc-805 p-2.5 rounded-xl text-white font-mono"
                                  placeholder="1"
                                />
                              </div>

                              <div className="md:col-span-2 space-y-2">
                                <label className="text-[11px] font-mono text-zinc-400 uppercase">Tangible Achievement Targets / Metrics</label>
                                <input 
                                  type="text" 
                                  value={projectForm.metrics}
                                  onChange={(e) => setProjectForm({ ...projectForm, metrics: e.target.value })}
                                  className="w-full bg-zinc-900 border border-zinc-805 p-2.5 rounded-xl text-white font-medium"
                                  placeholder="e.g. Routed 150+ retailers and activated supply pathways within 4 weeks."
                                />
                              </div>

                              <div className="md:col-span-2 space-y-2">
                                <label className="text-[11px] font-mono text-zinc-400 uppercase">Operational Work Bullets (One per line)</label>
                                <textarea
                                  value={projectForm.bulletsRaw}
                                  onChange={(e) => setProjectForm({ ...projectForm, bulletsRaw: e.target.value })}
                                  rows={4}
                                  className="w-full bg-zinc-900 border border-zinc-805 p-2.5 rounded-xl text-white leading-relaxed text-xs"
                                  placeholder="Bullet achievement item 1&#10;Bullet achievement item 2"
                                  required
                                />
                              </div>

                              {/* Media uploads support request */}
                              <div className="md:col-span-2 border-t border-zinc-900 pt-4 mt-2">
                                <h5 className="text-[11px] font-mono text-emerald-400 uppercase tracking-widest font-bold mb-3 flex items-center gap-1.5Stripe">
                                  <UploadCloud className="w-4 h-4" />
                                  <span>Dynamic Image & Video Attachments</span>
                                </h5>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                  {/* Image Selector & Preview */}
                                  <div className="bg-zinc-900/50 border border-zinc-850 p-4 rounded-xl flex flex-col items-center justify-center space-y-3 relative group">
                                    {projectForm.imageUrl ? (
                                      <div className="w-full aspect-[16/10] bg-black rounded-lg overflow-hidden relative">
                                        <img 
                                          src={projectForm.imageUrl} 
                                          alt="Preview" 
                                          className="w-full h-full object-cover"
                                          referrerPolicy="no-referrer"
                                        />
                                        <button
                                          type="button"
                                          onClick={() => setProjectForm(prev => ({ ...prev, imageUrl: '' }))}
                                          className="absolute top-2 right-2 p-1.5 bg-black/60 rounded-full text-red-400 hover:bg-black/95 transition-colors"
                                        >
                                          <Trash2 className="w-3.5 h-3.5" />
                                        </button>
                                      </div>
                                    ) : (
                                      <div className="flex flex-col items-center text-center space-y-1.5 py-4">
                                        <UploadCloud className="w-8 h-8 text-zinc-550" />
                                        <span className="text-[10px] font-mono text-zinc-400 uppercase font-bold">Upload Custom Image</span>
                                        <label 
                                          htmlFor="prj-file-upload"
                                          className="px-3.5 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg text-[10px] font-mono cursor-pointer select-none transition-colors"
                                        >
                                          Select JPG/PNG
                                        </label>
                                        <input
                                          id="prj-file-upload"
                                          type="file"
                                          accept="image/*"
                                          onChange={handleProjectMediaUpload}
                                          className="hidden"
                                        />
                                        <span className="text-[8px] text-zinc-650">Max size limit: 2.5 MB</span>
                                      </div>
                                    )}

                                    <div className="w-full">
                                      <label className="text-[9px] font-mono text-zinc-500 uppercase block mb-1">Or direct web URL</label>
                                      <input 
                                        type="text" 
                                        value={projectForm.imageUrl}
                                        onChange={(e) => setProjectForm({ ...projectForm, imageUrl: e.target.value })}
                                        className="w-full bg-zinc-950 border border-zinc-850 p-2 rounded-lg text-[10px] text-white font-mono"
                                        placeholder="https://image-host.com/photo.jpg"
                                      />
                                    </div>
                                  </div>

                                  {/* Video link embed URLs */}
                                  <div className="bg-zinc-900/50 border border-zinc-850 p-4 rounded-xl flex flex-col justify-between space-y-3">
                                    <div className="space-y-2">
                                      <span className="text-[10px] font-mono text-zinc-400 uppercase font-bold block">Video Clip Embed Link</span>
                                      <span className="text-[8px] text-zinc-500 block leading-tight">Paste YouTube watch URLs or Vimeo links. The case archives will embed it natively.</span>
                                      
                                      <input 
                                        type="text" 
                                        value={projectForm.videoUrl}
                                        onChange={(e) => setProjectForm({ ...projectForm, videoUrl: e.target.value })}
                                        className="w-full bg-zinc-950 border border-zinc-850 p-2.5 rounded-lg text-xs text-white font-mono leading-tight mt-2"
                                        placeholder="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
                                      />
                                    </div>

                                    {projectForm.videoUrl && (
                                      <div className="p-3 bg-black/40 border border-zinc-850 rounded-lg">
                                        <span className="text-[8px] font-mono text-emerald-400 uppercase block font-bold mb-1">URL Processed!</span>
                                        <span className="text-[8px] text-zinc-500 block leading-tight truncate font-mono">
                                          {projectForm.videoUrl}
                                        </span>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div className="flex justify-end gap-3 pt-3 border-t border-zinc-900">
                              <button
                                type="button"
                                onClick={() => setSelectedProject(null)}
                                className="px-5 py-2.5 bg-zinc-950 border border-zinc-850 rounded-xl text-xs text-zinc-400 hover:text-white"
                              >
                                Cancel
                              </button>
                              <button
                                type="submit"
                                className="px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 font-bold text-black rounded-xl text-xs flex items-center space-x-1"
                              >
                                <Save className="w-4 h-4" />
                                <span>{saveStatus.projects === 'saving' ? 'Saving...' : 'Publish Project'}</span>
                              </button>
                            </div>
                          </form>
                        ) : (
                          <div className="space-y-4">
                            {projectsList.length === 0 ? (
                              <div className="h-44 flex flex-col items-center justify-center border border-dashed border-zinc-850 rounded-2xl font-mono text-zinc-500 text-xs">
                                <span>No case study entries registered yet. Post your first study.</span>
                              </div>
                            ) : (
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {projectsList.map((project) => (
                                  <div
                                    key={project.id}
                                    onClick={() => startEditProject(project)}
                                    className="p-5 bg-zinc-950 hover:bg-zinc-950/80 border border-zinc-900 hover:border-zinc-850 rounded-2xl flex flex-col justify-between transition-all cursor-pointer relative group text-left"
                                  >
                                    <div>
                                      <div className="flex justify-between items-start mb-2">
                                        <span className="px-2 py-0.5 text-[8px] font-mono bg-zinc-900 border border-zinc-800 text-cyan-400 font-extrabold rounded uppercase tracking-wide">
                                          {project.category}
                                        </span>
                                        <button
                                          type="button"
                                          onClick={(e) => removeProjectItem(project.id, e)}
                                          className="p-1 text-zinc-550 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                                        >
                                          <Trash2 className="w-4 h-4" />
                                        </button>
                                      </div>

                                      <h5 className="font-extrabold text-white text-sm tracking-tight leading-snug line-clamp-1">
                                        {project.title}
                                      </h5>
                                      <p className="text-[10px] text-zinc-500 font-mono mt-1">
                                        {project.organization} • Sort: {project.order}
                                      </p>

                                      {(project.imageUrl || project.videoUrl) && (
                                        <div className="mt-3 flex items-center gap-2">
                                          {project.imageUrl && (
                                            <span className="px-1.5 py-0.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[8px] font-mono rounded">
                                              🖼 Image
                                            </span>
                                          )}
                                          {project.videoUrl && (
                                            <span className="px-1.5 py-0.5 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[8px] font-mono rounded">
                                              📹 Video
                                            </span>
                                          )}
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    )}

                    {/* -----------------------------------------------------------------
                        TAB 1: WORK EXPERIENCE TIMELINE (CRUD)
                        ----------------------------------------------------------------- */}
                    {activeTab === 'experience' && (
                      <div className="space-y-6 text-left">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-900 pb-4">
                          <div>
                            <h3 className="text-xl font-bold text-white">Manage Career History</h3>
                            <p className="text-xs text-zinc-500">Add, edit, or adjust professional milestones in the timeline.</p>
                          </div>
                          
                          {!selectedExp && (
                            <button
                              onClick={startNewExperience}
                              className="flex items-center space-x-1.5 bg-emerald-500 hover:bg-emerald-600 text-black px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer"
                            >
                              <Plus className="w-4 h-4" />
                              <span>Add New Position</span>
                            </button>
                          )}
                        </div>

                        {/* Experience Form Mode overlay */}
                        {selectedExp ? (
                          <form onSubmit={saveExperienceForm} className="space-y-5 bg-zinc-900/10 border border-zinc-850 p-6 rounded-2xl">
                            <h4 className="font-bold text-white text-base">
                              {selectedExp.id ? 'Edit Experience Profile' : 'New Experience Profile'}
                            </h4>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                              <div className="flex flex-col space-y-1">
                                <label className="text-[11px] font-mono text-zinc-400 uppercase">Role / Position Title</label>
                                <input 
                                  type="text" 
                                  value={expForm.role}
                                  onChange={(e) => setExpForm({ ...expForm, role: e.target.value })}
                                  className="bg-zinc-900 border border-zinc-800 rounded-lg p-2.5 text-white"
                                  placeholder="e.g. Sales Officer / Area Audits Manager"
                                  required
                                />
                              </div>

                              <div className="flex flex-col space-y-1">
                                <label className="text-[11px] font-mono text-zinc-400 uppercase">Organization / Company Handle</label>
                                <input 
                                  type="text"
                                  value={expForm.company}
                                  onChange={(e) => setExpForm({ ...expForm, company: e.target.value })}
                                  className="bg-zinc-900 border border-zinc-800 rounded-lg p-2.5 text-white"
                                  placeholder="e.g. Galib's Laptop / FMCG Distributor"
                                  required
                                />
                              </div>

                              <div className="flex flex-col space-y-1">
                                <label className="text-[11px] font-mono text-zinc-400 uppercase">Location</label>
                                <input 
                                  type="text"
                                  value={expForm.location}
                                  onChange={(e) => setExpForm({ ...expForm, location: e.target.value })}
                                  className="bg-zinc-900 border border-zinc-800 rounded-lg p-2.5 text-white"
                                  placeholder="e.g. Dhaka, Bangladesh"
                                />
                              </div>

                              <div className="flex flex-col space-y-1">
                                <label className="text-[11px] font-mono text-zinc-400 uppercase">In-service Period</label>
                                <input 
                                  type="text"
                                  value={expForm.period}
                                  onChange={(e) => setExpForm({ ...expForm, period: e.target.value })}
                                  className="bg-zinc-900 border border-zinc-800 rounded-lg p-2.5 text-white"
                                  placeholder="e.g. June 2024 - Present"
                                  required
                                />
                              </div>

                              <div className="flex flex-col space-y-1">
                                <label className="text-[11px] font-mono text-zinc-400 uppercase">Timeline Sequence Sort Order (lower builds first)</label>
                                <input 
                                  type="number"
                                  value={expForm.order}
                                  onChange={(e) => setExpForm({ ...expForm, order: Number(e.target.value) })}
                                  className="bg-zinc-900 border border-zinc-800 rounded-lg p-2.5 text-white"
                                  placeholder="1"
                                />
                              </div>
                            </div>

                            {/* Raw details string lines */}
                            <div className="flex flex-col space-y-1 text-xs">
                              <label className="text-[11px] font-mono text-zinc-400 uppercase">Operational Responsibilities (one bullet line per text line)</label>
                              <textarea
                                value={expForm.descriptionRaw}
                                onChange={(e) => setExpForm({ ...expForm, descriptionRaw: e.target.value })}
                                rows={4}
                                className="bg-zinc-900 border border-zinc-800 rounded-lg p-2.5 text-white"
                                placeholder="Coordinated physical secondary routing checks of old-town Dhaka wholesalers."
                                required
                              />
                            </div>

                            <div className="flex flex-col space-y-1 text-xs">
                              <label className="text-[11px] font-mono text-zinc-400 uppercase">Success Metrics Achievements (one success metrics per line)</label>
                              <textarea
                                value={expForm.achievementsRaw}
                                onChange={(e) => setExpForm({ ...expForm, achievementsRaw: e.target.value })}
                                rows={4}
                                className="bg-zinc-900 border border-zinc-800 rounded-lg p-2.5 text-white"
                                placeholder="Increased cash collections rates by 12% via ledger audit balances checks."
                              />
                            </div>

                            <div className="flex justify-end space-x-3 pt-2">
                              <button
                                type="button"
                                onClick={() => setSelectedExp(null)}
                                className="px-5 py-2 rounded-xl text-xs font-semibold bg-zinc-900 border border-zinc-800 text-zinc-400 hover:bg-zinc-850"
                              >
                                Cancel
                              </button>
                              <button
                                type="submit"
                                className="px-5 py-2 rounded-xl text-xs font-semibold bg-emerald-500 hover:bg-emerald-600 text-black"
                              >
                                {saveStatus.experience === 'saving' ? 'Saving milestones...' : 'Commit Position Data'}
                              </button>
                            </div>
                          </form>
                        ) : (
                          <div className="grid grid-cols-1 gap-4">
                            {experiences.map((exp) => (
                              <div key={exp.id} className="p-5 bg-zinc-950 border border-zinc-900 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <div className="text-left space-y-1">
                                  <span className="text-[9px] font-mono text-zinc-550 block">SORT ORDER // 0{exp.order}</span>
                                  <h4 className="text-white font-bold text-base leading-tight">{exp.role}</h4>
                                  <div className="flex items-center space-x-2 text-xs text-zinc-400 font-mono">
                                    <span className="font-bold text-zinc-300">{exp.company}</span>
                                    <span>•</span>
                                    <span>{exp.period}</span>
                                  </div>
                                </div>

                                <div className="flex items-center space-x-2 self-start sm:self-center shrink-0">
                                  <button
                                    onClick={() => startEditExperience(exp)}
                                    className="p-2 hover:bg-zinc-950 text-zinc-400 hover:text-white rounded-lg border border-zinc-850 w-8 h-8 flex items-center justify-center shrink-0"
                                    title="Edit Career entry"
                                  >
                                    <Edit className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    onClick={() => removeExperience(exp.id)}
                                    className="p-2 hover:bg-red-950/20 text-zinc-500 hover:text-red-400 rounded-lg border border-zinc-850 w-8 h-8 flex items-center justify-center shrink-0"
                                    title="Remove Career entry"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* -----------------------------------------------------------------
                        TAB 2: SKILLS PROFICIENCY MATRIX (CRUD LISTS)
                        ----------------------------------------------------------------- */}
                    {activeTab === 'skills' && (
                      <div className="space-y-6 text-left">
                        <div className="border-b border-zinc-900 pb-4">
                          <h3 className="text-xl font-bold text-white">Skill Matrix Levels Configuration</h3>
                          <p className="text-xs text-zinc-500">Edit verified capabilities and names inside skill groups.</p>
                        </div>

                        {selectedCat ? (
                          // Edit Skill group
                          <div className="bg-zinc-900/10 border border-zinc-850 p-6 rounded-2xl space-y-5">
                            <div className="flex justify-between items-center border-b border-zinc-900 pb-2.5">
                              <h4 className="font-bold text-white text-base">Modify Skill Domain Category: {selectedCat.name}</h4>
                              <button onClick={() => setSelectedCat(null)} className="p-1 border border-zinc-800 rounded-lg font-mono text-[9px] text-zinc-400 cursor-pointer">CLOSE PANEL</button>
                            </div>

                            {/* Current list of items */}
                            <div className="space-y-3">
                              <span className="text-[10px] font-mono tracking-widest text-zinc-500 font-bold block">Current Skills List</span>
                              {(selectedCat.skills || []).length === 0 ? (
                                <p className="text-xs text-zinc-500 italic">No skills registered here yet. Add using standard generator bottom below.</p>
                              ) : (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-h-[160px] overflow-y-auto pr-1">
                                  {(selectedCat.skills || []).map((it, idx) => (
                                    <div key={idx} className="bg-zinc-950 p-3 rounded-xl border border-zinc-900 flex justify-between items-center">
                                      <div className="text-left font-sans">
                                        <span className="text-xs text-white font-bold block">{it.name}</span>
                                        <span className="text-[10px] text-emerald-400 font-mono">Proficiency level: {it.proficiency}%</span>
                                      </div>
                                      <button 
                                        onClick={() => handleRemoveSkillFromLoadedCat(idx)}
                                        className="text-zinc-600 hover:text-red-400 p-1 bg-zinc-900/40 rounded"
                                        title="Remove Skill item"
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>

                            {/* Item inline Addition Panel */}
                            <div className="bg-zinc-950 p-4 border border-zinc-900 rounded-2xl space-y-4">
                              <span className="text-[10px] font-mono text-emerald-450 uppercase tracking-wider font-bold block">Integrate skill parameters item</span>
                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs items-end">
                                <div className="flex flex-col space-y-1">
                                  <label className="text-[9.5px] font-mono text-zinc-400">Skill Name (e.g. Ledger Accounting)</label>
                                  <input 
                                    type="text" 
                                    value={newSkillForm.name}
                                    onChange={(e) => setNewSkillForm({ ...newSkillForm, name: e.target.value })}
                                    className="bg-zinc-900 border border-zinc-800 rounded-lg p-2 text-white"
                                    placeholder="TallyPrime Ledger audits"
                                  />
                                </div>
                                <div className="flex flex-col space-y-1">
                                  <label className="text-[9.5px] font-mono text-zinc-400">Proficiency Level % (value: {newSkillForm.proficiency}%)</label>
                                  <input 
                                    type="range" 
                                    min="40" 
                                    max="100" 
                                    value={newSkillForm.proficiency}
                                    onChange={(e) => setNewSkillForm({ ...newSkillForm, proficiency: Number(e.target.value) })}
                                    className="bg-zinc-900 border border-zinc-800 rounded-lg p-1.5 text-white h-9 cursor-pointer accent-emerald-500"
                                  />
                                </div>
                                <button
                                  type="button"
                                  onClick={handleAddNewSkillToLoadedCat}
                                  className="bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-emerald-400 py-2 px-3 rounded-lg font-bold text-xs shrink-0 self-end text-center h-9 uppercase tracking-wider"
                                >
                                  Add Skill Row
                                </button>
                              </div>
                            </div>

                            {/* Actions block */}
                            <div className="flex justify-end space-x-3 pt-4 border-t border-zinc-900">
                              <button 
                                onClick={() => setSelectedCat(null)}
                                className="px-5 py-2.5 text-xs font-bold text-zinc-400 bg-zinc-950 border border-zinc-850 rounded-xl hover:text-white"
                              >
                                Close Without Saving
                              </button>
                              <button 
                                onClick={saveEditedCategoryData}
                                className="px-5 py-2.5 text-xs font-bold text-black bg-emerald-500 hover:bg-emerald-600 rounded-xl flex items-center space-x-1"
                              >
                                <Save className="w-4 h-4" />
                                <span>{saveStatus.skills === 'saving' ? 'Writing...' : 'Update Group Skills'}</span>
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {skillsCategories.map((cat) => (
                              <div 
                                key={cat.id} 
                                onClick={() => startEditCategory(cat)}
                                className="p-5 bg-zinc-950 hover:bg-[#111111] border border-zinc-900 hover:border-zinc-800 rounded-2xl flex justify-between items-center transition-all cursor-pointer group text-left"
                              >
                                <div className="space-y-1">
                                  <span className="text-[9.5px] font-mono text-zinc-550 block uppercase tracking-wider">SKILLS MATRIX GROUP</span>
                                  <h4 className="text-white font-bold text-base leading-tight font-sans">{cat.name}</h4>
                                  <span className="text-xs text-zinc-400 font-mono">{(cat.skills || []).length} skills items featured inside</span>
                                </div>
                                <span className="text-xs text-emerald-400 opacity-0 group-hover:opacity-100 transition-opacity font-bold font-mono tracking-wider mr-1 uppercase">CONFIGURE &gt;</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {/* -----------------------------------------------------------------
                        TAB 3: RESUME / CV DIRECT DOCUMENT CONFIGURATION 
                        ----------------------------------------------------------------- */}
                    {activeTab === 'resume' && (
                      <div className="space-y-6 text-left">
                        <div className="border-b border-zinc-900 pb-4">
                          <h3 className="text-xl font-bold text-white">Resume Document Configuration</h3>
                          <p className="text-xs text-zinc-500">Provide an external link to Google Drive folders, or upload a premium PDF stream to allow offline local document viewing.</p>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start text-left">
                          
                          {/* Left: Input Text Direct Link URL field */}
                          <div className="bg-zinc-950 border border-[#1A1A1A] p-6 rounded-2xl space-y-4">
                            <span className="text-[10px] font-mono font-bold text-zinc-500 uppercase block">Host External Links (e.g. Dropbox/Drive)</span>
                            
                            <form onSubmit={saveResumeRemoteUrl} className="space-y-4 font-sans text-xs">
                              <div className="flex flex-col space-y-1">
                                <label className="text-[10.5px] font-mono text-zinc-400 block pb-1">Host Document Link</label>
                                <input
                                  type="url"
                                  value={resumeConfig.pdfUrl}
                                  onChange={(e) => setResumeConfig({ ...resumeConfig, pdfUrl: e.target.value })}
                                  className="bg-zinc-900 border border-zinc-800 rounded-lg p-2.5 text-xs text-white"
                                  placeholder="e.g. https://drive.google.com/..."
                                  required
                                />
                              </div>
                              <div className="flex items-center justify-between text-[11px] font-mono text-zinc-550 pt-2 border-t border-zinc-900">
                                <span>Sync modified: {resumeConfig.lastUpdated ? new Date(resumeConfig.lastUpdated).toLocaleDateString() : 'N/A'}</span>
                                <button
                                  type="submit"
                                  className="bg-emerald-500 hover:bg-emerald-600 text-black font-bold px-4 py-2 rounded-lg text-xs cursor-pointer"
                                >
                                  {saveStatus.resume === 'saving' ? 'Syncing...' : 'Update Host Link'}
                                </button>
                              </div>
                            </form>
                          </div>

                          {/* Right: Base64 streams file selector upload */}
                          <div className="bg-zinc-950 border border-[#1A1A1A] p-6 rounded-2xl text-center space-y-4 text-left">
                            <span className="text-[10px] font-mono font-bold text-zinc-500 uppercase block text-left">Upload PDF stream (Direct local replacement)</span>
                            
                            <div className="border border-dashed border-zinc-800 rounded-2xl p-6 hover:border-emerald-500/40 hover:bg-[#111111]/30 transition-all cursor-pointer relative group">
                              <input
                                type="file"
                                accept="application/pdf"
                                onChange={handlePdfFileUpload}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                              />
                              <UploadCloud className="w-10 h-10 text-emerald-400 mx-auto group-hover:scale-105 transition-transform" />
                              <div className="text-xs text-zinc-400 mt-3 font-sans text-center">
                                <span className="font-bold text-white block mb-0.5">Click or drag &amp; drop PDF</span>
                                Limits: up to 2MB. Stored directly inside the portfolio database.
                              </div>
                            </div>

                            {resumeConfig.pdfBase64 ? (
                              <div className="flex items-center space-x-2 bg-emerald-500/5 border border-emerald-500/10 p-3 rounded-lg w-fit mx-auto">
                                <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                                <span className="text-[10px] font-mono text-emerald-400 font-bold block">
                                  Base64 document active ({Math.round(resumeConfig.pdfBase64.length / 1024)} KB)
                                </span>
                              </div>
                            ) : (
                              <p className="text-[10px] font-mono text-zinc-500 text-center">No base64 file uploaded yet (defaults to External Link URL above).</p>
                            )}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* -----------------------------------------------------------------
                        TAB 4: INBOUND LEADS MESSAGES VISUAL TABLE
                        ----------------------------------------------------------------- */}
                    {activeTab === 'leads' && (
                      <div className="space-y-6 text-left">
                        <div className="border-b border-zinc-900 pb-4">
                          <h3 className="text-xl font-bold text-white">Visitor Leads</h3>
                          <p className="text-xs text-zinc-500">View and respond to inquiries posted through the portfolio contact form.</p>
                        </div>

                        {/* Google Sheets Integration Control Center */}
                        <div className="bg-zinc-950 border border-zinc-905 rounded-3xl p-6 space-y-6">
                          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b border-zinc-900">
                            <div>
                              <div className="flex items-center gap-2">
                                <Building className="w-4 h-4 text-emerald-400" />
                                <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Google Sheet Automation Port</h4>
                              </div>
                              <p className="text-[11px] text-zinc-400 mt-1">
                                Automatically pipe visitor Name, Country, Email, and Message into your Google Sheet.
                              </p>
                            </div>
                            <span className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider border shrink-0 ${
                              sheetsConfig.enabled && sheetsConfig.scriptUrl
                                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                                : 'bg-amber-500/10 text-amber-500 border-amber-500/10'
                            }`}>
                              {sheetsConfig.enabled && sheetsConfig.scriptUrl ? '● Connected & Active' : '○ Standby Mode'}
                            </span>
                          </div>

                          <form onSubmit={handleSaveSheetsConfig} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div className="space-y-1.5">
                                <label className="text-[9.5px] font-mono font-bold text-zinc-400 uppercase tracking-widest block">
                                  Google Apps Script Web App URL
                                </label>
                                <input
                                  type="url"
                                  required={sheetsConfig.enabled}
                                  value={sheetsConfig.scriptUrl}
                                  onChange={(e) => setSheetsConfig({ ...sheetsConfig, scriptUrl: e.target.value })}
                                  placeholder="https://script.google.com/macros/s/.../exec"
                                  className="w-full bg-zinc-900/60 border border-zinc-850 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500/40"
                                />
                              </div>

                              <div className="space-y-1.5">
                                <label className="text-[9.5px] font-mono font-bold text-zinc-400 uppercase tracking-widest block">
                                  Destination Google Sheet URL
                                </label>
                                <input
                                  type="url"
                                  value={sheetsConfig.sheetUrl}
                                  onChange={(e) => setSheetsConfig({ ...sheetsConfig, sheetUrl: e.target.value })}
                                  placeholder="https://docs.google.com/spreadsheets/d/..."
                                  className="w-full bg-zinc-900/60 border border-zinc-850 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500/40"
                                />
                              </div>
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                              <label className="flex items-center gap-2 cursor-pointer group">
                                <input
                                  type="checkbox"
                                  checked={sheetsConfig.enabled}
                                  onChange={(e) => setSheetsConfig({ ...sheetsConfig, enabled: e.target.checked })}
                                  className="rounded border-zinc-850 bg-zinc-900 text-emerald-500 focus:ring-transparent h-4 w-4"
                                />
                                <span className="text-xs text-zinc-400 group-hover:text-zinc-200 transition-colors">
                                  Enable real-time synchronization on visitor form submit
                                </span>
                              </label>

                              <div className="flex items-center gap-2.5">
                                <button
                                  type="button"
                                  onClick={() => setShowScriptCode(!showScriptCode)}
                                  className="px-4 py-2 rounded-xl text-[11px] font-mono font-semibold hover:bg-zinc-900 border border-zinc-850/60 text-zinc-400 hover:text-white cursor-pointer"
                                >
                                  {showScriptCode ? "Hide deployment code" : "Show deployment code"}
                                </button>

                                <button
                                  type="submit"
                                  disabled={isSheetsSaving}
                                  className="px-5 py-2 rounded-xl text-[11px] font-bold bg-emerald-500 text-zinc-950 hover:bg-emerald-400 hover:shadow-lg active:translate-y-0.5 transition-all cursor-pointer"
                                >
                                  {isSheetsSaving ? "Applying..." : "Apply Config"}
                                </button>
                              </div>
                            </div>
                          </form>

                          {/* Quick indicators */}
                          {sheetsSaveSuccess && (
                            <div className="p-3 bg-emerald-500/10 border border-emerald-500/10 rounded-xl text-xs font-mono text-emerald-400 text-center">
                              Google Sheet integration configuration saved securely to backend database singleton.
                            </div>
                          )}
                          {sheetsError && (
                            <div className="p-3 bg-rose-500/10 border border-rose-500/15 rounded-xl text-xs font-mono text-rose-450 text-center">
                              {sheetsError}
                            </div>
                          )}

                          {/* Show Apps Script Guide (Clipped) */}
                          <AnimatePresence>
                            {showScriptCode && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="overflow-hidden border-t border-zinc-900 pt-5 space-y-4 font-sans"
                              >
                                <div className="p-4 bg-[#111111] rounded-2xl border border-zinc-900 space-y-3">
                                  <h5 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                                    Deployment Manual (30 Sec Web Setup)
                                  </h5>
                                  <ol className="list-decimal list-inside text-[11px] text-zinc-400 space-y-2 leading-relaxed">
                                    <li>Open your Spreadsheet: <a href={sheetsConfig.sheetUrl} target="_blank" rel="noopener noreferrer" className="text-emerald-400 hover:underline">{sheetsConfig.sheetUrl}</a></li>
                                    <li>Click <span className="font-bold text-white font-mono text-[10px] bg-zinc-900 px-1 py-0.5 rounded">Extensions &gt; Apps Script</span> in the sheet menu.</li>
                                    <li>Erase all placeholder scripts and paste the code below.</li>
                                    <li>Click the <span className="font-bold text-white font-mono text-[10px] bg-zinc-900 px-1.5 py-0.5 rounded">Save (Disk Icon)</span>.</li>
                                    <li>Click <span className="font-bold text-white font-mono text-[10px] bg-zinc-900 px-1.5 py-0.5 rounded">Deploy</span> (top right blue button) &gt; <span className="font-bold text-white">New deployment</span>.</li>
                                    <li>Pick setting <span className="text-white font-bold">Type: Web App</span>. Set description: <span className="text-zinc-300">"Portfolio Sync Integration"</span>.</li>
                                    <li>Configure <span className="text-white font-bold">Execute as: Me (robiulhossain460@gmail.com)</span>.</li>
                                    <li>Configure <span className="text-white font-bold">Who has access: Anyone</span>.</li>
                                    <li>Deploy, and hit "Authorize Access", then copy the <span className="text-emerald-400 font-bold">Web App URL</span> and paste it above!</li>
                                  </ol>
                                </div>

                                <div className="space-y-1.5 text-left">
                                  <div className="flex justify-between items-center bg-zinc-900 rounded-t-xl px-4 py-2 border-b border-zinc-850">
                                    <span className="text-[10px] font-mono text-zinc-400">Microservice.js</span>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        navigator.clipboard.writeText(`function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    var data = JSON.parse(e.postData.contents);
    
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Name", "Country", "Email", "Message Content", "Timestamp"]);
      var range = sheet.getRange(1, 1, 1, 5);
      range.setFontWeight("bold");
      range.setBackground("#020617");
      range.setFontColor("#f8fafc");
      sheet.setRowHeight(1, 30);
    }
    
    sheet.appendRow([
      data.name,
      data.country || "Unknown",
      data.email,
      data.message,
      new Date().toLocaleString('en-US', { timeZone: 'UTC' }) + ' (UTC)'
    ]);
    
    sheet.autoResizeColumns(1, 5);
    
    return ContentService.createTextOutput(JSON.stringify({ 
      success: true, 
      message: "Row appended successfully!" 
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ 
      success: false, 
      error: error.toString() 
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doOptions(e) {
  return ContentService.createTextOutput("")
    .setMimeType(ContentService.MimeType.TEXT);
}`);
                                        showSuccessToast("Apps Script code copied successfully to clipboard!");
                                      }}
                                      className="text-[10px] font-mono text-emerald-400 hover:text-emerald-300 font-semibold cursor-pointer"
                                    >
                                      [Copy script code]
                                    </button>
                                  </div>
                                  <pre className="bg-[#0b0c10] p-4 rounded-b-xl border border-zinc-850 text-[10px] font-mono text-zinc-300 overflow-x-auto leading-relaxed max-h-60">
{`function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    var data = JSON.parse(e.postData.contents);
    
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Name", "Country", "Email", "Message Content", "Timestamp"]);
      var range = sheet.getRange(1, 1, 1, 5);
      range.setFontWeight("bold");
      range.setBackground("#020617");
      range.setFontColor("#f8fafc");
      sheet.setRowHeight(1, 30);
    }
    
    sheet.appendRow([
      data.name,
      data.country || "Unknown",
      data.email,
      data.message,
      new Date().toLocaleString('en-US', { timeZone: 'UTC' }) + ' (UTC)'
    ]);
    
    sheet.autoResizeColumns(1, 5);
    
    return ContentService.createTextOutput(JSON.stringify({ 
      success: true, 
      message: "Row appended successfully!" 
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ 
      success: false, 
      error: error.toString() 
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doOptions(e) {
  return ContentService.createTextOutput("")
    .setMimeType(ContentService.MimeType.TEXT);
}`}
                                  </pre>
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>

                          <div className="flex justify-between items-center pt-2 border-t border-zinc-900 text-left">
                            <div>
                              <span className="text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest block">Retroactive Processing</span>
                              <p className="text-[10px] text-zinc-450">Bulk sync all lead records currently sitting in your database directly into the spreadsheet.</p>
                            </div>
                            <button
                              type="button"
                              disabled={isSyncingPastLeads || !sheetsConfig.scriptUrl}
                              onClick={handleRetroactiveSync}
                              className={`px-4 py-2 rounded-xl text-[11px] font-bold font-mono transition-all flex items-center gap-1.5 shrink-0 cursor-pointer ${
                                isSyncingPastLeads || !sheetsConfig.scriptUrl
                                  ? 'bg-zinc-900 border border-zinc-850 text-zinc-650 cursor-not-allowed'
                                  : 'bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 hover:bg-emerald-500/20 active:translate-y-0.5'
                              }`}
                            >
                              <span>Instant Sync Retroactive Leads</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          {syncStatusMsg && (
                            <div className="p-3 bg-zinc-900 border border-zinc-850/60 rounded-xl text-xs font-mono text-cyan-400 text-center animate-pulse">
                              {syncStatusMsg}
                            </div>
                          )}
                        </div>

                        {leads.length === 0 ? (
                          <div className="h-44 flex flex-col items-center justify-center text-zinc-550 border border-zinc-850/60 rounded-2xl py-10 font-mono text-xs">
                            <Mail className="w-6 h-6 text-zinc-500 mb-2" />
                            <span>No contacts logs generated as of this time.</span>
                          </div>
                        ) : (
                          <div className="space-y-4">
                            {leads.map((lead) => (
                              <div 
                                key={lead.id} 
                                className={`p-5 rounded-2xl border transition-all text-left space-y-4 relative overflow-hidden bg-zinc-950 ${
                                  lead.isRead 
                                    ? 'border-zinc-900' 
                                    : 'border-emerald-500/20 shadow-md shadow-emerald-500/2'
                                }`}
                              >
                                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                                  <div className="text-left space-y-1">
                                    <div className="flex items-center space-x-2.5 flex-wrap gap-y-1">
                                      <h5 className="font-bold text-white text-base leading-tight">{lead.subject}</h5>
                                      {!lead.isRead && (
                                        <span className="text-[9px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/25 shrink-0">
                                          NEW LEAD
                                        </span>
                                      )}
                                    </div>
                                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-400 font-mono">
                                      <span className="font-semibold text-zinc-200">{lead.name}</span>
                                      <span className="text-zinc-650">•</span>
                                      <a href={`mailto:${lead.email}`} className="hover:text-emerald-400 tracking-normal hover:underline">{lead.email}</a>
                                      <span className="text-zinc-650">•</span>
                                      <span className="flex items-center gap-1">
                                        <Calendar className="w-3 animate-pulse" />
                                        <span>{new Date(lead.createdAt).toLocaleString()}</span>
                                      </span>
                                      {lead.country && (
                                        <>
                                          <span className="text-zinc-650">•</span>
                                          <span className="text-emerald-400 font-semibold">{lead.country}</span>
                                        </>
                                      )}
                                    </div>
                                  </div>

                                  <div className="flex items-center space-x-2 mt-2 sm:mt-0">
                                    <button
                                      onClick={() => handleToggleLeadRead(lead.id, lead.isRead)}
                                      className="p-2 hover:bg-zinc-900 text-zinc-400 hover:text-white rounded-lg border border-zinc-850 w-8 h-8 flex items-center justify-center shrink-0 cursor-pointer"
                                      title={lead.isRead ? "Mark as Unread" : "Mark as Read"}
                                    >
                                      {lead.isRead ? <Mail className="w-3.5 h-3.5 text-zinc-550" /> : <MailOpen className="w-3.5 h-3.5 text-emerald-400" />}
                                    </button>
                                    <button
                                      onClick={() => handleDeleteLead(lead.id)}
                                      className="p-2 hover:bg-red-950/20 text-zinc-500 hover:text-red-400 rounded-lg border border-zinc-850 w-8 h-8 flex items-center justify-center shrink-0 cursor-pointer"
                                      title="Delete Inbound Message Log"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </div>

                                <p className="text-zinc-300 text-xs leading-relaxed bg-[#111111] p-4 rounded-xl border border-zinc-850/60 whitespace-pre-wrap font-sans">
                                  {lead.message}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </>
                )}
              </div>
            </>
          )}

        </div>
      </motion.div>

      {/* Success Toast */}
      <AnimatePresence>
        {successMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] bg-emerald-500 text-black px-6 py-3.5 rounded-2xl shadow-xl shadow-emerald-500/10 flex items-center gap-3 border border-emerald-400 font-sans text-sm font-semibold max-w-md w-max"
          >
            <span className="p-1 bg-black/10 rounded-full">
              <CheckCircle className="w-4 h-4 text-black" />
            </span>
            <span>{successMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Error Toast */}
      <AnimatePresence>
        {errorMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] bg-zinc-900 text-red-400 px-6 py-3.5 rounded-2xl shadow-xl shadow-black/40 flex items-center gap-3 border border-red-500/30 font-sans text-sm font-medium max-w-md w-max"
          >
            <AlertTriangle className="w-5 h-5 text-red-500 shrink-0" />
            <span>{errorMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Custom Dialog for Confirmations */}
      <AnimatePresence>
        {deleteConfirmation && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.75 }}
              exit={{ opacity: 0 }}
              onClick={() => setDeleteConfirmation(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative bg-zinc-950 border border-zinc-800 w-full max-w-sm rounded-2xl p-6 shadow-2xl overflow-hidden font-sans space-y-5"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-red-500/20" />
              
              <div className="flex gap-3 text-left">
                <div className="p-2.5 bg-red-500/10 rounded-xl border border-red-500/20 text-red-400 shrink-0 self-start">
                  <Trash2 className="w-5 h-5" />
                </div>
                <div className="space-y-1 mt-0.5">
                  <h4 className="text-sm font-bold text-white tracking-wide">
                    {deleteConfirmation.title}
                  </h4>
                  <p className="text-xs text-zinc-400 leading-relaxed font-normal">
                    {deleteConfirmation.description}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center justify-end gap-2.5 font-sans">
                <button
                  onClick={() => setDeleteConfirmation(null)}
                  className="px-3.5 py-1.5 bg-zinc-900 border border-zinc-800 rounded-xl text-zinc-300 hover:text-white text-xs font-semibold tracking-wide transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={async () => {
                    const action = deleteConfirmation.onConfirm;
                    setDeleteConfirmation(null);
                    await action();
                  }}
                  className="px-3.5 py-1.5 bg-red-500 hover:bg-red-600 text-white rounded-xl text-xs font-bold tracking-wide shadow-lg shadow-red-500/10 hover:shadow-red-500/20 transition-all cursor-pointer"
                >
                  Confirm Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
