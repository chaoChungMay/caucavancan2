
import { Skill } from '../../../types';

export const SKILL_LOCK_TENSION: Skill = {
  id: 'lock_tension',
  name: 'Định Hải Thần Châm',
  cooldown: 18,
  duration: 4,
  description: 'Phi cần hút vận khí. Khóa căng 4s.',
  energyCost: 1500,
  hasCinematic: true,
  effect: (game: any) => { 
    game.triggerSkillAnim();
    // Logic delayed slightly by cinematic, but applied here for simplicity
    game.modifiers.tensionLocked = true; 
  },
  icon: '🛡️',
  price: 2500
};
