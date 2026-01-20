
import { VFX } from '../../types';

export class VFXSystem {
  vfxList: VFX[] = [];

  addVfx(type: VFX['type'] | 'shockwave' | 'golden_fire', x: number, y: number, targetX?: number, targetY?: number, text?: string) {
    const particles = [];
    
    // Impact / Explosion Particles
    if (type === 'impact' || type === 'calm' || type === 'shield' || type === 'bite') {
      for(let i=0; i<30; i++) {
        particles.push({
          x: 0, y: 0,
          vx: (Math.random() - 0.5) * 15, 
          vy: (Math.random() - 0.5) * 15,
          life: 1.0 + Math.random() * 0.5
        });
      }
    }
    
    // Golden Fire Particles (Float Upwards)
    if (type === 'golden_fire') {
        for(let i=0; i<10; i++) {
            particles.push({
                x: (Math.random() - 0.5) * 60, // Spread width
                y: (Math.random() - 0.5) * 20, 
                vx: (Math.random() - 0.5) * 2,
                vy: -2 - Math.random() * 3, // Float up
                life: 1.0 + Math.random() * 0.5
            });
        }
    }
    
    // Void Charge (Sucking In)
    if (type === 'void_charge') {
        for(let i=0; i<15; i++) {
            // Spawn far, suck in
            const angle = Math.random() * Math.PI * 2;
            const dist = 50 + Math.random() * 50;
            particles.push({
                x: Math.cos(angle) * dist,
                y: Math.sin(angle) * dist,
                vx: -Math.cos(angle) * 5, // Suck towards center (0,0 relative)
                vy: -Math.sin(angle) * 5,
                life: 0.5 + Math.random() * 0.5
            });
        }
    }

    let maxAge = 60;
    if (type === 'lightning') maxAge = 25;
    if (type === 'text_popup') maxAge = 80;
    if (type === 'shockwave') maxAge = 40;
    if (type === 'golden_fire') maxAge = 40;
    if (type === 'void_beam') maxAge = 10; // Short duration beam
    if (type === 'void_charge') maxAge = 30;
    if (type === 'ground_crack') maxAge = 120; // 2 seconds (60fps)

    // @ts-ignore: Allowing extra types strictly for internal VFX system
    this.vfxList.push({ type, x, y, targetX, targetY, age: 0, maxAge, particles, text });
  }

  update() {
    this.vfxList = this.vfxList.filter(v => v.age < v.maxAge);
    this.vfxList.forEach(v => {
      v.age++;
      if (v.type === 'text_popup') {
          v.y -= 1; // Float up
      }
      if (v.particles) {
        v.particles.forEach(p => {
          p.x += p.vx;
          p.y += p.vy;
          p.life -= 0.04;
          
          if (v.type === 'golden_fire' as any) {
              p.x += Math.sin(v.age * 0.2) * 0.5; 
              p.life -= 0.02; 
          }
        });
      }
    });
  }

