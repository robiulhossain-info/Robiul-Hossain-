import React, { useState } from 'react';
import { 
  GraduationCap, 
  MapPin, 
  Calendar, 
  Award, 
  CheckCircle2, 
  ArrowRight, 
  X, 
  BookOpen 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ROBIUL_EDUCATION, ROBIUL_CERTIFICATIONS } from '../data/seedData';
import robiulHeadshot from '../assets/images/robiul_headshot_1779877270807.png';

export default function Education() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const highlights = [
    'Ongoing BBS Academic Studies (Sonaimuri Government College)',
    'As-Sunnah Residential Small Business Management Certification',
    'Validated Technical Ledger Bookkeeping & TallyPrime Certs'
  ];

  return (
    <section 
      id="education" 
      className="relative min-h-[80vh] py-24 overflow-hidden bg-[#020617] border-t border-slate-900/60"
    >
      <div className="absolute inset-0 z-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-40"></div>
      <div className="absolute bottom-[10%] left-[-10%] w-72 h-72 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full">
        
        {/* Integrated Qualifications Grid Panel */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
          
          {/* Degrees */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center space-x-2 border-b border-slate-900 pb-3 mb-4">
              <GraduationCap className="w-5 h-5 text-cyan-400" />
              <h4 className="text-base font-bold text-white uppercase tracking-wider font-mono">Academic Baseline</h4>
            </div>

            <div className="space-y-4">
              {ROBIUL_EDUCATION.map((edu, idx) => (
                <div 
                  key={edu.id || idx}
                  className="bg-slate-950 border border-slate-900 p-5 rounded-2xl hover:border-cyan-500/10 transition-colors"
                >
                  <span className="inline-block px-2.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-400 uppercase">
                    {edu.periodOrYear}
                  </span>
                  <h5 className="text-base font-bold text-white mt-1.5 leading-snug">
                    {edu.degree}
                  </h5>
                  <p className="text-xs text-slate-400 font-medium">
                    {edu.institution}
                  </p>
                  <div className="flex items-center space-x-3 mt-3 pt-3 border-t border-slate-900/60 text-xs text-slate-500 font-mono">
                    <span>Department: {edu.group}</span>
                    {edu.gpaOrStatus && (
                      <>
                        <span>•</span>
                        <span className="text-cyan-455 font-semibold">{edu.gpaOrStatus}</span>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Course Certifications */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center space-x-2 border-b border-slate-900 pb-3 mb-4">
              <Award className="w-5 h-5 text-cyan-400" />
              <h4 className="text-base font-bold text-white uppercase tracking-wider font-mono">Operations Certs</h4>
            </div>

            <div className="space-y-4">
              {ROBIUL_CERTIFICATIONS.map((cert, index) => (
                <div 
                  key={cert.id || index}
                  className="bg-slate-950 border border-slate-900 p-6 rounded-2xl relative overflow-hidden"
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-wider block">
                        {cert.institution}
                      </span>
                      <h5 className="text-base font-bold text-white mt-0.5">
                        {cert.title}
                      </h5>
                    </div>
                    <span className="px-2.5 py-1 bg-slate-900 border border-slate-800 rounded font-mono text-[9px] text-slate-400 uppercase">
                      {cert.duration}
                    </span>
                  </div>

                  {cert.description && (
                    <p className="text-xs text-slate-400 leading-normal mb-4">
                      {cert.description}
                    </p>
                  )}

                  <div className="bg-slate-900/30 border border-slate-900 px-4 py-3.5 rounded-xl space-y-2">
                    <span className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-wider block">
                      Key Core Validations Gained
                    </span>
                    <ul className="space-y-1.5 pl-0.5">
                      {cert.skillsGained.map((skill, sIdx) => (
                        <li key={sIdx} className="flex items-start text-xs text-slate-300 leading-relaxed">
                          <span className="text-cyan-400 mr-2 shrink-0">✔</span>
                          <span>{skill}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {cert.credentialId && (
                    <div className="mt-4 pt-3 border-t border-slate-900/60 flex items-center justify-between text-[11px] font-mono text-slate-500">
                      <span>Certification ID:</span>
                      <span className="text-cyan-400/90 font-bold select-all tracking-tight bg-slate-900/50 px-2 py-0.5 rounded border border-slate-800/40">
                        {cert.credentialId}
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
