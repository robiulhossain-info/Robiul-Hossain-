import React, { useState } from 'react';
import { 
  User, 
  MapPin, 
  Mail, 
  Phone, 
  CheckCircle2, 
  ArrowRight, 
  X, 
  Users, 
  HeartHandshake, 
  Award,
  Globe,
  Linkedin
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import robiulHeadshot from '../assets/images/robiul_headshot_1779877270807.png';
import { SectionConfig } from '../types';

interface AboutProps {
  config?: SectionConfig;
}

export default function About({ config }: AboutProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fallbackHighlights = [
    'Emergency Relief Volunteer (As-Sunnah Foundation)',
    'Robust identity index: Blood group AB(+), transparent bio records',
    'Verified expert local commercial references'
  ];

  const personalInfo = {
    fullName: 'Robiul Hossain',
    email: 'robiulhossain.contact@gmail.com',
    phone: '+880 1540-326612',
    address: 'Chatkhil, Noakhali / Dhaka, Bangladesh',
    religion: 'Islam',
    nationality: 'Bangladeshi',
    bloodGroup: 'AB (+)'
  };

  const volunteerExperiences = [
    {
      role: 'Relief Coordinator & Event Volunteer',
      organization: 'As-Sunnah Foundation',
      period: 'August 2024 - Present',
      description: 'Actively coordinated distribution routes and logistics during the severe regional floods in Feni, Noakhali, and Comilla regions.',
      highlights: [
        'Organized transportation chains across waterlogged roadways to expedite life-saving deliveries.',
        'Mentored younger volunteers to safely handle relief registry files and local field tasks.',
        'Assisted distribution leaders to trace, log, and reconcile food and item packages.'
      ]
    }
  ];

  // Map to builder setups
  const badgeText = config?.badge || '08 // Biography Hub';
  const titleText = config?.title || 'Resilient Growth Professional Profile Records.';
  const descText = config?.description || 'Determined FMCG operations and tech-integration specialist. Integrating raw ground commercial experience with high-impact community relief operations coordination at the famous As-Sunnah Foundation.';
  const bulletsList = config?.bullets || fallbackHighlights;

  const isCentered = config?.alignment === 'center';
  const isRight = config?.alignment === 'right';
  const textAlignmentClass = isCentered ? 'text-center' : isRight ? 'text-right' : 'text-left';
  const flexAlignmentClass = isCentered ? 'items-center justify-center' : isRight ? 'items-end justify-end' : 'items-start justify-start';

  const isCenteredLayout = config?.layoutStyle === 'centered';
  const isReversedLayout = config?.layoutStyle === 'split-reversed';

  const fontClass = config?.fontFamily === 'mono' ? 'font-mono' 
    : config?.fontFamily === 'serif' ? 'font-serif' 
    : config?.fontFamily === 'grotesk' ? 'font-sans font-bold' 
    : config?.fontFamily === 'space' ? 'font-sans tracking-wide font-black' 
    : 'font-sans';

  return (
    <section 
      id="about" 
      style={{ backgroundColor: config?.backgroundColor || '#020617' }}
      className={`relative min-h-[80vh] flex items-center justify-center ${config?.customStyles?.paddingY || 'py-24'} overflow-hidden border-t border-slate-900/60 transition-all duration-300`}
    >
      <div className="absolute inset-0 z-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-40"></div>
      <div className="absolute top-[20%] right-[-10%] w-80 h-80 bg-cyan-900/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full space-y-12 text-left">
        {/* Identity Index Section */}
        <div className="border-b border-slate-900 pb-5">
          <h3 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
            <Globe className="w-5 h-5 text-cyan-400" />
            <span>Identity Index &amp; Personal Profile</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-5 font-sans">
            <div className="bg-slate-900/45 border border-slate-900/60 p-4 rounded-2xl">
              <span className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-widest block">FULL NAME</span>
              <span className="text-sm font-bold text-slate-100 mt-1 block">{personalInfo.fullName}</span>
            </div>
            <div className="bg-slate-900/45 border border-slate-900/60 p-4 rounded-2xl">
              <span className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-widest block">EMAIL PORTAL</span>
              <span className="text-sm font-bold text-slate-100 mt-1 block break-all">{personalInfo.email}</span>
            </div>
            <div className="bg-slate-900/45 border border-slate-900/60 p-4 rounded-2xl">
              <span className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-widest block">CONTACT CELL</span>
              <span className="text-sm font-bold text-slate-100 mt-1 block">{personalInfo.phone}</span>
            </div>
            <div className="bg-slate-900/45 border border-slate-900/60 p-4 rounded-2xl">
              <span className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-widest block">PERMANENT RESIDENCE</span>
              <span className="text-sm font-bold text-slate-100 mt-1 block">{personalInfo.address}</span>
            </div>
            <div className="bg-slate-900/45 border border-slate-900/60 p-4 rounded-2xl">
              <span className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-widest block">RELIGIOUS AFFILIATION</span>
              <span className="text-sm font-bold text-slate-100 mt-1 block">{personalInfo.religion}</span>
            </div>
            <div className="bg-slate-900/45 border border-slate-900/60 p-4 rounded-2xl">
              <span className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-widest block">BLOOD CLASSIFICATION</span>
              <span className="text-sm font-bold text-emerald-400 mt-1 block">{personalInfo.bloodGroup}</span>
            </div>
          </div>
        </div>

        {/* Volunteer Work / Relief Service segment */}
        <div className="space-y-4 font-sans">
          <h3 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
            <HeartHandshake className="w-5 h-5 text-cyan-400" />
            <span>Altruism &amp; Volunteer Relief Records</span>
          </h3>
          
          {volunteerExperiences.map((vol, index) => (
            <div key={index} className="bg-slate-900/25 border border-slate-901 p-6 rounded-2xl space-y-4 text-left">
              <div className="flex flex-wrap justify-between items-start gap-2 border-b border-slate-900 pb-3">
                <div>
                  <h4 className="text-base font-bold text-slate-100">{vol.role}</h4>
                  <span className="text-xs text-cyan-400 font-mono mt-0.5 block">{vol.organization}</span>
                </div>
                <span className="px-3 py-1 bg-slate-900 border border-slate-800 rounded-lg text-[10px] font-mono text-slate-400 uppercase font-semibold">
                  {vol.period}
                </span>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed font-normal">{vol.description}</p>
              
              <div className="space-y-2 pt-2">
                <span className="text-[10px] font-mono font-extrabold text-slate-500 uppercase tracking-wider block">KEY ACTIVITIES</span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {vol.highlights.map((h, i) => (
                    <div key={i} className="flex items-start space-x-2.5 text-xs text-slate-350">
                      <CheckCircle2 className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* LinkedIn Connection Banner */}
        <div className="pt-8 border-t border-slate-900/60 font-sans">
          <div className="group relative bg-[#011425]/30 border border-slate-900 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 hover:border-cyan-500/20 transition-all duration-300">
            {/* Subtle background glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/[0.01] via-transparent to-transparent pointer-events-none rounded-3xl"></div>
            
            <div className="flex items-center space-x-5 relative z-10 text-left">
              <div className="w-12 h-12 rounded-2xl bg-cyan-950/40 border border-cyan-800/10 flex items-center justify-center text-cyan-400 shrink-0">
                <Linkedin className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <span className="text-[8.5px] font-mono font-bold text-cyan-400 uppercase tracking-widest flex items-center gap-1">
                  Professional Connection Grid
                </span>
                <h4 className="text-sm font-bold text-white">Connect on LinkedIn</h4>
                <p className="text-xs text-slate-400 max-w-xl font-normal leading-relaxed">
                  Follow Robiul Hossain for continuous FMCG operational insights, direct business queries, supply chain audit methodologies, and community relief efforts.
                </p>
              </div>
            </div>
            
            <a
              href="https://www.linkedin.com/in/robiulhossain-info"
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 w-full md:w-auto inline-flex items-center justify-center space-x-2 bg-slate-950 hover:bg-cyan-500/10 border border-slate-900 hover:border-cyan-500/20 px-5 py-3 rounded-xl font-mono text-xs font-bold text-slate-300 hover:text-cyan-400 transition-all duration-300 whitespace-nowrap uppercase"
            >
              <span>View Profile: @robiulhossain-info</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
