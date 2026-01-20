
import { Skill } from '../../../types';

export const SKILL_GAN_MON: Skill = {
  id: 'gan_mon',
  name: 'Càn Môn',
  cooldown: 120, // Very long cooldown
  duration: 0,
  description: 'Xoay người cùng cần (1 dmg/vòng). Cường hóa ở 500 vòng. Đập gây 10000.36 dmg.',
  energyCost: 4500, // High cost
  hasCinematic: true,
  isUnique: true, 
  allowedCharIds: ['char_default'], // ONLY NOVICE CAN USE
  effect: (game: any) => { 
    game.triggerSkillAnim();
    // Damage logic is handled inside gameCore.triggerGanMonSmash() and cinematic loop
  },
  icon: '⛩️',
  price: 999999 // Cannot be bought normally
};
