import React from 'react';
import { 
  FileText, 
  ArrowRight, 
  CheckCircle2,
  Briefcase
} from 'lucide-react';
import { motion } from 'motion/react';
import robiulHeadshot from '../assets/images/robiul_headshot_1779877270807.png';
import { ResumeConfig } from '../firebase/db';
import { SectionConfig } from '../types';

interface HeroProps {
  resumeConfig: ResumeConfig;
  onExploreClick: () => void;
  onNavigate?: (href: string) => void;
  onInteractiveCVClick?: () => void;
  config?: SectionConfig;
}

export default function Hero({ resumeConfig, onExploreClick, onNavigate, onInteractiveCVClick, config }: HeroProps) {
  
  const handleDownloadCV = () => {
    if (onInteractiveCVClick) {
      onInteractiveCVClick();
    }
  };

  const handleHireClick = () => {
    if (onNavigate) {
      onNavigate('#contact');
    }
  };

  // Resolve dynamic values with static defaults for stability
  const badgeText = config?.badge || 'FMCG SALES & OPERATIONS SPECIALIST';
  const titleText = config?.title || 'Driving **Business Growth** through Digital Innovation.';
  const descText = config?.description || "Results-driven FMCG Sales Professional and Digital Growth Manager with nearly 4 years of experience driving revenue, building retail networks, and managing high-performing marketing workflows. Expert in digital sales operations, strategic growth, and business management.";
  const bulletsList = config?.bullets || [];

  // Helper to highlight gradient elements inside Title text
  const renderTitle = (title: string) => {
    if (title.includes('**')) {
      const parts = title.split('**');
      return parts.map((part, idx) => {
        if (idx % 2 === 1) {
          return (
            <span key={idx} className="bg-clip-text text-transparent bg-gradient-to-r from-[#00b0ff] to-[#00f0ff] font-extrabold pr-0.5">
              {part}
            </span>
          );
        }
        return <span key={idx}>{part}</span>;
      });
    }

    const target = "Business Growth";
    if (title.includes(target)) {
      const parts = title.split(target);
      return (
        <>
          {parts[0]}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#00b0ff] to-[#00f0ff] font-extrabold pr-0.5">
            {target}
          </span>
          {parts[1]}
        </>
      );
    }
    return title;
  };

  // Elementor-like granular layout configurations
  const isCentered = config?.alignment === 'center';
  const isRight = config?.alignment === 'right';
  const textAlignmentClass = isCentered ? 'text-center' : isRight ? 'text-right' : 'text-left';
  const flexAlignmentClass = isCentered ? 'items-center justify-center' : isRight ? 'items-end justify-end' : 'items-start justify-start';

  const isCenteredLayout = config?.layoutStyle === 'centered';
  const isReversedLayout = config?.layoutStyle === 'split-reversed';

  // Font selections mapping
  const fontClass = config?.fontFamily === 'mono' ? 'font-mono' 
    : config?.fontFamily === 'serif' ? 'font-serif' 
    : config?.fontFamily === 'grotesk' ? 'font-sans font-bold' 
    : config?.fontFamily === 'space' ? 'font-sans tracking-wide font-black' 
    : 'font-sans';

  return (
    <section
      id="home"
      style={{ backgroundColor: config?.backgroundColor || '#020617' }}
      className={`relative min-h-screen flex flex-col items-center justify-center ${config?.customStyles?.paddingY || 'pt-32 pb-20'} overflow-hidden transition-all duration-300`}
    >
      {/* Background dot grid overlay matching screenshot */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-35"></div>
      
      {/* Decorative colored glow radial spots */}
      <div className="absolute top-[15%] left-[5%] w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl z-0 pointer-events-none"></div>
      <div className="absolute bottom-[15%] right-[5%] w-[450px] h-[450px] bg-blue-500/5 rounded-full blur-3xl z-0 pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full">
        {isCenteredLayout ? (
          // Centered layout option (Fully Centered UI)
          <div className={`flex flex-col ${flexAlignmentClass} space-y-8 max-w-3xl mx-auto ${textAlignmentClass} ${fontClass}`}>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center space-x-2 bg-[#020617]/40 border border-cyan-500/25 px-4.5 py-1.5 rounded-full text-xs font-mono text-cyan-400 w-fit shadow-md"
            >
              <span className="text-cyan-400 font-extrabold text-xs">↗</span>
              <span className="font-bold tracking-wider uppercase text-[9px]">{badgeText}</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-white leading-[1.12]"
            >
              {renderTitle(titleText)}
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-zinc-400 text-sm sm:text-base leading-relaxed font-normal max-w-2xl"
            >
              {descText}
            </motion.p>

            {/* Bullets */}
            {bulletsList && bulletsList.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-wrap items-center justify-center gap-4 py-2"
              >
                {bulletsList.map((bullet, idx) => (
                  <div key={idx} className="flex items-center space-x-2 text-xs sm:text-sm text-slate-300 bg-slate-900/60 px-3 py-1.5 rounded-lg border border-slate-800">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span className="font-semibold leading-tight">{bullet}</span>
                  </div>
                ))}
              </motion.div>
            )}

            {/* Video embed or custom promo frames (Elementor like!) */}
            {config?.videoUrl && (
              <div className="w-full max-w-xl aspect-video rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl mt-4">
                <iframe
                  src={config.videoUrl}
                  title="Page Builder Embedded Video Frame"
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
            )}

            {/* CTA panel */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap items-center justify-center gap-4 pt-4"
            >
              <button
                onClick={handleHireClick}
                className="flex items-center justify-center space-x-2.5 bg-[#00F0FF] hover:bg-cyan-455 text-slate-950 font-black px-7 py-3.5 rounded-xl text-xs tracking-wider uppercase transition-all shadow-[0_0_20px_rgba(0,240,255,0.35)] hover:shadow-[0_0_30px_rgba(0,240,255,0.5)] cursor-pointer"
                id="cta-hire-robiul"
              >
                <span>Hire Robiul</span>
                <ArrowRight className="w-4 h-4 text-slate-950 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={handleDownloadCV}
                className="flex items-center justify-center space-x-2 bg-transparent hover:bg-zinc-900/30 text-white border border-zinc-800 hover:border-zinc-700 px-7 py-3.5 rounded-xl font-bold text-xs tracking-wider uppercase transition-all shadow-md active:translate-y-0.5 cursor-pointer"
                id="cta-interactive-cv"
              >
                <FileText className="w-4 h-4 text-zinc-400 mr-1.5" />
                <span>Interactive CV / Resume</span>
              </button>
            </motion.div>
          </div>
        ) : (
          // Standard and reversed split column builders (Matches Screenshot perfectly)
          <div className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${fontClass}`}>
            
            {/* Left Column (Content segment) */}
            <div className={`lg:col-span-7 ${textAlignmentClass} space-y-6 ${isReversedLayout ? 'lg:order-2' : ''}`}>
              
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center space-x-2 bg-[#020617]/40 border border-cyan-500/25 px-4.5 py-1.5 rounded-full text-xs font-mono text-cyan-400 w-fit shadow-sm shadow-cyan-950/20"
              >
                <span className="text-cyan-400 font-extrabold text-xs">↗</span>
                <span className="font-bold tracking-wider uppercase text-[9.5px] font-mono">{badgeText}</span>
              </motion.div>

              <div className="space-y-2">
                <motion.h1 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-white leading-[1.12]"
                >
                  {renderTitle(titleText)}
                </motion.h1>
              </div>

              <motion.p 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-zinc-400/95 text-sm sm:text-base leading-relaxed max-w-2xl font-normal"
              >
                {descText}
              </motion.p>

              {bulletsList && bulletsList.length > 0 && (
                <motion.div 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-2"
                >
                  {bulletsList.map((bullet, idx) => (
                    <div key={idx} className="flex items-center space-x-3 text-xs sm:text-sm text-slate-300 justify-start">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                      <span className="font-semibold leading-tight">{bullet}</span>
                    </div>
                  ))}
                </motion.div>
              )}

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex flex-wrap items-center gap-4 pt-4"
              >
                <button
                  onClick={handleHireClick}
                  className="flex items-center justify-center space-x-2.5 bg-[#00F0FF] hover:bg-cyan-400 text-[#020617] font-black px-7 py-3.5 rounded-xl text-xs tracking-wider uppercase transition-all shadow-[0_0_20px_rgba(0,240,255,0.35)] hover:shadow-[0_0_30px_rgba(0,240,255,0.55)] group cursor-pointer"
                  id="cta-hire-robiul"
                >
                  <span>Hire Robiul</span>
                  <ArrowRight className="w-4 h-4 text-slate-950 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={handleDownloadCV}
                  className="flex items-center justify-center space-x-2 bg-transparent hover:bg-zinc-900/30 text-white border border-zinc-800 hover:border-zinc-700 px-7 py-3.5 rounded-xl font-bold text-xs tracking-wider uppercase transition-all shadow-md active:translate-y-0.5 cursor-pointer"
                  id="cta-interactive-cv"
                >
                  <FileText className="w-4 h-4 text-zinc-400 mr-2 shrink-0" />
                  <span>Interactive CV / Resume</span>
                </button>
              </motion.div>

            </div>

            {/* Right Column (Visual media segment: Image headshot or dynamic video embed frame) */}
            <div className={`lg:col-span-5 relative flex justify-center lg:justify-end ${isReversedLayout ? 'lg:order-1' : ''}`}>
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                className="relative w-full max-w-[350px] sm:max-w-[400px] group select-none"
              >
                {/* Stunning Ambient Halo Backlight overlay matching screenshot */}
                <div className="absolute -inset-2 bg-gradient-to-tr from-cyan-500/20 via-blue-600/10 to-cyan-400/30 rounded-[32px] blur-3xl opacity-90 group-hover:opacity-100 transition-opacity duration-700 -z-10 pointer-events-none"></div>
                <div className="absolute -inset-1.5 bg-cyan-400/10 rounded-[32px] blur-xl opacity-75 -z-10 pointer-events-none"></div>

                <div className="relative w-full aspect-[3/4] bg-[#020512] border-2 border-[#00F0FF]/80 group-hover:border-[#00F0FF] rounded-[24px] overflow-hidden shadow-[0_0_30px_rgba(0,240,255,0.25)] group-hover:shadow-[0_0_40px_rgba(0,240,255,0.4)] transition-all duration-500">
                  {config?.videoUrl ? (
                    // Display modern YouTube Embed instead of photo if video is built
                    <iframe
                      src={config.videoUrl}
                      title="Embedded Builder Promotion"
                      className="w-full h-full border-0 absolute inset-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  ) : (
                    // Default / custom image frame
                    <img
                      src={config?.imageUrl || robiulHeadshot}
                      alt="Robiul Hossain Profile Portals"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-all duration-700 ease-out scale-100 group-hover:scale-102 filter brightness-[0.98] absolute inset-0"
                    />
                  )}
                </div>
              </motion.div>
            </div>

          </div>
        )}
      </div>
    </section>
  );
}
