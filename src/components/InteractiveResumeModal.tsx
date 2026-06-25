import React, { useRef, useState } from 'react';
import { 
  FileText, 
  X, 
  Printer, 
  Calendar, 
  Briefcase, 
  GraduationCap, 
  User, 
  MapPin, 
  Mail, 
  Phone, 
  Linkedin, 
  CheckCircle2, 
  Award,
  Sparkles,
  Sun,
  Moon,
  BookOpen,
  HeartHandshake,
  ShieldCheck,
  Building
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import robiulHeadshot from '../assets/images/robiul_headshot_1779877270807.png';

import { JobExperience } from '../types';
import { ROBIUL_CERTIFICATIONS } from '../data/seedData';

interface InteractiveResumeModalProps {
  onClose: () => void;
  experiences?: JobExperience[];
}

export default function InteractiveResumeModal({ onClose, experiences }: InteractiveResumeModalProps) {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const printAreaRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    const printContent = printAreaRef.current?.innerHTML;
    if (!printContent) return;

    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    document.body.appendChild(iframe);

    const doc = iframe.contentWindow?.document || iframe.contentDocument;
    if (doc) {
      doc.open();
      doc.write(`
        <html>
          <head>
            <title>Robiul_Hossain_CV_Resume</title>
            <style>
              @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@500;600;700;900&display=swap');
              body {
                font-family: 'Inter', sans-serif;
                background-color: #ffffff;
                color: #0f172a;
                margin: 0;
                padding: 30px;
                line-height: 1.4;
                font-size: 10.5px;
                -webkit-print-color-adjust: exact;
                print-color-adjust: exact;
              }
              h1, h2, h3, h4, h5, h6 {
                font-family: 'Space Grotesk', sans-serif;
                color: #0f172a;
                margin: 0;
                font-weight: 700;
              }
              h1 { font-size: 20px; text-transform: uppercase; letter-spacing: -0.01em; margin-bottom: 2px; }
              .sub-title { font-size: 10px; font-weight: 700; color: #0284c7; letter-spacing: 0.05em; text-transform: uppercase; }
              .address-note { color: #475569; font-size: 9px; margin-top: 2px; }
              .header-section { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #0f172a; padding-bottom: 12px; margin-bottom: 15px; }
              .contact-panel { font-size: 9.5px; color: #334155; text-align: right; }
              .info-grid { display: grid; grid-template-columns: 7fr 5fr; gap: 20px; }
              .section-heading { font-family: 'Space Grotesk', sans-serif; color: #0f172a; font-size: 11px; font-weight: 900; text-transform: uppercase; letter-spacing: 0.08em; padding-bottom: 3px; border-bottom: 1.5px solid #cbd5e1; margin-top: 15px; margin-bottom: 8px; }
              .objective-text { text-align: justify; font-size: 10px; color: #1e293b; line-height: 1.5; margin-bottom: 10px; }
              .experience-block { margin-bottom: 10px; }
              .experience-header { display: flex; justify-content: space-between; font-weight: 700; font-size: 10px; color: #0f172a; }
              .experience-sub { color: #475569; font-size: 9.5px; margin-bottom: 2px; font-weight: 500; }
              .edu-item { margin-bottom: 8px; }
              .edu-header { display: flex; justify-content: space-between; font-weight: 700; font-size: 10.5px; }
              .edu-meta { color: #475569; font-size: 9px; }
              .skill-group { margin-bottom: 6px; }
              .skill-label { font-weight: 700; font-size: 9.5px; color: #1e293b; display: inline; }
              .skill-content { font-size: 9.5px; color: #334155; display: inline; }
              .bullet-list { margin: 3px 0; padding-left: 15px; font-size: 9.5px; color: #334155; }
              .bullet-list li { margin-bottom: 2px; }
              .personal-info-table { width: 100%; border-collapse: collapse; margin-top: 5px; font-size: 9px; }
              .personal-info-table td { padding: 3px 0; border-bottom: 1px solid #f1f5f9; color: #334155; }
              .personal-info-table td.lbl { font-weight: 700; color: #475569; width: 35%; }
              .references-flex { display: flex; gap: 15px; margin-top: 8px; }
              .ref-card { flex: 1; border: 1px solid #e2e8f0; border-radius: 6px; padding: 10px; background-color: #f8fafc; font-size: 9px; }
              .ref-title { font-weight: 700; font-size: 10px; color: #0f172a; margin-bottom: 2px; }
              .ref-meta { color: #475569; margin-bottom: 3px; }
              .headshot-img-print { width: 85px; height: 105px; object-cover: cover; border-radius: 4px; border: 1px solid #e2e8f0; margin-left: 15px; }
              @media print {
                body { padding: 0; }
                .no-print { display: none; }
              }
            </style>
          </head>
          <body>
            <div>${printContent}</div>
            <script>
              window.onload = function() {
                window.print();
                setTimeout(function() {
                  window.frameElement.parentNode.removeChild(window.frameElement);
                }, 500);
              };
            </script>
          </body>
        </html>
      `);
      doc.close();
    }
  };

  return (
    <div 
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md overflow-y-auto"
      id="interactive-resume-modal-overlay"
    >
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ type: 'spring', duration: 0.5 }}
        className="relative w-full max-w-5xl bg-slate-950 border border-slate-900 rounded-3xl shadow-2xl overflow-hidden flex flex-col my-4 h-auto max-h-[92vh]"
        id="interactive-resume-modal-card"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-900/40 border-b border-slate-900 sticky top-0 z-30 backdrop-blur-md">
          <div className="flex items-center space-x-2">
            <span className="p-1 px-2 bg-cyan-950/80 border border-cyan-800/40 rounded-lg text-cyan-400 font-bold flex items-center gap-1">
              <FileText className="w-4 h-4 text-cyan-400" />
              <span className="text-[10px] uppercase tracking-wider font-mono">CV Portal</span>
            </span>
            <span className="text-xs sm:text-sm font-mono font-bold uppercase tracking-widest text-slate-300">
              Interactive CV / Resume Specifications
            </span>
          </div>

          <div className="flex items-center space-x-3">
            {/* Theme Toggle option */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl border border-slate-800 hover:border-slate-700 bg-slate-950 text-slate-400 hover:text-white text-xs font-mono transition-all"
              title="Toggle Light/Dark layout option"
            >
              {isDarkMode ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span className="hidden sm:inline">Paper Mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-indigo-400" />
                  <span className="hidden sm:inline">Obsidian Mode</span>
                </>
              )}
            </button>

            <button 
              type="button"
              onClick={onClose}
              className="p-1.5 bg-slate-900 hover:bg-slate-800 rounded-xl text-slate-400 hover:text-white transition-all border border-slate-800"
              id="close-resume-modal-btn"
              aria-label="Close CV View"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Canvas containing Resume Layout */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 bg-slate-950 flex justify-center">
          
          {/* Paper Frame */}
          <div 
            className={`w-full max-w-4xl p-6 sm:p-10 rounded-2xl shadow-xl transition-all duration-300 border text-left ${
              isDarkMode 
                ? 'bg-slate-950 border-slate-900 text-slate-100 shadow-cyan-950/10' 
                : 'bg-white border-slate-200 text-slate-900 shadow-slate-200/50'
            }`}
          >
            {/* Printable Area Wrapper */}
            <div ref={printAreaRef} id="printable-cv-form" className="w-full space-y-6">
              
              {/* HEADER SECTION PRINTABLE */}
              <div className={`flex flex-col sm:flex-row justify-between items-start pb-6 border-b-2 gap-4 ${
                isDarkMode ? 'border-cyan-500/20' : 'border-slate-900'
              }`}>
                {/* Header Information details */}
                <div className="space-y-2">
                  <h1 className={`text-3xl sm:text-4xl font-black tracking-tight font-sans uppercase leading-none ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  }`}>
                    Robiul Hossain
                  </h1>
                  <p className="text-xs font-mono font-extrabold text-cyan-500 uppercase tracking-widest">
                    FMCG Sales &amp; Growth Specialist (Digital Operations)
                  </p>
                  <p className={`text-xs max-w-lg leading-relaxed ${
                    isDarkMode ? 'text-slate-400' : 'text-slate-600'
                  }`}>
                    House-jo24/1-B, Road-10, Gudarghat, Badda, Dhaka-1212
                  </p>
                  
                  {/* Digital contact tags */}
                  <div className="flex flex-wrap gap-x-4 gap-y-1.5 pt-1 text-xs">
                    <div className="flex items-center gap-1.5 font-mono">
                      <Phone className="w-3.5 h-3.5 text-cyan-500" />
                      <a href="tel:01638-335832" className="hover:underline font-bold">01638-335832</a>
                    </div>
                    <div className="flex items-center gap-1.5 font-mono">
                      <Mail className="w-3.5 h-3.5 text-cyan-500" />
                      <a href="mailto:robiulhossain.contact@gmail.com" className="hover:underline">robiulhossain.contact@gmail.com</a>
                    </div>
                    <div className="flex items-center gap-1.5 font-mono">
                      <Linkedin className="w-3.5 h-3.5 text-cyan-500" />
                      <a href="https://www.linkedin.com/in/robiulhossain-info" target="_blank" rel="noreferrer" className="hover:underline">linkedin.com/in/robiulhossain-info</a>
                    </div>
                  </div>
                </div>

                {/* Right side portrait frame (Matches PDF exact image layout) */}
                <div className="flex sm:flex-col items-center justify-end">
                  <div className={`relative w-[100px] h-[125px] overflow-hidden rounded-lg border shadow-md shrink-0 ${
                    isDarkMode ? 'border-zinc-800' : 'border-slate-300'
                  }`}>
                    <img 
                      src={robiulHeadshot} 
                      alt="Robiul Hossain Profile" 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  {/* In printable area, use the real image for direct inline rendering */}
                  <img 
                    src={robiulHeadshot} 
                    alt="Robiul Hossain Profile Print" 
                    className="hidden headshot-img-print"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              {/* CAREER OBJECTIVE */}
              <div className="space-y-2 text-left">
                <h3 className={`text-xs font-mono font-extrabold uppercase tracking-widest border-b pb-1 ${
                  isDarkMode ? 'text-cyan-400 border-slate-900' : 'text-slate-900 border-slate-200'
                }`}>
                  Career Objective
                </h3>
                <p className={`text-xs leading-relaxed text-justify whitespace-normal ${
                  isDarkMode ? 'text-slate-350' : 'text-slate-700'
                }`}>
                  Results-driven FMCG Sales Professional with nearly 4 years of experience at Kohinoor Chemical Company Bangladesh Ltd, Anfords Bangladesh Ltd, and Globe Soft Drinks Ltd. Proven ability to expand market share, build robust distributor networks, and drive continuous revenue growth. Tech-savvy and adaptable, equipped with practical accounting (TallyPrime) and AI-driven operations skills through recent Small Business Management training. Seeking a challenging role to leverage my analytical, digital, and sales expertise for organizational success.
                </p>
              </div>

              {/* TWO COLUMN GRID LAYOUT */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* LEFT COLUMN: PROFESSIONAL EXPERIENCE */}
                <div className="lg:col-span-7 space-y-6">
                  
                  <div className="space-y-4">
                    <h3 className={`text-xs font-mono font-extrabold uppercase tracking-widest border-b pb-1 flex items-center gap-1.5 ${
                      isDarkMode ? 'text-cyan-400 border-slate-900' : 'text-slate-900 border-slate-200'
                    }`}>
                      <Briefcase className="w-4 h-4 text-cyan-500" />
                      Professional Experience
                    </h3>

                    <div className="space-y-5">
                      {/* Job 1 */}
                      <div className="space-y-1">
                        <div className="flex justify-between items-start">
                          <h4 className={`text-sm font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            Business Operations &amp; Growth Manager (Digital Marketing)
                          </h4>
                        </div>
                        <p className="text-xs font-mono font-semibold text-cyan-500">Galib's Laptop • Dhaka</p>
                        <p className={`text-[11px] font-mono font-bold leading-none ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                          Period: 1st May 2025 To Till Now
                        </p>
                        <ul className="list-disc pl-4 space-y-1 text-xs text-slate-600 dark:text-slate-350 mt-1">
                          <li>Leading business operation systems and strategic growth through data-driven digital marketing campaigns.</li>
                          <li>Managing end-to-end Meta Marketing suite integrations, including Meta Pixel setup, Conversion API configuration for server-side event tracking, and advanced audience segmentation.</li>
                        </ul>
                      </div>

                      {/* Job 2 */}
                      <div className="space-y-1">
                        <div className="flex justify-between items-start">
                          <h4 className={`text-sm font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            Sales Representative (SR)
                          </h4>
                        </div>
                        <p className="text-xs font-mono font-semibold text-cyan-500">Kohinoor Chemical Company Bangladesh Ltd. • Dhaka</p>
                        <p className={`text-[11px] font-mono font-bold leading-none ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                          Period: 1st May 2025 To 31 December 2025
                        </p>
                        <ul className="list-disc pl-4 space-y-1 text-xs text-slate-600 dark:text-slate-350 mt-1">
                          <li>Represented premium FMCG products at Bangladesh's oldest fast-moving consumer goods enterprise, driving territory expansion.</li>
                          <li>Managed distributor logistics, ledger records, and customer accounts while maintaining absolute accuracy in financial receipts.</li>
                        </ul>
                      </div>

                      {/* Job 3 */}
                      <div className="space-y-1">
                        <div className="flex justify-between items-start">
                          <h4 className={`text-sm font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            Sales Officer (SO)
                          </h4>
                        </div>
                        <p className="text-xs font-mono font-semibold text-cyan-500">Anfords Bangladesh Ltd. • Dhaka</p>
                        <p className={`text-[11px] font-mono font-bold leading-none ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                          Period: 1st December 2023 To 30 April 2025
                        </p>
                        <ul className="list-disc pl-4 space-y-1 text-xs text-slate-600 dark:text-slate-350 mt-1">
                          <li>Supervised sales volume targets, wholesale channels, and secondary sales structures in assigned territories.</li>
                          <li>Spearheaded business development by identifying, auditing, and organizing high-yield distributor networks.</li>
                        </ul>
                      </div>

                      {/* Job 4 */}
                      <div className="space-y-1">
                        <div className="flex justify-between items-start">
                          <h4 className={`text-sm font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            Area Sales Officer (ASO)
                          </h4>
                        </div>
                        <p className="text-xs font-mono font-semibold text-cyan-500">Globe Soft Drinks Ltd. • Dhaka</p>
                        <p className={`text-[11px] font-mono font-bold leading-none ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                          Period: 1st December 2021 To 30 November 2023
                        </p>
                        <ul className="list-disc pl-4 space-y-1 text-xs text-slate-600 dark:text-slate-350 mt-1">
                          <li>Directed area sales distributions and coordinated logistics pipelines for a major Bangladeshi beverage company.</li>
                          <li>Analyzed competitor promotions to design countermeasures and maintain trade shelf dominant positions.</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* TRAINING & CERTIFICATIONS */}
                  <div className="space-y-4">
                    <h3 className={`text-xs font-mono font-extrabold uppercase tracking-widest border-b pb-1 flex items-center gap-1.5 ${
                      isDarkMode ? 'text-cyan-400 border-slate-900' : 'text-slate-900 border-slate-200'
                    }`}>
                      <Award className="w-4 h-4 text-cyan-500" />
                      Training &amp; Certifications
                    </h3>

                    <div className="space-y-4">
                      {ROBIUL_CERTIFICATIONS.map((cert) => (
                        <div key={cert.id} className="space-y-1">
                          <h4 className={`text-xs font-bold uppercase tracking-wide ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                            {cert.title}
                          </h4>
                          <p className="text-[11px] font-mono font-bold text-slate-500 uppercase">
                            {cert.institution} // {cert.duration}
                          </p>
                          {cert.description && (
                            <p className={`text-[11px] font-medium leading-relaxed ${isDarkMode ? 'text-slate-450' : 'text-slate-500'}`}>
                              {cert.description}
                            </p>
                          )}
                          <p className={`text-xs font-semibold leading-tight mt-1 ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                            <span className="font-bold text-cyan-500">Skills Gained:</span> {cert.skillsGained.join(', ')}
                          </p>
                          {cert.credentialId && (
                            <p className="text-[10px] font-mono font-medium text-slate-400">
                              Credential Serial: <span className="font-bold text-cyan-600 dark:text-cyan-400">{cert.credentialId}</span>
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

                {/* RIGHT COLUMN: EDUCATION, SKILLS, VOLUNTEER, PERSONAL */}
                <div className="lg:col-span-5 space-y-6">
                  
                  {/* EDUCATION */}
                  <div className="space-y-4">
                    <h3 className={`text-xs font-mono font-extrabold uppercase tracking-widest border-b pb-1 flex items-center gap-1.5 ${
                      isDarkMode ? 'text-cyan-400 border-slate-900' : 'text-slate-900 border-slate-200'
                    }`}>
                      <GraduationCap className="w-4 h-4 text-cyan-500" />
                      Education
                    </h3>

                    <div className="space-y-3">
                      {/* Edu 1 */}
                      <div>
                        <h4 className={`text-xs font-bold leading-tight ${isDarkMode ? 'text-white' : 'text-slate-905'}`}>
                          Bachelor of Business Studies (BBS)
                        </h4>
                        <p className="text-[11px] text-slate-500 font-medium leading-none mt-0.5">
                          Sonaimuri Government College
                        </p>
                        <p className="text-[10px] font-mono text-cyan-500 font-bold leading-relaxed">
                          Group: Business Studies | Status: 3rd Year (Ongoing)
                        </p>
                      </div>

                      {/* Edu 2 */}
                      <div>
                        <h4 className={`text-xs font-bold leading-tight ${isDarkMode ? 'text-white' : 'text-slate-905'}`}>
                          Higher Secondary Certificate (HSC)
                        </h4>
                        <p className="text-[11px] text-slate-500 font-medium leading-none mt-0.5">
                          Kankirhat College
                        </p>
                        <p className="text-[10px] font-mono text-cyan-500 font-bold leading-relaxed">
                          Group: Business Studies | Year: 2021
                        </p>
                      </div>

                      {/* Edu 3 */}
                      <div>
                        <h4 className={`text-xs font-bold leading-tight ${isDarkMode ? 'text-white' : 'text-slate-905'}`}>
                          Secondary School Certificate (SSC)
                        </h4>
                        <p className="text-[11px] text-slate-500 font-medium leading-none mt-0.5">
                          Dattapara Nabadiganta High School
                        </p>
                        <p className="text-[10px] font-mono text-cyan-500 font-bold leading-relaxed">
                          Group: Business Studies | Year: 2019
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* KNOWLEDGE & HARD SKILLS */}
                  <div className="space-y-4">
                    <h3 className={`text-xs font-mono font-extrabold uppercase tracking-widest border-b pb-1 flex items-center gap-1.5 ${
                      isDarkMode ? 'text-cyan-400 border-slate-900' : 'text-slate-900 border-slate-200'
                    }`}>
                      <Sparkles className="w-4 h-4 text-cyan-500" />
                      Hard Skills
                    </h3>

                    <div className="space-y-3 text-xs leading-relaxed">
                      <div>
                        <strong className="text-cyan-500 uppercase tracking-widest text-[9.5px] font-mono block mb-0.5">Sales &amp; Marketing:</strong>
                        <span className={isDarkMode ? 'text-slate-300' : 'text-slate-700'}>
                          Field Sales, Market Share Expansion, Distributor Management, Digital Marketing, SEO Content Strategy, lending page, Data Analytics.
                        </span>
                      </div>
                      <div>
                        <strong className="text-cyan-500 uppercase tracking-widest text-[9.5px] font-mono block mb-0.5">Digital Marketing Tools:</strong>
                        <span className={isDarkMode ? 'text-slate-300' : 'text-slate-700'}>
                          Meta Ads, Meta Pixel, Conversion API, Microsoft Clarity, Google Ads, Google Analytics, Google Keyword Planner, Ubersuggest, Mailchimp, WordPress.
                        </span>
                      </div>
                      <div>
                        <strong className="text-cyan-500 uppercase tracking-widest text-[9.5px] font-mono block mb-0.5">Accounting &amp; Finance:</strong>
                        <span className={isDarkMode ? 'text-slate-300' : 'text-slate-700'}>
                          TallyPrime, Financial Statements, Ledger Management (Receivable/Payable/Store), Financial Vouchers (Receipt, Payment, Contra).
                        </span>
                      </div>
                      <div>
                        <strong className="text-cyan-500 uppercase tracking-widest text-[9.5px] font-mono block mb-0.5">Procurement &amp; Admin:</strong>
                        <span className={isDarkMode ? 'text-slate-300' : 'text-slate-700'}>
                          Purchase Requisition, Quotations, Work/Purchase Orders, Price Comparison, Invoice/Bill Processing.
                        </span>
                      </div>
                      <div>
                        <strong className="text-cyan-500 uppercase tracking-widest text-[9.5px] font-mono block mb-0.5">Software &amp; IT / Generative AI:</strong>
                        <span className={isDarkMode ? 'text-slate-300' : 'text-slate-700'}>
                          Advanced MS Excel (Pivot Table, X/VLOOKUP, IF, Data Validation), Google Sheets, ChatGPT, Google AI Studio, Gemini, Claude, Gamma, NotebookLM, Canva AI.
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* SOFT SKILLS */}
                  <div className="space-y-3">
                    <h4 className="text-[10px] font-mono font-bold tracking-widest text-cyan-500 uppercase">
                      Soft Skills
                    </h4>
                    <ul className="list-disc pl-4 text-xs space-y-1 text-slate-600 dark:text-slate-350">
                      <li>Strategic thinking and complex problem-solving.</li>
                      <li>Persuasive communication and expert negotiation.</li>
                      <li>Adaptive time management in fast-paced environments.</li>
                    </ul>
                  </div>

                  {/* VOLUNTEER EXPERIENCE */}
                  <div className="space-y-4">
                    <h3 className={`text-xs font-mono font-extrabold uppercase tracking-widest border-b pb-1 flex items-center gap-1.5 ${
                      isDarkMode ? 'text-cyan-400 border-slate-900' : 'text-slate-900 border-slate-200'
                    }`}>
                      <HeartHandshake className="w-4 h-4 text-cyan-500" />
                      Volunteer Experience
                    </h3>

                    <div className="space-y-1.5">
                      <h4 className={`text-xs font-bold uppercase tracking-wide ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                        Active Volunteer
                      </h4>
                      <p className="text-[11px] font-mono font-bold text-slate-505 uppercase">
                        As-Sunnah Foundation
                      </p>
                      <ul className="list-disc pl-4 space-y-1 text-xs text-slate-600 dark:text-slate-350">
                        <li>Coordinated massive food distribution programs during seasonal events.</li>
                        <li>Organized efficient logistics for high-profile community sports activities.</li>
                      </ul>
                    </div>
                  </div>

                  {/* PERSONAL INFORMATION */}
                  <div className="space-y-4">
                    <h3 className={`text-xs font-mono font-extrabold uppercase tracking-widest border-b pb-1 flex items-center gap-1.5 ${
                      isDarkMode ? 'text-cyan-400 border-slate-900' : 'text-slate-900 border-slate-200'
                    }`}>
                      <User className="w-4 h-4 text-cyan-500" />
                      Personal Information
                    </h3>

                    <div className={`p-4 border rounded-xl font-sans text-xs space-y-2.5 ${
                      isDarkMode ? 'bg-slate-900/40 border-slate-900' : 'bg-slate-50 border-slate-100'
                    }`}>
                      <div className="flex justify-between border-b pb-1.5 border-slate-500/10">
                        <span className="font-medium text-slate-500">Date of Birth:</span>
                        <span className="font-bold">01 Jan, 2002</span>
                      </div>
                      <div className="flex justify-between border-b pb-1.5 border-slate-500/10">
                        <span className="font-medium text-slate-500">Gender / Marital:</span>
                        <span className="font-bold">Male | Unmarried</span>
                      </div>
                      <div className="flex justify-between border-b pb-1.5 border-slate-500/10">
                        <span className="font-medium text-slate-500">Nationality / Religion:</span>
                        <span className="font-bold">Bangladeshi | Islam</span>
                      </div>
                      <div className="flex justify-between border-b pb-1.5 border-slate-500/10">
                        <span className="font-medium text-slate-500">Birth Reg. No:</span>
                        <span className="font-mono font-bold">6922276263</span>
                      </div>
                      <div className="flex justify-between border-b pb-1.5 border-slate-500/10">
                        <span className="font-medium text-slate-500">Blood Group:</span>
                        <span className="font-bold">AB(+)</span>
                      </div>
                      <div className="flex justify-between border-b pb-1.5 border-slate-500/10">
                        <span className="font-medium text-slate-500">Height / Weight:</span>
                        <span className="font-bold">1.65m / 55kg</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="font-medium text-slate-500">Permanent Address:</span>
                        <span className="font-bold leading-tight">Hossain Ali Dorvesh Bari, Rajibpur, Sonaimuri, Sonaimuri, Noakhali-3827</span>
                      </div>
                    </div>
                  </div>

                </div>

              </div>

            </div>
          </div>

        </div>

        {/* Footer toolbar inside Modal overlay */}
        <div className="px-6 py-4 bg-slate-900 border-t border-slate-900 flex items-center justify-end sticky bottom-0 z-30">
          <button 
            type="button"
            onClick={handlePrint}
            className="flex items-center justify-center space-x-2 bg-slate-950 hover:bg-slate-900 text-slate-200 hover:text-white border border-slate-800 hover:border-cyan-500/40 px-5 py-2.5 rounded-xl font-bold text-xs tracking-wide transition-all shadow-md active:translate-y-0.5 mr-3"
            id="print-specification-btn"
          >
            <Printer className="w-3.5 h-3.5 text-cyan-400" />
            <span>Print Specifications</span>
          </button>

          <button 
            type="button"
            onClick={onClose}
            className="flex items-center justify-center space-x-2 bg-gradient-to-r from-sky-450 to-[#00F0FF] hover:from-sky-500 hover:to-cyan-400 text-slate-950 font-black px-6 py-2.5 rounded-xl text-xs tracking-wide transition-all shadow-md active:translate-y-0.5"
            id="close-specification-view-btn"
          >
            <span>Close View</span>
          </button>
        </div>

      </motion.div>
    </div>
  );
}
