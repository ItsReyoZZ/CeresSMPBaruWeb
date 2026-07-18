/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Check, Flame, ShieldCheck, ShoppingCart, Star } from 'lucide-react';
import { RANKS_DATA, DISCORD_LINK } from '../data';

export default function DonateRanks() {
  return (
    <section id="ranks" className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Background radial glows */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-purple-600/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Title and Subtitle */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-mono font-medium tracking-wider mb-3"
          >
            <Star className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} />
            <span>CERES PREMIUM RANKS</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-black tracking-tight text-white mb-4"
          >
            Dukung Kami & Dapatkan Rank Premium
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-zinc-400 text-sm md:text-base"
          >
            Pilihlah pangkat premium Anda dan hubungi kami di Discord untuk melakukan pembelian secara aman dengan sistem tiket 24/7.
          </motion.p>
        </div>

        {/* 4 Cards Large Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {RANKS_DATA.map((rank, index) => {
            const isLegend = rank.id === 'legend';
            const isHero = rank.id === 'hero';

            return (
              <motion.div
                key={rank.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`group relative bg-zinc-900/30 backdrop-blur-md rounded-3xl p-6 border transition-all duration-500 flex flex-col justify-between ${rank.glowClass} hover:-translate-y-3 hover:shadow-[0_20px_40px_rgba(0,0,0,0.6)]`}
              >
                {/* Highlight effects */}
                {isLegend && (
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-amber-500/10 via-transparent to-transparent pointer-events-none" />
                )}
                {isHero && (
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-purple-500/10 via-transparent to-transparent pointer-events-none" />
                )}

                {/* Rank Badge Header */}
                <div className="flex justify-between items-start gap-4 mb-6">
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase block mb-1">PANGKAT</span>
                    <h3 className="text-2xl font-black tracking-wider uppercase font-sans">
                      {rank.name}
                    </h3>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-lg text-[9px] font-mono font-bold tracking-wider uppercase border ${
                      rank.color === 'emerald'
                        ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                        : rank.color === 'cyan'
                        ? 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400'
                        : rank.color === 'purple'
                        ? 'bg-purple-500/10 border-purple-500/20 text-purple-400'
                        : 'bg-amber-500/15 border-amber-500/30 text-amber-400 animate-pulse'
                    }`}
                  >
                    {rank.badgeText}
                  </span>
                </div>

                {/* Price block */}
                <div className="mb-6 pb-6 border-b border-zinc-900">
                  <div className="flex items-center gap-2 mb-1.5">
                    {rank.originalPrice && (
                      <span className="text-zinc-500 line-through text-xs font-mono">
                        {rank.originalPrice}
                      </span>
                    )}
                    <span className="px-1.5 py-0.5 text-[10px] font-bold font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded">
                      Promo Hemat
                    </span>
                  </div>
                  <span className="text-3xl md:text-4xl font-black text-white tracking-tight font-mono">
                    {rank.price}
                  </span>
                  <span className="text-zinc-500 text-xs font-mono block mt-1">Satu kali bayar / Selamanya</span>
                </div>

                {/* Claims block benefits */}
                <div className="mb-6 p-3 bg-zinc-950/60 rounded-xl border border-zinc-900 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Flame className="w-4 h-4 text-amber-500 shrink-0" />
                    <span className="text-xs text-zinc-400 font-medium">Claim Block Bonus</span>
                  </div>
                  <span className="text-xs font-bold font-mono text-amber-400">
                    {rank.bonusClaim}
                  </span>
                </div>

                {/* Benefits List */}
                <div className="space-y-3.5 mb-8 flex-grow">
                  <span className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase block mb-1">BENEFITS & FITUR:</span>
                  {rank.benefits.map((benefit, bIndex) => (
                    <div key={bIndex} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span
                        className={`text-xs ${
                          benefit.highlighted ? 'text-white font-bold' : 'text-zinc-300'
                        }`}
                      >
                        {benefit.text}
                      </span>
                    </div>
                  ))}
                </div>

                {/* CTA Donate Button - Pointed to Discord */}
                <a
                  href={DISCORD_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-3.5 rounded-xl font-bold text-xs tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 border shadow-lg ${
                    isLegend
                      ? 'bg-amber-500 border-amber-400 hover:bg-amber-400 text-zinc-950 hover:shadow-amber-500/25'
                      : isHero
                      ? 'bg-purple-600 border-purple-500 hover:bg-purple-500 text-white hover:shadow-purple-500/25'
                      : 'bg-zinc-900 border-zinc-800 hover:bg-zinc-800 text-zinc-100 hover:text-white'
                  } active:scale-95 text-center`}
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>BELI VIA DISCORD</span>
                </a>
              </motion.div>
            );
          })}
        </div>

        {/* Extra Claim Block Explanation Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-zinc-900/60 to-zinc-950 border border-zinc-900 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 shrink-0">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-xl font-black text-white tracking-wide">Mengenai Sistem Claim Land Block</h3>
              <p className="text-zinc-400 text-xs md:text-sm max-w-xl mt-1">
                Setiap rank mendapatkan bonus Claim Block permanen secara langsung. Claim Block digunakan untuk meluaskan wilayah perlindungan (Land Claim) rumah Anda agar aman dari gangguan pemain lain.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            <span className="px-3.5 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 text-xs font-mono">
              Veteran <strong className="text-amber-400">+1.000</strong>
            </span>
            <span className="px-3.5 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 text-xs font-mono">
              Knight <strong className="text-amber-400">+2.000</strong>
            </span>
            <span className="px-3.5 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 text-xs font-mono">
              Hero <strong className="text-amber-400">+5.000</strong>
            </span>
            <span className="px-3.5 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 text-xs font-mono">
              Legend <strong className="text-amber-400">+15.000</strong>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
