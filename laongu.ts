import { Character, Rarity } from '../../../types';
import { SKILL_CALM_WATERS, SKILL_BERSERK, SKILL_REJUVENATE, SKILL_SUPER_PUMP } from '../skills';

export const CharExpert: Character = {
    id: 'char_1',
    name: 'Lão Ngư',
    rarity: Rarity.EPIC,
    description: 'Kinh nghiệm đầy mình.',
    avatarColor: '#10b981',
    strengthBonus: 1.2,
    baseStrength: 20,
    skills: [
        { ...SKILL_CALM_WATERS, price: 0 }, 
        SKILL_BERSERK, 
        SKILL_REJUVENATE,
        { ...SKILL_SUPER_PUMP, name: "Kéo Mạnh", cooldown: 5 } // Enhanced basic skill
    ],
    maxSlots: 4,
    price: 1500
};