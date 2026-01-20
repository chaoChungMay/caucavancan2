
import { Rarity, FishType } from '../types';
import { FishVisuals, AnimState } from './corep8';

export class FishRenderer {
  static drawFish(
      ctx: CanvasRenderingContext2D, 
      fish: FishType, 
      x: number, 
      y: number, 
      velocity: {x:number, y:number}, 
      stamina: number, 
      maxStamina: number, 
      screenW: number, 
      activeSkill?: {type: string, duration: number} | null,
      tension: number = 0,
      scaleOverride?: number
  ) {
      
      const h = ctx.canvas.height;
      const w = ctx.canvas.width;
      const isPortrait = h > w;
      const waterLevel = isPortrait ? h * 0.45 : h * 0.35;

      // --- CALCULATE ANIMATION STATE ---
      const isDead = stamina <= 0;
      
      const anim: AnimState = { speed: 1.0, amp: 1.0, shake: 0 };

      if (isDead) {
          anim.speed = 0;
          anim.amp = 0;
      } else {
          // Tension Effect: Higher tension = Faster, wilder struggle
          const tensionFactor = Math.max(0, tension / 100); 
          anim.speed = 1.0 + tensionFactor * 4.0; // Up to 5x speed
          anim.amp = 1.0 + tensionFactor * 0.8;   // Up to 1.8x amplitude

          // Skill Effects override
          if (activeSkill?.type === 'stun') {
              anim.speed = 0; // Freeze animation
              anim.shake = 5; // Vibrate
          }
          if (activeSkill?.type === 'slow') {
              anim.speed *= 0.3;
          }
          if (activeSkill?.type === 'rage') {
              anim.speed *= 1.5;
              anim.amp *= 1.2;
          }
      }

      // Draw Shadow
      if (y < waterLevel) {
          ctx.save();
          ctx.fillStyle = 'rgba(0,0,0,0.2)';
          ctx.beginPath();
          const shadowScale = Math.max(0.2, 1 - (waterLevel - y) / 400);
          ctx.ellipse(x, waterLevel, 40 * shadowScale, 10 * shadowScale, 0, 0, Math.PI*2);
          ctx.fill();
          ctx.restore();
      }

      ctx.save();
      
      // Apply Shake (Stun effect)
      if (anim.shake > 0) {
          const sx = (Math.random() - 0.5) * anim.shake;
          const sy = (Math.random() - 0.5) * anim.shake;
          ctx.translate(x + sx, y + sy);
      } else {
          ctx.translate(x, y);
      }

      let angle = Math.atan2(velocity.y, velocity.x);
      
      if (isDead) {
          angle += Math.PI; 
      } else {
          if (Math.abs(angle) > Math.PI / 2) {
             ctx.scale(1, -1);
          }
      }

      ctx.rotate(angle);

      let scale = scaleOverride || 1.0;
      if (!scaleOverride) {
          if (fish.rarity === Rarity.GOD) scale = 6.0;
          else if (fish.rarity === Rarity.MYTHICAL) scale = 4.5;
          else if (fish.rarity === Rarity.LEGENDARY) scale = 2.5;
          else if (fish.rarity === Rarity.EPIC) scale = 1.5;

          if (fish.name === 'Hắc Ngư Biến Dị') scale = 5.0;
      }

      if (activeSkill) {
          this.drawSkillAura(ctx, activeSkill, scale);
      }

      ctx.scale(scale, scale);

      if (scale > 1.5) {
        ctx.shadowBlur = 15;
        ctx.shadowColor = fish.color;
      }
      
      if (fish.name === 'Hắc Ngư Biến Dị') {
          FishVisuals.drawDarkMutantFish(ctx, fish, activeSkill, isDead, anim);
      } else if (fish.visualType === 'octopus') {
          FishVisuals.drawOctopus(ctx, fish, isDead, anim);
      } else if (fish.visualType === 'shark') {
          FishVisuals.drawShark(ctx, fish, isDead, anim);
      } else if (fish.visualType === 'tuna') {
          FishVisuals.drawTuna(ctx, fish, isDead, anim);
      } else if (fish.visualType === 'serpent') {
          FishVisuals.drawSerpent(ctx, fish, isDead, anim);
      } else if (fish.visualType === 'blob') {
          FishVisuals.drawBlob(ctx, fish, isDead, anim);
      } else if (fish.visualType === 'orca') {
          FishVisuals.drawOrca(ctx, fish, isDead, anim);
      } else if (fish.visualType === 'dragon') {
          FishVisuals.drawDragon(ctx, fish, isDead, anim);
      } else {
          FishVisuals.drawSimpleFish(ctx, fish, isDead, anim);
      }

      ctx.restore();

      if (!isDead) {
          this.drawHPBar(ctx, fish, stamina, maxStamina, screenW);
      }
  }

