import React, { useState } from 'react';
import { 
  Wrench, 
  TrendingUp, 
  LineChart, 
  Award, 
  BarChart4, 
  Cpu, 
  CheckCircle2, 
  ArrowRight, 
  X, 
  Layers 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SkillCategory } from '../types';
import robiulHeadshot from '../assets/images/robiul_headshot_1779877270807.png';

interface SkillsProps {
  categories: SkillCategory[];
}

export default function Skills({ categories }: SkillsProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<string>('all');

  const highlights = [
    'Hardcore territory field sales expansion',
    'Advanced Pixel & Server-Side Tag setups',
    'TallyPrime bookkeeping & ledger accuracy'
  ];

  const getIcon = (catId: string) => {
    switch (catId) {
      case 'cat_sales_mktg':
        return <TrendingUp className="w-5 h-5 text-cyan-400" />;
      case 'cat_digital_tools':
        return <LineChart className="w-5 h-5 text-sky-400" />;
      case 'cat_branding':
        return <Award className="w-5 h-5 text-amber-400" />;
      case 'cat_accounting_finance':
        return <BarChart4 className="w-5 h-5 text-blue-400" />;
      default:
        return <Cpu className="w-5 h-5 text-cyan-400" />;
    }
  };

  const filteredCategories = activeTab === 'all' 
    ? categories 
    : categories.filter(c => c.id === activeTab);

  return (
    <section 
      id="skills" 
      className="relative min-h-[80vh] py-24 overflow-hidden bg-[#020617] border-t border-slate-900/60"
    >
      <div className="absolute inset-0 z-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-40"></div>
      <div className="absolute top-[30%] right-[-10%] w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full">
        
        {/* Integrated Trade & Tech Capabilities Panel */}
        <div className="w-full space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between pb-3 border-b border-slate-900 gap-4 text-left">
            <div>
              <h3 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
                <Layers className="w-5 h-5 text-cyan-400" />
                <span>Verified Trade &amp; Tech Capabilities</span>
              </h3>
              <p className="text-xs text-slate-500 font-mono mt-1">
                CATEGORIZED PROFESSIONAL SKILLS BY CORE VERIFICATION STACK
              </p>
            </div>

            {/* Filter tabs */}
            <div className="flex flex-wrap gap-1.5 shrink-0">
              <button
                onClick={() => setActiveTab('all')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold border transition-all ${
                  activeTab === 'all'
                    ? 'bg-cyan-500/10 text-cyan-444 border-cyan-500/30'
                    : 'bg-slate-950 text-slate-500 border-slate-900 hover:text-white'
                }`}
              >
                All Stack
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold border transition-all ${
                    activeTab === cat.id
                      ? 'bg-cyan-500/10 text-cyan-444 border-cyan-500/30'
                      : 'bg-slate-950 text-slate-500 border-slate-900 hover:text-white'
                  }`}
                >
                  {cat.name.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Bento grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full text-left">
            {filteredCategories.map((cat, index) => (
              <div
                key={cat.id || index}
                className="bg-slate-950/45 border border-slate-900 p-6 rounded-2xl relative overflow-hidden group hover:border-cyan-500/20 transition-all duration-300 w-full"
              >
                <div className="flex items-center space-x-3 border-b border-slate-900/60 pb-4 mb-4 text-left">
                  <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800">
                    {getIcon(cat.id)}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white tracking-tight">{cat.name}</h4>
                    <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest block leading-none mt-1">
                      Operational Level
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {cat.skills.map((skill, sIdx) => (
                    <div 
                      key={sIdx}
                      className="flex items-center space-x-2.5 p-3.5 bg-slate-900/25 border border-slate-900/50 rounded-xl hover:border-slate-800 transition-colors"
                    >
                      <CheckCircle2 className="w-4 h-4 text-cyan-400/80 shrink-0" />
                      <span className="text-xs font-semibold text-slate-300 truncate">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
