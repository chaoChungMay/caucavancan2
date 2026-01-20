import { Character, Rarity } from '../../../types';
import { SKILL_SUPER_PUMP } from '../skills';

export const CharNovice: Character = {
    id: 'char_default',
    name: 'Tân Thủ',
    rarity: Rarity.COMMON,
    description: 'Người mới tập câu.',
    avatarColor: '#94a3b8',
    strengthBonus: 0.8,
    baseStrength: 10,
    skills: [SKILL_SUPER_PUMP],
    maxSlots: 2,
    price: 0
};