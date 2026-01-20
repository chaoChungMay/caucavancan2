
import { Rarity } from '../types';
import type { GameCore } from './core';

export class FishMechanics {
  static update(game: GameCore, dt: number) {
    if (game.playerEnergy < game.maxPlayerEnergy) {
        game.playerEnergy = Math.min(game.maxPlayerEnergy, game.playerEnergy + 50 * dt);
    }

    if (!game.currentFish) {
        game.onStatsUpdate({
            tension: 0,
            stamina: 0,
            maxStamina: 100,
            combo: game.combo,
            energy: game.playerEnergy,
            maxEnergy: game.maxPlayerEnergy,
            isSkillLocked: game.activeSkillDuration > 0
        });
        return;
    }

    const isDead = game.fishStamina <= 0;

    // --- POISON LOGIC ---
    if (game.modifiers.poisoned && !isDead) {
        game.fish.takeDamage(10 * dt);
        if (Math.random() < 0.1) {
             game.addVfx('text_popup', game.fishPos.x, game.fishPos.y - 20, undefined, undefined, 'ĐỘC');
        }
    }
    
    // --- SHORE ATTACK LOGIC ---
    if (!game.isJumping && !game.isShoreAttacking && !game.modifiers.stunned && !isDead) {
        game.shoreAttackTimer += dt;
        if (game.shoreAttackTimer >= 10) {
            game.isShoreAttacking = true;
            game.shoreAttackTimer = 0;
            game.addVfx('text_popup', game.fishPos.x, game.fishPos.y, undefined, undefined, "SẮP CẮN!");
        }
    }

    if (game.isShoreAttacking && !game.modifiers.stunned && !isDead) {
        const dx = game.rodBase.x - game.fishPos.x;
        const dy = game.rodBase.y - game.fishPos.y;
        const dist = Math.sqrt(dx*dx + dy*dy);

        const rushSpeed = 400 * dt; 
        game.fishVelocity.x = (dx / dist) * 15; 
        game.fishVelocity.y = (dy / dist) * 15;

        game.fishPos.x += game.fishVelocity.x;
        game.fishPos.y += game.fishVelocity.y;

        if (dist < 60) {
            game.playerEnergy = Math.max(0, game.playerEnergy - 800); 
            game.addVfx('bite', game.rodBase.x, game.rodBase.y - 40);
            game.addVfx('text_popup', game.rodBase.x, game.rodBase.y - 80, undefined, undefined, "CẮN!! -800NL");
            game.shakeScreen(20);

            game.isShoreAttacking = false;
            
            // BOSS LOGIC: Increment Bite Count
            if (game.currentFish && (game.currentFish.bossPhase || game.currentFish.rarity === Rarity.GOD || game.currentFish.rarity === Rarity.MYTHICAL)) {
                game.bossBiteCount++;
            }

            const retreatDir = game.facingRight ? -1 : 1; 
            game.fishPos.x += retreatDir * 100; 
            game.fishVelocity.x = retreatDir * 20;
            game.fishVelocity.y = 10; 
        }
    }

    // --- FISH SKILL AI ---
    else if (game.currentFish.skill && !game.modifiers.stunned && !isDead && !game.isJumping) {
        if (game.activeFishSkill) {
            const skillType = game.activeFishSkill.type;
            const skillTotalDuration = skillType === 'void_beam' ? 4.0 : 3.0; 
            
            if (skillType === 'void_beam') {
                const elapsed = 4.0 - game.activeFishSkill.duration; 
                if (elapsed < 2.0) {
                    if (Math.random() < 0.3) {
                        game.addVfx('void_charge', game.fishPos.x, game.fishPos.y);
                    }
                } 
                else if (elapsed >= 2.0 && elapsed < 2.1) {
                     game.addVfx('void_beam', game.fishPos.x, game.fishPos.y, game.rodBase.x, game.rodBase.y);
                     if (Math.random() < 0.2) { 
                         game.playerEnergy = Math.max(0, game.playerEnergy - 950);
                         game.addVfx('text_popup', game.rodBase.x, game.rodBase.y - 120, undefined, undefined, "-950 NL");
                         game.shakeScreen(30);
                     }
                }
            } else if (skillType === 'heal') {
                 game.fishStamina = Math.min(game.maxFishStamina, game.fishStamina + 10 * dt);
            }

            game.activeFishSkill.duration -= dt;
            if (game.activeFishSkill.duration <= 0) {
                game.activeFishSkill = null;
            }
        } else {
            // TRIGGER LOGIC: 
            // 1. Time based Cooldown (Standard fish)
            // 2. Bite Count based (Bosses) - "cứ 2 lần cắn là dùng chiêu 1 lần"
            
            let shouldTrigger = false;
            const isBoss = game.currentFish.bossPhase || game.currentFish.rarity === Rarity.GOD || game.currentFish.rarity === Rarity.MYTHICAL;

            if (isBoss) {
                if (game.bossBiteCount > 0 && game.bossBiteCount % 2 === 0 && game.bossBiteCount > game.lastSkillBiteCount) {
                    shouldTrigger = true;
                    game.lastSkillBiteCount = game.bossBiteCount;
                }
            } else {
                game.fishSkillCooldown -= dt;
                if (game.fishSkillCooldown <= 0 && game.tension > 20) {
                    shouldTrigger = true;
                }
            }

            if (shouldTrigger) { 
                const skillType = game.currentFish.skill;
                let duration = 3.0;
                let skillName = "";
                
                if (skillType === 'rage') { duration = 4.0; skillName = "CUỒNG NỘ!"; }
                else if (skillType === 'shield') { duration = 3.5; skillName = "GIÁP SẮT!"; }
                else if (skillType === 'dive') { duration = 2.0; skillName = "LẶN SÂU!"; }
                else if (skillType === 'heal') { duration = 4.0; skillName = "HỒI MÁU!"; }
                else if (skillType === 'void_beam') { duration = 4.0; skillName = "HẮC TỬ QUANG!"; }

                game.activeFishSkill = { type: skillType, duration: duration };
                game.addVfx('text_popup', game.fishPos.x, game.fishPos.y - 50, undefined, undefined, skillName);
                game.shakeScreen(10);
                
                // Reset standard CD just in case
                game.fishSkillCooldown = 8 + Math.random() * 5; 

                if (skillType === 'dive') {
                    game.fishVelocity.y += 10; 
                    game.tension += 25; 
                }
            }
        }
    }
    // ----------------------

    if (game.lightningChannelTimer > 0) {
        game.lightningChannelTimer -= dt;
        game.fishStamina = Math.max(0, game.fishStamina - 40 * dt);
        if (Math.random() < 0.2) {
            game.addVfx('lightning', game.rodTipPos.x, game.rodTipPos.y, game.fishPos.x, game.fishPos.y);
        }
    }

    if (game.playerAnimTimer > 0) {
        game.playerAnimTimer--;
        if (game.playerAnimTimer <= 0) game.playerAnimState = 'idle';
    } else {
        if (game.isEasing) game.playerAnimState = 'hold';
        else if (game.isReeling) game.playerAnimState = 'reel';
        else game.playerAnimState = 'idle';
    }

    const dir = game.facingRight ? 1 : -1;
    game.rodTipPos = {
      x: game.rodBase.x + Math.sin(game.rodAngle) * 150 * -dir + (Math.random() - 0.5) * (game.tension / 2),
      y: game.rodBase.y - 150 + Math.cos(game.rodAngle) * 50
    };
    
    if (!game.isShoreAttacking) {
        if (game.modifiers.stunned) {
        game.fishVelocity.x = 0;
        game.fishVelocity.y = 0;
        } else if (isDead) {
        game.fishVelocity.x *= 0.9;
        game.fishVelocity.y *= 0.9;
        const dx = game.rodBase.x - game.fishPos.x;
        const dy = game.rodBase.y - game.fishPos.y;
        const angle = Math.atan2(dy, dx);
        game.fishPos.x += Math.cos(angle) * 2;
        game.fishPos.y += Math.sin(angle) * 2;
        } else if (game.isJumping) {
            game.fishVelocity.y += 25 * dt; 
            game.fishPos.x += game.fishVelocity.x;
            game.fishPos.y += game.fishVelocity.y;
            if (game.fishPos.y > game.canvas.height) {
                game.endJumpAttack(); 
            }
        } else {
        if (!game.isFishTired) {
            game.fishCycleTimer += dt;
            if (game.fishCycleTimer > 12) {
                game.isFishTired = true; 
                game.addVfx('calm', game.fishPos.x, game.fishPos.y); 
            }
        }

        if (game.isFishTired) {
            game.fishVelocity.x -= 1.0; 
            if (game.fishCycleTimer > 17) {
                game.isFishTired = false;
                game.fishCycleTimer = 0;
                game.fishCycleCount++;
                if (game.fishCycleCount % 2 === 0) {
                    game.startJumpAttack();
                } 
            }
        } else {
            let moveSpeed = game.currentFish.speed * (game.currentFish.bossPhase ? 1.5 : 1) * game.island.difficulty;
            
            if (game.activeFishSkill?.type === 'rage') moveSpeed *= 2.0;
            if (game.activeFishSkill?.type === 'void_beam') moveSpeed *= 0.1; // Slow down to charge beam
            if (game.modifiers.slowed) moveSpeed *= 0.3; 

            game.fishVelocity.x -= 0.2 * moveSpeed; 
            game.fishVelocity.y += (Math.random() - 0.5) * moveSpeed; 
            
            if (game.isEasing) {
                game.fishVelocity.x -= 0.5 * dt; 
            }

            if (game.currentFish.baseWeight >= 100 && game.fishAttackTimer >= 15) {
                if (!game.isFishTired && !game.activeFishSkill) {
                    game.fishAttackTimer = 0;
                    game.startJumpAttack();
                }
            } else {
                game.fishAttackTimer += dt;
            }
        }

        game.fishPos.x += game.fishVelocity.x;
        game.fishPos.y += game.fishVelocity.y;
        game.fishVelocity.x *= 0.95;
        game.fishVelocity.y *= 0.95;

        let MAX_SPEED = game.isFishTired ? 5.0 : 6.0; 
        if (game.activeFishSkill?.type === 'rage') MAX_SPEED = 12.0; 
        if (game.modifiers.slowed) MAX_SPEED *= 0.5;

        game.fishVelocity.x = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, game.fishVelocity.x));
        game.fishVelocity.y = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, game.fishVelocity.y));
        
        if (game.fishPos.x < 10) game.fishVelocity.x += 2;
        const shoreX = game.getShoreX(game.fishPos.y);
        if (game.fishPos.x > shoreX - 30) {
            game.fishPos.x = shoreX - 30;
            game.fishVelocity.x -= 2; 
        }
        if (game.fishPos.y < game.canvas.height * 0.35) game.fishVelocity.y += 1;
        if (game.fishPos.y > game.canvas.height - 50) game.fishVelocity.y -= 1;
        }
    }

    const dx = game.fishPos.x - game.rodTipPos.x;
    const dy = game.fishPos.y - game.rodTipPos.y;
    const dist = Math.sqrt(dx*dx + dy*dy);
    
    let passiveRate = 0.4; 
    
    if (game.currentFish.bossPhase) {
        passiveRate = 12.0; 
    } else if (game.currentFish.rarity === Rarity.GOD) {
        passiveRate = 8.0;
    } else if (game.currentFish.rarity === Rarity.MYTHICAL) {
        passiveRate = 5.0;
    } else if (game.currentFish.rarity === Rarity.LEGENDARY) {
        passiveRate = 2.0;
    }
    
    const weightRatio = game.currentFish.baseWeight / game.rod.maxTension;
    if (weightRatio > 2.5) {
        passiveRate += 200.0;
        if (Math.random() < 0.05) {
             game.addVfx('text_popup', game.rodTipPos.x, game.rodTipPos.y, undefined, undefined, "QUÁ TẢI!");
        }
    } else if (weightRatio > 1.5) {
        passiveRate += 20.0;
        if (Math.random() < 0.02) {
             game.addVfx('text_popup', game.rodTipPos.x, game.rodTipPos.y, undefined, undefined, "CẦN YẾU!");
        }
    }
    
    if (game.activeFishSkill?.type === 'rage') passiveRate *= 2.5;
    if (game.modifiers.vortexActive) passiveRate -= 30.0;

    if (game.rod.tensionReduction && passiveRate > 0) {
        passiveRate *= (1.0 - game.rod.tensionReduction);
    }
    
    // NEW: Soft Tension Reduction (Thai Cuc Quyen)
    if (game.modifiers.softTension && passiveRate > 0) {
        passiveRate *= 0.8; // Reduce by 20%
    }

    if (game.isFishTired) passiveRate = -10.0;
    if (game.isJumping) passiveRate = 0; 
    if (game.isShoreAttacking) passiveRate = 0; 
    if (game.modifiers.unbreakable) passiveRate = -50.0; 
    if (game.isEasing) passiveRate = -5.0; 

    if (!isDead) game.tension += passiveRate * dt;

    if (game.isReeling) {
      let reelPower = 3 * game.character.strengthBonus;
      if (isDead) reelPower = 80;
      game.lineLength = Math.max(10, game.lineLength - reelPower);
      
      if (!isDead) {
        game.tension += 15 * dt; 
        
        const baseRodDamage = game.rod.maxTension / 2;
        let staminaDmg = baseRodDamage * dt * game.character.strengthBonus;
        
        if (game.activeFishSkill?.type === 'shield') staminaDmg *= 0.1;
        
        if (game.tension < 85) game.fishStamina -= staminaDmg;
      } else {
        const angle = Math.atan2(dy, dx);
        game.fishPos.x -= Math.cos(angle) * reelPower * 2;
        game.fishPos.y -= Math.sin(angle) * reelPower * 2;
      }
    } 
    
    if (game.isEasing) {
      const releaseSpeed = 700 + (game.rod.elasticity * 1000);
      game.lineLength += releaseSpeed * dt; 
      
      let easePower = 150;
      if (game.currentFish.bossPhase) easePower = 60;

      game.tension = Math.max(0, game.tension - easePower * dt);
    }

    if (dist > game.lineLength) {
       const stretch = dist - game.lineLength;
       const stretchFactor = game.isEasing ? 0.02 : 0.6;
       game.tension += (stretch * stretchFactor) * dt; 
    }

    if (game.modifiers.tensionLocked) {
        game.tension = Math.min(game.tension, 90);
    } else {
        if (dist < game.lineLength && !game.isReeling) {
            game.tension -= 30 * dt;
        }
    }
    
    game.tension = Math.max(0, Math.min(120, game.tension)); 
    if (isDead) game.tension = Math.min(game.tension, 20);

    game.checkBreak();

    if (game.tension > 80) {
        const tensionShake = (game.tension - 80) * 0.2;
        game.screenShake = Math.max(game.screenShake, tensionShake);
    }
    
    if (dist < 60 && isDead) {
       game.catchFish();
    }
    
    game.onStatsUpdate({
      tension: game.tension,
      stamina: game.fishStamina,
      maxStamina: game.maxFishStamina,
      combo: game.combo,
      energy: game.playerEnergy,
      maxEnergy: game.maxPlayerEnergy,
      isSkillLocked: game.activeSkillDuration > 0
    });

    if (game.screenShake > 0.5) game.screenShake *= 0.9;
    else game.screenShake = 0;
  }
}
