/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Trophy } from 'lucide-react';
import { LOGO_IMAGE } from '../data';
import CeresLogo from './CeresLogo';

interface LoadingScreenProps {
  onComplete: () => void;
}

const TIPS = [
  'Membeli rank VETERAN meningkatkan slot PlayerVault Anda!',
  'Ceres SMP mendukung crossplay penuh antara Java (PC) dan Bedrock (HP)!',
  'Gunakan Golden Shovel untuk melindungi wilayah rumah Anda dari griefing.',
  'Dapatkan kunci peti misteri harian gratis dengan mengetik /vote di dalam server!',
  'Pilih profesi impian Anda lewat menu /jobs untuk mulai mendulang kekayaan.',
  'Tingkatkan skill bertarung Anda untuk membuka skill pasif McMMO yang mematikan.',
  'Pasar lelang (/ah) adalah tempat terbaik menjual resource sisa Anda ke pemain lain.',
  'Lakukan check-in harian untuk mendapatkan bonus streak uang server yang berlimpah.',
  'Kalahkan boss legendaris di arena berkala untuk mendapatkan drop kosmetik 3D!',
];

export default function MinecraftLoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [tipIndex, setTipIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  // Tip rotator
  useEffect(() => {
    const tipInterval = setInterval(() => {
      setTipIndex((prev) => (prev + 1) % TIPS.length);
    }, 2500);
    return () => clearInterval(tipInterval);
  }, []);

  // Progress simulation
  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => {
            setVisible(false);
            setTimeout(onComplete, 600); // Allow fadeout animation
          }, 400);
          return 100;
        }
        // Random incremental steps
        const step = Math.floor(Math.random() * 15) + 5;
        return Math.min(prev + step, 100);
      });
    }, 150);

    return () => clearInterval(progressInterval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          id="loading-screen"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-zinc-950 select-none overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          {/* Ambient Purple and Gold Glowing Orbs */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px] pointer-events-none animate-pulse delay-1000" />

          {/* Minecraft dirt texture/dark pattern background */}
          <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />

          {/* Centered Content */}
          <div className="relative z-10 flex flex-col items-center max-w-lg px-6 text-center">
            {/* Logo appearing from center with gradual purple/gold glow */}
            <motion.div
              initial={{ scale: 0.1, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                duration: 1.2,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative w-[220px] h-[220px] md:w-[320px] md:h-[320px] lg:w-[420px] lg:h-[420px] mb-4 flex items-center justify-center"
            >
              <CeresLogo
                size="large"
                imgClassName="logo-glowing-simple"
                className="w-full h-full"
              />
            </motion.div>

            {/* Title, loading progress, and subtext fade in sequence */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 1.6,
                duration: 1.0,
                ease: 'easeOut'
              }}
              className="flex flex-col items-center"
            >
              {/* Glowing Title */}
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-purple-400 to-cyan-400 font-sans mb-2 drop-shadow-[0_2px_10px_rgba(234,179,8,0.2)]">
                CERES SMP
              </h1>
              <p className="text-zinc-400 text-xs md:text-sm font-mono tracking-widest uppercase mb-8">
                Survival Economy • Semi RPG • Crossplay
              </p>

              {/* Loading Bar Container */}
              <div className="w-64 md:w-80 h-3 bg-zinc-900 border border-zinc-800 rounded-full overflow-hidden p-[2px] shadow-[inset_0_2px_4px_rgba(0,0,0,0.6)] mb-4">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-amber-500 via-purple-500 to-cyan-500 shadow-[0_0_12px_rgba(168,85,247,0.8)]"
                  style={{ width: `${progress}%` }}
                  layout
                />
              </div>

              {/* Progress Text */}
              <span className="text-zinc-500 text-xs font-mono mb-12">
                Loading Assets... <span className="text-amber-400">{progress}%</span>
              </span>

              {/* Floating Tip Box */}
              <div className="h-14 flex items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={tipIndex}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-start gap-2.5 bg-zinc-900/60 backdrop-blur-md border border-zinc-800/40 px-5 py-3 rounded-xl max-w-sm shadow-md"
                  >
                    <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5 animate-pulse" />
                    <p className="text-left text-zinc-300 text-xs leading-relaxed font-sans font-medium">
                      <strong className="text-purple-400">TIPS:</strong> {TIPS[tipIndex]}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
