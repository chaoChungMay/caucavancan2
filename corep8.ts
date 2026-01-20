
import { FishType } from '../types';

export interface AnimState {
    speed: number; // Multiplier for animation speed (Date.now factor)
    amp: number;   // Multiplier for movement amplitude (How wide it swings)
    shake: number; // Jitter amount (for Stun)
}

export class FishVisuals {
  
  static drawSimpleFish(ctx: CanvasRenderingContext2D, fish: FishType, isDead: boolean, anim: AnimState) {
      // WAG ANIMATION
      const wag = Math.sin(Date.now() / 100 * anim.speed) * (5 * anim.amp);
      
      const grad = ctx.createLinearGradient(0, -15, 0, 15);
      grad.addColorStop(0, darkenColor(fish.color, 30));
      grad.addColorStop(0.5, fish.color);
      grad.addColorStop(1, lightenColor(fish.color, 40)); 

      ctx.fillStyle = isDead ? '#475569' : grad;
      
      ctx.save();
      ctx.translate(-25, 0);
      ctx.rotate(wag * 0.05); // Tail rotates
      ctx.fillStyle = darkenColor(fish.color, 20);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-15, -12);
      ctx.quadraticCurveTo(-10 - wag, 0, -15, 12);
      ctx.lineTo(0, 0);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = 'rgba(255,255,255,0.6)';
      ctx.beginPath(); ctx.moveTo(0, 10); ctx.lineTo(-8, 18); ctx.lineTo(-12, 10); ctx.fill(); 
      ctx.fillStyle = darkenColor(fish.color, 40);
      ctx.beginPath(); ctx.moveTo(5, -12); ctx.lineTo(-5, -20); ctx.lineTo(-10, -12); ctx.fill(); 

      ctx.fillStyle = isDead ? '#475569' : grad;
      ctx.beginPath();
      // Body bend slightly with struggle
      const bendY = Math.sin(Date.now() / 100 * anim.speed) * (2 * anim.amp);
      ctx.ellipse(0, bendY, 30, 14, 0, 0, Math.PI * 2);
      ctx.fill();

      if (!isDead) {
          ctx.strokeStyle = 'rgba(0,0,0,0.1)';
          ctx.lineWidth = 1;
          for(let r=0; r<3; r++) {
              for(let c=0; c<5; c++) {
                  ctx.beginPath();
                  ctx.arc(-15 + c*6, -5 + r*5, 3, -Math.PI/2, Math.PI/2);
                  ctx.stroke();
              }
          }
      }

      ctx.fillStyle = 'rgba(255,255,255,0.2)'; 
      ctx.beginPath();
      ctx.ellipse(12, 0, 8, 10, 0, 0, Math.PI*2);
      ctx.fill();

