import React, { useState } from 'react';
import { 
  Briefcase, 
  GraduationCap, 
  Cpu, 
  Layers, 
  Wrench, 
  BookOpen, 
  PenTool, 
  User, 
  Mail, 
  ArrowRight,
  MapPin,
  Flame,
  CheckCircle2,
  Bookmark,
  Activity
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TeaserCard {
  id: string;
  num: string;
  title: string;
  icon: React.ComponentType<any>;
  description: string;
  highlights: string[];
  color: string;
  badge: string;
}

interface SectionTeaserMenuProps {
  onNavigate: (href: string) => void;
}

export default function SectionTeaserMenu({ onNavigate }: SectionTeaserMenuProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const teasers: TeaserCard[] = [
    {
      id: '#experience',
      num: '01',
      title: 'Professional Experience',
      icon: Briefcase,
      description: 'Nearly 4 years of documented field sales leadership, logistical expansion campaigns, and distributor bookkeeping across major Bangladesh FMCG territories.',
      highlights: ['Logistics Auditing', 'Distributor Relations', 'Shelf Share Growth'],
      color: 'from-cyan-500/20 to-teal-500/10 border-cyan-500/20 text-cyan-400',
      badge: 'FMCG Sales Leadership'
    },
    {
      id: '#education',
      num: '02',
      title: 'Education & Qualifications',
      icon: GraduationCap,
      description: 'BBA with a major in Management information, coupled with intensive trade certification in field sales operations and logistics protocols.',
      highlights: ['BBA Graduate', 'Trade Operations Certified', 'Strategic Growth Management'],
      color: 'from-purple-500/20 to-indigo-500/10 border-purple-500/20 text-purple-400',
      badge: 'Management Info Systems BBA'
    },
    {
      id: '#skills',
      num: '03',
      title: 'Skills & Competencies',
      icon: Cpu,
      description: 'Granular assessment mapping over core digital trade workflows, FMCG operational parameters, local client account health, and territory mechanics.',
      highlights: ['Territory Mapping', 'FMCG Sales Funnels', 'Meta Ads Strategy'],
      color: 'from-emerald-500/20 to-teal-500/10 border-emerald-500/20 text-emerald-400',
      badge: 'Core Field Proficiencies'
    },
    {
      id: '#projects',
      num: '04',
      title: 'FMCG Projects & Campaigns',
      icon: Layers,
      description: 'Actionable trade campaigns and commercial scale strategy papers proving real market share acquisition and distribution expansions.',
      highlights: ['Market Share Expansion', 'Targeted B2B Initiatives', 'Logistics Restructuring'],
      color: 'from-blue-500/20 to-sky-500/10 border-blue-500/20 text-blue-400',
      badge: 'Campaign & Relief Audits'
    },
    {
      id: '#tools',
      num: '05',
      title: 'Operational Stack / Tools',
      icon: Wrench,
      description: 'Software suites, ledger setups, and digital platforms verified for professional distribution auditing and targeted regional performance trackers.',
      highlights: ['TallyPrime Ledger Accounting', 'Meta Ads Manager Pro', 'Advanced MS Excel Sheet Engineering'],
      color: 'from-pink-500/20 to-rose-500/10 border-pink-500/20 text-pink-400',
      badge: 'Bookkeeper Certified Tools'
    },
    {
      id: '#about',
      num: '06',
      title: 'About Robiul Hossain',
      icon: User,
      description: 'A deeper look into Robiul\'s operational timeline, core work philosophies, geographical footprint, and regional sales distribution.',
      highlights: ['Customer First Philosophy', 'Data-Backed Execution', 'Geographical Territory Expert'],
      color: 'from-indigo-500/20 to-blue-500/10 border-indigo-500/20 text-indigo-400',
      badge: 'Biography Hub'
    },
    {
      id: '#contact',
      num: '07',
      title: 'Direct Client Channels',
      icon: Mail,
      description: 'Fast, secure, verified direct outreach lines to secure consultation, logistics audit bookings, or long-term operational engagement.',
      highlights: ['Encrypted Instant Mail', 'Direct Operations Phone', 'Interactive Booking Forum'],
      color: 'from-sky-500/20 to-cyan-500/10 border-sky-500/20 text-sky-400',
      badge: 'Inbound Verification Channels'
    }
  ];

  // Renders the high-fidelity mock visual depending on the current active item
  const renderVisualShowcase = (index: number) => {
    switch (index) {
      case 0: // Experience
        return (
          <div className="space-y-4 p-5 bg-slate-900/60 border border-slate-800 rounded-xl relative overflow-hidden backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-400">Territory Logistics Audit</span>
              <span className="text-[9px] font-mono bg-cyan-950 text-cyan-400 px-2 py-0.5 rounded-md border border-cyan-800/30">Active Status</span>
            </div>
            <div className="space-y-3">
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-mono text-slate-450 font-semibold">
                  <span>Secondary Sales Volume</span>
                  <span className="text-cyan-400 text-xs font-bold">+32% Growth</span>
                </div>
                <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden border border-slate-800/40">
                  <div className="bg-gradient-to-r from-cyan-500 to-sky-400 h-1.5 rounded-full" style={{ width: '85%' }}></div>
                </div>
              </div>
              
              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-mono text-slate-450 font-semibold">
                  <span>Wholesaler Map Auditing Accuracy</span>
                  <span className="text-emerald-400 text-xs font-bold">100% Perfect</span>
                </div>
                <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden border border-slate-800/40">
                  <div className="bg-gradient-to-r from-emerald-500 to-teal-500 h-1.5 rounded-full" style={{ width: '100%' }}></div>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-mono text-slate-450 font-semibold">
                  <span>Ledger Reconciliation Speed</span>
                  <span className="text-violet-400 text-xs font-bold">2.5 Days Av.</span>
                </div>
                <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden border border-slate-800/40">
                  <div className="bg-gradient-to-r from-violet-500 to-fuchsia-400 h-1.5 rounded-full" style={{ width: '75%' }}></div>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-2 pt-2 text-[10px] font-mono">
              <div className="bg-slate-950/80 p-2.5 border border-slate-850 rounded-lg">
                <span className="text-slate-500 block">FMCG LEADERSHIP</span>
                <span className="text-white font-bold block mt-0.5">4+ Years Active</span>
              </div>
              <div className="bg-slate-950/80 p-2.5 border border-slate-850 rounded-lg">
                <span className="text-slate-500 block">KEY ACCOUNTS HANDLED</span>
                <span className="text-white font-bold block mt-0.5">240+ Distributors</span>
              </div>
            </div>
          </div>
        );
      case 1: // Education
        return (
          <div className="space-y-4 p-5 bg-slate-900/60 border border-slate-800 rounded-xl relative overflow-hidden backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-purple-400">Academic Records</span>
              <span className="text-[9px] font-mono bg-purple-950/40 text-purple-400 px-2 py-0.5 rounded-md border border-purple-800/30">Verified</span>
            </div>
            <div className="bg-slate-950/60 p-3 rounded-lg border border-purple-500/10 text-left space-y-2">
              <h4 className="text-xs sm:text-sm font-bold text-slate-250">BBA in Management Information Systems</h4>
              <p className="text-xs text-slate-400 leading-relaxed font-normal">
                Acquired cutting edge operations knowledge, computerized database structures, and quantitative decision analysis systems.
              </p>
            </div>
            <div className="space-y-2">
              <span className="text-[9px] font-mono tracking-wider text-slate-500 uppercase font-black">Trade Credentials & Honors:</span>
              <ul className="grid grid-cols-2 gap-2 text-[10px] font-mono text-slate-350">
                <li className="flex items-center space-x-1.5 bg-slate-950 p-1.5 rounded border border-slate-850">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400 shrink-0"></span>
                  <span>FMCG Sales Protocol</span>
                </li>
                <li className="flex items-center space-x-1.5 bg-slate-950 p-1.5 rounded border border-slate-850">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400 shrink-0"></span>
                  <span>Audit certified</span>
                </li>
              </ul>
            </div>
          </div>
        );
      case 2: // Skills
        return (
          <div className="space-y-4 p-5 bg-slate-900/60 border border-slate-800 rounded-xl relative overflow-hidden backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-400">Technical Skill Matrix</span>
              <span className="text-[9px] font-mono bg-emerald-950/40 text-emerald-400 px-2 py-0.5 rounded-md border border-emerald-800/30">Core Proficiencies</span>
            </div>
            
            <div className="flex flex-wrap gap-2 text-[10.5px] font-mono">
              <span className="px-2.5 py-1.5 bg-slate-950/80 border border-slate-800 rounded-lg text-slate-300 font-semibold cursor-default hover:border-emerald-500/30 transition-colors">Route Mapping</span>
              <span className="px-2.5 py-1.5 bg-slate-950/80 border border-slate-800 rounded-lg text-slate-300 font-semibold cursor-default hover:border-emerald-500/30 transition-colors">TallyPrime ERP</span>
              <span className="px-2.5 py-1.5 bg-slate-950/80 border border-slate-800 rounded-lg text-slate-300 font-semibold cursor-default hover:border-emerald-500/30 transition-colors">Ledger Audit</span>
              <span className="px-2.5 py-1.5 bg-slate-950/80 border border-slate-800 rounded-lg text-slate-300 font-semibold cursor-default hover:border-emerald-500/30 transition-colors">Excel VBA</span>
              <span className="px-2.5 py-1.5 bg-slate-950/80 border border-slate-800 rounded-lg text-slate-300 font-semibold cursor-default hover:border-emerald-500/30 transition-colors">Lead Gen Funnels</span>
              <span className="px-2.5 py-1.5 bg-slate-950/80 border border-slate-800 rounded-lg text-slate-300 font-semibold cursor-default hover:border-emerald-500/30 transition-colors">CRM Audits</span>
            </div>

            <div className="border-t border-slate-805 pt-3.5 flex items-center justify-between">
              <div className="flex items-center space-x-1.5 text-[11px] text-slate-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Fully tested on-field in active BD markets</span>
              </div>
            </div>
          </div>
        );
      case 3: // Projects
        return (
          <div className="space-y-4 p-5 bg-slate-900/60 border border-slate-800 rounded-xl relative overflow-hidden backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-400">Campaign Logistics Map</span>
              <span className="text-[9px] font-mono bg-blue-950/40 text-blue-400 px-2 py-0.5 rounded-md border border-blue-800/30">Active</span>
            </div>
            
            <div className="relative h-24 bg-slate-950/80 rounded-lg border border-slate-850 flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(#2563eb_0.8px,transparent_0.8px)] [background-size:10px_10px] opacity-15"></div>
              <div className="z-10 text-center space-y-1">
                <div className="text-xs text-slate-405 font-mono font-bold flex items-center justify-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  <span>Dhaka &amp; Noakhali Zone Atlas</span>
                </div>
                <span className="text-[9px] font-mono bg-blue-500/10 text-blue-400 px-2 py-0.5 rounded border border-blue-500/20">Operational Footprint verified</span>
              </div>
            </div>

            <div className="text-left text-[11px] text-slate-400 font-normal leading-relaxed">
              Coordinated targeted local relief audits representing <b className="text-blue-300 font-semibold">1,000+ logistics deliveries</b> managed meticulously via systematic route tracking workflows.
            </div>
          </div>
        );
      case 4: // Tools
        return (
          <div className="space-y-4 p-5 bg-slate-900/60 border border-slate-800 rounded-xl relative overflow-hidden backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-pink-400">Bookkeeping &amp; Audit Workspace</span>
              <span className="text-[9px] font-mono bg-pink-950/40 text-pink-400 px-2 py-0.5 rounded-md border border-pink-800/30">Admin certified</span>
            </div>

            <div className="space-y-2 bg-slate-950/70 p-3 rounded-lg border border-slate-850 text-[11.5px] font-mono">
              <div className="flex items-center justify-between text-slate-400 border-b border-slate-900 pb-1.5 text-[9px]">
                <span>LEDGER REPORT</span>
                <span className="text-emerald-400">DISCREPANCY DETECTED: 0.00%</span>
              </div>
              <div className="flex justify-between mt-1.5 text-slate-200">
                <span>Debit Reconciliation</span>
                <span className="text-cyan-400 font-bold">$14,242.00</span>
              </div>
              <div className="flex justify-between text-slate-200">
                <span>Credit Age Limit Check</span>
                <span className="text-emerald-400 font-bold">Passed (45 Days)</span>
              </div>
            </div>

            <div className="text-left text-[10.5px] text-slate-400 leading-relaxed font-mono">
              Utilizing <b className="text-pink-300">TallyPrime ERP</b> for ledger mapping, reconciling multi-tier distributor credit balances, and setting analytical filters.
            </div>
          </div>
        );
      case 5: // About
        return (
          <div className="space-y-4 p-5 bg-slate-900/60 border border-slate-800 rounded-xl relative overflow-hidden backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-indigo-400">Robiul Biography Info</span>
              <span className="text-[9px] font-mono bg-indigo-950/40 text-indigo-400 px-2 py-0.5 rounded-md border border-indigo-800/30 font-bold">Biography Details</span>
            </div>

            <div className="text-[11px] text-slate-350 leading-relaxed space-y-2 text-left font-normal">
              <p>
                A focused operations manager from the famous <b className="text-indigo-400">As-Sunnah Foundation</b>. Bringing the highest ethical ledger discipline, transparent route documentation, and community organizing.
              </p>
              <div className="bg-slate-950 text-indigo-300 font-mono text-[9px] px-2.5 py-1.5 rounded border border-slate-850 select-none">
                Zone: Noakhali Region // Dhaka Zone operations.
              </div>
            </div>
          </div>
        );
      case 6: // Contact
        return (
          <div className="space-y-4 p-5 bg-slate-900/60 border border-slate-800 rounded-xl relative overflow-hidden backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-sky-400 font-black">Direct Inquiries Portal</span>
              <span className="text-[9px] font-mono bg-sky-950/40 text-sky-400 px-2 py-0.5 rounded-md border border-sky-800/30 font-bold font-mono">Secure Line</span>
            </div>

            <div className="space-y-2 text-[11px] font-mono text-slate-400 mt-1">
              <div className="flex justify-between bg-slate-950 p-2.5 rounded border border-slate-850">
                <span>Corporate Email:</span>
                <span className="text-white font-bold select-all">robiulhossain.contact@gmail.com</span>
              </div>
              <div className="flex justify-between bg-slate-950 p-2.5 rounded border border-slate-850">
                <span>Region Covered:</span>
                <span className="text-white font-bold">Dhaka, Bangladesh</span>
              </div>
            </div>

            <div className="text-[10.5px] leading-relaxed text-slate-400 font-semibold italic text-left">
              "Your distribution optimization proposal will be reviewed, secure ledger reports mapped out, and responded to within 12 business hours."
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section 
      id="modules-directory"
      className="relative py-20 border-t border-slate-900/40 bg-[#020617] overflow-hidden"
    >
      <div className="absolute inset-0 z-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:32px_32px] opacity-25"></div>
      
      {/* Dynamic spot decorations */}
      <div className="absolute bottom-0 left-[-10%] w-[350px] h-[350px] bg-cyan-950/15 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full">
        
        {/* Module Portal Title Heading and Instructions */}
        <div className="text-left w-full mb-16 space-y-4 max-w-4xl border-b border-slate-900 pb-8">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-cyan-950/45 to-blue-950/45 border border-cyan-500/25 px-3.5 py-1.5 rounded-lg text-xs font-mono text-cyan-400">
            <Flame className="w-3.5 h-3.5 text-cyan-400" />
            <span>EXPRESS HUB // INTERACTIVE PORTAL</span>
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight">
              Interactive <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-sky-400 font-extrabold pb-0.5">Portfolio Module Directory</span>.
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 max-w-3xl leading-relaxed">
              We have arranged each strategic sector vertically into a comprehensive master map. Hover or choose a module to review its detailed parameters in the interactive showcase panel on the right, or click the link to jump to its full standalone page.
            </p>
          </div>
        </div>

        {/* Master Double-Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mt-8">
          
          {/* Left Column: Vertical Stack of Module Cards ('নিচ নিচে' সাজানো) */}
          <div className="lg:col-span-7 col-span-12 space-y-4">
            <div className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest pl-2 mb-2 flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span>Available Professional Modules ({teasers.length})</span>
            </div>

            <div className="space-y-3.5">
              {teasers.map((t, idx) => {
                const isActive = activeIndex === idx;
                const IconComponent = t.icon;
                
                return (
                  <motion.div
                    key={t.id}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: idx * 0.04 }}
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className={`group relative text-left rounded-2xl border transition-all duration-300 cursor-pointer overflow-hidden ${
                      isActive 
                        ? `bg-slate-900/80 border-cyan-500/40 shadow-xl shadow-cyan-500/5` 
                        : 'bg-slate-950/40 border-slate-900 hover:border-slate-800'
                    }`}
                  >
                    {/* Active highlight side element */}
                    {isActive && (
                      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-cyan-400 to-sky-500" />
                    )}

                    <div className="p-4 sm:p-5 flex items-start gap-4">
                      
                      {/* Icon Container with dynamic size & color transitions */}
                      <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-colors duration-350 ${
                        isActive 
                          ? 'bg-cyan-950/50 border-cyan-500/30 text-cyan-400' 
                          : 'bg-slate-950 border-slate-850 text-slate-400 group-hover:text-cyan-400'
                      }`}>
                        <IconComponent className="w-4.5 h-4.5" />
                      </div>

                      {/* Content Row */}
                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-mono tracking-wider font-semibold text-slate-500 uppercase">
                            MODULE // {t.num}
                          </span>
                          {isActive && (
                            <span className="text-[8px] font-mono bg-cyan-950 text-cyan-400 border border-cyan-800/30 px-2 py-0.5 rounded-md font-bold uppercase tracking-wider animate-pulse">
                              Selected
                            </span>
                          )}
                        </div>

                        <h3 className={`text-sm sm:text-base font-bold transition-colors ${
                          isActive || isActive ? 'text-cyan-400' : 'text-slate-200 group-hover:text-white'
                        }`}>
                          {t.title}
                        </h3>

                        {/* Collapsible/Expandable parameters summary */}
                        <AnimatePresence initial={false}>
                          {isActive ? (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25 }}
                              className="overflow-hidden pt-2"
                            >
                              <p className="text-xs text-slate-350 leading-relaxed font-normal mb-3">
                                {t.description}
                              </p>
                              
                              {/* Highlights bullets specific to selected */}
                              <div className="flex flex-wrap gap-2 pt-1 border-t border-slate-850">
                                {t.highlights.map((bullet, idy) => (
                                  <div key={idy} className="flex items-center space-x-1.5 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-850 text-[10px] text-slate-300 font-mono">
                                    <span className="w-1 h-1 rounded-full bg-cyan-400 shrink-0"></span>
                                    <span className="font-medium">{bullet}</span>
                                  </div>
                                ))}
                              </div>

                              <div className="pt-4 flex items-center justify-end">
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    onNavigate(t.id);
                                  }}
                                  className="flex items-center space-x-1.5 text-[11px] font-mono font-bold text-cyan-400 hover:text-cyan-300 transition-colors hover:translate-x-1 bg-cyan-950/20 px-3 py-1.5 rounded-lg border border-cyan-500/20"
                                >
                                  <span>Open Module Page</span>
                                  <ArrowRight className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </motion.div>
                          ) : (
                            <p className="text-xs text-slate-500 truncate font-normal">
                              {t.description}
                            </p>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Sticky Live Graphical Showcase Panel ('পাশে ছবি বা লেখা দেখার অপশন') */}
          <div className="lg:col-span-5 col-span-12 lg:sticky lg:top-28 space-y-6">
            <div className="text-xs font-mono font-bold text-slate-500 uppercase tracking-widest pl-2 mb-2 flex items-center gap-1.5">
              <Bookmark className="w-3.5 h-3.5 text-cyan-400" />
              <span>Module Live Sandbox Preview</span>
            </div>

            <div className="relative bg-slate-950 border border-slate-900 rounded-3xl p-6 sm:p-7 shadow-2xl flex flex-col space-y-6 overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-2xl z-0 pointer-events-none"></div>
              
              {/* Top Details Header */}
              <div className="space-y-2 z-10 text-left">
                <div className="inline-block bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-md text-[9px] font-mono font-bold uppercase tracking-wider text-cyan-400 shadow-md">
                  Active Display // Module {teasers[activeIndex].num}
                </div>
                <h3 className="text-lg font-black text-white">
                  {teasers[activeIndex].title}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed font-normal">
                  {teasers[activeIndex].description}
                </p>
              </div>

              {/* Dynamic Mock Visual Graphics representing the selected module */}
              <div className="z-10 bg-slate-950/50 rounded-xl overflow-hidden min-h-[170px] flex flex-col justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIndex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    {renderVisualShowcase(activeIndex)}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom Information Action Card Trigger */}
              <div className="z-10 pt-5 border-t border-slate-900/40 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="text-left space-y-0.5">
                  <span className="text-[9px] font-mono text-slate-500 font-bold block">CURRENT ASSIGNED SECTOR</span>
                  <span className="text-[11px] font-mono text-cyan-400 font-bold block bg-cyan-950/20 border border-cyan-500/10 px-2.5 py-0.5 rounded-md w-fit">
                    {teasers[activeIndex].badge}
                  </span>
                </div>

                <button
                  onClick={() => onNavigate(teasers[activeIndex].id)}
                  className="flex items-center justify-center space-x-2 bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-400 hover:to-sky-400 text-slate-950 font-black px-5 py-2.5 rounded-xl text-xs tracking-wider uppercase transition-all shadow-md active:translate-y-0.5 cursor-pointer group shrink-0"
                >
                  <span>Explore Module</span>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-950 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
