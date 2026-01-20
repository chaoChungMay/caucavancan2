
import { Skill } from '../../../types';

export const SKILL_STUN: Skill = {
  id: 'stun',
  name: 'Lôi Đình Kích',
  cooldown: 25,
  duration: 3,
  description: 'Trừ 36% máu hiện tại + 40đ/s (3s). Choáng 3s.',
  energyCost: 1200,
  hasCinematic: true,
  effect: (game: any) => { 
    game.triggerSkillAnim();
    
    // 1. Deal 36% Current Stamina (Burst)
    const dmg = game.fishStamina * 0.36;
    game.fish.takeDamage(dmg);

    // 2. Stun for 3s
    game.fish.stun(3000); 

    // 3. Setup Channeling (40 dmg/s for 3s)
    game.lightningChannelTimer = 3.0;
    
    // VISUALS: SPREAD LIGHTNING
    // Center bolt
    game.addVfx('lightning', game.rodBase.x, game.rodBase.y, game.fishPos.x, game.fishPos.y);
    // Side bolts for impact spread
    const spread = 80;
    game.addVfx('lightning', game.rodBase.x, game.rodBase.y, game.fishPos.x + spread, game.fishPos.y + spread * 0.5);
    game.addVfx('lightning', game.rodBase.x, game.rodBase.y, game.fishPos.x - spread, game.fishPos.y - spread * 0.2);
  },
  icon: '⚡',
  price: 1500
};
