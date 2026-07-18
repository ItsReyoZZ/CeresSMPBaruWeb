/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { LOGO_IMAGE, SERVER_IP, BEDROCK_PORT, DISCORD_LINK } from '../data';
import CeresLogo from './CeresLogo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-zinc-950 border-t border-zinc-900/60 pt-16 pb-12 relative overflow-hidden">
      {/* Decorative subtle background gradient */}
      <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-purple-500/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-zinc-900/60">
          {/* Logo and Tagline (Col 1-5) */}
          <div className="md:col-span-5 space-y-4">
            <a href="#home" onClick={handleScrollToTop} className="flex items-center gap-3 group">
              <CeresLogo size="small" imgClassName="logo-glowing-effect" />
              <span className="font-sans font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-purple-400 to-cyan-400 text-base">
                CERES SMP
              </span>
            </a>
            <p className="text-zinc-500 text-xs leading-relaxed max-w-sm">
              Ceres SMP adalah server Minecraft Survival Economy & Semi RPG terbaik yang mendukung crossplay Java (PC) dan Bedrock (HP/Konsol). Bergabunglah sekarang dan bangun kerajaanmu!
            </p>
          </div>

          {/* Quick Links (Col 6-8) */}
          <div className="md:col-span-3 space-y-3 text-left">
            <h4 className="text-zinc-400 font-mono text-[10px] font-bold tracking-widest uppercase">NAVIGASI UTAMA</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#home" onClick={handleScrollToTop} className="text-zinc-500 hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#features" className="text-zinc-500 hover:text-white transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#ranks" className="text-zinc-500 hover:text-white transition-colors">
                  Donate Ranks
                </a>
              </li>
              <li>
                <a href="#staff" className="text-zinc-500 hover:text-white transition-colors">
                  Our Staff
                </a>
              </li>
            </ul>
          </div>

          {/* Server Details (Col 9-12) */}
          <div className="md:col-span-4 space-y-3 text-left">
            <h4 className="text-zinc-400 font-mono text-[10px] font-bold tracking-widest uppercase">KONEKSI SERVER</h4>
            <div className="space-y-2.5 font-mono text-xs">
              <div className="flex justify-between items-center bg-zinc-900/40 px-3.5 py-2.5 rounded-xl border border-zinc-900">
                <span className="text-zinc-500 text-[10px]">JAVA IP</span>
                <span className="text-amber-400 font-bold tracking-wider select-all">{SERVER_IP}</span>
              </div>
              <div className="flex justify-between items-center bg-zinc-900/40 px-3.5 py-2.5 rounded-xl border border-zinc-900">
                <span className="text-zinc-500 text-[10px]">BEDROCK PORT</span>
                <span className="text-purple-400 font-bold tracking-wider select-all">{BEDROCK_PORT}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom row copyrights */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-center">
          <p className="text-zinc-600 text-[11px] font-sans">
            &copy; {currentYear} <strong className="text-zinc-400">Ceres SMP Network</strong>. All rights reserved.
          </p>
          <p className="text-zinc-700 text-[10px] font-mono leading-relaxed max-w-sm sm:text-right">
            Not an official Minecraft product. We are not associated with or approved by Mojang Studios / Microsoft.
          </p>
        </div>
      </div>
    </footer>
  );
}
