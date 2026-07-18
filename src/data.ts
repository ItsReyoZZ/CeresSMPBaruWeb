/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { RankData, ServerFeature, GalleryItem, StaffMember, FAQItem } from './types';

export const SERVER_IP = 'ceressmp.fun';
export const BEDROCK_PORT = 30031;
export const JAVA_PORT = 25565;
export const DISCORD_LINK = 'https://discord.com/invite/cEczvPmCHC';
export const VOTE_LINK = 'https://minecraft-mp.com/server/355878/vote/'; // Custom vote link for the server
export const DONATE_LINK = '#ranks';

export const LOGO_IMAGE = '/images/logo.png';
export const HERO_BG_IMAGE = '/src/assets/images/ceres_smp_bg_1784369163172.jpg';

export const RANKS_DATA: RankData[] = [
  {
    id: 'veteran',
    name: 'VETERAN',
    price: 'Rp25.000',
    originalPrice: 'Rp35.000',
    color: 'emerald',
    glowClass: 'shadow-emerald-500/20 border-emerald-500/30 text-emerald-400 hover:border-emerald-400/60',
    badgeText: 'POPULAR CHOICE',
    bonusClaim: '+1.000 Block',
    benefits: [
      { text: 'Member Chest Access' },
      { text: 'Custom Nickname command' },
      { text: 'PlayerVault +1 slot' },
      { text: 'Sethome limit +6' },
      { text: 'Special Kits Veteran' },
      { text: 'PvP War Limit +2' },
      { text: 'Mendapatkan 5 Plot Auction House' },
    ],
  },
  {
    id: 'knight',
    name: 'KNIGHT',
    price: 'Rp45.000',
    originalPrice: 'Rp60.000',
    color: 'cyan',
    glowClass: 'shadow-cyan-500/20 border-cyan-500/30 text-cyan-400 hover:border-cyan-400/60',
    badgeText: 'WARRIOR BADGE',
    bonusClaim: '+2.000 Block',
    benefits: [
      { text: '/feed Command (Instant saturate)' },
      { text: '/hat Command (Wear blocks)' },
      { text: '/repair Command (Fix item durability)' },
      { text: 'Virtual Stonecutter access' },
      { text: 'PlayerVault +2 slots' },
      { text: 'Sethome limit +8' },
      { text: 'Special Kits Knight' },
      { text: 'PvP War Limit +3' },
      { text: 'Mendapatkan 15 Plot Auction House' },
    ],
  },
  {
    id: 'hero',
    name: 'HERO',
    price: 'Rp120.000',
    originalPrice: 'Rp160.000',
    color: 'purple',
    glowClass: 'shadow-purple-500/25 border-purple-500/40 text-purple-400 hover:border-purple-400/70',
    badgeText: 'BEST VALUE',
    bonusClaim: '+5.000 Block',
    benefits: [
      { text: '/back Command (Return to death location)' },
      { text: '/fly Command (Fly anywhere)', highlighted: true },
      { text: '/nick Command (Colored nickname)' },
      { text: '/invsee Command (Peek players inventories)' },
      { text: '/repair all Command (Fix everything)' },
      { text: 'Virtual Cartography table' },
      { text: 'PlayerVault +4 slots' },
      { text: 'Sethome limit +12' },
      { text: 'Special Kits Hero' },
      { text: 'PvP War Limit +4' },
      { text: 'Bonus Claim Area +50%' },
      { text: 'Sell Multiplier 2x', highlighted: true },
    ],
  },
  {
    id: 'legend',
    name: 'LEGEND',
    price: 'Rp300.000',
    originalPrice: 'Rp400.000',
    color: 'gold',
    glowClass: 'shadow-amber-500/30 border-amber-500/50 text-amber-400 hover:border-amber-400/80',
    badgeText: 'ULTIMATE RANK',
    bonusClaim: '+15.000 Block',
    benefits: [
      { text: '/god Command (Invincible state)', highlighted: true },
      { text: '/nick Command with full RGB formatting' },
      { text: 'PlayerVault +15 slots' },
      { text: 'Sethome limit +15' },
      { text: 'Special Kits Legend' },
      { text: 'PvP War Limit +5' },
      { text: 'Mendapatkan 15 Plot Auction House' },
      { text: 'Sell Multiplier 2.5x', highlighted: true },
      { text: 'Bonus Claim Area +100%', highlighted: true },
    ],
  },
];

