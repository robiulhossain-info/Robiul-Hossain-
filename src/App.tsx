import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import InteractiveResumeModal from './components/InteractiveResumeModal';
import Experience from './components/Experience';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Tools from './components/Tools';
import About from './components/About';
import Contact from './components/Contact';
import AdminPanel from './components/AdminPanel';
import { 
  getExperiencesList, 
  getSkillCategoriesList, 
  getResumeConfig,
  getBlogsList,
  getBooksList,
  getSectionsConfigList,
  ResumeConfig 
} from './firebase/db';
import { JobExperience, SkillCategory, BlogPost, BookItem, SectionConfig } from './types';
import { Shield, Sparkles, Mail, Linkedin, Smartphone, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [experiences, setExperiences] = useState<JobExperience[]>([]);
  const [skillsCategories, setSkillsCategories] = useState<SkillCategory[]>([]);
  const [resumeConfig, setResumeConfig] = useState<ResumeConfig>({ pdfUrl: '', pdfBase64: '', lastUpdated: '' });
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [books, setBooks] = useState<BookItem[]>([]);
  const [sectionsConfig, setSectionsConfig] = useState<SectionConfig[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeSection, setActiveSection] = useState('#home');

  // Load datasets initially
  const loadPortfolioData = async () => {
    try {
      const [exps, cats, resConfig, blogsData, booksData, sectionsData] = await Promise.all([
        getExperiencesList(),
        getSkillCategoriesList(),
        getResumeConfig(),
        getBlogsList(),
        getBooksList(),
        getSectionsConfigList()
      ]);
      setExperiences(exps);
      setSkillsCategories(cats);
      setResumeConfig(resConfig);
      setBlogs(blogsData);
      setBooks(booksData);
      setSectionsConfig(sectionsData);
    } catch (e) {
      console.error("Failed to load initial portfolio database states.", e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadPortfolioData();
  }, []);

  useEffect(() => {
    loadPortfolioData();
  }, []);

  // Exploration actions
  const handleExploreClick = () => {
    setActiveSection('#experience');
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="bg-[#020617] text-slate-100 min-h-screen flex flex-col selection:bg-cyan-500/20 selection:text-cyan-400 font-sans">
      <Navbar 
        onOpenAdmin={() => setIsAdminOpen(true)} 
        isAdminActive={isAdminOpen} 
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {isLoading ? (
        <div className="flex-1 min-h-screen flex flex-col items-center justify-center space-y-4 bg-[#020617]">
          <div className="w-10 h-10 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-xs font-mono text-slate-400 tracking-wider">Compiling Portfolio Elements...</span>
        </div>
      ) : (
        <div className="flex-1 flex flex-col animate-fadeIn">
          {/* Main Portfolio Sections */}
          <main className="flex-1 relative">
            <div className="flex flex-col">
              <AnimatePresence mode="wait">
                {activeSection === '#home' && (
                  <motion.div
                    key="home"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Hero 
                      resumeConfig={resumeConfig} 
                      onExploreClick={handleExploreClick} 
                      onNavigate={(section) => {
                        setActiveSection(section);
                        window.scrollTo({ top: 0, behavior: 'instant' });
                      }}
                      onInteractiveCVClick={() => setIsResumeModalOpen(true)}
                      config={sectionsConfig.find(s => s.id === 'home')}
                    />
                  </motion.div>
                )}

                {activeSection === '#experience' && (
                  <motion.div
                    key="experience"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="pt-16"
                  >
                    <Experience experiences={experiences} />
                  </motion.div>
                )}

                {activeSection === '#education' && (
                  <motion.div
                    key="education"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="pt-16"
                  >
                    <Education />
                  </motion.div>
                )}

                {activeSection === '#skills' && (
                  <motion.div
                    key="skills"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="pt-16"
                  >
                    <Skills categories={skillsCategories} />
                  </motion.div>
                )}

                {activeSection === '#projects' && (
                  <motion.div
                    key="projects"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="pt-16"
                  >
                    <Projects />
                  </motion.div>
                )}

                {activeSection === '#tools' && (
                  <motion.div
                    key="tools"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="pt-16"
                  >
                    <Tools />
                  </motion.div>
                )}

                {activeSection === '#about' && (
                  <motion.div
                    key="about"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="pt-16"
                  >
                    <About config={sectionsConfig.find(s => s.id === 'about')} />
                  </motion.div>
                )}


                {activeSection === '#contact' && (
                  <motion.div
                    key="contact"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="pt-16"
                  >
                    <Contact />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </main>

          {/* Core Institutional Footer */}
          <footer className="bg-[#011425]/50 border-t border-slate-900/60 py-12 shrink-0">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                
                {/* Visual Label */}
                <div className="text-center md:text-left space-y-1">
                  <h5 className="text-base font-bold text-white tracking-tight">Robiul Hossain</h5>
                  <p className="text-xs font-mono text-slate-500">
                    Results-driven FMCG Sales Professional &amp; Growth Manager
                  </p>
                </div>

                {/* Micro Action Grid */}
                <div className="flex space-x-4">
                  <a 
                    href="https://www.linkedin.com/in/robiulhossain-info" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-3 bg-slate-950 border border-slate-900 rounded-xl text-slate-400 hover:text-cyan-400 hover:border-cyan-500/20 transition-all shadow-md"
                    title="LinkedIn Portfolio Link"
                    id="footer-linkedin-link"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a 
                    href="mailto:robiulhossain.contact@gmail.com" 
                    className="p-3 bg-slate-950 border border-slate-900 rounded-xl text-slate-400 hover:text-cyan-400 hover:border-cyan-500/20 transition-all shadow-md"
                    title="Copy Email Address"
                    id="footer-email-link"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                  <a 
                    href="tel:01638-335832" 
                    className="p-3 bg-slate-950 border border-slate-900 rounded-xl text-slate-400 hover:text-cyan-400 hover:border-cyan-500/20 transition-all shadow-md"
                    title="Dial Direct Operations Phone"
                    id="footer-phone-link"
                  >
                    <Smartphone className="w-4 h-4" />
                  </a>
                </div>

                {/* Technical rights declaration */}
                <div className="text-center md:text-right space-y-1 text-xs font-mono text-slate-500">
                  <p>© 2026 Robiul Hossain. All rights reserved.</p>
                  <p className="text-[10px] text-slate-600 uppercase tracking-widest flex items-center justify-center md:justify-end gap-1.5">
                    <Sparkles className="w-3" />
                     Data Secured via Firebase ABAC
                  </p>
                </div>

              </div>
            </div>
          </footer>
        </div>
      )}

      {/* Admin Panel Modal Overlay */}
      <AnimatePresence>
        {isAdminOpen && (
          <AdminPanel 
            onClose={() => setIsAdminOpen(false)} 
            onDataChange={loadPortfolioData} // Reactive hot reloading trigger
          />
        )}
      </AnimatePresence>

      {/* Interactive Resume Modal Overlay */}
      <AnimatePresence>
        {isResumeModalOpen && (
          <InteractiveResumeModal 
            onClose={() => setIsResumeModalOpen(false)} 
            experiences={experiences}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
