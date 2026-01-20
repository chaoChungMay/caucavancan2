
import { Rarity } from '../types';
import type { GameCore } from './core';
import { PlayerVisuals } from './corep9';

export class PlayerRenderer {
  
  // --- MAIN ENTRY POINT ---
  static drawCharacter(ctx: CanvasRenderingContext2D, game: GameCore) {
      const { playerPos, playerAnimState, character, facingRight } = game;
      
      ctx.save();
      
      // Bobbing Animation
      let bobY = 0;
      if (playerAnimState === 'walk') {
          bobY = Math.sin(game.walkFrame) * 5;
      } else {
          // Breathing idle
          bobY = Math.sin(Date.now() / 300) * 1.5;
      }
      
      const charX = playerPos.x;
      const charY = playerPos.y + bobY;
      
      ctx.translate(charX, charY);
      
      // Direction Flip
      if (!facingRight) ctx.scale(-1, 1);
      
      // Base Scale
      ctx.scale(1.1, 1.1); 

      // Sway Animation
      let sway = Math.sin(Date.now() / 500) * 0.05;
      if (playerAnimState === 'pump') sway = -0.2; 
      if (playerAnimState === 'cast') sway = 0.1;

      // 1. DRAW BACK ACCESSORIES (Cape, Basket, etc.)
      ctx.save();
      ctx.translate(0, -30);
      ctx.rotate(sway * 0.5);
      PlayerVisuals.drawBackAccessories(ctx, character.id);
      ctx.restore();

      // 2. DRAW BODY
      ctx.save();
      ctx.rotate(sway);
      ctx.translate(0, -30); 
      this.drawBody(ctx, character.id, character.avatarColor, playerAnimState);
      ctx.restore();

      // 3. DRAW HEAD
      ctx.save();
      ctx.translate(0, -85); // Neck position
      ctx.rotate(sway * 0.5);
      ctx.scale(0.8, 0.8); // Head scale
      PlayerVisuals.drawHead(ctx, character.id, character.avatarColor);
      ctx.restore();
      
      ctx.restore();
  }

  // New method for direct rendering (used in cinematics and 2P mode)
  static drawCharacterBody(ctx: CanvasRenderingContext2D, color: string, isAction: boolean, charId: string) {
      // 1. DRAW BACK ACCESSORIES
      ctx.save();
      ctx.translate(0, -30);
      PlayerVisuals.drawBackAccessories(ctx, charId);
      ctx.restore();

      // 2. DRAW BODY
      ctx.save();
      ctx.translate(0, -30); 
      this.drawBodyWithAction(ctx, charId, color, isAction);
      ctx.restore();

      // 3. DRAW HEAD
      ctx.save();
      ctx.translate(0, -85); 
      ctx.scale(0.8, 0.8); 
      PlayerVisuals.drawHead(ctx, charId, color);
      ctx.restore();
  }

  // --- BODY RENDERING DISPATCHER ---
  static drawBody(ctx: CanvasRenderingContext2D, charId: string, color: string, animState: string) {
      const isAction = animState === 'cast' || animState === 'skill' || animState === 'pump';
      this.drawBodyWithAction(ctx, charId, color, isAction);
  }

  static drawBodyWithAction(ctx: CanvasRenderingContext2D, charId: string, color: string, isAction: boolean) {
      PlayerVisuals.drawBodyWithAction(ctx, charId, color, isAction);
  }

