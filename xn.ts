
import { Skill } from '../../../types';

export const SKILL_VORTEX: Skill = {
  id: 'vortex',
  name: 'Xoáy Nước',
  cooldown: 30,
  duration: 0,
  description: '80 sát thương. Giảm lực cá. Tạo xoáy nước.',
  energyCost: 2000,
  hasCinematic: true,
  effect: (game: any) => {
    game.triggerSkillAnim();
    
    // Damage: Exactly 80 as requested
    game.fish.takeDamage(80);
    
    // Physics Effect: Pull fish closer
    const dx = game.rodBase.x - game.fishPos.x;
    const dy = game.rodBase.y - game.fishPos.y;
    const angle = Math.atan2(dy, dx);
    game.fishPos.x += Math.cos(angle) * 120;
    game.fishPos.y += Math.sin(angle) * 120;
    
    // Reduce Tension Force Modifier
    game.modifiers.vortexActive = true;
    setTimeout(() => { game.modifiers.vortexActive = false; }, 8000); // Effect lasts 8s

    // Set Pose Timer (3 seconds holding pose) - CRITICAL REQUEST
    game.postSkillTimer = 3.0;

    game.addVfx('calm', game.fishPos.x, game.fishPos.y);
    game.shakeScreen(15);
  },
  icon: '🌀',
  price: 3000
};
