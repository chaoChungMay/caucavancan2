
import { Skill } from '../../../types';

export const SKILL_REJUVENATE: Skill = {
  id: 'rejuvenate',
  name: 'Hồi Sức',
  cooldown: 35,
  duration: 0,
  description: 'Hồi 1500 NL. Tốn 0 NL.',
  energyCost: 0,
  effect: (game: any) => {
      game.triggerSkillAnim();
      game.playerEnergy = Math.min(game.maxPlayerEnergy, game.playerEnergy + 1500);
      game.addVfx('calm', game.rodBase.x, game.rodBase.y);
  },
  icon: '💖',
  price: 2000
};
