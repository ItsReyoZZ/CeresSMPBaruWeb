/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MCPlayer {
  uuid?: string;
  name: string;
}

export interface MCServerStatus {
  online: boolean;
  players: {
    online: number;
    max: number;
    list?: MCPlayer[];
  };
  version: {
    name_raw?: string;
    name_clean?: string;
  };
  motd: {
    raw?: string;
    clean?: string;
    html?: string;
  };
  ping?: number;
}

export interface RankBenefit {
  text: string;
  highlighted?: boolean;
}

export interface RankData {
  id: string;
  name: string;
  price: string;
  originalPrice?: string;
  color: string; // 'gold' | 'purple' | 'cyan' | 'emerald'
  glowClass: string;
  badgeText: string;
  benefits: RankBenefit[];
  bonusClaim: string;
}

export interface ServerFeature {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  description: string;
  image: string;
}

export interface StaffMember {
  id: string;
  name: string;
  username: string; // Minecraft username for head rendering
  role: 'OWNER' | 'MANAGEMENT' | 'ADMIN';
  glowClass: string;
  badgeColor: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
