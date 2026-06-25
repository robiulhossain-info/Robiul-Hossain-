import React, { useState } from 'react';
import { 
  Cpu, 
  Search, 
  ExternalLink, 
  Brain, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  X, 
  LayoutTemplate, 
  Code, 
  Lightbulb, 
  Volume2, 
  PenTool, 
  Compass 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import robiulHeadshot from '../assets/images/robiul_headshot_1779877270807.png';

interface ToolItem {
  name: string;
  category: 'DEVELOPMENT' | 'PRODUCTIVITY' | 'DESIGN' | 'MARKETING' | 'VIDEO/AUDIO' | 'WRITING';
  description: string;
  link: string;
}

export default function Tools() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('ALL');

  const highlights = [
    'TallyPrime ERP Ledger bookkeeping audits',
    'Advanced Excel array formulas (Pivot, XLOOKUP)',
    'AI workflows (Gemini API, Google AI Studio, Vertex)'
  ];

  const categories = [
    'ALL',
    'DESIGN',
    'DEVELOPMENT',
    'MARKETING',
    'PRODUCTIVITY',
    'VIDEO/AUDIO',
    'WRITING'
  ];

  const tools: ToolItem[] = [
    {
      name: 'Vertex AI Studio',
      category: 'DEVELOPMENT',
      description: 'Specifically for creating and managing customizable chatbots and AI agents with minimal coding.',
      link: 'https://cloud.google.com/vertex-ai'
    },
    {
      name: 'Mistral AI Studio',
      category: 'DEVELOPMENT',
      description: 'A platform focused on building, customizing, and deploying advanced AI agents and workflows.',
      link: 'https://mistral.ai'
    },
    {
      name: 'Google AI Studio',
      category: 'DEVELOPMENT',
      description: 'AI Studio is a platform for building, testing, and exploring AI ideas easily in one place.',
      link: 'https://aistudio.google.com'
    },
    {
      name: 'Gemini',
      category: 'PRODUCTIVITY',
      description: 'Google Gemini helps users interact with technology in a more intuitive and efficient way.',
      link: 'https://gemini.google.com'
    },
    {
      name: 'Perplexity AI',
      category: 'PRODUCTIVITY',
      description: 'AI-powered search engine with cited, conversational answers.',
      link: 'https://www.perplexity.ai'
    },
    {
      name: 'Notion AI',
      category: 'PRODUCTIVITY',
      description: 'AI writing, summarization, and knowledge management inside Notion.',
      link: 'https://www.notion.so/product/ai'
    },
    {
      name: 'ChatGPT',
      category: 'WRITING',
      description: 'Conversational AI for writing, coding, brainstorming, tutoring, and research.',
      link: 'https://chatgpt.com'
    },
    {
      name: 'Cursor',
      category: 'DEVELOPMENT',
      description: 'AI-powered code editor built for pair programming with AI.',
      link: 'https://www.cursor.com'
    },
    {
      name: 'GitHub Copilot',
      category: 'DEVELOPMENT',
      description: 'AI pair programmer that suggests code and functions in real time.',
      link: 'https://github.com/features/copilot'
    },
    {
      name: 'Suno',
      category: 'VIDEO/AUDIO',
      description: 'Generates full songs with vocals from text prompts.',
      link: 'https://suno.com'
    },
    {
      name: 'ElevenLabs',
      category: 'VIDEO/AUDIO',
      description: 'Realistic AI voice generation and voice cloning.',
      link: 'https://elevenlabs.io'
    },
    {
      name: 'Pika',
      category: 'VIDEO/AUDIO',
      description: 'Creates short AI-generated videos from text or images.',
      link: 'https://pika.art'
    },
    {
      name: 'Runway',
      category: 'VIDEO/AUDIO',
      description: 'AI video editing and text-to-video generation platform.',
      link: 'https://runwayml.com'
    },
    {
      name: 'Adobe Firefly',
      category: 'DESIGN',
      description: 'Generative AI for images, text effects, and creative assets.',
      link: 'https://www.adobe.com/products/firefly.html'
    },
    {
      name: 'DALL-E',
      category: 'DESIGN',
      description: 'Creates images and illustrations from natural language prompts.',
      link: 'https://openai.com/index/dall-e-3'
    },
    {
      name: 'Midjourney',
      category: 'DESIGN',
      description: 'Generates high-quality artistic images from text prompts.',
      link: 'https://www.midjourney.com'
    },
    {
      name: 'Jasper',
      category: 'MARKETING',
      description: 'AI-powered copywriting tool for blogs, ads, and marketing content.',
      link: 'https://www.jasper.ai'
    },
    {
      name: 'Claude',
      category: 'WRITING',
      description: 'AI assistant focused on long-form writing, reasoning, and document analysis.',
      link: 'https://claude.ai'
    }
  ];

  const getToolIcon = (name: string) => {
    switch (name.trim()) {
      case 'Vertex AI Studio':
        return (
          <div className="w-10 h-10 flex items-center justify-center bg-slate-900 rounded-xl overflow-hidden border border-slate-800 shrink-0">
            <div className="grid grid-cols-3 gap-0.5 w-6 h-6 p-0.5">
              <span className="w-1.5 h-1.5 bg-yellow-400 rounded-sm"></span>
              <span className="w-1.5 h-1.5 bg-cyan-400 rounded-sm"></span>
              <span className="w-1.5 h-1.5 bg-pink-500 rounded-sm"></span>
            </div>
          </div>
        );
      case 'Google AI Studio':
        return (
          <div className="w-10 h-10 flex items-center justify-center bg-blue-500/10 border border-blue-500/20 rounded-xl shrink-0">
            <Sparkles className="w-5 h-5 text-yellow-400" />
          </div>
        );
      case 'Gemini':
        return (
          <div className="w-10 h-10 flex items-center justify-center bg-cyan-500/10 border border-cyan-500/20 rounded-xl shrink-0">
            <Brain className="w-5 h-5 text-cyan-450" />
          </div>
        );
      default:
        return (
          <div className="w-10 h-10 flex items-center justify-center bg-slate-900 rounded-xl border border-slate-800 shrink-0">
            <Cpu className="w-5 h-5 text-slate-500" />
          </div>
        );
    }
  };

  const filteredTools = tools.filter(tool => {
    const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          tool.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'ALL' || tool.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section 
      id="tools" 
      className="relative min-h-[80vh] py-24 overflow-hidden bg-[#020617] border-t border-slate-900/60"
    >
      <div className="absolute inset-0 z-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-40"></div>
      <div className="absolute bottom-[20%] right-[-10%] w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full">
        
        {/* Integrated Interactive Tools Sandbox Panel */}
        <div className="w-full space-y-6 text-left">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-end justify-between border-b border-slate-900 pb-5">
            <div>
              <h3 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
                <Cpu className="w-5 h-5 text-cyan-400" />
                <span>Interactive Tools Sandbox</span>
              </h3>
              <p className="text-xs text-slate-500 font-mono mt-1">
                FILTER BY CATEGORY OR SEARCH SECURE OPERATIONAL BENCHMARKS
              </p>
            </div>

            {/* Search input */}
            <div className="relative w-full max-w-xs shrink-0">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                <Search className="h-3.5 w-3.5 text-slate-500" />
              </span>
              <input
                type="text"
                placeholder="SEARCH FOR A TOOL..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-950 border border-slate-900 rounded-lg pl-9 pr-3 py-2 text-[10px] font-mono uppercase tracking-wider text-white focus:outline-none focus:border-cyan-500/40"
              />
            </div>
          </div>

          {/* Filter categories */}
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition-all ${
                  activeCategory === cat
                    ? 'bg-cyan-500/10 text-cyan-444 border-cyan-500/30'
                    : 'bg-slate-950 border-slate-900 text-slate-500 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Sandbox Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredTools.map((tool) => (
              <div
                key={tool.name}
                className="bg-slate-950/45 border border-slate-900/60 p-5 rounded-2xl flex flex-col justify-between hover:border-cyan-500/20 duration-300 transition-all"
              >
                <div>
                  <div className="flex items-start justify-between mb-3.5">
                    {getToolIcon(tool.name)}
                    <span className="text-[8px] font-mono text-slate-500 bg-slate-900 px-2 py-0.5 rounded font-bold uppercase">
                      {tool.category}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-white">{tool.name}</h4>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed min-h-[36px]">
                    {tool.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-900/40 flex">
                  <a
                    href={tool.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1 text-[9px] font-mono font-bold text-slate-500 hover:text-cyan-400"
                  >
                    <span>LAUNCH ASSET</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            ))}

            {filteredTools.length === 0 && (
              <div className="col-span-full py-12 border border-slate-900 bg-slate-950/20 rounded-2xl text-center">
                <Compass className="w-8 h-8 text-slate-600 animate-pulse mx-auto mb-2" />
                <p className="text-xs font-mono text-slate-500">No matching ecosystem tools found.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
