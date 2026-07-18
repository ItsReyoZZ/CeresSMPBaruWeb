/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Copy, Check, Sparkles, Volume2, VolumeX } from 'lucide-react';

import { LOGO_IMAGE } from './data';
import MinecraftLoadingScreen from './components/MinecraftLoadingScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatusTracker from './components/StatusTracker';
import Features from './components/Features';
import DonateRanks from './components/DonateRanks';
import StaffList from './components/StaffList';
import Trailer from './components/Trailer';
import DiscordSection from './components/DiscordSection';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.src = LOGO_IMAGE;
    img.onload = () => {
      console.log("CERES SMP Logo Loaded successfully from " + LOGO_IMAGE);
    };
    img.onerror = () => {
      console.warn("CERES SMP Logo Missing");
    };
  }, []);

  const handleCopyIP = () => {
    navigator.clipboard.writeText('ceressmp.fun');
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 2500);
  };

  return (
    <div className="bg-zinc-950 min-h-screen text-zinc-100 selection:bg-purple-600/40 selection:text-white font-sans scroll-smooth overflow-x-hidden">
      {/* Immersive Minecraft-style assets loading screen */}
      <MinecraftLoadingScreen onComplete={() => setLoading(false)} />

      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="relative min-h-screen flex flex-col justify-between"
        >
          {/* Header Navigation */}
          <Navbar onCopyIP={handleCopyIP} copied={copied} />

          {/* Core Visual Layout */}
          <main className="flex-grow">
            <Hero onCopyIP={handleCopyIP} copied={copied} />
            <StatusTracker onCopyIP={handleCopyIP} copied={copied} />
            <Features />
            <DonateRanks />
            <StaffList />
            <Trailer />
            <DiscordSection />
            <FAQSection />
          </main>

          {/* Footer Area */}
          <Footer />

          {/* Premium Floating Minecraft Toast / HUD HUD notification */}
          <AnimatePresence>
            {copied && (
              <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                className="fixed bottom-8 right-6 z-50 flex items-center gap-3 px-5 py-4 rounded-2xl bg-zinc-900 border border-amber-500/50 shadow-[0_10px_30px_rgba(245,158,11,0.25)] backdrop-blur-md font-mono text-xs text-amber-400 font-bold"
              >
                <div className="w-6 h-6 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <Check className="w-3.5 h-3.5" />
                </div>
                <div>
                  <span className="block text-white font-sans font-bold text-xs">CERES NETWORK</span>
                  <span>IP ceressmp.fun copied!</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}