  // --- ARM HELPER ---
  static drawArms(ctx: CanvasRenderingContext2D, sleeveColor: string, isAction: boolean, handColor: string, wideSleeve: boolean = false) {
      // Left Arm (Back)
      ctx.save();
      ctx.fillStyle = sleeveColor;
      ctx.strokeStyle = sleeveColor; // For line arms if needed
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      
      if (isAction) {
          // Casting / Holding Up
          ctx.translate(-25, -25);
          ctx.rotate(-Math.PI / 4);
          if (wideSleeve) {
              ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(20, 20); ctx.lineTo(0, 40); ctx.fill(); // Sleeve hanging down
          } else {
              ctx.fillRect(0, 0, 20, 8);
          }
          // Hand
          ctx.translate(20, 4);
          ctx.fillStyle = handColor;
          ctx.beginPath(); ctx.arc(0, 0, 5, 0, Math.PI*2); ctx.fill();
      } else {
          // Idle Down
          ctx.translate(-25, -25);
          ctx.rotate(Math.PI / 3);
          ctx.fillRect(0, 0, 20, 8);
          if (wideSleeve) {
             ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(15, 0); ctx.lineTo(25, 20); ctx.lineTo(5, 20); ctx.fill();
          }
          // Hand
          ctx.translate(20, 4);
          ctx.fillStyle = handColor;
          ctx.beginPath(); ctx.arc(0, 0, 5, 0, Math.PI*2); ctx.fill();
      }
      ctx.restore();

      // Right Arm (Front) - Just simple rect for side view usually
      ctx.save();
      ctx.fillStyle = sleeveColor;
      if (isAction) {
          ctx.translate(15, -25);
          ctx.rotate(-Math.PI / 6);
          ctx.fillRect(0, 0, 25, 8);
          ctx.translate(25, 4);
          ctx.fillStyle = handColor;
          ctx.beginPath(); ctx.arc(0, 0, 5, 0, Math.PI*2); ctx.fill();
      } else {
          ctx.translate(10, -25);
          ctx.rotate(Math.PI / 2.5);
          ctx.fillRect(0, 0, 20, 8);
          ctx.translate(20, 4);
          ctx.fillStyle = handColor;
          ctx.beginPath(); ctx.arc(0, 0, 5, 0, Math.PI*2); ctx.fill();
      }
      ctx.restore();
  }