  static drawSkillAura(ctx: CanvasRenderingContext2D, activeSkill: {type: string, duration: number}, scale: number) {
      ctx.save();
      if (activeSkill.type === 'rage') {
          const pulse = 1 + Math.sin(Date.now() / 100) * 0.2;
          ctx.scale(pulse * scale, pulse * scale);
          ctx.fillStyle = 'rgba(239, 68, 68, 0.4)';
          ctx.shadowColor = '#ef4444';
          ctx.shadowBlur = 30;
          ctx.beginPath(); ctx.ellipse(0, 0, 40, 20, 0, 0, Math.PI*2); ctx.fill();
      } else if (activeSkill.type === 'shield') {
          ctx.scale(scale * 1.3, scale * 1.3);
          ctx.strokeStyle = '#38bdf8';
          ctx.lineWidth = 3;
          ctx.shadowColor = '#38bdf8';
          ctx.shadowBlur = 20;
          ctx.beginPath(); ctx.arc(0, 0, 35, 0, Math.PI*2); ctx.stroke();
          ctx.fillStyle = 'rgba(56, 189, 248, 0.2)';
          ctx.fill();
      } else if (activeSkill.type === 'heal') {
          ctx.scale(scale, scale);
          ctx.shadowColor = '#4ade80';
          ctx.shadowBlur = 20;
          ctx.fillStyle = 'rgba(74, 222, 128, 0.3)';
          ctx.beginPath(); ctx.ellipse(0, 0, 35, 15, 0, 0, Math.PI*2); ctx.fill();
      } else if (activeSkill.type === 'void_beam') {
          const pulse = 1 + Math.sin(Date.now() / 50) * 0.1;
          ctx.scale(pulse * scale, pulse * scale);
          ctx.fillStyle = 'rgba(88, 28, 135, 0.3)';
          ctx.shadowColor = '#7e22ce';
          ctx.shadowBlur = 40;
          ctx.beginPath(); ctx.arc(0, 0, 30, 0, Math.PI*2); ctx.fill();
          
          // Dark particles sucking in
          const time = Date.now() / 100;
          ctx.fillStyle = '#000';
          for(let i=0; i<5; i++) {
              const r = 20 + (time * 10 + i * 20) % 30;
              const a = time + i * 2;
              ctx.beginPath(); ctx.arc(Math.cos(a)*r, Math.sin(a)*r, 2, 0, Math.PI*2); ctx.fill();
          }
      }
      ctx.restore();
  }

  static drawHPBar(ctx: CanvasRenderingContext2D, fish: FishType, stamina: number, maxStamina: number, screenW: number) {
      ctx.save();
      ctx.translate(screenW / 2, 80); 
      
      const isBoss = fish.rarity === Rarity.GOD || fish.rarity === Rarity.MYTHICAL || fish.bossPhase;
      const nameText = isBoss ? `${fish.name} [BOSS]` : fish.name;
      
      ctx.font = isBoss ? 'bold 20px Bangers' : 'bold 16px Roboto';
      const textMetrics = ctx.measureText(nameText);
      const boxWidth = Math.max(240, textMetrics.width + 60);
      const boxHeight = 55;
      const halfWidth = boxWidth / 2;

      ctx.fillStyle = 'rgba(15, 23, 42, 0.95)';
      ctx.strokeStyle = isBoss ? '#facc15' : '#cbd5e1'; 
      ctx.lineWidth = isBoss ? 3 : 2;
      
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(-halfWidth, -boxHeight/2, boxWidth, boxHeight, 12);
      else ctx.rect(-halfWidth, -boxHeight/2, boxWidth, boxHeight);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isBoss ? '#facc15' : 'white';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowColor = 'black';
      ctx.shadowBlur = 4;
      ctx.fillText(nameText, 0, -12);

      const barWidth = boxWidth - 30;
      const barHeight = 8;
      const barY = 12;
      
      ctx.fillStyle = '#1e293b'; 
      ctx.fillRect(-barWidth/2, barY, barWidth, barHeight);

      ctx.fillStyle = isBoss ? '#ef4444' : '#22c55e';
      const hpPercent = Math.max(0, stamina / maxStamina);
      ctx.fillRect(-barWidth/2, barY, barWidth * hpPercent, barHeight);
      
      ctx.fillStyle = 'rgba(255,255,255,0.3)';
      ctx.fillRect(-barWidth/2, barY, barWidth * hpPercent, barHeight/2);
      
      ctx.strokeStyle = '#475569';
      ctx.lineWidth = 1;
      ctx.strokeRect(-barWidth/2, barY, barWidth, barHeight);
      
      ctx.restore();
  }
}
