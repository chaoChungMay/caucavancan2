
import { Skill } from '../../../types';

export const SKILL_NET: Skill = {
  id: 'divine_net',
  name: 'Lưới Thần',
  cooldown: 25,
  duration: 6,
  description: 'Làm chậm cá 80%. Tốn 1800 NL.',
  energyCost: 1800,
  hasCinematic: true,
  effect: (game: any) => {
      game.triggerSkillAnim();
      game.modifiers.slowed = true;
      game.addVfx('shield', game.fishPos.x, game.fishPos.y);
      setTimeout(() => { game.modifiers.slowed = false; }, 6000);
  },
  icon: '🕸️',
  price: 3500
};
