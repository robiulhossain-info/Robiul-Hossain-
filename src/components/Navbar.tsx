import React, { useState, useEffect } from 'react';
import { Menu, X, Shield, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  onOpenAdmin: () => void;
  isAdminActive: boolean;
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export default function Navbar({ onOpenAdmin, isAdminActive, activeSection, setActiveSection }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Experience', href: '#experience' },
    { name: 'Education', href: '#education' },
    { name: 'Skill', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Tools', href: '#tools' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    setActiveSection(href);
    window.scrollTo({
      top: 0,
      behavior: 'instant'
    });
  };

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#020617]/85 backdrop-blur-md border-b border-slate-900/80 py-3 shadow-lg' 
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <a 
              href="#home"
              onClick={(e) => handleLinkClick(e, '#home')}
              className="group flex flex-col justify-start text-left"
            >
              <span className="text-xl font-black tracking-tight text-white font-sans group-hover:text-[#00F0FF] transition-colors leading-none">
                Robiul Hossain
              </span>
              <span className="text-[10px] font-bold text-[#00f0ff] uppercase tracking-widest font-mono mt-1.5 leading-none">
                FMCG &amp; GROWTH
              </span>
            </a>
          </div>

          {/* Desktop Nav links */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="flex space-x-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`relative px-3 py-2 rounded-md text-sm font-semibold transition-all duration-300 ${
                      isActive
                        ? 'text-cyan-400 font-extrabold'
                        : 'text-slate-400 hover:text-cyan-400'
                    }`}
                  >
                    <span className="relative z-10">{link.name}</span>
                    {isActive && (
                      <motion.span
                        layoutId="activeNavIndicator"
                        className="absolute bottom-[-6px] left-0 right-0 h-[2.5px] bg-cyan-400 rounded-full"
                        transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                      />
                    )}
                  </a>
                );
              })}
            </div>

            {/* Admin toggle */}
            <button
              id="admin-btn-desktop"
              onClick={onOpenAdmin}
              className={`flex items-center space-x-2 px-4.5 py-2 rounded-xl text-xs font-bold tracking-widest uppercase transition-all duration-300 border cursor-pointer ${
                isAdminActive
                  ? 'bg-[#00F0FF] text-slate-950 border-[#00F0FF] font-black shadow-lg shadow-cyan-400/20 hover:bg-cyan-300'
                  : 'bg-transparent text-slate-300 border-zinc-800 hover:text-white hover:border-cyan-450/40'
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              <span>ADMIN PANEL</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center space-x-3">
            <button
              onClick={onOpenAdmin}
              className={`p-2 rounded-lg border ${
                isAdminActive
                  ? 'bg-cyan-400 text-slate-950 border-cyan-400'
                  : 'bg-slate-950 text-slate-400 border-slate-800'
              }`}
              title="Admin Panel"
            >
              <Shield className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-slate-400 hover:text-white hover:bg-slate-900 focus:outline-none"
              id="mobile-menu-toggle"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-[#020617] border-b border-slate-900"
          >
            <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`block px-3 py-2.5 rounded-md text-base font-semibold transition-all duration-200 ${
                      isActive
                        ? 'text-cyan-400 bg-cyan-950/20 shadow-sm border-l-4 border-cyan-400 pl-4'
                        : 'text-slate-400 hover:text-cyan-400 hover:bg-slate-900/40 pl-3'
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
