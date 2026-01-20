import { Character, Rarity } from '../../../types';
import { SKILL_SUPER_PUMP } from '../skills';

export const CharBoy: Character = {
    id: 'char_boy',
    name: 'Cậu Bé Làng Chài',
    rarity: Rarity.COMMON,
    description: 'Nhanh nhẹn, tháo vát.',
    avatarColor: '#f97316', // Orange
    strengthBonus: 0.9,
    baseStrength: 12,
    skills: [{...SKILL_SUPER_PUMP, name: "Kéo Nhanh", cooldown: 6}], // Slightly faster cooldown version
    maxSlots: 3,
    price: 500
};