  draw(ctx: CanvasRenderingContext2D) {
    const w = ctx.canvas.width;
    const h = ctx.canvas.height;
    const s = Math.max(0.8, w / 1200);

    this.vfxList.forEach(v => {
      ctx.save();
      const progress = v.age / v.maxAge;
      const alpha = 1 - progress;
      
      if (v.type === 'text_popup' && v.text) {
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
          ctx.font = `bold ${24 * s}px Bangers`;
          ctx.strokeStyle = `rgba(0, 0, 0, ${alpha})`;
          ctx.lineWidth = 3 * s;
          ctx.textAlign = 'center';
          ctx.strokeText(v.text, v.x, v.y);
          ctx.fillText(v.text, v.x, v.y);

      } else if (v.type === 'ground_crack') {
          // Draw Jagged Crack Lines
          ctx.translate(v.x, v.y);
          ctx.scale(2, 2);
          ctx.beginPath();
          ctx.moveTo(-50, 0);
          ctx.lineTo(-20, 10);
          ctx.lineTo(0, 0);
          ctx.lineTo(30, 5);
          ctx.lineTo(60, -10);
          
          ctx.moveTo(0, 0);
          ctx.lineTo(-10, -30);
          ctx.lineTo(5, -50);
          
          ctx.moveTo(0, 0);
          ctx.lineTo(10, 40);
          
          ctx.strokeStyle = '#000';
          ctx.lineWidth = 4;
          ctx.globalAlpha = alpha;
          ctx.stroke();
          
          // Glow
          ctx.strokeStyle = '#facc15'; // Golden glow
          ctx.lineWidth = 2;
          ctx.shadowColor = '#facc15';
          ctx.shadowBlur = 10;
          ctx.stroke();

      } else if (v.type === 'shockwave' as any) {
          const maxRadius = 300 * s;
          const currentRadius = progress * maxRadius;
          ctx.beginPath();
          ctx.arc(v.x, v.y, currentRadius, 0, Math.PI * 2);
          ctx.lineWidth = (1 - progress) * 20 * s;
          ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
          ctx.stroke();
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha * 0.2})`;
          ctx.fill();

      } else if (v.type === 'void_charge') {
          // Dark core
          ctx.fillStyle = 'rgba(0,0,0,0.8)';
          ctx.shadowColor = '#4c1d95'; ctx.shadowBlur = 20;
          ctx.beginPath(); ctx.arc(v.x, v.y, 20 + Math.sin(v.age)*5, 0, Math.PI*2); ctx.fill();
          
          if (v.particles) {
              v.particles.forEach(p => {
                  ctx.fillStyle = '#a855f7';
                  ctx.beginPath(); ctx.arc(v.x + p.x, v.y + p.y, 3, 0, Math.PI*2); ctx.fill();
              });
          }

      } else if (v.type === 'void_beam' && v.targetX !== undefined) {
          // Massive black/purple beam
          ctx.beginPath();
          ctx.moveTo(v.x, v.y);
          ctx.lineTo(v.targetX, v.targetY);
          
          ctx.lineWidth = 40 * alpha;
          ctx.strokeStyle = '#000'; // Black core
          ctx.lineCap = 'round';
          ctx.stroke();
          
          ctx.lineWidth = 60 * alpha;
          ctx.strokeStyle = 'rgba(126, 34, 206, 0.5)'; // Purple Glow
          ctx.shadowBlur = 30; ctx.shadowColor = '#d8b4fe';
          ctx.stroke();
          
          // Flash at target
          ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
          ctx.beginPath(); ctx.arc(v.targetX, v.targetY, 50, 0, Math.PI*2); ctx.fill();

      } else if (v.type === 'golden_fire' as any) {
          const glowSize = 40 * s * alpha;
          const grad = ctx.createRadialGradient(v.x, v.y, 0, v.x, v.y, glowSize);
          grad.addColorStop(0, `rgba(251, 191, 36, ${alpha * 0.5})`);
          grad.addColorStop(1, 'rgba(251, 191, 36, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath(); ctx.arc(v.x, v.y, glowSize, 0, Math.PI*2); ctx.fill();

      } else if (v.type === 'bite') {
          ctx.fillStyle = `rgba(220, 38, 38, ${alpha})`;
          ctx.font = `bold ${30 * s}px Arial`;
          ctx.fillText("💢", v.x, v.y - v.age);
          ctx.beginPath();
          ctx.arc(v.x, v.y, (20 + v.age) * s, 0, Math.PI*2);
          ctx.strokeStyle = `rgba(220, 38, 38, ${alpha})`;
          ctx.lineWidth = 3 * s;
          ctx.stroke();

      } else if (v.type === 'lightning' && v.targetX !== undefined) {
         if (v.age < 8) {
             const flashIntensity = 0.5 * (1 - v.age / 8); 
             ctx.save();
             ctx.setTransform(1, 0, 0, 1, 0, 0); 
             ctx.fillStyle = `rgba(255, 255, 255, ${flashIntensity})`;
             ctx.fillRect(0, 0, w, h);
             ctx.restore();
         }

         const seed = v.age * 135.2; 
         const rnd = (n: number) => (Math.sin(seed + n) + 1) / 2;
         const dx = v.targetX! - v.x;
         const dy = v.targetY! - v.y;
         const dist = Math.sqrt(dx*dx + dy*dy);
         const segments = Math.floor(dist / (40 * s)) + 2;

         const drawBolt = (offsetX: number, width: number, opacity: number, color: string) => {
            ctx.beginPath();
            ctx.moveTo(v.x + offsetX, v.y);
            for (let i = 1; i < segments; i++) {
                const t = i / segments;
                let px = v.x + dx * t;
                let py = v.y + dy * t;
                const jagged = 50 * s * alpha; 
                const jx = (rnd(i * 10) - 0.5) * jagged;
                const jy = (rnd(i * 20) - 0.5) * jagged;
                ctx.lineTo(px + jx + offsetX, py + jy);
            }
            ctx.lineTo(v.targetX! + offsetX, v.targetY!);
            ctx.lineWidth = width;
            ctx.strokeStyle = color;
            ctx.lineCap = 'round';
            ctx.stroke();
         };

         ctx.shadowBlur = 30 * s; 
         ctx.shadowColor = '#60a5fa'; 
         drawBolt(0, 6 * s, alpha, `rgba(147, 197, 253, ${alpha})`); 
         
         ctx.shadowBlur = 10 * s;
         ctx.shadowColor = '#fff';
         drawBolt(0, 2 * s, alpha, `rgba(255, 255, 255, ${alpha})`); 
         ctx.shadowBlur = 0;

      } else if (v.type === 'shield') {
         const radius = 60 * s;
         const pulse = Math.sin(v.age * 0.5) * 5;
         const grad = ctx.createRadialGradient(v.x, v.y, radius * 0.3, v.x, v.y, radius + pulse);
         grad.addColorStop(0, `rgba(56, 189, 248, 0)`);
         grad.addColorStop(0.7, `rgba(56, 189, 248, ${alpha * 0.2})`);
         grad.addColorStop(1, `rgba(56, 189, 248, ${alpha * 0.6})`);
         
         ctx.fillStyle = grad;
         ctx.beginPath(); ctx.arc(v.x, v.y, radius + pulse, 0, Math.PI * 2); ctx.fill();
         ctx.shadowColor = '#38bdf8'; ctx.shadowBlur = 15 * s;
         ctx.strokeStyle = `rgba(186, 230, 253, ${alpha})`;
         ctx.lineWidth = 3 * s;
         ctx.stroke();
         ctx.shadowBlur = 0;

      } else if (v.type === 'calm') {
         ctx.strokeStyle = `rgba(167, 243, 208, ${alpha})`;
         ctx.lineWidth = 2 * s;
         ctx.beginPath(); ctx.arc(v.x, v.y, (20 + v.age * 2) * s, 0, Math.PI * 2); ctx.stroke();

      } else if (v.type === 'impact') {
         ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
         ctx.beginPath(); ctx.arc(v.x, v.y, v.age * 3 * s, 0, Math.PI * 2); ctx.fill();
      }
      
      if (v.particles && v.type !== 'void_charge' && v.type !== 'golden_fire' as any) {
          v.particles.forEach(p => {
              if(p.life > 0) {
                  const pAlpha = p.life * alpha;
                  // Standard debris
                  ctx.fillStyle = v.type === 'bite' ? `rgba(255,0,0,${pAlpha})` : `rgba(200,255,255,${pAlpha})`;
                  ctx.beginPath();
                  ctx.arc(v.x + p.x * s, v.y + p.y * s, 3 * s, 0, Math.PI * 2);
                  ctx.fill();
              }
          });
      }
      ctx.restore();
    });
  }
}
