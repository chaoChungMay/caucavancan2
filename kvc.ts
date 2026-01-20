
import { Skill } from '../../../types';

export const SKILL_SUPER_PUMP: Skill = {
  id: 'super_pump',
  name: 'Kéo Vạn Cân',
  cooldown: 8,
  duration: 0.5,
  description: 'Kéo mạnh. Tốn 300 NL.',
  energyCost: 300,
  effect: (game: any) => { 
    game.triggerSkillAnim();
    game.fish.takeDamage(20); 
    game.shakeScreen(10); 
    game.addVfx('impact', game.rodBase.x, game.rodBase.y);
    game.addVfx('impact', game.fishPos.x, game.fishPos.y);
  },
  icon: '💪',
  price: 0 // Basic skill
};
