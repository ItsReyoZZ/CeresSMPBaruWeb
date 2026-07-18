/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Copy, Check, ShieldCheck, Gamepad2 } from 'lucide-react';
import { LOGO_IMAGE, SERVER_IP } from '../data';
import CeresLogo from './CeresLogo';

interface NavbarProps {
  onCopyIP: () => void;
  copied: boolean;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Features', href: '#features' },
  { label: 'Ranks', href: '#ranks' },
  { label: 'Staff', href: '#staff' },
  { label: 'Status', href: '#status' },
  { label: 'Discord', href: '#discord' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navbar({ onCopyIP, copied }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      const offset = 80; // height of sticky navbar
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-zinc-950/90 backdrop-blur-md py-3 shadow-[0_4px_30px_rgba(0,0,0,0.8)] border-b border-zinc-900'
          : 'bg-transparent py-5 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo and Name */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          className="flex items-center gap-3 group"
        >
          <CeresLogo size="small" imgClassName="logo-glowing-effect" />
          <div className="flex flex-col">
            <span className="font-sans font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-purple-400 to-cyan-400 text-lg leading-tight">
              CERES SMP
            </span>
            <span className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase -mt-0.5">
              Premium Minecraft Server
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="relative px-3 py-1.5 text-zinc-300 hover:text-white text-sm font-medium transition-colors rounded-lg hover:bg-zinc-900/50"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA Button and Mobile Trigger */}
        <div className="flex items-center gap-3">
          {/* Join Server CTA - Desktop */}
          <button
            onClick={onCopyIP}
            className="hidden sm:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500 to-purple-600 text-zinc-950 font-bold text-sm rounded-xl hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:scale-105 active:scale-95 transition-all duration-300 border border-amber-400/20"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                <span>IP COPIED!</span>
              </>
            ) : (
              <>
                <Gamepad2 className="w-4 h-4 animate-pulse" />
                <span>PLAY NOW</span>
              </>
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl bg-zinc-900/80 border border-zinc-800 text-zinc-400 hover:text-white md:hidden"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-zinc-950 border-b border-zinc-900"
          >
            <div className="px-4 py-4 space-y-1.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="block px-4 py-2 text-zinc-300 hover:text-white hover:bg-zinc-900 rounded-xl text-base font-medium transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 border-t border-zinc-900 flex flex-col gap-2">
                {/* Join Server on Mobile */}
                <button
                  onClick={onCopyIP}
                  className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-amber-500 to-purple-600 text-zinc-950 font-bold text-base rounded-xl"
                >
                  {copied ? (
                    <>
                      <Check className="w-5 h-5" />
                      <span>IP COPIED: {SERVER_IP}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-5 h-5" />
                      <span>COPY IP: {SERVER_IP}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
