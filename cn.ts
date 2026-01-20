
import { Skill } from '../../../types';

export const SKILL_BERSERK: Skill = {
  id: 'berserk',
  name: 'Cuồng Nộ',
  cooldown: 40,
  duration: 5,
  description: 'X2 sát thương. Tốn 1000 NL.',
  energyCost: 1000,
  hasCinematic: true,
  effect: (game: any) => {
    game.triggerSkillAnim();
    game.fish.takeDamage(50);
    game.addVfx('impact', game.rodBase.x, game.rodBase.y);
  },
  icon: '💢',
  price: 1200
};
