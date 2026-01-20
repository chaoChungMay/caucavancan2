
import { Skill } from '../../../types';

export const SKILL_EXECUTE: Skill = {
  id: 'execute',
  name: 'Tử Thần Trảm',
  cooldown: 60,
  duration: 0,
  description: 'Trừ 30% máu. Gây độc 5s.',
  energyCost: 3000,
  hasCinematic: true,
  effect: (game: any) => {
      game.triggerSkillAnim();
      
      // Deal 30% of CURRENT fish stamina
      const dmg = Math.max(100, game.fishStamina * 0.30);
      game.fish.takeDamage(dmg);
      
      // Apply Poison
      game.modifiers.poisoned = true;
      setTimeout(() => { game.modifiers.poisoned = false; }, 5000);

      game.shakeScreen(25);
      game.addVfx('impact', game.fishPos.x, game.fishPos.y);
  },
  icon: '☠️',
  price: 5000
};
