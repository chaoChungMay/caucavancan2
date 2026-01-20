
import { PlayerRenderer } from './corep3';

export class PlayerVisuals {

  // --- ACCESSORIES BEHIND BODY ---
  static drawBackAccessories(ctx: CanvasRenderingContext2D, charId: string) {
      // POSEIDON / THUY TINH: Cape
      if (charId === 'char_3' || charId === 'char_2') {
          const isGod = charId === 'char_3';
          ctx.fillStyle = isGod ? '#b91c1c' : '#1e3a8a'; // Red for God, Dark Blue for Thuy Tinh
          ctx.beginPath();
          ctx.moveTo(-15, -20);
          ctx.quadraticCurveTo(-30, 20, -25, 50); // Flowing left
          ctx.lineTo(25, 50);
          ctx.quadraticCurveTo(30, 20, 15, -20);
          ctx.fill();
          return;
      }

      // LAO NGU: Fishing Basket (Giỏ cá)
      if (charId === 'char_1') {
          ctx.translate(15, 10);
          ctx.rotate(-0.2);
          ctx.fillStyle = '#78350f'; // Wood/Bamboo
          ctx.beginPath();
          ctx.moveTo(-10, -10);
          ctx.lineTo(10, -10);
          ctx.lineTo(15, 20);
          ctx.quadraticCurveTo(0, 25, -15, 20);
          ctx.fill();
          // Texture
          ctx.strokeStyle = '#451a03';
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(10, 0); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(-12, 10); ctx.lineTo(12, 10); ctx.stroke();
          return;
      }
  }

  // --- BODY RENDERING DISPATCHER ---
  static drawBodyWithAction(ctx: CanvasRenderingContext2D, charId: string, color: string, isAction: boolean) {
      switch (charId) {
          case 'char_3': // Poseidon
              this.drawArmorBody(ctx, true, isAction);
              break;
          case 'char_2': // Thuy Tinh
              this.drawArmorBody(ctx, false, isAction);
              break;
          case 'char_1': // Lao Ngu
              this.drawTraditionalBody(ctx, '#15803d', isAction); // Green Robe
              break;
          case 'char_boy': // Cau Be
              this.drawVillagerBody(ctx, isAction);
              break;
          default: // Novice or Custom
              this.drawModernBody(ctx, color, isAction);
              break;
      }
  }

  // --- HEAD RENDERING DISPATCHER ---
  static drawHead(ctx: CanvasRenderingContext2D, charId: string, color: string) {
      // Common Head Shape
      const skinColor = (charId === 'char_2') ? '#cffafe' : '#fde047'; // Thuy Tinh has pale blueish skin
      
      ctx.fillStyle = skinColor;
      ctx.beginPath();
      ctx.ellipse(0, 0, 40, 38, 0, 0, Math.PI*2);
      ctx.fill();
      ctx.strokeStyle = '#000'; // Outline
      ctx.lineWidth = 2;
      ctx.stroke();

      // Face Features
      this.drawFace(ctx, charId);

      // Hair / Hats
      switch (charId) {
          case 'char_3': // Poseidon
              this.drawCrown(ctx);
              break;
          case 'char_2': // Thuy Tinh
              this.drawSpikyHair(ctx, '#0c4a6e'); // Dark Blue
              break;
          case 'char_1': // Lao Ngu
              this.drawConicalHat(ctx);
              break;
          case 'char_boy': // Cau Be
              this.drawHeadband(ctx);
              break;
          default: // Novice
              this.drawCap(ctx, color);
              break;
      }
  }

  // --- DETAILED BODY IMPLEMENTATIONS ---

