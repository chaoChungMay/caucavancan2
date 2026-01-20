
import { Rarity, VFX, FishType } from '../types';
import type { GameCore } from './core';
import { VFXSystem } from './vfx/VFXSystem';
import { PlayerRenderer } from './corep3';
import { FishRenderer } from './corep4';
import { EnvironmentRenderer } from './corep5';
import { CinematicRenderer } from './corep6';

export class GameRenderer {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  vfxSystem: VFXSystem;
  waterTime: number = 0; 

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
    this.vfxSystem = new VFXSystem();
  }

  addVfx(type: VFX['type'], x: number, y: number, targetX?: number, targetY?: number) {
    this.vfxSystem.addVfx(type, x, y, targetX, targetY);
  }

  addVfxText(x: number, y: number, text: string) {
      this.vfxSystem.addVfx('text_popup', x, y, 0, 0, text);
  }

  updateVfx() {
    this.vfxSystem.update();
  }

  draw(game: GameCore) {
    const w = this.canvas.width;
    const h = this.canvas.height;
    
    // Cinematic Mode
    if (game.internalState === 'CINEMATIC' && game.cinematicSkill) {
        if (game.cinematicSkill.id !== 'calm_waters') {
             this.drawGameWorld(game, w, h);
             this.ctx.fillStyle = 'rgba(0,0,0,0.85)';
             this.ctx.fillRect(0, 0, w, h);
        } else {
             this.ctx.fillStyle = 'black';
             this.ctx.fillRect(0, 0, w, h);
        }
        
        CinematicRenderer.draw(this.ctx, game, w, h);
        return;
    }

    this.drawGameWorld(game, w, h);
  }

  drawGameWorld(game: GameCore, w: number, h: number) {
    const shakeX = (Math.random() - 0.5) * game.screenShake;
    const shakeY = (Math.random() - 0.5) * game.screenShake;
    
    this.ctx.save();
    this.ctx.translate(shakeX, shakeY);
    this.ctx.clearRect(0, 0, w, h);
    
    let waterSpeed = 1.0;
    if (game.island.id === 'island_new') waterSpeed = 0.8;
    else if (game.island.id === 'island_2') waterSpeed = 2.2;
    else if (game.island.id === 'island_3') waterSpeed = 1.2;
    
    this.waterTime += 0.015 * waterSpeed;

    EnvironmentRenderer.drawSky(this.ctx, w, h, game.island);
    EnvironmentRenderer.drawMountains(this.ctx, w, h, game.island.id);
    EnvironmentRenderer.drawWater(this.ctx, game, w, h, this.waterTime);
    EnvironmentRenderer.drawLand(this.ctx, game, w, h);
    EnvironmentRenderer.drawEnvironmentEffects(this.ctx, game, w, h);

    // --- ENTITIES ---

    // 1. NPC (Passed Type)
    this.drawNPC(game.npcPos.x, game.npcPos.y, game.island.npcType || 'old_man');

    // 2. FISH
    if (game.currentFish) {
      FishRenderer.drawFish(
          this.ctx, 
          game.currentFish, 
          game.fishPos.x, 
          game.fishPos.y, 
          game.fishVelocity, 
          game.fishStamina, 
          game.maxFishStamina, 
          w, 
          game.activeFishSkill,
          game.tension // Pass tension here for struggling animation
      );
    }
    
    // 3 & 4. CHARACTER & ROD (Order depends on state)
    // "Lúc chưa câu thì ở đằng sau (Rod behind Char), lúc câu thì trước (Rod in front of Char)"
    if (game.internalState === 'ROAMING') {
        // Draw Rod first (Behind)
        PlayerRenderer.drawDetailedRod(this.ctx, game);
        // Draw Character second (In Front)
        PlayerRenderer.drawCharacter(this.ctx, game);
    } else {
        // Draw Character first (Behind)
        PlayerRenderer.drawCharacter(this.ctx, game);
        // Draw Rod second (In Front)
        PlayerRenderer.drawDetailedRod(this.ctx, game);
        
        // Draw Line if fishing
        if (game.currentFish) {
            this.ctx.strokeStyle = game.tension > 80 ? '#ef4444' : '#fff'; 
            this.ctx.lineWidth = 1.5;
            this.ctx.beginPath();
            this.ctx.moveTo(game.rodTipPos.x, game.rodTipPos.y);
            const lineMidX = (game.rodTipPos.x + game.fishPos.x) / 2;
            let sag = Math.max(0, (game.lineLength - Math.hypot(game.fishPos.x - game.rodTipPos.x, game.fishPos.y - game.rodTipPos.y)) / 2);
            if (game.tension > 10) sag = 0;
            this.ctx.quadraticCurveTo(lineMidX, (game.rodTipPos.y + game.fishPos.y) / 2 + sag, game.fishPos.x, game.fishPos.y);
            this.ctx.stroke();
        }
    }

    // 5. PROMPTS
    if (game.internalState === 'ROAMING') {
        const time = Date.now();
        const float = Math.sin(time / 200) * 3;
        if (game.isNearNPC) {
            this.drawPrompt(game.playerPos.x, game.playerPos.y - 120 + float, "NPC: NHẬN NHIỆM VỤ", "SPACE / BẤM VÀO");
        } else if (game.isNearWater) {
             this.drawPrompt(game.playerPos.x - 50, game.playerPos.y - 100 + float, "THẢ CẦN CÂU", "SPACE / BẤM VÀO");
        }
    }

    // 6. VFX
    this.vfxSystem.draw(this.ctx);
    
    const gradVignette = this.ctx.createRadialGradient(w/2, h/2, h/2, w/2, h/2, h);
    gradVignette.addColorStop(0, 'rgba(0,0,0,0)');
    gradVignette.addColorStop(1, 'rgba(0,0,0,0.4)');
    this.ctx.fillStyle = gradVignette;
    this.ctx.fillRect(0, 0, w, h);

    this.ctx.restore();
  }

  drawNPC(x: number, y: number, type: string) {
      this.ctx.save();
      this.ctx.translate(x, y);
      
      // Shadow
      this.ctx.fillStyle = 'rgba(0,0,0,0.4)'; this.ctx.beginPath(); this.ctx.ellipse(0, 0, 22, 10, 0, 0, Math.PI*2); this.ctx.fill();

      if (type === 'old_man') {
          // Default Old Man
          this.ctx.fillStyle = '#78350f'; this.ctx.fillRect(-15, -50, 30, 50); // Robe
          this.ctx.fillStyle = '#fde68a'; this.ctx.beginPath(); this.ctx.arc(0, -60, 12, 0, Math.PI*2); this.ctx.fill(); // Head
          this.ctx.fillStyle = '#fbbf24'; this.ctx.beginPath(); this.ctx.moveTo(-22, -65); this.ctx.lineTo(22, -65); this.ctx.lineTo(0, -85); this.ctx.fill(); // Hat
      } 
      else if (type === 'merchant') {
          // Fat Merchant with Turban
          this.ctx.fillStyle = '#059669'; this.ctx.beginPath(); this.ctx.arc(0, -30, 25, 0, Math.PI*2); this.ctx.fill(); // Fat body
          this.ctx.fillStyle = '#fca5a5'; this.ctx.beginPath(); this.ctx.arc(0, -65, 14, 0, Math.PI*2); this.ctx.fill(); // Head
          this.ctx.fillStyle = '#fff'; this.ctx.beginPath(); this.ctx.arc(0, -75, 16, 0, Math.PI, true); this.ctx.fill(); // Turban
          this.ctx.fillStyle = '#fcd34d'; this.ctx.beginPath(); this.ctx.arc(0, -78, 5, 0, Math.PI*2); this.ctx.fill(); // Gem
      }
      else if (type === 'pirate') {
          // Pirate
          this.ctx.fillStyle = '#1e293b'; this.ctx.fillRect(-15, -50, 30, 50); // Coat
          this.ctx.fillStyle = '#f87171'; this.ctx.fillRect(-15, -50, 30, 10); // Sash
          this.ctx.fillStyle = '#d1d5db'; this.ctx.beginPath(); this.ctx.arc(0, -60, 12, 0, Math.PI*2); this.ctx.fill(); // Pale Head
          this.ctx.fillStyle = '#000'; this.ctx.beginPath(); this.ctx.arc(-4, -62, 3, 0, Math.PI*2); this.ctx.fill(); // Eye Patch
          this.ctx.fillStyle = '#000'; this.ctx.beginPath(); this.ctx.moveTo(-20, -65); this.ctx.lineTo(20, -65); this.ctx.lineTo(10, -80); this.ctx.lineTo(-10, -80); this.ctx.fill(); // Hat
      }
      else if (type === 'spirit') {
          // Glowing Spirit
          const t = Date.now() / 500;
          this.ctx.globalAlpha = 0.8 + Math.sin(t) * 0.2;
          this.ctx.shadowBlur = 20; this.ctx.shadowColor = '#60a5fa';
          this.ctx.fillStyle = '#60a5fa'; this.ctx.beginPath(); this.ctx.ellipse(0, -40 + Math.sin(t)*5, 15, 30, 0, 0, Math.PI*2); this.ctx.fill();
          this.ctx.fillStyle = '#fff'; this.ctx.beginPath(); this.ctx.arc(0, -60 + Math.sin(t)*5, 8, 0, Math.PI*2); this.ctx.fill();
          this.ctx.shadowBlur = 0;
          this.ctx.globalAlpha = 1.0;
      }

      this.ctx.font = 'bold 20px Bangers'; this.ctx.fillStyle = '#facc15'; this.ctx.textAlign = 'center'; this.ctx.fillText("!", 0, -95);
      this.ctx.restore();
  }

  drawPrompt(x: number, y: number, text: string, subtext: string) {
      this.ctx.save();
      this.ctx.translate(x, y);
      this.ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
      this.ctx.beginPath();
      if (this.ctx.roundRect) this.ctx.roundRect(-80, -35, 160, 55, 8);
      else this.ctx.fillRect(-80, -35, 160, 55);
      this.ctx.fill();
      this.ctx.strokeStyle = '#22d3ee'; this.ctx.lineWidth = 2; this.ctx.stroke();
      this.ctx.fillStyle = '#22d3ee'; this.ctx.font = '20px Bangers'; this.ctx.textAlign = 'center'; this.ctx.fillText(text, 0, -10);
      this.ctx.fillStyle = 'white'; this.ctx.font = '12px Roboto'; this.ctx.fillText(subtext, 0, 10);
      this.ctx.restore();
  }
}
