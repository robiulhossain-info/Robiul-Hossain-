import React, { useState } from 'react';
import { 
  Briefcase, 
  MapPin, 
  Calendar, 
  TrendingUp, 
  CheckCircle2, 
  ArrowRight, 
  ArrowUp,
  Layers,
  Building,
  UserCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { JobExperience } from '../types';
import robiulHeadshot from '../assets/images/robiul_headshot_1779877270807.png';

interface ExperienceProps {
  experiences: JobExperience[];
}

export default function Experience({ experiences }: ExperienceProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const highlights = [
    'Direct secondary sales routing',
    'Wholesaler map auditing',
    'Ledger audits via TallyPrime',
    'Team management & field KPI goals'
  ];

  // Framer Motion Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 35, scale: 0.97 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { 
        type: 'spring', 
        stiffness: 90, 
        damping: 14 
      }
    }
  };

  return (
    <section 
      id="experience" 
      className="relative min-h-[80vh] py-24 bg-[#020617] border-t border-slate-900/60"
    >
      {/* Background patterns */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-40"></div>
      <div className="absolute top-[20%] left-[-10%] w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full">
        {/* Detailed Timeline Block: Smooth and sequential staggered fade-in directly visible */}
        <motion.div
          id="experience-timeline-section"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="overflow-hidden w-full"
        >
          {/* Header Title */}
          <div className="text-left pb-6 mb-8 border-b border-slate-900">
            <h3 className="text-2xl font-black text-white flex items-center gap-2">
              <Layers className="w-5 h-5 text-cyan-400" />
              <span>Professional Career Timeline</span>
            </h3>
            <p className="text-xs text-slate-500 font-mono mt-1">
              VERIFIED POSITIONS OF ENGAGEMENT // RE-ARRANGED &amp; COMPLIED CHRONOLOGICALLY
            </p>
          </div>

          {/* Main Vertical Timeline Map */}
          <div className="relative border-l border-slate-900 ml-4 md:ml-36 py-2">
            {experiences.map((exp, index) => (
              <motion.div 
                key={exp.id || index} 
                variants={itemVariants}
                className="relative pl-8 pb-12 last:pb-2"
              >
                {/* Floating Left Side Period Badge Block for larger screens */}
                <div className="hidden md:block absolute right-full mr-12 top-0.5 text-right w-28">
                  <span className="text-xs font-mono font-bold text-slate-400 block leading-tight">
                    {exp.period.includes('To') ? exp.period.split(' To ')[0] : exp.period.split(' - ')[0]}
                  </span>
                  <span className="text-[10px] font-mono text-cyan-400 block mt-1 uppercase font-bold tracking-widest">
                    {index === 0 ? 'Active Post' : 'Completed'}
                  </span>
                </div>

                {/* Glowing timeline dot anchor */}
                <div className="absolute -left-[11px] top-1.5 w-5 h-5 rounded-full bg-slate-950 border border-slate-850 flex items-center justify-center z-10">
                  <div className={`w-2 h-2 rounded-full ${index === 0 ? 'bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.7)] animate-pulse' : 'bg-slate-650'}`}></div>
                </div>

                {/* Premium glassmorphic card wrapping the four exact metrics */}
                <div className="bg-slate-950/45 border border-slate-900 p-6 md:p-8 rounded-2xl relative text-left hover:border-cyan-500/25 hover:shadow-[0_4px_24px_rgba(0,240,255,0.03)] transition-all">
                  
                  {/* Grid for structured requested fields */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-5 border-b border-slate-900/60">
                    {/* 1. Name of the post */}
                    <div className="space-y-1">
                      <span className="text-[11px] font-mono font-extrabold text-cyan-400/80 tracking-widest flex items-center gap-1">
                        <UserCheck className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Name of the post</span>
                      </span>
                      <h4 className="text-base sm:text-lg font-bold text-white leading-tight">
                        {exp.role}
                      </h4>
                    </div>

                    {/* 2. Name of Organization */}
                    <div className="space-y-1">
                      <span className="text-[11px] font-mono font-extrabold text-cyan-400/80 tracking-widest flex items-center gap-1">
                        <Building className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Name of Organization</span>
                      </span>
                      <h4 className="text-base sm:text-lg font-black text-white leading-tight">
                        {exp.company}
                      </h4>
                    </div>

                    {/* 3. Working Place */}
                    <div className="space-y-1">
                      <span className="text-[11px] font-mono font-extrabold text-cyan-400/80 tracking-widest flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Working Place</span>
                      </span>
                      <div className="text-sm sm:text-base font-semibold text-slate-300">
                        {exp.location}
                      </div>
                    </div>

                    {/* 4. Working Period */}
                    <div className="space-y-1">
                      <span className="text-[11px] font-mono font-extrabold text-cyan-400/80 tracking-widest flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Working Period</span>
                      </span>
                      <div className="text-sm sm:text-base font-semibold text-slate-300 font-mono">
                        {exp.period}
                      </div>
                    </div>
                  </div>

                  {/* Job Responsibilities / Description details */}
                  <div className="mt-5 space-y-2.5 text-slate-300 pr-2">
                    {exp.description.map((desc, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-slate-300">
                        <span className="text-cyan-400 mt-1.5 text-[8px]">•</span>
                        <span>{desc}</span>
                      </div>
                    ))}
                  </div>

                  {/* Validated Impact Outcomes */}
                  {exp.achievements && exp.achievements.length > 0 && (
                    <div className="mt-6 bg-[#011627]/60 rounded-xl border border-slate-900 p-4">
                      <h5 className="text-[10px] font-mono uppercase font-bold text-cyan-400 flex items-center space-x-1.5 mb-3">
                        <TrendingUp className="w-3.5 h-3.5" />
                        <span>Verified Operational Outcomes</span>
                      </h5>
                      <ul className="space-y-2">
                        {exp.achievements.map((ach, idx) => (
                          <li key={idx} className="flex items-start text-xs text-slate-350 leading-relaxed">
                            <span className="text-emerald-400 mr-2.5 shrink-0">✔</span>
                            <span>{ach}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
