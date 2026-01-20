
import { Skill } from '../../../types';

export const SKILL_IRON_WILL: Skill = {
  id: 'iron_will',
  name: 'Hộ Thể Kim Cang',
  cooldown: 45,
  duration: 5,
  description: 'Chuông vàng hộ thể. Bất tử 5s.',
  energyCost: 2500,
  hasCinematic: true,
  effect: (game: any) => {
      game.triggerSkillAnim();
      game.modifiers.unbreakable = true;
      setTimeout(() => { game.modifiers.unbreakable = false; }, 5000);
  },
  icon: '🧱',
  price: 4000
};
