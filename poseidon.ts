import { Character, Rarity } from '../../../types';
import { SKILL_LOCK_TENSION, SKILL_VORTEX, SKILL_CALM_WATERS, SKILL_EXECUTE, SKILL_IRON_WILL } from '../skills';

export const CharGod: Character = {
    id: 'char_3',
    name: 'POSEIDON',
    rarity: Rarity.GOD,
    description: 'Vị thần biển cả.',
    avatarColor: '#f59e0b',
    strengthBonus: 2.0,
    baseStrength: 50,
    skills: [
        { ...SKILL_LOCK_TENSION, price: 0 }, 
        SKILL_VORTEX, 
        SKILL_CALM_WATERS,
        SKILL_EXECUTE,
        SKILL_IRON_WILL
    ],
    maxSlots: 6,
    price: 9999
};