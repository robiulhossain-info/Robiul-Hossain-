import React, { useState } from 'react';
import { 
  BookOpen, 
  CheckCircle2, 
  ArrowRight, 
  X, 
  Award, 
  TrendingUp 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SectionConfig, BookItem } from '../types';

interface BookProps {
  config?: SectionConfig;
  books?: BookItem[];
}

export default function Book({ config, books: passedBooks }: BookProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Hardcoded literature fallback array for absolute layout stability
  const fallbackBooks: BookItem[] = [
    {
      id: 'book_1',
      title: 'Influence: The Psychology of Persuasion',
      author: 'Robert B. Cialdini',
      category: 'Psychology & Sales',
      takeaway: 'Six key principles (Reciprocity, Commitment, Social Proof, Authority, Liking, Scarcity) drive human behavior and choices.',
      relevance: 'Essential for understanding customer behavior in FMCG and crafting conversion-oriented digital funnels.'
    },
    {
      id: 'book_2',
      title: 'Sell or Be Sold',
      author: 'Grant Cardone',
      category: 'Sales Strategy',
      takeaway: 'Everything in life involves selling, and mastering the art of positioning and persistence is critical to survival in any career.',
      relevance: 'Directly applicable to territory distribution expansion, securing corporate distributors, and field operations.'
    },
    {
      id: 'book_3',
      title: 'Contagious: Why Things Catch On',
      author: 'Jonah Berger',
      category: 'Marketing & Growth',
      takeaway: 'Details the STEPPS framework (Social currency, Triggers, Emotion, Public, Practical value, Stories) behind viral products/ideas.',
      relevance: 'Helps design high-converting Meta and Google campaigns that trigger brand action and consumer word-of-mouth.'
    },
    {
      id: 'book_4',
      title: 'Atomic Habits',
      author: 'James Clear',
      category: 'Productivity & Execution',
      takeaway: 'Tiny, 1% daily changes compound over time, showing that systems are far more important than arbitrary goals.',
      relevance: 'Core to maintaining rigorous daily operational audits, ledger keeping consistency, and field tracking schedules.'
    }
  ];

  const bookItems = passedBooks && passedBooks.length > 0 ? passedBooks : fallbackBooks;

  // Adapt to builder page parameters
  const badgeText = config?.badge || '06 // Professional Library';
  const titleText = config?.title || 'Curating Growth Psychology & Sales Literature.';
  const descText = config?.description || 'Reviewing critical operational read files, behavioral economics principles, and target collection guidelines that influence territory-wide consumer choices.';
  const bulletsList = config?.bullets || [
    'Influence — Cialdini\'s Psychology of Persuasion',
    'Sell or Be Sold — Grant Cardone\'s Closing Tactics',
    'Contagious & Atomic Habits — Behavioral Economics'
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
      id="book" 
      style={{ backgroundColor: config?.backgroundColor || '#020617' }}
      className={`relative min-h-[80vh] flex items-center justify-center ${config?.customStyles?.paddingY || 'py-24'} overflow-hidden border-t border-slate-900/60 transition-all duration-350`}
    >
      <div className="absolute inset-0 z-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-40"></div>
      <div className="absolute top-[30%] left-[-10%] w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full space-y-10 text-left">
        <div className="border-b border-slate-900 pb-5">
          <h3 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-cyan-400" />
            <span>Literature Supporting My Practice</span>
          </h3>
          <p className="text-xs text-slate-500 font-mono mt-1">
            ANALYZING PERSUASION MATRIX AND ATOMIC COMPOUND PROGRESS SYSTEMS
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {bookItems.map((book) => (
            <div
              key={book.id}
              className="bg-slate-950/50 border border-slate-900 p-5 sm:p-6 rounded-2xl flex gap-5 hover:border-cyan-500/10 transition-colors text-left font-sans"
            >
              {/* Spine Cover Graphic */}
              <div className="w-20 h-32 bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 rounded shadow-md relative shrink-0 flex flex-col justify-between p-2 select-none overflow-hidden">
                <div className="absolute top-0 left-0 w-1 bg-cyan-400 h-full opacity-60"></div>
                <span className="text-[6.5px] font-mono tracking-widest text-cyan-400 font-extrabold uppercase leading-none truncate block">
                  {book.category.split(' ')[0] || 'SALES'}
                </span>
                <div className="text-white font-extrabold leading-tight text-[10px] block line-clamp-3">
                  {book.title}
                </div>
                <span className="text-[6px] font-mono text-slate-400 uppercase truncate">
                  {book.author.split(' ').pop()}
                </span>
              </div>

              {/* Info block */}
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-1.5 mb-1 text-xs">
                    <span className="text-[8.5px] font-mono font-bold text-cyan-400 bg-cyan-950/30 px-2 py-0.5 rounded uppercase">
                      {book.category}
                    </span>
                    <span className="text-[8.5px] font-mono text-slate-400 shrink-0">
                      By {book.author}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-white tracking-tight mb-1">
                    {book.title}
                  </h4>

                  <p className="text-xs text-slate-350 leading-normal mb-2">
                    {book.takeaway}
                  </p>
                </div>

                {/* Relevance/Buy buttons if custom set */}
                <div className="space-y-2">
                  <div className="bg-slate-900/30 border border-slate-900 p-2.5 rounded-lg text-[10.5px] text-slate-450 italic leading-snug">
                    "{book.relevance}"
                  </div>
                  {book.buyUrl && (
                    <a
                      href={book.buyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center space-x-1.5 text-[10px] uppercase tracking-wider font-mono font-bold text-cyan-400 hover:text-cyan-300 transition-colors pt-1 block"
                    >
                      <span>EXTERNAL PORTAL</span>
                      <ArrowRight className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