  static drawModernBody(ctx: CanvasRenderingContext2D, color: string, isAction: boolean) {
      // Hoodie & Jeans
      ctx.fillStyle = '#1e3a8a'; // Blue Jeans
      ctx.fillRect(-12, 10, 10, 25);
      ctx.fillRect(2, 10, 10, 25);
      
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.ellipse(-7, 35, 8, 4, 0, 0, Math.PI*2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(7, 35, 8, 4, 0, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = '#ef4444'; 
      ctx.fillRect(-10, 35, 5, 2); ctx.fillRect(5, 35, 5, 2);

      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.roundRect(-22, -35, 44, 50, 8);
      ctx.fill();
      
      ctx.fillStyle = 'rgba(0,0,0,0.1)';
      ctx.beginPath();
      ctx.moveTo(-15, 15); ctx.lineTo(15, 15); ctx.lineTo(10, 5); ctx.lineTo(-10, 5); ctx.fill();
      
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-5, -25); ctx.quadraticCurveTo(-8, -15, -5, -5); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(5, -25); ctx.quadraticCurveTo(8, -15, 5, -5); ctx.stroke();

      PlayerRenderer.drawArms(ctx, color, isAction, '#fde047');
  }

  static drawVillagerBody(ctx: CanvasRenderingContext2D, isAction: boolean) {
      ctx.fillStyle = '#fde047'; 
      ctx.fillRect(-12, 10, 10, 25);
      ctx.fillRect(2, 10, 10, 25);
      
      ctx.fillStyle = '#3f2c22'; 
      ctx.fillRect(-13, 10, 12, 15);
      ctx.fillRect(1, 10, 12, 15);
      
      ctx.fillStyle = '#fde047';
      ctx.beginPath(); ctx.ellipse(-7, 38, 7, 3, 0, 0, Math.PI*2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(7, 38, 7, 3, 0, 0, Math.PI*2); ctx.fill();

      ctx.fillStyle = '#d97706'; 
      ctx.fillRect(-22, -35, 44, 50);
      
      ctx.fillStyle = '#fde047';
      ctx.beginPath(); ctx.moveTo(-5, -35); ctx.lineTo(5, -35); ctx.lineTo(0, 0); ctx.fill();

      ctx.fillStyle = '#dc2626';
      ctx.fillRect(-23, 5, 46, 6);
      ctx.beginPath(); ctx.arc(15, 8, 5, 0, Math.PI*2); ctx.fill();

      PlayerRenderer.drawArms(ctx, '#fde047', isAction, '#fde047');
  }

  static drawTraditionalBody(ctx: CanvasRenderingContext2D, color: string, isAction: boolean) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(-20, -35);
      ctx.lineTo(20, -35);
      ctx.lineTo(25, 30); 
      ctx.lineTo(-25, 30);
      ctx.closePath();
      ctx.fill();
      
      ctx.fillStyle = '#fff';
      ctx.fillRect(-10, 30, 8, 5);
      ctx.fillRect(2, 30, 8, 5);
      ctx.fillStyle = '#000';
      ctx.beginPath(); ctx.ellipse(-6, 38, 6, 3, 0, 0, Math.PI*2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(6, 38, 6, 3, 0, 0, Math.PI*2); ctx.fill();

      ctx.fillStyle = color; 
      ctx.fillRect(-22, -35, 44, 40);
      
      ctx.strokeStyle = '#14532d'; 
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-20, -35); ctx.lineTo(20, 10); ctx.stroke();
      
      PlayerRenderer.drawArms(ctx, color, isAction, '#fde047', true); 
  }

  static drawArmorBody(ctx: CanvasRenderingContext2D, isGold: boolean, isAction: boolean) {
      const mainColor = isGold ? '#facc15' : '#1e3a8a'; 
      const trimColor = isGold ? '#fff' : '#0ea5e9'; 
      
      ctx.fillStyle = trimColor;
      ctx.fillRect(-12, 10, 10, 25);
      ctx.fillRect(2, 10, 10, 25);
      ctx.fillStyle = mainColor;
      ctx.beginPath(); ctx.arc(-7, 20, 6, 0, Math.PI*2); ctx.fill();
      ctx.beginPath(); ctx.arc(7, 20, 6, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = '#000';
      ctx.fillRect(-12, 32, 10, 8); ctx.fillRect(2, 32, 10, 8);

      ctx.fillStyle = mainColor;
      ctx.beginPath();
      ctx.moveTo(-25, -35); ctx.lineTo(25, -35); 
      ctx.lineTo(20, 15); ctx.lineTo(0, 25); ctx.lineTo(-20, 15); 
      ctx.closePath();
      ctx.fill();
      
      ctx.strokeStyle = 'rgba(0,0,0,0.3)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-15, -15); ctx.quadraticCurveTo(0, -5, 15, -15); ctx.stroke(); 
      ctx.beginPath(); ctx.moveTo(0, -5); ctx.lineTo(0, 15); ctx.stroke(); 

      ctx.fillStyle = isGold ? '#b91c1c' : '#000';
      ctx.fillRect(-22, 15, 44, 8);
      ctx.fillStyle = trimColor;
      ctx.beginPath(); ctx.arc(0, 19, 6, 0, Math.PI*2); ctx.fill();

      ctx.fillStyle = mainColor;
      ctx.strokeStyle = trimColor;
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-25, -35); ctx.quadraticCurveTo(-35, -45, -40, -30); ctx.lineTo(-25, -25); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(25, -35); ctx.quadraticCurveTo(35, -45, 40, -30); ctx.lineTo(25, -25); ctx.fill(); ctx.stroke();

      PlayerRenderer.drawArms(ctx, mainColor, isAction, trimColor); 
  }

  // --- HEAD GEAR IMPLEMENTATIONS ---

  static drawCap(ctx: CanvasRenderingContext2D, color: string) {
      ctx.save();
      ctx.translate(0, -10);
      ctx.fillStyle = color; 
      ctx.beginPath();
      ctx.arc(0, 0, 41, Math.PI, 0); 
      ctx.fill();
      ctx.fillStyle = '#333';
      ctx.fillRect(-45, -5, 10, 5); 
      ctx.restore();
  }

  static drawHeadband(ctx: CanvasRenderingContext2D) {
      ctx.save();
      ctx.translate(0, -15);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(-41, -10, 82, 12);
      ctx.fillRect(35, -5, 10, 20); 
      ctx.restore();
      ctx.fillStyle = '#000';
      ctx.beginPath(); ctx.moveTo(-20, -25); ctx.lineTo(-10, -45); ctx.lineTo(0, -30); ctx.lineTo(10, -45); ctx.lineTo(20, -25); ctx.fill();
  }

  static drawConicalHat(ctx: CanvasRenderingContext2D) {
      ctx.save();
      ctx.translate(0, -20);
      ctx.fillStyle = '#fde047'; 
      ctx.beginPath();
      ctx.moveTo(0, -60); 
      ctx.lineTo(60, 20); 
      ctx.lineTo(-60, 20); 
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 1;
      for(let i=0; i<5; i++) {
          const y = -40 + i * 15;
          const w = 20 + i * 10;
          ctx.beginPath(); ctx.moveTo(-w, y); ctx.lineTo(w, y); ctx.stroke();
      }
      ctx.restore();
  }

  static drawSpikyHair(ctx: CanvasRenderingContext2D, color: string) {
      ctx.save();
      ctx.translate(0, -10);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(-40, 0);
      ctx.lineTo(-50, -30);
      ctx.lineTo(-20, -20);
      ctx.lineTo(0, -60); 
      ctx.lineTo(20, -20);
      ctx.lineTo(50, -30);
      ctx.lineTo(40, 0);
      ctx.fill();
      ctx.restore();
  }

  static drawCrown(ctx: CanvasRenderingContext2D) {
      ctx.save();
      ctx.translate(0, -25);
      ctx.fillStyle = '#e2e8f0';
      ctx.beginPath(); ctx.arc(0, 10, 42, Math.PI, 0); ctx.fill();
      
      ctx.fillStyle = '#facc15';
      ctx.strokeStyle = '#b45309';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-30, 10);
      ctx.lineTo(-30, -20); ctx.lineTo(-15, 0); 
      ctx.lineTo(0, -30); 
      ctx.lineTo(15, 0); ctx.lineTo(30, -20);
      ctx.lineTo(30, 10);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
      
      ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(0, -5, 3, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = '#3b82f6'; ctx.beginPath(); ctx.arc(-22, -5, 2, 0, Math.PI*2); ctx.fill();
      ctx.beginPath(); ctx.arc(22, -5, 2, 0, Math.PI*2); ctx.fill();
      ctx.restore();
  }

  // --- FACIAL FEATURES ---
  static drawFace(ctx: CanvasRenderingContext2D, charId: string) {
      ctx.fillStyle = '#000';
      
      if (charId === 'char_3') { 
          ctx.shadowColor = '#fff'; ctx.shadowBlur = 10;
          ctx.fillStyle = '#fff';
          ctx.beginPath(); ctx.ellipse(-15, 0, 5, 8, 0, 0, Math.PI*2); ctx.fill();
          ctx.beginPath(); ctx.ellipse(15, 0, 5, 8, 0, 0, Math.PI*2); ctx.fill();
          ctx.shadowBlur = 0;
      } 
      else if (charId === 'char_2') { 
          ctx.strokeStyle = '#000'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(-25, -10); ctx.lineTo(-10, 0); ctx.stroke(); 
          ctx.beginPath(); ctx.moveTo(25, -10); ctx.lineTo(10, 0); ctx.stroke(); 
          
          ctx.fillStyle = '#ef4444'; 
          ctx.beginPath(); ctx.arc(-18, 5, 4, 0, Math.PI*2); ctx.fill();
          ctx.beginPath(); ctx.arc(18, 5, 4, 0, Math.PI*2); ctx.fill();
      }
      else if (charId === 'char_1') { 
          ctx.strokeStyle = '#000'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(-25, 0); ctx.lineTo(-10, 0); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(25, 0); ctx.lineTo(10, 0); ctx.stroke();
      }
      else { 
          ctx.fillStyle = '#000';
          ctx.beginPath(); ctx.arc(-15, 0, 4, 0, Math.PI*2); ctx.fill();
          ctx.beginPath(); ctx.arc(15, 0, 4, 0, Math.PI*2); ctx.fill();
          
          if (charId === 'char_boy') {
              ctx.fillStyle = 'rgba(239, 68, 68, 0.3)';
              ctx.beginPath(); ctx.ellipse(-25, 15, 6, 3, 0, 0, Math.PI*2); ctx.fill();
              ctx.beginPath(); ctx.ellipse(25, 15, 6, 3, 0, 0, Math.PI*2); ctx.fill();
          }
      }

      if (charId === 'char_1') { 
          ctx.fillStyle = '#fff';
          ctx.strokeStyle = '#e5e7eb';
          ctx.beginPath();
          ctx.moveTo(-15, 20);
          ctx.quadraticCurveTo(0, 60, 15, 20); 
          ctx.fill(); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(-15, 20); ctx.quadraticCurveTo(0, 10, 15, 20); ctx.stroke();
      } else {
          ctx.strokeStyle = '#000'; ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(0, 10, 10, 0, Math.PI);
          ctx.stroke();
      }
      
      if (charId === 'char_3') {
          ctx.fillStyle = '#e2e8f0';
          ctx.beginPath();
          ctx.moveTo(-40, 0); 
          ctx.quadraticCurveTo(-40, 40, 0, 45); 
          ctx.quadraticCurveTo(40, 40, 40, 0);
          ctx.quadraticCurveTo(40, 20, 35, 0); 
          ctx.lineTo(35, 0); 
          ctx.fill();
      }
  }
}
