
import { Skill } from '../../../types';

export const SKILL_CALM_WATERS: Skill = {
  id: 'calm_waters',
  name: 'Mặt Hồ Tĩnh Lặng',
  cooldown: 20,
  duration: 0,
  description: 'Giảm 50% lực căng. Tốn 800 NL.',
  energyCost: 800,
  hasCinematic: true,
  effect: (game: any) => { 
    game.triggerSkillAnim();
    game.tension = Math.max(0, game.tension - 50);
    game.addVfx('calm', game.rodBase.x, game.rodBase.y);
    game.addVfx('calm', game.fishPos.x, game.fishPos.y);
  },
  icon: '🌊',
  price: 800
};
