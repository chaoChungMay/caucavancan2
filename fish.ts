
import { FishType, Rarity } from '../../types';

export const FISH_TYPES: FishType[] = [
  // Normal Fish
  { name: 'Cá Chép', rarity: Rarity.COMMON, baseWeight: 5, speed: 0.8, stamina: 20, behavior: 'passive', color: '#9ca3af', value: 10, visualType: 'simple' },
  { name: 'Cá Trắm Đen', rarity: Rarity.COMMON, baseWeight: 8, speed: 1.2, stamina: 30, behavior: 'passive', color: '#4b5563', value: 15, visualType: 'simple' },
  { name: 'Cá Lóc', rarity: Rarity.COMMON, baseWeight: 6, speed: 1.0, stamina: 25, behavior: 'aggressive', color: '#14532d', value: 18, visualType: 'simple' }, // New
  { name: 'Cá Hề', rarity: Rarity.COMMON, baseWeight: 2, speed: 1.5, stamina: 15, behavior: 'passive', color: '#f97316', value: 20, visualType: 'simple' },
  
  { name: 'Cá Ngừ Đại Dương', rarity: Rarity.RARE, baseWeight: 25, speed: 2.8, stamina: 65, behavior: 'aggressive', color: '#60a5fa', value: 50, visualType: 'tuna', skill: 'dive' },
  { name: 'Cá Đuối', rarity: Rarity.RARE, baseWeight: 35, speed: 2.0, stamina: 80, behavior: 'passive', color: '#a8a29e', value: 80, visualType: 'blob', skill: 'shield' },
  
  { name: 'Cá Kiếm', rarity: Rarity.EPIC, baseWeight: 45, speed: 4.5, stamina: 100, behavior: 'erratic', color: '#818cf8', value: 150, visualType: 'shark', skill: 'rage' }, 
  { name: 'Cá Rồng', rarity: Rarity.EPIC, baseWeight: 20, speed: 3.5, stamina: 90, behavior: 'erratic', color: '#fcd34d', value: 200, visualType: 'tuna', skill: 'dive' }, // New
  
  { name: 'Cá Mập Trắng', rarity: Rarity.LEGENDARY, baseWeight: 150, speed: 6, stamina: 200, behavior: 'aggressive', color: '#ef4444', value: 500, visualType: 'shark', skill: 'rage' },
  { name: 'Cá Voi Sát Thủ', rarity: Rarity.LEGENDARY, baseWeight: 800, speed: 5.0, stamina: 400, behavior: 'aggressive', color: '#000000', value: 1200, visualType: 'orca', skill: 'dive' }
];

// --- MONSTER FISH (Bosses) ---
export const FISH_MONSTERS: FishType[] = [
  { 
      name: 'Bạch Tuộc Ma', 
      rarity: Rarity.EPIC, 
      baseWeight: 60, 
      speed: 3.5, 
      stamina: 120, 
      behavior: 'erratic', 
      color: '#a21caf', 
      value: 300, 
      visualType: 'octopus', 
      skill: 'heal',
      dropItem: 'Nội Đan Bạch Tuộc'
  },
  { 
      name: 'Thủy Quái Có Chân', 
      rarity: Rarity.LEGENDARY, 
      baseWeight: 200, 
      speed: 5.5, 
      stamina: 300, 
      behavior: 'aggressive', 
      color: '#155e75', 
      value: 1000, 
      visualType: 'blob', 
      skill: 'shield',
      dropItem: 'Nội Đan Thủy Quái' 
  },
  { 
      name: 'Huyết Long', 
      rarity: Rarity.MYTHICAL, 
      baseWeight: 300, 
      speed: 6.5, 
      stamina: 600, 
      behavior: 'aggressive', 
      color: '#dc2626', 
      value: 2000, 
      visualType: 'dragon', 
      skill: 'void_beam', 
      dropItem: 'Long Châu'
  },
  { 
    name: 'Hắc Ngư Biến Dị', 
    rarity: Rarity.MYTHICAL, 
    baseWeight: 500, 
    speed: 7.0, 
    stamina: 1000000, 
    behavior: 'aggressive', 
    color: '#000000', 
    value: 3000,
    bossPhase: 1,
    visualType: 'tuna',
    skill: 'void_beam',
    dropItem: 'Hắc Ngọc'
  },
  { 
      name: 'LEVIATHAN', 
      rarity: Rarity.GOD, 
      baseWeight: 2000, 
      speed: 8.5, 
      stamina: 5000000, 
      behavior: 'erratic', 
      color: '#b91c1c', 
      bossPhase: 2, 
      value: 8000, 
      visualType: 'serpent', 
      skill: 'rage',
      dropItem: 'Trái Tim Leviathan'
  }
];
