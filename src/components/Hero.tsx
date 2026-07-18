/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Gamepad2, Shield, Flame, Vote, ExternalLink } from 'lucide-react';
import { HERO_BG_IMAGE, LOGO_IMAGE, DISCORD_LINK, VOTE_LINK, DONATE_LINK } from '../data';
import CeresLogo from './CeresLogo';

interface HeroProps {
  onCopyIP: () => void;
  copied: boolean;
}

export default function Hero({ onCopyIP, copied }: HeroProps) {
  // Particles array to animate
  const particles = Array.from({ length: 15 });

  const handleScrollToSection = (id: string) => {
    const target = document.querySelector(id);
    if (target) {
      const offset = 80;
      const pos = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: pos, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-zinc-950"
    >
      {/* Immersive Background Image with Shader look and Dark Glass Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_BG_IMAGE}
          alt="Ceres SMP World"
          className="w-full h-full object-cover scale-105 animate-[subtle-zoom_20s_infinite_alternate] filter brightness-50 contrast-110"
          referrerPolicy="no-referrer"
        />
        {/* Radical Vignette and Dark Gradients to isolate center content */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-zinc-950/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/80 via-transparent to-zinc-950/80" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-zinc-950 to-transparent" />
      </div>

      {/* Floating Magical Experience/Portal Particles */}
      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
        {particles.map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full bg-gradient-to-t from-amber-400 to-purple-500 opacity-60"
            style={{
              left: `${Math.random() * 100}%`,
              bottom: `${Math.random() * 20}%`,
            }}
            animate={{
              y: [0, -window.innerHeight * 0.8],
              x: [0, (Math.random() - 0.5) * 100],
              opacity: [0, 0.8, 0.8, 0],
              scale: [0.5, 1.2, 0.8],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      {/* Hero Content Container */}
      <div className="relative z-20 max-w-4xl mx-auto px-4 text-center mt-6">
        {/* Animated Badge for Java & Bedrock Crossplay */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-900/80 border border-amber-500/30 text-amber-400 text-xs font-mono font-semibold tracking-wider uppercase mb-8 shadow-[0_0_15px_rgba(245,158,11,0.15)] backdrop-blur-md"
        >
          <Shield className="w-3.5 h-3.5 animate-pulse text-amber-400" />
          <span>CROSSPLAY JAVA & BEDROCK ONLINE</span>
        </motion.div>

        {/* Server Logo */}
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, type: 'spring', stiffness: 80 }}
          className="relative w-[220px] h-[220px] md:w-[320px] md:h-[320px] lg:w-[420px] lg:h-[420px] mx-auto mb-6 flex items-center justify-center"
        >
          <CeresLogo
            size="large"
            imgClassName="logo-glowing-effect"
            className="w-full h-full"
          />
          <div className="absolute bottom-3 right-3 bg-purple-600 text-white px-2.5 py-1.5 rounded-2xl shadow-lg border border-zinc-800 text-[10px] font-black tracking-wider flex items-center gap-1">
            <Flame className="w-3.5 h-3.5 text-amber-300 animate-bounce" />
            <span>v1.21+</span>
          </div>
        </motion.div>

        {/* Big Premium Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-8xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-purple-400 to-cyan-400 mb-4 drop-shadow-[0_4px_15px_rgba(0,0,0,0.5)] font-sans uppercase"
        >
          CERES SMP
        </motion.h1>

        {/* Dynamic Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-base md:text-xl font-bold text-zinc-200 tracking-wide mb-6 font-mono max-w-xl mx-auto leading-relaxed border-y border-zinc-800/60 py-3 bg-zinc-950/20 backdrop-blur-sm rounded-lg"
        >
          Survival Economy <span className="text-purple-500">•</span> Semi RPG <span className="text-purple-500">•</span> Crossplay Java & Bedrock
        </motion.p>

        {/* Server Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-zinc-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed mb-10"
        >
          Bangun kerajaanmu, jelajahi dunia baru, kumpulkan kekayaan, tingkatkan skill, kalahkan boss, dan jadilah pemain terkuat di CERES SMP.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-wrap justify-center items-center gap-4 max-w-2xl mx-auto"
        >
          {/* Join Server Button */}
          <button
            onClick={onCopyIP}
            className="group relative px-8 py-4 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 text-zinc-950 font-black text-sm tracking-widest uppercase rounded-xl shadow-[0_0_25px_rgba(245,158,11,0.35)] hover:shadow-[0_0_35px_rgba(245,158,11,0.6)] hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-2 cursor-pointer border border-amber-300/30 overflow-hidden"
          >
            <div className="absolute inset-0 w-1/2 h-full bg-white/20 -skew-x-12 translate-x-[-100%] group-hover:translate-x-[250%] transition-transform duration-1000 ease-out" />
            <Gamepad2 className="w-5 h-5 shrink-0" />
            <span>{copied ? 'IP COPIED!' : 'JOIN SERVER'}</span>
          </button>

          {/* Discord Button */}
          <a
            href={DISCORD_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-purple-600 hover:bg-purple-500 text-white font-black text-sm tracking-widest uppercase rounded-xl shadow-[0_0_20px_rgba(147,51,234,0.2)] hover:shadow-[0_0_30px_rgba(147,51,234,0.5)] hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-2 border border-purple-400/20"
          >
            <svg
              className="w-5 h-5 fill-current"
              viewBox="0 0 127.14 96.36"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M107.7,8.07A105.15,105.15,0,0,0,77.26,0a77.19,77.19,0,0,0-3.3,6.83A96.67,96.67,0,0,0,53.22,6.83,77.19,77.19,0,0,0,49.88,0,105.15,105.15,0,0,0,19.44,8.07C3.66,31.58-1.86,54.65,1,77.53A105.73,105.73,0,0,0,32,96.36a77.7,77.7,0,0,0,6.63-10.85,68.43,68.43,0,0,1-10.45-5c.87-.64,1.72-1.31,2.53-2a75.47,75.47,0,0,0,72.77,0c.81.69,1.66,1.36,2.53,2a68.43,68.43,0,0,1-10.45,5,77.7,77.7,0,0,0,6.63,10.85,105.73,105.73,0,0,0,31-18.83C129.2,49.1,123.36,26.43,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53S36.18,40.36,42.45,40.36,53.83,46,53.83,53,48.72,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.24,60,73.24,53S78.41,40.36,84.69,40.36,96.07,46,96.07,53,91,65.69,84.69,65.69Z" />
            </svg>
            <span>DISCORD</span>
          </a>

          {/* Donate Button */}
          <button
            onClick={() => handleScrollToSection(DONATE_LINK)}
            className="px-8 py-4 bg-zinc-900/90 hover:bg-zinc-800 text-zinc-100 hover:text-white font-black text-sm tracking-widest uppercase rounded-xl border border-zinc-800 hover:border-zinc-700 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-2 backdrop-blur-md"
          >
            <Flame className="w-5 h-5 text-amber-500" />
            <span>DONATE</span>
          </button>

          {/* Vote Button */}
          <a
            href={VOTE_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 bg-zinc-900/90 hover:bg-zinc-800 text-cyan-400 hover:text-cyan-300 font-black text-sm tracking-widest uppercase rounded-xl border border-cyan-500/30 hover:border-cyan-400/50 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-2 backdrop-blur-md"
          >
            <Vote className="w-5 h-5" />
            <span>VOTE US</span>
          </a>
        </motion.div>
      </div>

      {/* Decorative Slide Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1 opacity-70">
        <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase">Scroll to Explore</span>
        <motion.div
          className="w-1 h-5 rounded-full bg-gradient-to-b from-amber-400 to-purple-600"
          animate={{ y: [0, 8, 0], opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    </section>
  );
}