export const FEATURES_DATA: ServerFeature[] = [
  {
    id: 'survival-economy',
    title: 'Survival Economy',
    description: 'Sistem ekonomi modern dengan jual beli, pasar lelang, dan pertukaran resource yang seimbang untuk membangun kekayaan.',
    iconName: 'Coins',
  },
  {
    id: 'semi-rpg',
    title: 'Semi RPG',
    description: 'Jelajahi petualangan dengan sistem level, kustomisasi status karakter, dungeon misterius, dan weapon spesial.',
    iconName: 'Sword',
  },
  {
    id: 'jobs',
    title: 'Jobs System',
    description: 'Pilih profesi impianmu seperti Hunter, Miner, Woodcutter untuk bekerja dan mengumpulkan uang secara otomatis.',
    iconName: 'Briefcase',
  },
  {
    id: 'skills',
    title: 'Skills Progression',
    description: 'Tingkatkan atribut bertarung, memanah, menambang, dan bertani untuk membuka efek pasif yang sangat kuat.',
    iconName: 'Zap',
  },
  {
    id: 'mcmmo',
    title: 'McMMO RPG',
    description: 'Gaya gameplay klasik RPG yang membawa kemampuan unik berdurasi singkat saat kamu melakukan aktivitas harian.',
    iconName: 'Trophy',
  },
  {
    id: 'custom-enchant',
    title: 'Custom Enchantments',
    description: 'Lebih dari 50+ efek sihir baru yang unik untuk senjata dan armor, menghadirkan variasi strategi PvP maupun PvE.',
    iconName: 'Sparkles',
  },
  {
    id: 'auction-house',
    title: 'Auction House',
    description: 'Pasar lelang terbuka tempat sesama pemain bisa menjual barang jarahan mereka dengan aman secara real-time.',
    iconName: 'ShoppingBag',
  },
  {
    id: 'player-warps',
    title: 'Player Warps',
    description: 'Buat teleportasi publik ke toko pribadimu, kastil klan, atau tempat rekreasi agar dikunjungi pemain lain.',
    iconName: 'MapPin',
  },
  {
    id: 'boss',
    title: 'Epic Bosses',
    description: 'Kalahkan monster raksasa dengan skill mematikan di arena khusus dan klaim item legendaris berkualitas tinggi.',
    iconName: 'Flame',
  },
  {
    id: 'crates',
    title: 'Mystery Crates',
    description: 'Gunakan kunci peti dari quest atau vote untuk membuka gacha menarik berisi kosmetik, kunci, dan item spesial.',
    iconName: 'Gift',
  },
  {
    id: 'vote-reward',
    title: 'Vote Rewards',
    description: 'Bantu Ceres SMP naik daun dengan melakukan voting harian dan dapatkan kunci peti serta uang server secara gratis.',
    iconName: 'CheckSquare',
  },
  {
    id: 'daily-reward',
    title: 'Daily Rewards',
    description: 'Login setiap hari untuk mengklaim bonus beruntun yang terus meningkat nilainya untuk menunjang kebutuhan survival.',
    iconName: 'Calendar',
  },
  {
    id: 'land-claim',
    title: 'Land Claim Protection',
    description: 'Proteksi rumah dan hasil karyamu dari tangan-tangan jahil (griefing) dengan klaim wilayah yang intuitif.',
    iconName: 'Shield',
  },
  {
    id: 'crossplay',
    title: 'Crossplay Java & Bedrock',
    description: 'Bermain bersama teman-temanmu secara seamless baik dari PC (Java Edition) maupun dari HP/Konsol (Bedrock).',
    iconName: 'Smartphone',
  },
  {
    id: 'lag-free',
    title: 'Lag-Free Server',
    description: 'Ditenagai oleh hardware server premium berdedikasi tinggi dengan optimasi software termutakhir untuk TPS stabil.',
    iconName: 'Cpu',
  },
  {
    id: 'events',
    title: 'Regular Events',
    description: 'Event mingguan seru yang dipandu langsung oleh staff kami, mulai dari balapan, parkour, hingga turnamen PvP.',
    iconName: 'Tv',
  },
  {
    id: 'custom-items',
    title: 'Custom Items & 3D models',
    description: 'Nikmati beragam aksesoris kepala, senjata berpola kosmetik, dan furniture indah tanpa perlu menginstal mod.',
    iconName: 'Crown',
  },
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: 'g-spawn-1',
    title: 'Spawn',
    description: '',
    image: '/src/assets/images/ceres_gallery_spawn_1784369203860.jpg',
  },
  {
    id: 'g-spawn-2',
    title: 'Spawn',
    description: '',
    image: '/src/assets/images/ceres_gallery_boss_1784369223726.jpg',
  },
  {
    id: 'g-spawn-3',
    title: 'Spawn',
    description: '',
    image: '/src/assets/images/ceres_gallery_dungeon_1784369240755.jpg',
  },
];

