
import { Rod, Rarity } from '../../types';

export const RODS: Rod[] = [
  {
    id: 'rod_basic',
    name: 'Cần Tre',
    rarity: Rarity.COMMON,
    maxTension: 100, // Damage = 50
    elasticity: 0.05,
    visualColor: '#d97706', 
    glow: false,
    price: 0,
    passiveDescription: 'Không có hiệu ứng đặc biệt.'
  },
  {
    id: 'rod_rare_fiber',
    name: 'Cần Sợi Thủy Tinh',
    rarity: Rarity.RARE,
    maxTension: 150, // Damage = 75
    elasticity: 0.2,
    visualColor: '#06b6d4', // Cyan
    glow: false,
    price: 300,
    passiveDescription: 'Nhẹ hơn tre.'
  },
  {
    id: 'rod_rare',
    name: 'Cần Carbon',
    rarity: Rarity.RARE,
    maxTension: 200, // Damage = 100
    elasticity: 0.3,
    visualColor: '#22c55e',
    glow: false,
    price: 500,
    skillDamageBonus: 0.05, // +5% Skill Dmg
    passiveDescription: 'Tăng 5% sát thương kỹ năng.'
  },
  {
    id: 'rod_epic_alloy',
    name: 'Cần Hợp Kim Nhẹ',
    rarity: Rarity.EPIC,
    maxTension: 300, // Damage = 150
    elasticity: 0.5,
    visualColor: '#ec4899', // Pink
    glow: true,
    price: 1200,
    tensionReduction: 0.1, // -10% tension from fish
    passiveDescription: 'Giảm 10% lực kéo của cá.'
  },
  {
    id: 'rod_epic',
    name: 'Cần Titan',
    rarity: Rarity.EPIC,
    maxTension: 500, // Damage = 250
    elasticity: 0.8,
    visualColor: '#a855f7',
    glow: true,
    price: 2000,
    skillDamageBonus: 0.1, // +10% Skill Dmg
    tensionReduction: 0.15, // -15% tension
    passiveDescription: 'Giảm 15% lực kéo cá, tăng 10% damage chiêu.'
  },
  {
    id: 'rod_god',
    name: 'Thiên Cung Cần',
    rarity: Rarity.GOD,
    maxTension: 2000, // Damage = 1000
    elasticity: 1.5,
    visualColor: '#fcd34d',
    glow: true,
    price: 15000,
    skillDamageBonus: 0.25, // +25% Skill Dmg (Significant boost)
    tensionReduction: 0.3, // -30% tension
    passiveDescription: 'Thần lực: Giảm 30% lực cá, tăng 25% damage chiêu!'
  },
  {
    id: 'rod_infinity',
    name: 'Cần Vô Cực',
    rarity: Rarity.GOD,
    maxTension: 99999, // One shot
    elasticity: 5.0,
    visualColor: '#ffffff',
    glow: true,
    price: 0, // Gift
    skillDamageBonus: 1.0, // +100%
    tensionReduction: 0.8,
    passiveDescription: 'Sức mạnh hủy diệt mọi giới hạn.'
  }
];
