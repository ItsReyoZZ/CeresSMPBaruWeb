/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Play, Tv, Sparkles } from 'lucide-react';

export default function Trailer() {
  return (
    <section id="trailer" className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-amber-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Header Block */}
        <div className="max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-mono font-medium tracking-wider mb-3"
          >
            <Tv className="w-3.5 h-3.5" />
            <span>OFFICIAL CINEMATIC TRAILER</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-black tracking-tight text-white mb-4"
          >
            Saksikan Petualangan Ceres SMP
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-zinc-400 text-sm md:text-base"
          >
            Tonton cuplikan gameplay, arena pertempuran boss, event mingguan, dan keindahan kastil Ceres SMP dalam cinematic trailer beresolusi tinggi di bawah ini.
          </motion.p>
        </div>

        {/* YouTube Video Player Wrapper with Glowing Border */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative aspect-[16/9] w-full max-w-4xl mx-auto rounded-3xl overflow-hidden bg-zinc-900 border border-zinc-800 shadow-[0_0_50px_rgba(168,85,247,0.15)] group"
        >
          {/* Subtle glowing frame on hover */}
          <div className="absolute -inset-[2px] rounded-[26px] bg-gradient-to-tr from-amber-500 via-purple-600 to-cyan-500 opacity-20 group-hover:opacity-60 transition-opacity duration-500 -z-10" />

          {/* Embedded YouTube video (Replaceable URL) */}
          <iframe
            className="w-full h-full object-cover relative z-10"
            src="https://www.youtube.com/embed/Ssh71heZ6fY" // Minecraft Official Trailer for high quality fallback, easily swapped
            title="Ceres SMP Server Trailer"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </motion.div>
      </div>
    </section>
  );
}
