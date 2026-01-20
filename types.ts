
export enum GameState {
  MENU = 'MENU',
  PLAYING = 'PLAYING',
  PLAYING_2P = 'PLAYING_2P',
  PAUSED = 'PAUSED',
  GAME_OVER = 'GAME_OVER',
  VICTORY = 'VICTORY'
}

export enum Rarity {
  COMMON = 'Common',
  RARE = 'Rare',
  EPIC = 'Epic',
  LEGENDARY = 'Legendary',
  MYTHICAL = 'Mythical',
  GOD = 'God'
}

export interface Character {
  id: string;
  name: string;
  rarity: Rarity;
  description: string;
  skills: Skill[]; 
  maxSlots: number; 
  avatarColor: string;
  strengthBonus: number; // Base strength multiplier
  price: number;
  // Upgrade System
  baseStrength: number;
  level?: number;
  upgradePriceBase?: number;
}

export interface Rod {
  id: string;
  name: string;
  rarity: Rarity;
  maxTension: number;
  elasticity: number;
  visualColor: string;
  glow: boolean;
  price: number;
  skillDamageBonus?: number; 
  tensionReduction?: number; 
  passiveDescription?: string; 
}

export interface Skill {
  id: string;
  name: string;
  cooldown: number;
  duration: number;
  description: string;
  effect: (game: any) => void;
  icon: string;
  price: number; 
  energyCost: number; 
  hasCinematic?: boolean;
  // Upgrade & Unique System
  level?: number;
  damageMultiplier?: number; // Scaling per level (e.g. 1.2 for +20%)
  isUnique?: boolean; 
  allowedCharIds?: string[]; // If present, only these chars can equip. If undefined, all can.
  requiredQuestId?: string; 
}

export type FishVisual = 'simple' | 'tuna' | 'shark' | 'octopus' | 'serpent' | 'blob' | 'orca' | 'dragon';
export type FishSkillType = 'none' | 'rage' | 'shield' | 'dive' | 'heal' | 'void_beam';

export interface FishType {
  name: string;
  rarity: Rarity;
  baseWeight: number;
  speed: number;
  stamina: number;
  behavior: 'passive' | 'aggressive' | 'erratic';
  color: string;
  bossPhase?: number;
  value: number;
  visualType: FishVisual; 
  skill?: FishSkillType; 
  dropItem?: string; 
}

export interface Island {
  id: string;
  name: string;
  difficulty: number; 
  skyColors: [string, string, string];
  waterColor: string;
  description: string;
  requiredLevel?: number; 
  npcType: 'old_man' | 'merchant' | 'pirate' | 'spirit'; 
}

export interface InventoryItem {
  fish: FishType;
  weight: number;
  value: number; 
  timestamp: number;
  id: string; 
  isSpecialItem?: boolean; 
  itemName?: string;
}

export interface Quest {
  id: string;
  npcName: string; 
  description: string;
  type: 'weight' | 'value' | 'species' | 'item'; 
  
  targetRarity?: Rarity;
  targetWeight?: number; 
  targetValue?: number; 
  targetSpecies?: string; 
  targetItem?: string; 
  
  currentAmount: number; 
  targetAmount: number;  
  
  reward: number;
  isCompleted: boolean;
}

export interface SaveData {
  money: number;
  xp: number; 
  ownedItems: string[];
  unlockedSkills: string[]; 
  unlockedFish: string[]; 
  equippedSkills: Record<string, string[]>; 
  selectedCharId: string; 
  selectedRodId: string; 
  highScore: number;
  inventory: InventoryItem[];
  quest: Quest | null;
  // Upgrade Data
  charLevels: Record<string, number>;
  skillLevels: Record<string, number>;
}

export interface VFX { 
  type: 'lightning'|'shield'|'calm'|'impact'|'bite'|'text_popup'|'bubble'|'void_charge'|'void_beam'|'ground_crack'; 
  x: number; y: number; 
  targetX?: number; targetY?: number; 
  age: number; maxAge: number; 
  text?: string; 
  color?: string;
  particles?: {x: number, y: number, vx: number, vy: number, life: number}[] 
}
