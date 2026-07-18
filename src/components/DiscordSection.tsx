/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { MessageSquare, Users, Sparkles, Bell, Gift, HelpCircle, ArrowUpRight } from 'lucide-react';
import { DISCORD_LINK } from '../data';

export default function DiscordSection() {
  const perks = [
    { icon: Bell, title: 'Server Announcements', desc: 'Dapatkan berita pembaruan, patch-note, dan jadwal maintenance paling cepat.' },
    { icon: Gift, title: 'Giveaway & Event Menarik', desc: 'Ikuti giveaway rank premium, koin server, dan kunci crate berkala gratis!' },
    { icon: HelpCircle, title: 'Support Ticket 24/7', desc: 'Butuh bantuan klaim lahan atau konfirmasi donasi? Buka tiket support kapan saja.' },
  ];

  return (
    <section id="discord" className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Decorative Discord-colored glowing aura */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-[#5865F2]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text block (Left) */}
          <div className="lg:col-span-6 text-left space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#5865F2]/10 border border-[#5865F2]/20 text-[#5865F2] text-xs font-mono font-medium tracking-wider"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>JOIN THE COMMUNITY NOW</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-5xl font-black tracking-tight text-white leading-tight"
            >
              Gabung Komunitas Discord Ceres SMP
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-zinc-400 text-sm md:text-base leading-relaxed"
            >
              Temukan teman bermain baru, bergabunglah dengan klan kuat, diskusikan harga pasar lelang server, atau dapatkan bantuan langsung dari tim staff di Discord kami.
            </motion.p>

            {/* Perks list */}
            <div className="space-y-4 pt-2">
              {perks.map((perk, idx) => {
                const Icon = perk.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + idx * 0.08 }}
                    className="flex gap-4 p-4 rounded-2xl bg-zinc-900/20 border border-zinc-900/60 hover:border-zinc-800 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#5865F2]/10 border border-[#5865F2]/20 text-[#5865F2] flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white mb-0.5">{perk.title}</h4>
                      <p className="text-zinc-500 text-xs leading-relaxed">{perk.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Interactive Card block (Right) */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-gradient-to-br from-zinc-900/80 to-zinc-950 border border-[#5865F2]/25 hover:border-[#5865F2]/40 rounded-3xl p-6 md:p-8 relative shadow-2xl overflow-hidden group transition-all"
            >
              {/* Colored Corner Decal */}
              <div className="absolute top-0 right-0 w-28 h-28 bg-gradient-to-b from-[#5865F2]/15 to-transparent rounded-bl-3xl pointer-events-none" />

              {/* Discord Mascot Vector or Cool Layout */}
              <div className="flex justify-between items-center pb-6 border-b border-zinc-900 mb-8">
                <div className="flex items-center gap-3">
                  {/* Glowing Discord Icon Container */}
                  <div className="w-14 h-14 rounded-2xl bg-[#5865F2] text-white flex items-center justify-center shadow-lg shadow-[#5865F2]/20 group-hover:scale-105 transition-transform">
                    <svg className="w-8 h-8 fill-current" viewBox="0 0 127.14 96.36">
                      <path d="M107.7,8.07A105.15,105.15,0,0,0,77.26,0a77.19,77.19,0,0,0-3.3,6.83A96.67,96.67,0,0,0,53.22,6.83,77.19,77.19,0,0,0,49.88,0,105.15,105.15,0,0,0,19.44,8.07C3.66,31.58-1.86,54.65,1,77.53A105.73,105.73,0,0,0,32,96.36a77.7,77.7,0,0,0,6.63-10.85,68.43,68.43,0,0,1-10.45-5c.87-.64,1.72-1.31,2.53-2a75.47,75.47,0,0,0,72.77,0c.81.69,1.66,1.36,2.53,2a68.43,68.43,0,0,1-10.45,5,77.7,77.7,0,0,0,6.63,10.85,105.73,105.73,0,0,0,31-18.83C129.2,49.1,123.36,26.43,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53S36.18,40.36,42.45,40.36,53.83,46,53.83,53,48.72,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.24,60,73.24,53S78.41,40.36,84.69,40.36,96.07,46,96.07,53,91,65.69,84.69,65.69Z" />
                    </svg>
                  </div>
                  <div>
                    <span className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase block mb-0.5">DISCORD SEVER</span>
                    <span className="text-lg font-black text-white tracking-wide">CERES SMP COMMUNITY</span>
                  </div>
                </div>

                <div className="flex flex-col items-end text-right font-mono">
                  <span className="flex items-center gap-1.5 text-emerald-400 text-xs font-bold">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                    <span>843 Online</span>
                  </span>
                  <span className="text-zinc-600 text-[10px] mt-0.5">3,420 Members</span>
                </div>
              </div>

              {/* Mock Discord Channels Frame */}
              <div className="bg-zinc-950 p-4 rounded-2xl border border-zinc-900/60 space-y-3 mb-8 select-none">
                <div className="flex items-center justify-between text-[11px] font-mono text-zinc-600 font-bold uppercase tracking-wide">
                  <span>CERES COMPANIONS</span>
                  <span># chat-aktif</span>
                </div>
                <div className="space-y-2.5 text-xs">
                  <div className="flex items-start gap-2.5 text-zinc-300">
                    <span className="text-purple-400 font-bold shrink-0 font-mono">[Owner] Panca:</span>
                    <p className="text-left text-zinc-400">Pembaruan server v1.21.1 besok jam 04:00 WIB ya teman-teman!</p>
                  </div>
                  <div className="flex items-start gap-2.5 text-zinc-300">
                    <span className="text-amber-400 font-bold shrink-0 font-mono">[Knight] Rey_V:</span>
                    <p className="text-left text-zinc-400">Siap owner, asyik makin lancar tps-nya!</p>
                  </div>
                  <div className="flex items-start gap-2.5 text-zinc-300">
                    <span className="text-zinc-500 font-bold shrink-0 font-mono">T4ma:</span>
                    <p className="text-left text-zinc-400">Ada event bagi-bagi crate jam 19:00 WIB malam ini di spawn.</p>
                  </div>
                </div>
              </div>

              {/* Big Join CTA */}
              <a
                href={DISCORD_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 bg-[#5865F2] hover:bg-[#4752C4] text-white font-black text-sm tracking-widest uppercase rounded-2xl transition-all duration-300 shadow-[0_0_20px_rgba(88,101,242,0.3)] hover:shadow-[0_0_35px_rgba(88,101,242,0.65)] hover:scale-105 active:scale-95 flex items-center justify-center gap-2 group-hover:border group-hover:border-white/20"
              >
                <span>JOIN DISCORD KOMUNITAS</span>
                <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