      ctx.fillStyle = 'white';
      ctx.beginPath(); ctx.arc(18, -4, 3.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'black';
      ctx.beginPath(); ctx.arc(20, -4, 1.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'white';
      ctx.beginPath(); ctx.arc(19, -5, 0.8, 0, Math.PI * 2); ctx.fill();
  }

  static drawTuna(ctx: CanvasRenderingContext2D, fish: FishType, isDead: boolean, anim: AnimState) {
      // Tuna vibrates/thrashes fast
      const wag = Math.sin(Date.now() / 60 * anim.speed) * (0.2 * anim.amp); 
      
      const grad = ctx.createLinearGradient(0, -20, 0, 20);
      grad.addColorStop(0, '#1e3a8a'); 
      grad.addColorStop(0.4, fish.color);
      grad.addColorStop(1, '#e2e8f0'); 

      ctx.save();
      ctx.translate(-28, 0);
      ctx.rotate(wag);
      ctx.fillStyle = '#1e3a8a';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-15, -18);
      ctx.quadraticCurveTo(-10, 0, -15, 18);
      ctx.lineTo(0, 0);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = '#facc15'; 
      ctx.beginPath(); ctx.moveTo(5, -12); ctx.lineTo(-10, -22); ctx.lineTo(-15, -12); ctx.fill();
      ctx.beginPath(); ctx.moveTo(5, 12); ctx.lineTo(-10, 22); ctx.lineTo(-15, 12); ctx.fill();

      ctx.fillStyle = isDead ? '#64748b' : grad;
      ctx.beginPath();
      ctx.moveTo(35, 0);
      ctx.quadraticCurveTo(10, -16, -30, -10); 
      ctx.lineTo(-30, 10);
      ctx.quadraticCurveTo(10, 16, 35, 0); 
      ctx.fill();

      if (!isDead) {
          ctx.fillStyle = 'rgba(255,255,255,0.3)';
          ctx.beginPath();
          ctx.ellipse(0, -5, 25, 4, 0, 0, Math.PI*2);
          ctx.fill();
          
          ctx.strokeStyle = 'rgba(255,255,255,0.15)';
          ctx.lineWidth = 2;
          for(let i=0; i<5; i++) {
              ctx.beginPath();
              ctx.moveTo(-10 + i*8, -10);
              ctx.lineTo(-10 + i*8, 10);
              ctx.stroke();
          }
      }

      ctx.fillStyle = 'white';
      ctx.beginPath(); ctx.arc(20, -3, 4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'black';
      ctx.beginPath(); ctx.arc(22, -3, 2, 0, Math.PI * 2); ctx.fill();
  }

  static drawShark(ctx: CanvasRenderingContext2D, fish: FishType, isDead: boolean, anim: AnimState) {
      const wag = Math.sin(Date.now() / 150 * anim.speed) * (0.15 * anim.amp);
      
      ctx.save();
      ctx.translate(-30, 0);
      ctx.rotate(wag * 1.5); // Tail moves more
      ctx.fillStyle = darkenColor(fish.color, 20);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-25, -25); 
      ctx.lineTo(-10, -5);
      ctx.lineTo(-20, 15); 
      ctx.lineTo(0, 5);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = darkenColor(fish.color, 30);
      ctx.beginPath();
      ctx.moveTo(5, -15);
      ctx.lineTo(-5, -35);
      ctx.quadraticCurveTo(-10, -25, -15, -15);
      ctx.fill();

      const grad = ctx.createLinearGradient(0, -20, 0, 20);
      grad.addColorStop(0, darkenColor(fish.color, 20));
      grad.addColorStop(0.6, fish.color);
      grad.addColorStop(1, '#cbd5e1'); 
      ctx.fillStyle = isDead ? '#475569' : grad;

      ctx.save();
      // Body Bend
      ctx.rotate(wag * 0.2); 
      ctx.beginPath();
      ctx.moveTo(40, 5); 
      ctx.quadraticCurveTo(10, -18, -35, -12); 
      ctx.lineTo(-35, 8);
      ctx.quadraticCurveTo(0, 18, 25, 10); 
      ctx.lineTo(40, 5);
      ctx.fill();
      ctx.restore();

      ctx.fillStyle = 'rgba(0,0,0,0.4)';
      for(let i=0; i<3; i++) {
          ctx.beginPath();
          ctx.ellipse(15 + i*4, -2, 1, 6, 0, 0, Math.PI*2);
          ctx.fill();
      }

      ctx.fillStyle = 'white';
      ctx.beginPath(); ctx.arc(28, -5, 3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'black'; 
      ctx.beginPath(); ctx.arc(29, -5, 1.5, 0, Math.PI * 2); ctx.fill();
      
      ctx.strokeStyle = 'rgba(0,0,0,0.5)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(35, 8); ctx.lineTo(25, 8); ctx.stroke();
  }

  static drawOrca(ctx: CanvasRenderingContext2D, fish: FishType, isDead: boolean, anim: AnimState) {
      const wag = Math.sin(Date.now() / 150 * anim.speed) * (0.15 * anim.amp);
      
      ctx.save();
      ctx.translate(-30, 0);
      ctx.rotate(wag);
      ctx.fillStyle = '#000';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(-25, -20); 
      ctx.lineTo(-5, 0);
      ctx.lineTo(-25, 20); 
      ctx.lineTo(0, 0);
      ctx.fill();
      ctx.restore();

      // Dorsal
      ctx.fillStyle = '#000';
      ctx.beginPath();
      ctx.moveTo(0, -15);
      ctx.lineTo(-5, -45); 
      ctx.quadraticCurveTo(-15, -25, -20, -15);
      ctx.fill();

      // Body (Black & White)
      ctx.fillStyle = '#000';
      ctx.save();
      ctx.rotate(wag * 0.1);
      ctx.beginPath();
      ctx.moveTo(40, 5); 
      ctx.quadraticCurveTo(10, -25, -40, -10); 
      ctx.lineTo(-40, 10);
      ctx.quadraticCurveTo(0, 25, 25, 15); 
      ctx.lineTo(40, 5);
      ctx.fill();
      ctx.restore();
      
      // White patch eye
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.ellipse(25, -8, 6, 3, 0.2, 0, Math.PI*2);
      ctx.fill();
      
      // White belly patch
      ctx.beginPath();
      ctx.moveTo(30, 10);
      ctx.quadraticCurveTo(0, 20, -30, 10);
      ctx.lineTo(-30, 5);
      ctx.quadraticCurveTo(0, 15, 30, 5);
      ctx.fill();

      ctx.fillStyle = 'white';
      ctx.beginPath(); ctx.arc(28, -2, 1.5, 0, Math.PI * 2); ctx.fill();
  }

  static drawOctopus(ctx: CanvasRenderingContext2D, fish: FishType, isDead: boolean, anim: AnimState) {
      const pulse = Math.sin(Date.now() / 300 * anim.speed) * (2 * anim.amp);
      
      ctx.fillStyle = fish.color;
      ctx.beginPath();
      ctx.arc(0, 0, 20 + pulse, 0, Math.PI * 2);
      ctx.fill();
      
      ctx.fillStyle = 'rgba(255,255,255,0.2)';
      ctx.beginPath(); ctx.arc(-8, -8, 4, 0, Math.PI*2); ctx.fill();
      ctx.beginPath(); ctx.arc(8, -10, 3, 0, Math.PI*2); ctx.fill();

      ctx.strokeStyle = fish.color;
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      
      const time = Date.now() / 200 * anim.speed;
      for(let i=0; i<5; i++) {
          ctx.beginPath();
          ctx.moveTo(0, 10);
          const wiggle = Math.sin(time + i) * (10 * anim.amp);
          const len = 40 + (i%2)*10;
          ctx.bezierCurveTo(-10 - i*5, 20, -20 - i*5, 10 + wiggle, -len, 20 + wiggle);
          ctx.stroke();
          
          ctx.fillStyle = lightenColor(fish.color, 30);
          for(let j=0; j<3; j++) {
              const t = j/3;
              const tx = -len * t; 
              const ty = 20 + wiggle * t; 
              ctx.beginPath(); ctx.arc(tx * 0.5 - 5, 20 + wiggle * 0.5, 2, 0, Math.PI*2); ctx.fill();
          }
      }

      ctx.fillStyle = 'white';
      ctx.beginPath(); ctx.arc(8, -5, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'black';
      ctx.beginPath(); ctx.arc(10, -5, 2.5, 0, Math.PI * 2); ctx.fill();
  }

  static drawSerpent(ctx: CanvasRenderingContext2D, fish: FishType, isDead: boolean, anim: AnimState) {
      const time = Date.now() / 400; 
      const segments = 25;
      const bodyLen = 120;
      
      const darkScale = '#0f172a'; 
      const midScale = '#1e3a8a';  
      const lightScale = '#3b82f6';
      const finColor = 'rgba(30, 255, 255, 0.4)'; 
      
      ctx.beginPath();
      for (let i = 0; i < segments; i++) {
        const t = i / segments;
        const xPos = 25 - t * bodyLen;
        const wiggle = Math.sin(t * 8 + time * anim.speed) * (10 * t * anim.amp);
        
        if (i % 3 === 0 && i < segments - 2) {
            ctx.moveTo(xPos, wiggle - 6);
            ctx.lineTo(xPos - 5, wiggle - 25); 
            ctx.lineTo(xPos - 10, wiggle - 8);
        }
      }
      ctx.fillStyle = finColor;
      ctx.fill();
      ctx.strokeStyle = '#22d3ee';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.beginPath();
      for (let i = 0; i <= segments; i++) {
          const t = i / segments;
          const xPos = 25 - t * bodyLen;
          const wiggle = Math.sin(t * 8 + time * anim.speed) * (10 * t * anim.amp);
          const thickness = 14 * (1 - t*0.6); 
          const yPos = wiggle - thickness/2;
          
          if (i===0) ctx.moveTo(xPos, yPos);
          else ctx.lineTo(xPos, yPos);
      }
      for (let i = segments; i >= 0; i--) {
          const t = i / segments;
          const xPos = 25 - t * bodyLen;
          const wiggle = Math.sin(t * 8 + time * anim.speed) * (10 * t * anim.amp);
          const thickness = 14 * (1 - t*0.6);
          const yPos = wiggle + thickness/2;
          ctx.lineTo(xPos, yPos);
      }
      ctx.closePath();
      
      const grd = ctx.createLinearGradient(0, -10, 0, 10);
      grd.addColorStop(0, midScale);
      grd.addColorStop(0.5, darkScale);
      grd.addColorStop(1, '#000');
      ctx.fillStyle = isDead ? '#333' : grd;
      ctx.fill();
      
      if (!isDead) {
          ctx.fillStyle = lightScale;
          ctx.globalAlpha = 0.3;
          for (let i = 2; i < segments - 2; i+=2) {
             const t = i / segments;
             const xPos = 25 - t * bodyLen;
             const wiggle = Math.sin(t * 8 + time * anim.speed) * (10 * t * anim.amp);
             ctx.beginPath(); ctx.arc(xPos, wiggle, 2, 0, Math.PI*2); ctx.fill();
          }
          ctx.globalAlpha = 1.0;
      }

      ctx.save();
      const headY = Math.sin(time * anim.speed) * (2 * anim.amp);
      ctx.translate(25, headY);
      
      ctx.fillStyle = '#0f172a';
      ctx.beginPath(); ctx.moveTo(0, 5); ctx.lineTo(15, 10); ctx.lineTo(5, 15); ctx.fill();
      
      ctx.beginPath(); ctx.moveTo(-5, -8); ctx.lineTo(10, -12); ctx.lineTo(20, -5); ctx.lineTo(15, 5); ctx.lineTo(-2, 5); ctx.fill();
      
      ctx.fillStyle = '#1e3a8a'; 
      ctx.beginPath(); ctx.moveTo(-2, -8); ctx.lineTo(-10, -25); ctx.lineTo(0, -10); ctx.fill();
      
      ctx.shadowBlur = 10; ctx.shadowColor = '#facc15'; ctx.fillStyle = '#facc15';
      ctx.beginPath(); ctx.moveTo(8, -5); ctx.lineTo(12, -2); ctx.lineTo(8, 0); ctx.fill();
      ctx.shadowBlur = 0;
      
      ctx.restore();
  }

  static drawDragon(ctx: CanvasRenderingContext2D, fish: FishType, isDead: boolean, anim: AnimState) {
      const time = Date.now() / 400; 
      const segments = 30;
      const bodyLen = 140;
      
      ctx.save();
      
      // Body
      ctx.beginPath();
      for (let i = 0; i <= segments; i++) {
          const t = i / segments;
          const xPos = 25 - t * bodyLen;
          const wiggle = Math.sin(t * 10 + time * anim.speed) * (15 * t * anim.amp);
          const thickness = 20 * (1 - t*0.5); 
          const yPos = wiggle - thickness/2;
          if (i===0) ctx.moveTo(xPos, yPos); else ctx.lineTo(xPos, yPos);
      }
      for (let i = segments; i >= 0; i--) {
          const t = i / segments;
          const xPos = 25 - t * bodyLen;
          const wiggle = Math.sin(t * 10 + time * anim.speed) * (15 * t * anim.amp);
          const thickness = 20 * (1 - t*0.5);
          const yPos = wiggle + thickness/2;
          ctx.lineTo(xPos, yPos);
      }
      ctx.closePath();
      
      const grd = ctx.createLinearGradient(0, -15, 0, 15);
      grd.addColorStop(0, '#ef4444');
      grd.addColorStop(0.5, '#991b1b');
      grd.addColorStop(1, '#450a0a');
      ctx.fillStyle = grd;
      ctx.fill();

      // Spikes
      ctx.fillStyle = '#facc15'; // Gold spikes
      for (let i = 2; i < segments - 2; i+=3) {
         const t = i / segments;
         const xPos = 25 - t * bodyLen;
         const wiggle = Math.sin(t * 10 + time * anim.speed) * (15 * t * anim.amp);
         ctx.beginPath();
         ctx.moveTo(xPos, wiggle - 10);
         ctx.lineTo(xPos - 5, wiggle - 25);
         ctx.lineTo(xPos - 10, wiggle - 12);
         ctx.fill();
      }

      // Head
      const headY = Math.sin(time * anim.speed) * (5 * anim.amp);
      ctx.translate(25, headY);
      ctx.fillStyle = '#991b1b';
      ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(25, -5); ctx.lineTo(20, 10); ctx.lineTo(-5, 10); ctx.fill();
      
      // Horns
      ctx.fillStyle = '#facc15';
      ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(-10, -30); ctx.lineTo(-5, -10); ctx.fill();

      // Eye
      ctx.fillStyle = '#fff';
      ctx.shadowBlur = 10; ctx.shadowColor = 'red';
      ctx.beginPath(); ctx.arc(10, -2, 3, 0, Math.PI*2); ctx.fill();
      
      ctx.restore();
  }

  static drawBlob(ctx: CanvasRenderingContext2D, fish: FishType, isDead: boolean, anim: AnimState) {
      const time = Date.now() / 200 * anim.speed;
      const rBase = 30;
      
      ctx.fillStyle = fish.color;
      ctx.beginPath();
      for(let a=0; a<Math.PI*2; a+=0.2) {
          const r = rBase + Math.sin(a * 5 + time) * (3 * anim.amp);
          const px = Math.cos(a) * r;
          const py = Math.sin(a) * r;
          if (a===0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      
      ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
      ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI*2); ctx.fill();
      
      const eyeCount = 5;
      ctx.fillStyle = 'white';
      for(let i=0; i<eyeCount; i++) {
          const ex = Math.cos(i * 1.5 + time * 0.5) * 12;
          const ey = Math.sin(i * 1.5 + time * 0.5) * 12;
          ctx.beginPath(); ctx.arc(ex, ey, 4, 0, Math.PI*2); ctx.fill();
          ctx.fillStyle = 'black';
          ctx.beginPath(); ctx.arc(ex, ey, 1.5, 0, Math.PI*2); ctx.fill();
          ctx.fillStyle = 'white';
      }
  }

  static drawDarkMutantFish(ctx: CanvasRenderingContext2D, fish: FishType, activeSkill: any, isDead: boolean, anim: AnimState) {
      const time = Date.now();
      const cycle = 4000;
      const phase = time % cycle;
      if (phase < 300 && !isDead) { 
          ctx.save();
          ctx.scale(1.5, 1.5);
          ctx.globalCompositeOperation = 'lighter';
          const t = phase / 300;
          const alpha = 1 - t;
          const seed = Math.floor(time / cycle);
          const rnd = (n: number) => Math.sin(seed * 12.34 + n);
          ctx.beginPath();
          ctx.moveTo(10 + rnd(1) * 20, -60);
          ctx.lineTo(-10 + rnd(2) * 15, -30);
          ctx.lineTo(15 + rnd(3) * 10, -15);
          ctx.lineTo(0, 0); 
          ctx.shadowColor = '#d946ef'; ctx.shadowBlur = 20;
          ctx.strokeStyle = `rgba(217, 70, 239, ${alpha})`;
          ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.stroke();
          ctx.shadowBlur = 0; ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`; ctx.lineWidth = 2; ctx.stroke();
          if (phase < 50) { ctx.fillStyle = `rgba(255, 255, 255, ${0.8})`; ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI*2); ctx.fill(); }
          ctx.restore();
      }

      ctx.save();
      const pulse = Math.sin(Date.now() / 100 * anim.speed) * (0.05 * anim.amp);
      ctx.scale(1 + pulse, 1 + pulse);

      const wag = Math.sin(Date.now() / 80 * anim.speed) * (0.1 * anim.amp);
      ctx.rotate(wag);

      ctx.fillStyle = '#000000'; 
      ctx.beginPath();
      ctx.moveTo(60, 0); 
      ctx.quadraticCurveTo(20, -35, -40, -20); 
      ctx.lineTo(-70, -40); 
      ctx.lineTo(-50, 0); 
      ctx.lineTo(-70, 40); 
      ctx.lineTo(-40, 20); 
      ctx.quadraticCurveTo(20, 35, 60, 0); 
      ctx.fill();

      ctx.strokeStyle = '#ef4444'; 
      ctx.lineWidth = 2;
      ctx.globalAlpha = 0.6;
      ctx.beginPath();
      ctx.moveTo(50, 0); ctx.lineTo(-20, 0);
      ctx.moveTo(30, -10); ctx.lineTo(-30, -15);
      ctx.moveTo(30, 10); ctx.lineTo(-30, 15);
      ctx.stroke();
      ctx.globalAlpha = 1.0;

      ctx.fillStyle = '#7f1d1d'; 
      for(let i=0; i<3; i++) {
          ctx.beginPath();
          ctx.moveTo(10 - i*20, -28);
          ctx.lineTo(0 - i*20, -50);
          ctx.lineTo(-10 - i*20, -25);
          ctx.fill();
      }

      ctx.shadowBlur = 10; ctx.shadowColor = '#ef4444';
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(35, -10, 5, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = '#ef4444';
      ctx.beginPath(); ctx.arc(37, -10, 2, 0, Math.PI*2); ctx.fill();
      ctx.shadowBlur = 0;

      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.moveTo(55, 5); ctx.lineTo(45, 10); ctx.lineTo(50, 2);
      ctx.fill();

      if (activeSkill?.type === 'rage') {
          ctx.globalCompositeOperation = 'source-atop';
          ctx.fillStyle = 'rgba(185, 28, 28, 0.4)';
          ctx.fillRect(-80, -50, 160, 100);
      }
      ctx.restore();
  }
}

// Helper to darken/lighten hex color
function darkenColor(hex: string, percent: number) {
    const num = parseInt(hex.replace('#', ''), 16),
    amt = Math.round(2.55 * percent),
    R = (num >> 16) - amt,
    G = (num >> 8 & 0x00FF) - amt,
    B = (num & 0x0000FF) - amt;
    return '#' + (0x1000000 + (R<255?R<1?0:R:255)*0x10000 + (G<255?G<1?0:G:255)*0x100 + (B<255?B<1?0:B:255)).toString(16).slice(1);
}
function lightenColor(hex: string, percent: number) {
    const num = parseInt(hex.replace('#', ''), 16),
    amt = Math.round(2.55 * percent),
    R = (num >> 16) + amt,
    G = (num >> 8 & 0x00FF) + amt,
    B = (num & 0x0000FF) + amt;
    return '#' + (0x1000000 + (R<255?R<1?0:R:255)*0x10000 + (G<255?G<1?0:G:255)*0x100 + (B<255?B<1?0:B:255)).toString(16).slice(1);
}
