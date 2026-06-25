import React, { useState, useEffect } from 'react';
import { 
  FolderGit2, 
  Target, 
  Layers, 
  Users, 
  TrendingUp, 
  CheckCircle2, 
  ArrowRight, 
  X, 
  ArrowUpRight, 
  Database,
  HeartHandshake,
  LineChart 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ProjectItem } from '../types';
import { getProjectsList } from '../firebase/db';
import robiulHeadshot from '../assets/images/robiul_headshot_1779877270807.png';

interface ProjectCategory {
  id: string;
  name: string;
  icon: React.ReactNode;
  projects: ProjectItem[];
}

export default function Projects() {
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<string>('lead_gen');

  useEffect(() => {
    async function fetchProjects() {
      try {
        const data = await getProjectsList();
        setProjects(data);
      } catch (err) {
        console.error("Failed loading dynamic projects:", err);
      } finally {
        setIsLoading(false);
      }
    }
    fetchProjects();
  }, []);

  const highlights = [
    'Integrated Server-Side Conversion API to secure >90% Event Match Quality',
    'Secured 150+ verified high-turnover retailers in strategic routes',
    'Coordinated massive humanitarian food distributions at As-Sunnah'
  ];

  const defaultCategories = [
    { id: 'lead_gen', name: 'Lead Generation', icon: <Target className="w-4 h-4" /> },
    { id: 'project_mgmt', name: 'Project Management', icon: <Layers className="w-4 h-4" /> },
    { id: 'leadership', name: 'Leadership', icon: <Users className="w-4 h-4" /> }
  ];

  const uniqueCategories: string[] = Array.from(new Set(projects.map(p => (p.category || 'lead_gen') as string)));
  const extraCategories = uniqueCategories.filter(cat => !['lead_gen', 'project_mgmt', 'leadership'].includes(cat));

  const categories: ProjectCategory[] = [
    ...defaultCategories.map(dc => ({
      ...dc,
      projects: projects.filter(p => p.category === dc.id)
    })),
    ...extraCategories.map((ec: string) => ({
      id: ec,
      name: ec.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
      icon: <FolderGit2 className="w-4 h-4" />,
      projects: projects.filter(p => p.category === ec)
    }))
  ];

  const activeCategory = categories.find(cat => cat.id === activeTab) || categories[0];

  const getEmbeddedVideoUrl = (url: string): string => {
    if (!url) return '';
    let embedUrl = url;
    
    // YouTube watch link conversion
    if (url.includes('youtube.com/watch')) {
      try {
        const urlObj = new URL(url);
        const videoId = urlObj.searchParams.get('v');
        if (videoId) embedUrl = `https://www.youtube.com/embed/${videoId}`;
      } catch (e) {
        // Fallback
      }
    } else if (url.includes('youtu.be/')) {
      const parts = url.split('youtu.be/');
      const videoId = parts[1]?.split('?')[0];
      if (videoId) embedUrl = `https://www.youtube.com/embed/${videoId}`;
    } else if (url.includes('vimeo.com/')) {
      const parts = url.split('vimeo.com/');
      const videoId = parts[1]?.split('?')[0];
      if (videoId) embedUrl = `https://player.vimeo.com/video/${videoId}`;
    }
    
    return embedUrl;
  };

  return (
    <section 
      id="projects" 
      className="relative min-h-[80vh] py-24 overflow-hidden bg-[#020617] border-t border-slate-900/60"
    >
      <div className="absolute inset-0 z-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-40"></div>
      <div className="absolute top-[10%] left-[-20%] w-[500px] h-[500px] bg-cyan-900/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full">
        
        {/* Integrated Projects Board panel */}
        <div className="w-full space-y-6 text-left">
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-slate-900 pb-4 gap-4">
            <div>
              <h3 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
                <FolderGit2 className="w-5 h-5 text-cyan-400" />
                <span>Systematic Case Archives</span>
              </h3>
              <p className="text-xs text-slate-500 font-mono mt-1">
                DYNAMIC DEPLOYMENT RECORDS // TRACKING OPERATIONAL IMPACTS
              </p>
            </div>

            {/* Pills buttons */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-all border ${
                    activeTab === cat.id 
                      ? 'bg-cyan-500/10 text-cyan-444 border-cyan-500/30' 
                      : 'bg-slate-950 border-slate-900 text-slate-500 hover:text-white'
                  }`}
                >
                  {cat.icon}
                  <span>{cat.name}</span>
                </button>
              ))}
            </div>
          </div>

          {isLoading ? (
            <div className="py-24 text-center">
              <div className="w-8 h-8 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-xs font-mono text-slate-500">REFRESHING LOCAL REPOSITORAL LOGS...</p>
            </div>
          ) : (
            /* Project Content Grid */
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {activeCategory.projects.map((project) => {
                const isVolunteer = project.organization === 'As-Sunnah Foundation';
                const embedVideo = project.videoUrl ? getEmbeddedVideoUrl(project.videoUrl) : '';
                return (
                  <div
                    key={project.id}
                    className={`bg-slate-950/45 border ${
                      isVolunteer ? 'border-cyan-500/25 shadow-[0_0_15px_-4px_rgba(34,211,238,0.1)]' : 'border-slate-900/85 hover:border-slate-800'
                    } rounded-2xl p-6 flex flex-col justify-between transition-all duration-300`}
                  >
                    <div>
                      <div className="flex items-center justify-between text-[10px] font-mono mb-3">
                        <span className="px-2 py-0.5 bg-slate-900 border border-slate-800 text-slate-400 rounded">
                          {project.organization}
                        </span>
                        <span className="text-slate-500">{project.period}</span>
                      </div>

                      {/* Display attachment media inside the case study */}
                      {(project.imageUrl || embedVideo) && (
                        <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-black border border-slate-900/90 shadow-inner mb-4">
                          {embedVideo ? (
                            <iframe
                              src={embedVideo}
                              title={project.title}
                              className="w-full h-full border-0"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                              referrerPolicy="no-referrer"
                            ></iframe>
                          ) : (
                            <img 
                              src={project.imageUrl} 
                              alt={project.title} 
                              className="w-full h-full object-cover filter brightness-[0.9] hover:brightness-[1] duration-300 transition-all pointer-events-none"
                              referrerPolicy="no-referrer"
                            />
                          )}
                        </div>
                      )}

                      <h4 className="text-base font-bold text-white flex items-center gap-1.5 group">
                        <span>{project.title}</span>
                      </h4>
                      <p className="text-xs text-cyan-400 font-semibold mt-1 mb-4 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-455 animate-pulse"></span>
                        <span>{project.role}</span>
                      </p>

                      <ul className="space-y-2">
                        {project.bullets.map((bullet, idx) => (
                          <li key={idx} className="flex items-start text-xs text-slate-355 leading-relaxed">
                            <span className="text-cyan-500 font-bold mr-2.5 shrink-0">•</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {project.metrics && (
                      <div className="mt-5 pt-3.5 border-t border-slate-900/60 flex items-center gap-2">
                        <div className="p-1.5 rounded bg-slate-900 border border-slate-800 text-cyan-400">
                          {isVolunteer ? (
                            <Database className="w-3.5 h-3.5" />
                          ) : (
                            <LineChart className="w-3.5 h-3.5" />
                          )}
                        </div>
                        <div>
                          <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest block font-bold">
                            Tangible Deliverable Target
                          </span>
                          <span className="text-xs text-slate-300 font-medium pb-0.5 block">
                            {project.metrics}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
