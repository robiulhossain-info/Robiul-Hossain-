import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  CheckCircle2, 
  ArrowRight, 
  X, 
  Calendar, 
  Clock, 
  ThumbsUp, 
  Flame, 
  Share2,
  Mail,
  ArrowLeft,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SectionConfig, BlogPost } from '../types';
import { updateBlogItem, addContactMessage } from '../firebase/db';
import robiulHeadshot from '../assets/images/robiul_headshot_1779877270807.png';

interface BlogsProps {
  config?: SectionConfig;
  posts?: BlogPost[];
}

export default function Blogs({ config, posts: passedPosts }: BlogsProps) {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [claps, setClaps] = useState<Record<string, number>>({});
  const [emailInput, setEmailInput] = useState('');
  const [subscribeStatus, setSubscribeStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  // Default fallback list representing rich realistic entries
  const fallbackPosts: BlogPost[] = [
    {
      id: 'blog_1',
      title: 'Cracking the FMCG Secondary Pipeline',
      date: 'May 12, 2026',
      readTime: '6 min read',
      category: 'FMCG & Sales',
      summary: 'An operational breakdown of secondary distribution in high-density urban markets, exploring credit cycles and route efficiencies.',
      content: [
        "In fast-moving consumer goods (FMCG) markets like Dhaka, the primary pipeline (factory to distributor) is often efficient, but the secondary pipeline (distributor to individual retailer) is where critical friction occurs.",
        "Over nearly four years on the ground, I have audit-mapped hundreds of wholesalers. The typical barrier isn't brand awareness—it is logistics execution, retail shelf-share capture, and credit control. When a distributor's cash cycle is tied up in outstanding retailer invoices, supply-chain delivery freezes.",
        "By implementing dynamic secondary-routing frameworks, balancing field collection targets, and enforcing rigorous ledger updates via platforms like TallyPrime, we can unlock up to 15% hidden route velocity. Accelerating the collection period ensures fresh capital is immediately deployed to keep inventory stock levels fluid."
      ],
      likes: 48,
      featured: true
    },
    {
      id: 'blog_2',
      title: 'Bypassing Browser Blocks with Meta Server-Side GTM',
      date: 'April 28, 2026',
      readTime: '8 min read',
      category: 'Digital Tracking Architecture',
      summary: 'A step-by-step review describing why cookie blockages weaken traditional browser pixels and how to integrate standard GTM server-side CAPI.',
      content: [
        "Traditional browser-side tracking pixels are steadily dying. Modern ad-blockers, iOS privacy profiles, and the impending death of third-party cookie parameters mean standard browser triggers often miss up to 25% of absolute buyer purchase data.",
        "Deploying standard server-to-server Meta Conversion API (CAPI) helps recover lost data. High-quality events are fed directly from standard databases or application servers into our GTM Server container, ensuring absolute compliance and unblocked tracking.",
        "In our recent operations at Galib's Laptop, we mapped the Event Match Quality metrics by introducing server-side triggers for deep user data reconciliation. Reconciling user hashes prior to dispatch resulted in an Event Match Quality score of >90%, lowering ad spending overheads by up to 12%."
      ],
      likes: 32,
      featured: false
    },
    {
      id: 'blog_3',
      title: 'Robust Prompts for Business Prediction',
      date: 'March 15, 2026',
      readTime: '5 min read',
      category: 'Generative AI Operations',
      summary: 'Practical system prompt paradigms to turn raw sales spreadsheet datasets into high-fidelity territory action guides with Gemini API.',
      content: [
        "Many FMCG managers make the mistake of asking AI models generic questions such as 'how do I increase sales?'. This results in generic, low-value responses that do not fit local market realities.",
        "The secret to building high-fidelity AI tools lies in role-based system prompts paired with structural input parameters. By instructing the model to act as a 'Dhaka Old-Town FMCG Market Analyst' and providing formatted ledger arrays, the resulting forecasts are immediately actionable.",
        "By coupling Gemini models with local spreadsheet data, a manager can instantly convert chaotic daily collection records into prioritized field action plans for their representatives—transforming unmanaged spreadsheet clutter into systematic commercial success."
      ],
      likes: 19,
      featured: false
    }
  ];

  const blogPosts = passedPosts && passedPosts.length > 0 ? passedPosts : fallbackPosts;

  // Sync claps state with database or store
  useEffect(() => {
    const clapsMap: Record<string, number> = {};
    blogPosts.forEach(post => {
      clapsMap[post.id] = post.likes || 0;
    });
    setClaps(clapsMap);
  }, [blogPosts]);

  const handleClap = async (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const currentClaps = claps[id] || 0;
    const newClapsCount = currentClaps + 1;
    
    setClaps(prev => ({
      ...prev,
      [id]: newClapsCount
    }));

    try {
      await updateBlogItem(id, { likes: newClapsCount });
    } catch (error) {
      console.warn("Could not save clap to DB, using local state update.", error);
    }
  };

  const handleSubscribeNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput || !emailInput.includes('@')) return;
    setSubscribeStatus('submitting');
    try {
      await addContactMessage({
        name: 'Newsletter Reader',
        email: emailInput,
        subject: 'Newsletter Sign-Up (Strategic Insights)',
        message: `Strategic Insights Newsletter subscription request from user email: ${emailInput}. Submitted via the primary blog reader newsletter widget.`
      });
      setSubscribeStatus('success');
      setEmailInput('');
      setTimeout(() => {
        setSubscribeStatus('idle');
      }, 5000);
    } catch (error) {
      console.error("Could not register reader subscription:", error);
      setSubscribeStatus('idle');
    }
  };

  // Helper to dynamically resolve stunning cover imagery that feels incredibly premium
  const getBlogCoverImage = (post: BlogPost): string => {
    if (post.imageUrl && post.imageUrl.trim().length > 0) {
      return post.imageUrl;
    }
    const titleLower = post.title.toLowerCase();
    const summaryLower = post.summary.toLowerCase();
    const catLower = post.category.toLowerCase();
    
    if (titleLower.includes('fmcg') || catLower.includes('sales') || catLower.includes('fmcg') || summaryLower.includes('distribution')) {
      return 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800'; // local market shop layout
    }
    if (titleLower.includes('meta') || titleLower.includes('gtm') || titleLower.includes('tracking') || catLower.includes('tracking') || catLower.includes('digital') || titleLower.includes('firebase')) {
      return 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800'; // statistics telemetry screen setup
    }
    if (titleLower.includes('ai') || titleLower.includes('prompt') || catLower.includes('ai') || catLower.includes('generative')) {
      return 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=800'; // elegant neural node glowing art
    }
    return 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800';
  };

  // Helper to resolve specific dynamic tags matching the target category choice
  const getTagsForCategory = (category: string): string[] => {
    const cat = category.toLowerCase();
    if (cat.includes('fmcg') || cat.includes('sales')) {
      return ['FMCG Strategy', 'Supply Chain', 'Sales Route', 'Territory Operations'];
    }
    if (cat.includes('tracking') || cat.includes('pixel') || cat.includes('digital') || cat.includes('firebase')) {
      return ['Conversion API', 'Server GTM', 'Data Privacy', 'Analytics Eng'];
    }
    if (cat.includes('ai') || cat.includes('generative') || cat.includes('prompt')) {
      return ['Generative AI', 'AI Literacy', 'Future of Work', 'Prompt Logic'];
    }
    return ['Professional Journal', 'Performance Specs', 'Technical Audit'];
  };

  // Simple rich parser rendering beautiful styled elements instead of raw text blocks
  const parseInlineFormatting = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        const cleanPart = part.slice(2, -2);
        return (
          <strong key={index} className="text-white font-extrabold bg-[#121214] border-b border-cyan-500/35 px-1.5 py-0.5 rounded leading-relaxed">
            {cleanPart}
          </strong>
        );
      }
      return part;
    });
  };

  const renderParagraphContent = (text: string, idx: number) => {
    const trimmed = text.trim();
    if (!trimmed) return null;

    // Check if heading representation
    if (trimmed.startsWith('# ') || trimmed.startsWith('## ') || trimmed.startsWith('### ')) {
      const rawText = trimmed.replace(/^#+\s+/, '');
      return (
        <h3 key={idx} className="text-lg sm:text-xl md:text-2xl font-bold font-sans text-white border-b border-zinc-900 pb-3 mt-10 mb-4 leading-snug tracking-tight text-left">
          {rawText}
        </h3>
      );
    }

    // Check if bullet point list
    if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      const rawText = trimmed.substring(2);
      return (
        <div key={idx} className="flex items-start space-x-3 my-2.5 pl-2 text-left">
          <span className="text-cyan-400 font-extrabold mt-1 shrink-0">•</span>
          <span className="text-zinc-300 leading-relaxed text-sm sm:text-base font-normal">
            {parseInlineFormatting(rawText)}
          </span>
        </div>
      );
    }

    // Normal paragraph rendering with elegant contrast styling
    return (
      <p key={idx} className="text-zinc-350 leading-[1.72] text-sm sm:text-base font-normal text-left my-4 break-words">
        {parseInlineFormatting(trimmed)}
      </p>
    );
  };

  // Render variables according to builder specs
  const badgeText = config?.badge || '07 // Operational Journal';
  const titleText = config?.title || 'Tactical Insights & Performance Blogs.';
  const descText = config?.description || 'Synthesizing first-hand distributor audits, real-time pixel integrations, and high-fidelity prompt designs to boost operations and territory sales volumes.';
  const bulletsList = config?.bullets || [
    'FMCG distribution strategies & channel audits',
    'Meta Conversions API & Server tracking bypasses',
    'Practical business prompt engineering tactics'
  ];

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
      id="blogs" 
      style={{ backgroundColor: config?.backgroundColor || '#020617' }}
      className={`relative min-h-[80vh] ${config?.customStyles?.paddingY || 'py-24'} overflow-hidden border-t border-slate-900/60 transition-all duration-300`}
    >
      <div className="absolute inset-0 z-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-25"></div>
      <div className="absolute bottom-[20%] left-[-10%] w-72 h-72 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full">
        
        {/* Dynamic Editorial Publications Board */}
        <div className="w-full space-y-10 text-left">
          <div className="space-y-1.5">
            <h3 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-cyan-400" />
              <span>Weekly Tactical Publications</span>
            </h3>
            <p className="text-xs text-zinc-500 font-mono tracking-wider font-semibold">
              TECHNICAL DOCUMENTATION // REAL CASE STUDY INSIGHTS (CLICK ANY CARD TO EXPAND AND READ INLINE)
            </p>
          </div>

          {/* Grid Layout styled elegantly matching the user's uploaded blog list layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {blogPosts.map((post) => {
              const coverImg = getBlogCoverImage(post);
              return (
                <div
                  key={post.id}
                  id={`blog-card-${post.id}`}
                  onClick={() => setSelectedPost(post)}
                  className="bg-[#0a0a0c] border border-zinc-900 hover:border-zinc-800/80 rounded-3xl p-4 flex flex-col justify-between cursor-pointer transition-all duration-300 w-full relative overflow-hidden group/card shadow-lg hover:shadow-black/70 hover:-translate-y-1"
                >
                  <div className="space-y-5">
                    {/* Framed cover image with custom floating category badge */}
                    <div className="relative w-full aspect-[16/10] rounded-[20px] overflow-hidden bg-zinc-950 border border-zinc-900 shadow-inner">
                      <img 
                        src={coverImg} 
                        alt={post.title} 
                        className="w-full h-full object-cover group-hover/card:scale-102 transition-transform duration-500 filter brightness-[0.85] contrast-[1.05]"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute top-4 left-4">
                        <span className="bg-[#0a0a0c]/85 backdrop-blur-md px-3 py-1.5 rounded-full border border-zinc-805/42 font-mono text-[9px] font-bold text-zinc-300 uppercase tracking-widest shadow-lg">
                          {post.category}
                        </span>
                      </div>
                    </div>

                    {/* Meta & Main Content */}
                    <div className="px-2 space-y-3">
                      <div className="flex items-center text-[10px] font-mono font-bold tracking-widest text-zinc-500 uppercase">
                        <span>{post.date}</span>
                      </div>

                      <h4 className="text-lg md:text-xl font-bold text-white leading-normal tracking-tight group-hover/card:text-cyan-400 transition-colors duration-300">
                        {post.title}
                      </h4>

                      <p className="text-zinc-400 text-xs sm:text-sm font-normal leading-relaxed line-clamp-2">
                        {post.summary}
                      </p>
                    </div>
                  </div>

                  {/* Card bottom details */}
                  <div className="mt-6 pt-4 border-t border-zinc-900 px-2 flex items-center justify-between z-10 font-sans">
                    <span className="flex items-center space-x-1.5 text-zinc-400 font-mono font-bold tracking-widest text-[10.5px] uppercase group-hover/card:text-cyan-400 transition-colors duration-300">
                      <span>FULL STORY</span>
                      <ArrowRight className="w-3 h-3 group-hover/card:translate-x-1.5 transition-transform" />
                    </span>

                    <button
                      onClick={(e) => handleClap(post.id, e)}
                      className="p-1.5 px-2.5 bg-zinc-950/80 border border-zinc-900 hover:border-cyan-500/30 rounded-xl text-zinc-400 hover:text-white transition-colors flex items-center space-x-1.5 cursor-pointer"
                      id={`btn-clap-${post.id}`}
                    >
                      <ThumbsUp className="w-3 h-3 text-cyan-400" />
                      <span className="text-[10.5px] font-mono font-bold leading-none text-zinc-300">
                        {claps[post.id] || 0}
                      </span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* STUNNING IMMERSIVE FULL-SCREEN OVERLAY READER VIEWPORT AS DISPLAYED IN SECOND SCREENSHOT */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-black overflow-y-auto block scroll-smooth text-[#f3f4f6]"
            id="blog-expanded-modal"
          >
            {/* Top Minimal Navigation Bar */}
            <header className="sticky top-0 z-40 bg-black/80 backdrop-blur-md border-b border-zinc-900/60 transition-all">
              <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
                <button 
                  onClick={() => setSelectedPost(null)}
                  className="flex items-center space-x-2 text-zinc-400 hover:text-white transition-colors font-mono text-[11px] font-bold tracking-widest uppercase cursor-pointer z-50 py-1"
                >
                  <ArrowLeft className="w-3.5 h-3.5 text-cyan-450" />
                  <span>Back to Blog</span>
                </button>
                <div className="text-xs font-mono font-bold text-zinc-500 uppercase tracking-[2px] hidden sm:block">
                  Tactical Operations Reader
                </div>
                <button 
                  onClick={() => setSelectedPost(null)} 
                  className="p-2 border border-zinc-900 hover:border-zinc-800 rounded-full text-zinc-400 hover:text-white bg-zinc-950 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </header>

            {/* Immersive Main Article Canvas */}
            <article className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-24 text-center">
              {/* Category tags row */}
              <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
                <span className="px-3.5 py-1.5 bg-[#121214] border border-[#1d1d21] rounded-full text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest">
                  {selectedPost.category}
                </span>
                {getTagsForCategory(selectedPost.category).map((tag, tIdx) => (
                  <span 
                    key={tIdx} 
                    className="px-3.5 py-1.5 bg-[#121214] border border-[#1d1d21]/60 rounded-full text-[10px] font-mono font-bold text-zinc-500 uppercase tracking-widest"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Header Title */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-5.5xl font-extrabold tracking-tight text-white leading-[1.12] max-w-4xl mx-auto mb-6">
                {selectedPost.title}
              </h1>

              {/* Author & Timestamp bar with real profile picture */}
              <div className="flex items-center justify-center space-x-3 mb-10 text-zinc-400 font-mono text-xs font-semibold uppercase tracking-wider">
                <div className="w-7 h-7 rounded-full overflow-hidden border border-zinc-805 bg-zinc-950 shadow-md">
                  <img src={robiulHeadshot} alt="Robiul Hossain Profile" className="w-full h-full object-cover" />
                </div>
                <span className="text-white font-bold tracking-tight">Robiul Hossain</span>
                <span className="text-zinc-600">•</span>
                <span className="text-zinc-400 flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                  <span>{selectedPost.date}</span>
                </span>
                <span className="text-zinc-600">•</span>
                <span className="text-cyan-400 font-bold">{selectedPost.readTime}</span>
              </div>

              {/* Huge featured wide banner cover */}
              <div className="w-full max-w-4xl mx-auto mb-16 px-2 sm:px-6">
                <div className="relative aspect-video rounded-[24px] sm:rounded-[32px] overflow-hidden bg-zinc-950 border border-zinc-900 shadow-[0_30px_70px_-15px_rgba(0,0,0,0.8)] max-h-[480px]">
                  <img 
                    src={getBlogCoverImage(selectedPost)} 
                    alt={selectedPost.title} 
                    className="w-full h-full object-cover filter brightness-[0.88] contrast-[1.02]"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle glowing ambient layer */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
                </div>
              </div>

              {/* Standard text body in centered constrained container */}
              <div className="max-w-[700px] mx-auto px-4 md:px-0 mb-16 space-y-2">
                {selectedPost.content.map((elem, idx) => renderParagraphContent(elem, idx))}

                {/* Video Embed in active post if defined */}
                {selectedPost.videoUrl && (
                  <div className="w-full aspect-video rounded-2xl overflow-hidden border border-zinc-900 shadow-2xl my-8">
                    <iframe 
                      src={selectedPost.videoUrl} 
                      title="Embed Post Media Frame" 
                      className="w-full h-full" 
                      allowFullScreen
                    ></iframe>
                  </div>
                )}
              </div>

              {/* Clap widget inside bottom of page */}
              <div className="flex flex-col items-center justify-center space-y-3 py-6 border-t border-zinc-900 max-w-[700px] mx-auto">
                <p className="text-zinc-500 font-mono text-[10px] uppercase font-bold tracking-widest">
                  Found this breakdown helpful? Show your support
                </p>
                <button
                  onClick={(e) => handleClap(selectedPost.id, e)}
                  className="flex items-center space-x-2.5 p-3.5 px-6 rounded-full bg-zinc-950 hover:bg-[#121214] border border-zinc-900 hover:border-cyan-500/30 transition-all font-mono font-bold text-xs uppercase tracking-widest text-[#cccccc] hover:text-white cursor-pointer active:scale-95"
                >
                  <ThumbsUp className="w-4 h-4 text-cyan-400 animate-pulse shrink-0" />
                  <span>Support Article • {claps[selectedPost.id] || 0} CLAPS</span>
                </button>
              </div>

              {/* Newsletter subscription widget EXACTLY as styled in the second screenshot */}
              <div className="w-full max-w-xl mx-auto px-4 sm:px-0">
                <div className="bg-[#09090b] border border-zinc-900 rounded-3xl p-8 sm:p-12 text-center my-20 shadow-2xl relative overflow-hidden">
                  {/* Absolute visual decor matching premium layout */}
                  <div className="absolute top-0 right-0 w-36 h-36 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none"></div>

                  <span className="text-white font-extrabold text-base sm:text-lg uppercase tracking-[3.5px] font-mono mb-2.5 block">
                    Strategic Insights
                  </span>
                  <p className="text-zinc-450 text-xs sm:text-sm font-normal leading-relaxed mb-8 max-w-md mx-auto">
                    Subscribe to the newsletter for deep sales operations, conversion tracking architectures, and digital philosophy.
                  </p>

                  <AnimatePresence mode="wait">
                    {subscribeStatus === 'success' ? (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        className="p-5 border border-emerald-525/20 bg-emerald-950/20 rounded-xl max-w-md mx-auto flex flex-col items-center space-y-2.5"
                      >
                        <div className="p-2 bg-emerald-500/10 rounded-full border border-emerald-400/20 text-emerald-400">
                          <Check className="w-5 h-5" />
                        </div>
                        <span className="text-white text-xs font-bold font-sans">ACCESS AUTHORIZED</span>
                        <p className="text-[10px] font-mono text-zinc-400 leading-relaxed uppercase">
                          You are registered successfully! Regular tactical briefings will be delivered straight to your inbox.
                        </p>
                      </motion.div>
                    ) : (
                      <motion.form 
                        onSubmit={handleSubscribeNewsletter}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 max-w-md mx-auto bg-transparent"
                      >
                        <div className="flex-1 flex items-center bg-[#030303] border border-zinc-900 rounded-xl px-4 py-3 shrink-0 focus-within:border-zinc-850">
                          <Mail className="w-4 h-4 text-zinc-500 mr-2.5 shrink-0" />
                          <input 
                            type="email" 
                            required
                            placeholder="ENTER YOUR EMAIL"
                            value={emailInput}
                            onChange={(e) => setEmailInput(e.target.value)}
                            disabled={subscribeStatus === 'submitting'}
                            className="bg-transparent text-xs text-white placeholder-zinc-500 outline-none w-full border-none uppercase font-mono tracking-wide"
                          />
                        </div>
                        <button
                          type="submit"
                          disabled={subscribeStatus === 'submitting'}
                          className="px-6 py-3.5 bg-white text-black font-extrabold uppercase font-mono text-[10px] tracking-widest rounded-xl hover:bg-zinc-200 transition-colors shrink-0 disabled:opacity-50 cursor-pointer text-center"
                        >
                          {subscribeStatus === 'submitting' ? 'PROCESING...' : 'AUTHORIZE'}
                        </button>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Simple aesthetic footer of modal */}
              <div className="border-t border-zinc-950 pt-10 text-center font-mono text-[9px] text-zinc-600 max-w-sm mx-auto uppercase tracking-wider space-y-1">
                <p>© 2026 Robiul Hossain. All rights reserved.</p>
                <p>PUBLISHED &amp; COMPILED IN TECHNICAL WORKSPACE</p>
              </div>
            </article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
