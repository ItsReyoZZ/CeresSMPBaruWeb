/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import {
  Coins,
  Sword,
  Briefcase,
  Zap,
  Trophy,
  Sparkles,
  ShoppingBag,
  MapPin,
  Flame,
  Gift,
  CheckSquare,
  Calendar,
  Shield,
  Smartphone,
  Cpu,
  Tv,
  Crown,
  Sparkle
} from 'lucide-react';
import { FEATURES_DATA } from '../data';

// Map of string names to Lucide icons for robust, type-safe resolution
const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Coins,
  Sword,
  Briefcase,
  Zap,
  Trophy,
  Sparkles,
  ShoppingBag,
  MapPin,
  Flame,
  Gift,
  CheckSquare,
  Calendar,
  Shield,
  Smartphone,
  Cpu,
  Tv,
  Crown,
};

export default function Features() {
  return (
    <section id="features" className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Subtle Glowing Accents */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono font-medium tracking-wider mb-3"
          >
            <Sparkle className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '8s' }} />
            <span>FUTURISTIC GAMEPLAY MECHANICS</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-black tracking-tight text-white mb-4"
          >
            Fitur Unggulan Ceres SMP
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-zinc-400 text-sm md:text-base"
          >
            Sistem terintegrasi yang dirancang khusus untuk memastikan petualangan Anda selalu menyenangkan, menantang, dan kompetitif.
          </motion.p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {FEATURES_DATA.map((feature, index) => {
            const IconComponent = ICON_MAP[feature.iconName] || Coins;
            
            // Generate some individual glow colors based on index for rhythm
            const isPurpleGlow = index % 3 === 0;
            const isCyanGlow = index % 3 === 1;
            const glowClass = isPurpleGlow 
              ? 'hover:border-purple-500/50 hover:shadow-[0_10px_30px_rgba(168,85,247,0.15)] hover:bg-purple-950/5' 
              : isCyanGlow 
              ? 'hover:border-cyan-500/50 hover:shadow-[0_10px_30px_rgba(6,182,212,0.15)] hover:bg-cyan-950/5' 
              : 'hover:border-amber-500/50 hover:shadow-[0_10px_30px_rgba(245,158,11,0.15)] hover:bg-amber-950/5';

            const iconBgColor = isPurpleGlow 
              ? 'bg-purple-500/10 text-purple-400 border-purple-500/20' 
              : isCyanGlow 
              ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20' 
              : 'bg-amber-500/10 text-amber-400 border-amber-500/20';

            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                className={`group bg-zinc-900/35 border border-zinc-900/75 rounded-2xl p-5 backdrop-blur-sm transition-all duration-300 ${glowClass}`}
              >
                {/* Icon Wrapper */}
                <div className={`w-11 h-11 rounded-xl flex items-center justify-center border mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 ${iconBgColor}`}>
                  <IconComponent className="w-5.5 h-5.5 shrink-0" />
                </div>

                {/* Title */}
                <h3 className="text-base font-black text-white tracking-wide mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-zinc-400 transition-all">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-zinc-500 text-xs leading-relaxed group-hover:text-zinc-400 transition-colors">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
