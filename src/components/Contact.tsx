import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  MessageSquare, 
  Send, 
  CheckCircle2, 
  ArrowRight, 
  X, 
  Award,
  Link,
  ShieldCheck,
  Building,
  Linkedin,
  User
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ROBIUL_REFERENCES } from '../data/seedData';
import { addContactMessage, getGoogleSheetsConfig } from '../firebase/db';
import robiulHeadshot from '../assets/images/robiul_headshot_1779877270807.png';

export default function Contact() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form states
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('');
  const [message, setMessage] = useState('');
  
  // Google Sheets config state
  const [sheetsConfig, setSheetsConfig] = useState<any>(null);
  
  // Math Quiz parameters
  const [numA, setNumA] = useState(3);
  const [numB, setNumB] = useState(4);
  const [answerInput, setAnswerInput] = useState('');
  
  // Statuses
  const [formStatus, setFormStatus] = useState<'IDLE' | 'SENDING' | 'SUCCESS' | 'ERROR'>('IDLE');
  const [statusMsg, setStatusMsg] = useState('');

  // Re-generate anti-spam math quiz parameters
  const generateQuiz = () => {
    setNumA(Math.floor(Math.random() * 8) + 2);
    setNumB(Math.floor(Math.random() * 8) + 2);
    setAnswerInput('');
  };

  useEffect(() => {
    generateQuiz();

    // Retrieve Google Sheets Integration Config
    getGoogleSheetsConfig()
      .then((cfg) => {
        setSheetsConfig(cfg);
      })
      .catch((err) => console.error("Could not fetch Google Sheets integration configuration: ", err));

    // Fast, lightweight country discovery
    fetch('https://ipapi.co/json/')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.country_name) {
          setCountry(data.country_name);
        } else if (data && data.country) {
          setCountry(data.country);
        }
      })
      .catch(() => {
        // Fallback secondary locator API
        fetch('https://ip-api.com/json/')
          .then((res) => res.json())
          .then((data) => {
            if (data && data.country) {
              setCountry(data.country);
            } else {
              setCountry('Bangladesh');
            }
          })
          .catch(() => {
            setCountry('Bangladesh');
          });
      });
  }, []);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('SENDING');
    setStatusMsg('');

    // Safety arithmetic check
    const correctSum = numA + numB;
    if (parseInt(answerInput.trim(), 10) !== correctSum) {
      setFormStatus('ERROR');
      setStatusMsg('INSUFFICIENT AUTH: Arithmetic anti-spam answer is incorrect.');
      return;
    }

    try {
      const activeCountryStr = country.trim() || 'Bangladesh';

      // 1. Log message to Firestore logs
      const docId = await addContactMessage({
        name: name.trim(),
        email: email.trim(),
        country: activeCountryStr,
        subject: "General Portfolio Inquiry",
        message: message.trim()
      });

      // 2. Relay raw payload to user's Google Sheet if active
      let googleSheetsResultStr = "";
      if (sheetsConfig && sheetsConfig.enabled && sheetsConfig.scriptUrl) {
        try {
          const sheetRes = await fetch(sheetsConfig.scriptUrl, {
            method: 'POST',
            mode: 'cors',
            headers: {
              'Content-Type': 'text/plain;charset=utf-8'
            },
            body: JSON.stringify({
              name: name.trim(),
              country: activeCountryStr,
              email: email.trim(),
              message: message.trim()
            })
          });
          const sheetResult = await sheetRes.json();
          if (sheetResult && (sheetResult.success || sheetResult.status === 'success')) {
            googleSheetsResultStr = " & auto-appended to Google Sheet!";
          } else {
            console.error("Google Sheets App Script rejected payload: ", sheetResult);
            googleSheetsResultStr = " (Google Sheets sync rejected; saved to admin panel).";
          }
        } catch (sheetErr) {
          console.error("Failed to connect with Sheets Apps Script endpoint: ", sheetErr);
          googleSheetsResultStr = " (Google Sheets route offline; saved to admin panel).";
        }
      }

      if (docId && docId !== 'error') {
        setFormStatus('SUCCESS');
        setStatusMsg(`Inquiry received${googleSheetsResultStr}`);
        setName('');
        setEmail('');
        setMessage('');
        generateQuiz();
      } else {
        // Fallback email route in case Firestore is unprovisioned
        window.open(`mailto:robiulhossain.contact@gmail.com?subject=Portfolio Inquiry from ${name}&body=${message}`);
        setFormStatus('SUCCESS');
        setStatusMsg('Route Redirected: Direct email dispatch triggered via local app client.');
      }
    } catch (err: any) {
      setFormStatus('ERROR');
      setStatusMsg(err?.message || 'Transaction interrupted. Please retry.');
    }
  };

  const highlights = [
    'Secure database-reconciled inbox with anti-spam shields',
    'Verify references: Kohinoor Chemical & Anfords managers',
    'Open connection: Chatkhil, Noakhali & Dhaka Division'
  ];

  return (
    <section 
      id="contact" 
      className="relative min-h-[80vh] flex items-center justify-center py-24 overflow-hidden bg-[#020617] border-t border-slate-900/60"
    >
      <div className="absolute inset-0 z-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-40"></div>
      <div className="absolute bottom-[20%] right-[-10%] w-[450px] h-[450px] bg-cyan-950/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full space-y-10">
        
        <div className="border-b border-slate-900 pb-5 text-left">
          <h1 className="text-2xl sm:text-3xl font-black text-white flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-cyan-400" />
            <span>Inbound Channels &amp; Professional Contact</span>
          </h1>
          <p className="text-xs text-slate-500 font-mono mt-1">
            SECURE DIRECT PAYLOAD ROUTING // GLOBAL NETWORKING PORTS
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
          {/* Form column (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center space-x-2 border-b border-slate-900 pb-3 mb-2">
              <Send className="w-4.5 h-4.5 text-cyan-400" />
              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">Secure Submission</h4>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[9.5px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name"
                    className="w-full bg-slate-950 border border-slate-900 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-cyan-500/40"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9.5px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
                    Email address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="yourname@domain.com"
                    className="w-full bg-slate-950 border border-slate-900 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-cyan-500/40"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[9.5px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
                    Country
                  </label>
                  <input
                    type="text"
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="e.g. Bangladesh"
                    className="w-full bg-slate-950 border border-slate-900 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-cyan-500/40"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-[9.5px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
                  Message Content
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Please type detailed message parameters..."
                  className="w-full bg-slate-950 border border-slate-900 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-cyan-500/40 resize-none"
                ></textarea>
              </div>

              {/* Anti-spam Mathematics block */}
              <div className="p-4 bg-slate-900/35 border border-slate-900/80 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <span className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-widest block mb-1">
                    Arithmetic Fire Shield Quiz
                  </span>
                  <code className="text-sm font-semibold text-cyan-400 font-mono">
                    Solve: {numA} + {numB} = ?
                  </code>
                </div>

                <input
                  type="number"
                  required
                  value={answerInput}
                  onChange={(e) => setAnswerInput(e.target.value)}
                  placeholder="ANS"
                  className="w-20 bg-slate-950 border border-slate-900 rounded-lg px-3 py-1.5 text-center text-xs font-mono text-cyan-400 focus:outline-[#00F0FF]/40 outline-none"
                />
              </div>

              {/* Form actions and indicators */}
              <div className="pt-2 flex flex-col sm:flex-row items-center sm:justify-between gap-4">
                {formStatus === 'SUCCESS' && (
                  <div className="text-xs text-emerald-400 font-mono font-semibold flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Message logged securely into Firestore! {statusMsg}</span>
                  </div>
                )}
                {formStatus === 'ERROR' && (
                  <div className="text-xs text-rose-450 font-mono font-semibold">
                    {statusMsg}
                  </div>
                )}
                {formStatus === 'SENDING' && (
                  <div className="text-xs text-cyan-400 font-mono animate-pulse">
                    Relaying transaction payloads...
                  </div>
                )}
                
                <button
                  type="submit"
                  disabled={formStatus === 'SENDING'}
                  className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-500 hover:to-blue-600 text-slate-950 font-black px-6 py-3 rounded-xl text-xs tracking-wider uppercase transition-all shadow-lg active:translate-y-0.5 cursor-pointer shrink-0 ml-auto"
                >
                  <span>Dispatch Payload</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>

          {/* Professional Channels Column (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center space-x-2 border-b border-slate-900 pb-3 mb-2">
              <Award className="w-4.5 h-4.5 text-cyan-400" />
              <h4 className="text-sm font-bold text-white uppercase tracking-wider font-mono">Professional Channels</h4>
            </div>

            <div className="space-y-4">
              {/* Direct Info Section Cards */}
              <div className="bg-slate-900/40 border border-slate-900/60 p-4 rounded-2xl flex items-center space-x-4">
                <div className="w-10 h-10 rounded-xl bg-cyan-950/40 border border-cyan-850/20 flex items-center justify-center text-cyan-400 shrink-0">
                  <User className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <span className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-widest block">FULL NAME</span>
                  <span className="text-sm font-bold text-slate-100 mt-0.5 block">Robiul Hossain</span>
                </div>
              </div>

              <div className="bg-slate-900/40 border border-slate-900/60 p-4 rounded-2xl flex items-center space-x-4">
                <div className="w-10 h-10 rounded-xl bg-cyan-950/40 border border-cyan-850/20 flex items-center justify-center text-cyan-400 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <span className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-widest block">EMAIL PORTAL</span>
                  <a href="mailto:robiulhossain.contact@gmail.com" className="text-sm font-bold text-slate-100 mt-0.5 block break-all hover:text-cyan-400 transition-colors">
                    robiulhossain.contact@gmail.com
                  </a>
                </div>
              </div>

              <div className="bg-slate-900/40 border border-slate-900/60 p-4 rounded-2xl flex items-center space-x-4">
                <div className="w-10 h-10 rounded-xl bg-cyan-950/40 border border-cyan-850/20 flex items-center justify-center text-cyan-400 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <span className="text-[9px] font-mono font-bold text-slate-500 uppercase tracking-widest block">CONTACT CELL</span>
                  <a href="tel:+8801540326612" className="text-sm font-bold text-slate-100 mt-0.5 block hover:text-cyan-400 transition-colors">
                    +880 1540-326612
                  </a>
                </div>
              </div>

              {/* LinkedIn Quick Connect card */}
              <div className="bg-[#011425]/30 border border-slate-900/80 hover:border-cyan-500/20 transition-colors p-5 rounded-2xl space-y-3 font-sans">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-950/40 border border-cyan-800/15 flex items-center justify-center text-cyan-400">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[8px] font-mono text-cyan-400 font-extrabold uppercase tracking-widest block">
                      Connect instantly
                    </span>
                    <h5 className="text-sm font-bold text-white mt-0.5">
                      LinkedIn Networking Grid
                    </h5>
                  </div>
                </div>
                <p className="text-xs text-slate-450 leading-relaxed font-normal">
                  Engage on the leading professional network for rapid responses, general networking, and continuous FMCG insights.
                </p>
                <a
                  href="https://www.linkedin.com/in/robiulhossain-info"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-between bg-slate-950 hover:bg-cyan-500/10 border border-slate-900 hover:border-cyan-500/20 px-4 py-2.5 rounded-xl font-mono text-[10px] font-bold text-slate-300 hover:text-cyan-400 transition-all duration-200 uppercase"
                >
                  <span>Connect @robiulhossain-info</span>
                  <ArrowRight className="w-3.5 h-3.5 animate-pulse" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