export const STAFF_DATA: StaffMember[] = [
  // OWNER (Gold, Crown icon)
  { id: 's1', name: 'T4ma', username: 'T4ma', role: 'OWNER', glowClass: 'shadow-amber-500/20 border-amber-500/30 text-amber-400 hover:border-amber-400/80', badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/30' },
  { id: 's2', name: 'Panca', username: 'Panca', role: 'OWNER', glowClass: 'shadow-amber-500/20 border-amber-500/30 text-amber-400 hover:border-amber-400/80', badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/30' },
  { id: 's3', name: 'Xeis', username: 'Xeis', role: 'OWNER', glowClass: 'shadow-amber-500/20 border-amber-500/30 text-amber-400 hover:border-amber-400/80', badgeColor: 'bg-amber-500/10 text-amber-400 border-amber-500/30' },
  // MANAGEMENT (Purple, Shield icon)
  { id: 's4', name: 'Noajang', username: 'Noajang', role: 'MANAGEMENT', glowClass: 'shadow-purple-500/20 border-purple-500/30 text-purple-400 hover:border-purple-400/80', badgeColor: 'bg-purple-500/10 text-purple-400 border-purple-500/30' },
  { id: 's5', name: 'ItzReyoZ', username: 'ItzReyoZ', role: 'MANAGEMENT', glowClass: 'shadow-purple-500/20 border-purple-500/30 text-purple-400 hover:border-purple-400/80', badgeColor: 'bg-purple-500/10 text-purple-400 border-purple-500/30' },
  { id: 's6', name: 'Gyvert', username: 'Gyvert', role: 'MANAGEMENT', glowClass: 'shadow-purple-500/20 border-purple-500/30 text-purple-400 hover:border-purple-400/80', badgeColor: 'bg-purple-500/10 text-purple-400 border-purple-500/30' },
  // ADMIN (Blue, Star icon)
  { id: 's7', name: 'Zaaly', username: 'Zaaly', role: 'ADMIN', glowClass: 'shadow-blue-500/20 border-blue-500/30 text-blue-400 hover:border-blue-400/80', badgeColor: 'bg-blue-500/10 text-blue-400 border-blue-500/30' },
  { id: 's8', name: 'VT_Echo', username: 'VT_Echo', role: 'ADMIN', glowClass: 'shadow-blue-500/20 border-blue-500/30 text-blue-400 hover:border-blue-400/80', badgeColor: 'bg-blue-500/10 text-blue-400 border-blue-500/30' },
];

export const FAQ_DATA: FAQItem[] = [
  {
    question: 'Bagaimana cara bergabung (join) ke server?',
    answer: 'Untuk pemain Java Edition: Buka Minecraft -> Multiplayer -> Add Server -> isi Server Address dengan "ceressmp.fun". Untuk pemain Bedrock Edition (HP/Tablet/Console): Buka Server Tab -> Add Server -> isi Server Name "Ceres SMP", Server Address "ceressmp.fun", dan Port "30031". Kemudian klik Save & Join!',
  },
  {
    question: 'Apakah Bedrock (HP/Tablet) bisa bermain bersama Java (PC)?',
    answer: 'Ya! Ceres SMP sepenuhnya mendukung Crossplay (Java & Bedrock). Semua pemain dari berbagai platform dapat bermain bersama secara lancar di dunia survival yang sama tanpa batasan fitur.',
  },
  {
    question: 'Apakah server ini premium-only atau bisa untuk non-premium (cracked)?',
    answer: 'Ceres SMP dirancang ramah untuk semua pemain. Server mendukung login untuk pemain Premium (Original Minecraft) sekaligus pemain offline/cracked (non-premium) dengan sistem registrasi login `/register` dan `/login` yang aman.',
  },
  {
    question: 'Bagaimana cara melakukan donasi rank atau membeli item?',
    answer: 'Anda dapat melihat daftar rank premium (Veteran, Knight, Hero, Legend) di website ini dan mengeklik tombol "Donate Now" atau menghubungi staff di Discord kami untuk transaksi aman menggunakan metode pembayaran lokal seperti QRIS, Transfer Bank, atau E-Wallet.',
  },
  {
    question: 'Apakah ada proteksi klaim lahan agar bangunan tidak dihancurkan?',
    answer: 'Tentu saja! Kami menyediakan plugin Land Claim yang sangat aman dan mudah digunakan. Gunakan Golden Shovel untuk menandai sudut-sudut lahan milik Anda untuk melindunginya dari pencurian (griefing) atau perusakan oleh pemain lain.',
  },
];