  static drawYinYang(ctx: CanvasRenderingContext2D) {
      // Helper used in Thai Cuc skill mostly
      ctx.beginPath();
      ctx.arc(0, 0, 10, 0, Math.PI * 2);
      ctx.fillStyle = '#fff'; ctx.fill();
      ctx.fillStyle = '#000';
      ctx.beginPath(); ctx.arc(0, 0, 10, -Math.PI / 2, Math.PI / 2); ctx.fill();
      ctx.beginPath(); ctx.arc(0, -5, 5, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill();
      ctx.beginPath(); ctx.arc(0, 5, 5, 0, Math.PI * 2); ctx.fillStyle = '#000'; ctx.fill();
      ctx.beginPath(); ctx.arc(0, -5, 2, 0, Math.PI*2); ctx.fillStyle='#000'; ctx.fill();
      ctx.beginPath(); ctx.arc(0, 5, 2, 0, Math.PI*2); ctx.fillStyle='#fff'; ctx.fill();
      ctx.strokeStyle = '#000'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(0,0,10,0,Math.PI*2); ctx.stroke();
  }

  static drawDetailedRod(ctx: CanvasRenderingContext2D, game: GameCore) {
      if (game.postSkillTimer > 0) return;

      const { rod, rodBase, rodTipPos } = game;
      const bendFactor = Math.min(game.tension / 100, 1) * 60;
      const cpX = (rodBase.x + rodTipPos.x) / 2;
      const cpY = (rodBase.y + rodTipPos.y) / 2 - bendFactor;

      // Parametric Helper
      const getPt = (t: number) => {
        const invT = 1 - t;
        return {
            x: invT * invT * rodBase.x + 2 * invT * t * cpX + t * t * rodTipPos.x,
            y: invT * invT * rodBase.y + 2 * invT * t * cpY + t * t * rodTipPos.y
        };
      };
      
      const getAngle = (t: number) => {
          const dx = 2 * (1 - t) * (cpX - rodBase.x) + 2 * t * (rodTipPos.x - cpX);
          const dy = 2 * (1 - t) * (cpY - rodBase.y) + 2 * t * (rodTipPos.y - cpY);
          return Math.atan2(dy, dx);
      }

      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      
      // 1. GOD AURA
      if (rod.rarity === Rarity.GOD || rod.rarity === Rarity.MYTHICAL) {
          const time = Date.now();
          for(let i=0; i<8; i++) {
              const t = (time / 1000 + i * 0.125) % 1;
              const pt = getPt(t);
              const angle = getAngle(t);
              const orbit = Math.sin(time / 200 + i) * 10;
              const ox = Math.cos(angle + Math.PI/2) * orbit;
              const oy = Math.sin(angle + Math.PI/2) * orbit;

              ctx.beginPath();
              ctx.arc(pt.x + ox, pt.y + oy, 2 + Math.random() * 2, 0, Math.PI * 2);
              ctx.fillStyle = `rgba(255, 253, 208, ${0.8 - Math.abs(orbit)/15})`; 
              ctx.shadowColor = '#facc15'; ctx.shadowBlur = 10; ctx.fill();
          }
      }

      // 2. ROD BODY
      const gradRod = ctx.createLinearGradient(rodBase.x, rodBase.y, rodTipPos.x, rodTipPos.y);
      gradRod.addColorStop(0, '#0f172a');
      gradRod.addColorStop(0.4, rod.visualColor);
      gradRod.addColorStop(0.8, '#fff');
      gradRod.addColorStop(1, rod.visualColor);

      if (rod.glow) {
          ctx.shadowBlur = 15; ctx.shadowColor = rod.visualColor;
      }

      ctx.beginPath();
      ctx.moveTo(rodBase.x, rodBase.y);
      ctx.quadraticCurveTo(cpX, cpY, rodTipPos.x, rodTipPos.y);
      
      ctx.lineWidth = 7; ctx.strokeStyle = '#000'; ctx.stroke(); // Outline
      ctx.lineWidth = 5; ctx.strokeStyle = gradRod; ctx.stroke(); // Fill
      ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.3)'; ctx.stroke(); // Highlight
      
      ctx.shadowBlur = 0; 

      // 3. HANDLE GRIP
      const gripT = 0.2;
      const gripPos = getPt(gripT);
      const gripAngle = getAngle(gripT/2);
      
      ctx.save();
      ctx.translate(rodBase.x, rodBase.y);
      ctx.rotate(gripAngle);
      ctx.fillStyle = (rod.rarity === Rarity.GOD || rod.rarity === Rarity.MYTHICAL) ? '#1e293b' : '#3f2c22'; 
      ctx.fillRect(0, -5, 40, 10);
      ctx.strokeStyle = 'rgba(0,0,0,0.3)'; ctx.lineWidth = 2;
      for(let i=5; i<35; i+=5) { ctx.beginPath(); ctx.moveTo(i, -5); ctx.lineTo(i, 5); ctx.stroke(); }
      ctx.restore();

      // 4. REEL
      const reelT = 0.08;
      const reelPos = getPt(reelT);
      
      ctx.fillStyle = '#94a3b8'; ctx.beginPath(); ctx.arc(reelPos.x, reelPos.y + 8, 4, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = '#475569'; ctx.beginPath(); ctx.ellipse(reelPos.x, reelPos.y + 16, 12, 10, 0, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = (rod.rarity === Rarity.GOD || rod.rarity === Rarity.MYTHICAL) ? '#eab308' : '#cbd5e1';
      ctx.beginPath(); ctx.fillRect(reelPos.x - 8, reelPos.y + 12, 16, 8);
      
      ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 3; 
      ctx.beginPath(); ctx.moveTo(reelPos.x, reelPos.y + 16); ctx.lineTo(reelPos.x + 15, reelPos.y + 22); ctx.stroke();
      
      const knobSpin = Date.now() / 100;
      const knobX = reelPos.x + 15 + Math.cos(knobSpin) * 2;
      const knobY = reelPos.y + 22 + Math.sin(knobSpin) * 2;
      ctx.fillStyle = '#1e293b'; ctx.beginPath(); ctx.arc(knobX, knobY, 4, 0, Math.PI*2); ctx.fill();

      // 5. GUIDES
      const guidePoints = [0.25, 0.45, 0.65, 0.85, 1.0];
      ctx.fillStyle = '#e2e8f0'; ctx.strokeStyle = '#000'; ctx.lineWidth = 1;
      
      guidePoints.forEach((t, idx) => {
          const p = getPt(t);
          const ang = getAngle(t);
          const size = 4 - idx * 0.5;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(ang + Math.PI/2);
          ctx.fillStyle = '#64748b'; ctx.beginPath(); ctx.fillRect(-1, 0, 2, 5 + size); ctx.fill();
          ctx.translate(0, 5 + size);
          ctx.strokeStyle = rod.rarity === Rarity.GOD ? '#facc15' : '#94a3b8';
          ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, size, 0, Math.PI*2); ctx.stroke();
          ctx.restore();
      });

      // 6. TIP
      ctx.fillStyle = '#ef4444'; 
      if (rod.glow) { ctx.shadowBlur = 10; ctx.shadowColor = '#ef4444'; }
      ctx.beginPath(); ctx.arc(rodTipPos.x, rodTipPos.y, 3, 0, Math.PI*2); ctx.fill();
      ctx.shadowBlur = 0;
      
      ctx.restore();
  }
}
