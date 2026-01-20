
import { Skill } from '../../../types';

export const SKILL_THAI_CUC: Skill = {
  id: 'thai_cuc',
  name: 'Thái Cực Quyền',
  cooldown: 90,
  duration: 10, // Buff duration after cinematic
  description: 'Thái Cực sinh Lưỡng Nghi... Bát Quái Định Càn Khôn! Gây sát thương lớn.',
  energyCost: 3500,
  hasCinematic: true,
  allowedCharIds: ['char_3'], // ONLY POSEIDON CAN USE
  effect: (game: any) => {
    game.triggerSkillAnim();
    // Logic is handled in Cinematic loop
  },
  icon: '☯️',
  price: 6000
};
