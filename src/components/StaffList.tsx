/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { Crown, Shield, Star, Sparkles } from 'lucide-react';
import { STAFF_DATA } from '../data';
import { StaffMember } from '../types';

export default function StaffList() {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Group staff members by their roles for layout separation or render them beautifully in order
  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'OWNER':
        return <Crown className="w-4 h-4 text-amber-400 animate-bounce" />;
      case 'MANAGEMENT':
        return <Shield className="w-4 h-4 text-purple-400" />;
      case 'ADMIN':
        return <Star className="w-4 h-4 text-blue-400" />;
      default:
        return <Sparkles className="w-4 h-4" />;
    }
  };

  return (
    <section id="staff" className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Background radial glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-mono font-medium tracking-wider mb-3"
          >
            <Crown className="w-3.5 h-3.5" />
            <span>CERES SUPPORT TEAM</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-black tracking-tight text-white mb-4"
          >
            Meet The CeresSMP Staff
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-zinc-400 text-sm md:text-base"
          >
            Tim yang selalu siap membantu dan menjaga pengalaman bermain terbaik untuk seluruh pemain CERES SMP.
          </motion.p>
        </div>

        {/* Staff Cards Grid - Desktop (3-4/row), Tablet (2/row), Mobile (1/row) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {STAFF_DATA.map((staff, index) => {
            const isHovered = hoveredId === staff.id;
            const isOwner = staff.role === 'OWNER';
            const isManagement = staff.role === 'MANAGEMENT';

            return (
              <motion.div
                key={staff.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className={`group relative bg-zinc-900/30 backdrop-blur-md rounded-3xl p-6 border transition-all duration-500 flex flex-col items-center justify-center text-center ${staff.glowClass} hover:-translate-y-3 hover:shadow-[0_20px_45px_rgba(0,0,0,0.6)]`}
                onMouseEnter={() => setHoveredId(staff.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                {/* Background Role Shading */}
                {isOwner && (
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-amber-500/5 via-transparent to-transparent pointer-events-none" />
                )}
                {isManagement && (
                  <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-purple-500/5 via-transparent to-transparent pointer-events-none" />
                )}

                {/* Minecraft Avatar Container with Rotation/Hover Spin */}
                <div className="relative mb-6">
                  {/* Glowing Ring around head */}
                  <div
                    className={`absolute -inset-2 rounded-2xl bg-gradient-to-tr opacity-25 group-hover:opacity-60 blur-md transition-opacity duration-300 ${
                      staff.role === 'OWNER'
                        ? 'from-amber-500 to-amber-300'
                        : staff.role === 'MANAGEMENT'
                        ? 'from-purple-500 to-fuchsia-400'
                        : 'from-blue-500 to-cyan-400'
                    }`}
                  />

                  {/* The actual avatar box */}
                  <div className="relative w-28 h-28 rounded-2xl overflow-hidden bg-zinc-950 border border-zinc-800 flex items-center justify-center">
                    <motion.img
                      src={`https://mc-heads.net/avatar/${staff.username}/128`}
                      alt={staff.name}
                      className="w-20 h-20 object-cover scale-110"
                      animate={isHovered ? { rotate: 360 } : { rotate: 0 }}
                      transition={{ duration: 1.5, ease: 'easeInOut' }}
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://minotar.net/helm/${staff.username}/128`;
                      }}
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Tiny icon badge at the corner of head */}
                  <div
                    className={`absolute -bottom-1 -right-1 p-1.5 rounded-xl border border-zinc-950 shadow-md ${
                      staff.role === 'OWNER'
                        ? 'bg-amber-500 text-zinc-950'
                        : staff.role === 'MANAGEMENT'
                        ? 'bg-purple-600 text-white'
                        : 'bg-blue-600 text-white'
                    }`}
                  >
                    {getRoleIcon(staff.role)}
                  </div>
                </div>

                {/* Staff Name */}
                <h3 className="text-xl font-black text-white tracking-wide mb-1 font-sans group-hover:text-amber-400 transition-colors">
                  {staff.name}
                </h3>

                {/* Role Badge */}
                <div
                  className={`px-3 py-1 rounded-full border text-[9px] font-bold font-mono tracking-widest uppercase ${staff.badgeColor}`}
                >
                  {staff.role}
                </div>

                {/* Simulated game coordinates or online signature */}
                <div className="mt-4 pt-4 border-t border-zinc-900/60 w-full text-[10px] font-mono text-zinc-600 group-hover:text-zinc-500 transition-colors flex items-center justify-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>ACTIVE STAFF</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
