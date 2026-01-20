import { Character, Rarity } from '../../../types';
import { SKILL_STUN, SKILL_VORTEX, SKILL_LOCK_TENSION, SKILL_NET, SKILL_BERSERK } from '../skills';

export const CharLegend: Character = {
    id: 'char_2',
    name: 'Thủy Tinh',
    rarity: Rarity.LEGENDARY,
    description: 'Chúa tể đầm lầy.',
    avatarColor: '#3b82f6',
    strengthBonus: 1.5,
    baseStrength: 35,
    skills: [
        { ...SKILL_STUN, price: 0 }, 
        SKILL_VORTEX, 
        SKILL_LOCK_TENSION,
        SKILL_NET,
        SKILL_BERSERK
    ],
    maxSlots: 5,
    price: 5000
};