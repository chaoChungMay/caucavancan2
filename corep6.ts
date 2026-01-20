
import { PlayerRenderer } from './corep3';
import type { GameCore } from './core';

export class CinematicRenderer {
    static draw(ctx: CanvasRenderingContext2D, game: GameCore, w: number, h: number) {
        const skill = game.cinematicSkill!;
        const t = game.cinematicTimer;
        const totalT = game.cinematicDuration;
        const cX = w / 2;
        const cY = h / 2;

        ctx.save();
        
        // --- 1. ĐỊNH HẢI THẦN CHÂM (LOCK TENSION) ---
        if (skill.id === 'lock_tension') {
             const grad = ctx.createLinearGradient(0, 0, 0, h);
             grad.addColorStop(0, '#451a03'); 
             grad.addColorStop(0.5, '#b45309'); 
             grad.addColorStop(1, '#f59e0b'); 
             ctx.fillStyle = grad; ctx.fillRect(0, 0, w, h);
             ctx.save(); ctx.translate(cX, cY); ctx.rotate(t * 0.2); ctx.fillStyle = 'rgba(255, 253, 208, 0.15)'; for(let i=0; i<16; i++) { ctx.rotate(Math.PI/8); ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(w, -w/6); ctx.lineTo(w, w/6); ctx.fill(); } ctx.restore();
             ctx.translate(cX, cY);
             if (t < 1.0) { const p = t; ctx.translate(0, 50); ctx.scale(1.5, 1.5); ctx.strokeStyle = `rgba(252, 211, 77, ${0.5})`; ctx.lineWidth = 2; for(let i=0; i<5; i++) { ctx.beginPath(); ctx.ellipse(0, -50, 60 + Math.sin(t*10+i)*10, 10 + i*5, t*5 + i, 0, Math.PI*2); ctx.stroke(); } PlayerRenderer.drawCharacterBody(ctx, game.character.avatarColor, true, game.character.id); ctx.translate(0, -60); ctx.rotate(p * Math.PI * 12); ctx.fillStyle = 'rgba(251, 191, 36, 0.8)'; ctx.shadowColor = '#f59e0b'; ctx.shadowBlur = 20; ctx.beginPath(); ctx.ellipse(0, 0, 120, 8, 0, 0, Math.PI*2); ctx.fill(); ctx.fillStyle = '#fff'; ctx.fillRect(-100, -2, 200, 4); ctx.shadowBlur = 0; } else if (t < 1.8) { const p = (t - 1.0) / 0.8; ctx.translate(0, -h/2 + p * 150); const width = 60 + p * 150; const height = h * 1.8; const gradStaff = ctx.createLinearGradient(-width/2, 0, width/2, 0); gradStaff.addColorStop(0, '#78350f'); gradStaff.addColorStop(0.2, '#b45309'); gradStaff.addColorStop(0.5, '#fcd34d'); gradStaff.addColorStop(0.8, '#b45309'); gradStaff.addColorStop(1, '#78350f'); ctx.fillStyle = gradStaff; ctx.beginPath(); ctx.moveTo(-width/2, -h); ctx.lineTo(width/2, -h); ctx.lineTo(width/2 * 0.7, h); ctx.lineTo(-width/2 * 0.7, h); ctx.fill(); ctx.fillStyle = 'rgba(255, 255, 255, 0.6)'; ctx.shadowColor = 'gold'; ctx.shadowBlur = 10; const scrollY = p * 1000; for(let i=0; i<8; i++) { const ry = -h + 200 + i * 250 + scrollY; if(ry < h) ctx.fillRect(-width/4, ry, width*0.5, 30); } ctx.shadowBlur = 0; } else { const p = (t - 1.8); ctx.translate(0, h/2 - 20); const shake = (Math.random() - 0.5) * 40 * Math.max(0, 1 - p*2); ctx.translate(shake, shake); ctx.fillStyle = '#b45309'; ctx.fillRect(-40, -h, 80, h); const gradGold = ctx.createLinearGradient(-50, 0, 50, 0); gradGold.addColorStop(0, '#d97706'); gradGold.addColorStop(0.5, '#fffbeb'); gradGold.addColorStop(1, '#d97706'); ctx.fillStyle = gradGold; ctx.fillRect(-50, -80, 100, 80); ctx.save(); ctx.scale(1, 0.3); ctx.beginPath(); ctx.arc(0, 0, 150 + p * 1500, 0, Math.PI*2); ctx.lineWidth = Math.max(0, 80 * (1-p)); ctx.strokeStyle = `rgba(252, 211, 77, ${Math.max(0, 1-p)})`; ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, 50 + p * 800, 0, Math.PI*2); ctx.lineWidth = Math.max(0, 100 * (1-p*1.5)); ctx.strokeStyle = `rgba(255, 255, 255, ${Math.max(0, 1-p*1.5)})`; ctx.stroke(); ctx.restore(); ctx.fillStyle = '#573618'; for(let i=0; i<12; i++) { const ang = i * (Math.PI/6); const dist = 80 + p * 600; const height = Math.sin(p * Math.PI) * 200; ctx.beginPath(); const r = Math.max(0, 15 * (1-p)); ctx.arc(Math.cos(ang)*dist, Math.sin(ang)*dist * 0.3 - height, r, 0, Math.PI*2); ctx.fill(); } ctx.resetTransform(); ctx.translate(cX, cY); ctx.fillStyle = '#fff'; ctx.strokeStyle = '#b45309'; ctx.lineWidth = 4; ctx.font = 'bold 70px Bangers'; ctx.textAlign = 'center'; ctx.shadowColor = '#f59e0b'; ctx.shadowBlur = 30; const scaleText = 1 + p * 0.5; ctx.scale(scaleText, scaleText); ctx.strokeText("ĐỊNH HẢI", 0, -60); ctx.fillText("ĐỊNH HẢI", 0, -60); ctx.strokeText("THẦN CHÂM", 0, 60); ctx.fillText("THẦN CHÂM", 0, 60); }

        // --- 2. LÔI ĐÌNH KÍCH (STUN) ---
        } else if (skill.id === 'stun') {
             const gradSky = ctx.createLinearGradient(0, 0, 0, h); gradSky.addColorStop(0, '#0f172a'); gradSky.addColorStop(1, '#020617'); ctx.fillStyle = gradSky; ctx.fillRect(0, 0, w, h); const time = Date.now() / 1000; ctx.fillStyle = 'rgba(30, 41, 59, 0.8)'; for(let i=0; i<8; i++) { const x = (t * 100 + i * 200) % (w + 200) - 100; const y = Math.sin(x*0.01 + time) * 50 + 50; ctx.beginPath(); ctx.arc(x, y, 100, 0, Math.PI*2); ctx.fill(); } if (Math.random() < 0.3) { ctx.fillStyle = 'rgba(255,255,255,0.1)'; ctx.fillRect(0, 0, w, h); } ctx.translate(cX, cY); if (t < 1.2) { const p = t / 1.2; ctx.scale(1.5, 1.5); ctx.translate(0, 50); ctx.translate((Math.random()-0.5)*5, (Math.random()-0.5)*5); PlayerRenderer.drawCharacterBody(ctx, game.character.avatarColor, true, game.character.id); ctx.translate(0, -90); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = '#60a5fa'; ctx.lineWidth = 2; for(let i=0; i<8; i++) { const angle = Math.random() * Math.PI * 2; const dist = (1-p) * 200; ctx.beginPath(); ctx.moveTo(Math.cos(angle)*dist, Math.sin(angle)*dist); ctx.lineTo(Math.cos(angle)*(dist-20), Math.sin(angle)*(dist-20)); ctx.stroke(); } const size = 10 + p * 80; const pulse = Math.sin(t * 50) * 10; ctx.shadowColor = '#3b82f6'; ctx.shadowBlur = 50; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, size + pulse, 0, Math.PI*2); ctx.fill(); ctx.strokeStyle = '#93c5fd'; ctx.lineWidth = 3; for(let i=0; i<6; i++) { ctx.rotate(Date.now()/100); ctx.beginPath(); ctx.ellipse(0, 0, size + 20, size * 0.5, Math.random(), 0, Math.PI*2); ctx.stroke(); } } else { const p = (t - 1.2); if (p < 0.05) { ctx.resetTransform(); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h); ctx.translate(cX, cY); } ctx.resetTransform(); ctx.translate(cX, cY); const shake = (Math.random()-0.5) * 20; ctx.translate(shake, 0); ctx.shadowBlur = 60; ctx.shadowColor = '#2563eb'; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; const drawFractalBolt = (x1: number, y1: number, x2: number, y2: number, thick: number) => { ctx.lineWidth = thick; ctx.strokeStyle = thick > 5 ? '#fff' : '#93c5fd'; ctx.beginPath(); ctx.moveTo(x1, y1); const midX = (x1 + x2) / 2 + (Math.random()-0.5) * 100; const midY = (y1 + y2) / 2; ctx.lineTo(midX, midY); ctx.lineTo(x2, y2); ctx.stroke(); if (thick > 2 && Math.random() < 0.5) { drawFractalBolt(midX, midY, midX + (Math.random()-0.5)*200, midY + 200, thick * 0.5); } }; drawFractalBolt(0, -h, 0, h, 20); drawFractalBolt(0, -h, -50, h, 10); drawFractalBolt(0, -h, 50, h, 10); ctx.fillStyle = '#60a5fa'; for(let i=0; i<20; i++) { const sx = (Math.random()-0.5) * 300; const sy = h/2 - Math.random() * 100; ctx.beginPath(); ctx.arc(sx, sy, Math.random()*5, 0, Math.PI*2); ctx.fill(); } if (p > 0.2) { ctx.shadowBlur = 0; ctx.fillStyle = '#eff6ff'; ctx.font = 'bold italic 80px Bangers'; ctx.textAlign = 'center'; ctx.shadowColor = '#2563eb'; ctx.shadowBlur = 30; ctx.fillText("LÔI ĐÌNH", 0, -50); ctx.fillText("KÍCH !!!", 0, 50); } }

        // --- 3. HỘ THỂ KIM CANG (IRON WILL) ---
        } else if (skill.id === 'iron_will') {
             const grad = ctx.createRadialGradient(cX, cY, 50, cX, cY, w); grad.addColorStop(0, '#fef3c7'); grad.addColorStop(0.6, '#d97706'); grad.addColorStop(1, '#78350f'); ctx.fillStyle = grad; ctx.fillRect(0, 0, w, h); ctx.translate(cX, cY); if (t < 1.0) { const y = -h/2 + t * (h/2 + 50); ctx.translate(0, y); drawGoldenBell(ctx, 220, 1.0); } else { ctx.translate(0, 50); ctx.save(); ctx.scale(1, 0.35); ctx.rotate(t * 0.5); ctx.strokeStyle = '#fcd34d'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, 0, 250, 0, Math.PI*2); ctx.stroke(); ctx.lineWidth = 2; for(let i=0; i<6; i++) { ctx.rotate(Math.PI/3); ctx.beginPath(); ctx.moveTo(0,0); ctx.lineTo(200, 0); ctx.stroke(); ctx.strokeRect(150, -20, 40, 40); } ctx.font = '30px Arial'; ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; for(let i=0; i<8; i++) { ctx.rotate(Math.PI/4); ctx.fillText("ॐ", 0, -260); } ctx.restore(); ctx.save(); ctx.translate(0, -20); ctx.scale(1.2, 1.2); PlayerRenderer.drawCharacterBody(ctx, '#000', false, game.character.id); ctx.fillStyle = '#fbbf24'; ctx.shadowColor='#fbbf24'; ctx.shadowBlur=10; ctx.beginPath(); ctx.arc(-5, -57, 2, 0, Math.PI*2); ctx.fill(); ctx.beginPath(); ctx.arc(5, -57, 2, 0, Math.PI*2); ctx.fill(); ctx.restore(); drawGoldenBell(ctx, 220, 0.6); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = '#f59e0b'; ctx.shadowColor = '#f59e0b'; ctx.shadowBlur = 10; for(let i=0; i<15; i++) { const ang = (Date.now()/500 + i) % (Math.PI*2); const rad = 180 + Math.sin(t*5 + i)*20; const fy = -100 + Math.cos(ang)*50 - (t*100 % 200); const px = Math.cos(ang) * rad; ctx.beginPath(); ctx.arc(px, fy, 5 + Math.random()*5, 0, Math.PI*2); ctx.fill(); } ctx.restore(); ctx.resetTransform(); ctx.translate(cX, cY); ctx.fillStyle = '#fff'; ctx.font = 'bold 60px Bangers'; ctx.textAlign = 'center'; ctx.shadowColor = '#d97706'; ctx.shadowBlur = 20; ctx.strokeStyle = '#b45309'; ctx.lineWidth = 3; ctx.strokeText("HỘ THỂ KIM CANG", 0, -220); ctx.fillText("HỘ THỂ KIM CANG", 0, -220); }

        // --- 4. TỬ THẦN TRẢM (EXECUTE) ---
        } else if (skill.id === 'execute') {
             const grad = ctx.createRadialGradient(cX, cY, 0, cX, cY, w); grad.addColorStop(0, '#2e1065'); grad.addColorStop(1, '#000000'); ctx.fillStyle = grad; ctx.fillRect(0, 0, w, h); ctx.translate(cX, cY); if (t < 1.5) { const p = t / 1.5; ctx.save(); ctx.translate(0, -50); ctx.scale(2 + p, 2 + p); ctx.globalAlpha = p * 0.6; ctx.fillStyle = '#000'; ctx.beginPath(); ctx.moveTo(0, -40); ctx.quadraticCurveTo(20, -30, 20, 0); ctx.lineTo(25, 40); ctx.lineTo(-25, 40); ctx.lineTo(-20, 0); ctx.quadraticCurveTo(-20, -30, 0, -40); ctx.fill(); ctx.fillStyle = '#a855f7'; ctx.shadowColor = '#a855f7'; ctx.shadowBlur = 20; ctx.beginPath(); ctx.arc(-8, -10, 2, 0, Math.PI*2); ctx.fill(); ctx.beginPath(); ctx.arc(8, -10, 2, 0, Math.PI*2); ctx.fill(); ctx.restore(); ctx.translate(0, 100); ctx.scale(1.2, 1.2); PlayerRenderer.drawCharacterBody(ctx, game.character.avatarColor, true, game.character.id); ctx.translate(0, -100); ctx.rotate(p * 0.5); ctx.strokeStyle = '#d8b4fe'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, 60 * p, 0, Math.PI); ctx.stroke(); } else { const p = (t - 1.5); ctx.rotate(-Math.PI/4 + p * 2); ctx.shadowColor = '#a855f7'; ctx.shadowBlur = 30; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, 300, 0, 0.2); ctx.lineTo(0,0); ctx.fill(); ctx.resetTransform(); ctx.translate(cX, cY); ctx.rotate(-Math.PI/4); ctx.fillStyle = 'black'; ctx.beginPath(); ctx.ellipse(0, 0, 400 * p, Math.max(0, 10 * (1-p)), 0, 0, Math.PI*2); ctx.fill(); ctx.resetTransform(); ctx.translate(cX, cY); if (p > 0.2) { ctx.fillStyle = '#ef4444'; ctx.font = 'bold 70px Bangers'; ctx.textAlign = 'center'; ctx.shadowColor = 'purple'; ctx.shadowBlur = 30; ctx.fillText("TỬ THẦN", 0, -40); ctx.fillText("TRẢM", 0, 40); } }

        // --- 5. XOÁY NƯỚC (VORTEX) ---
        } else if (skill.id === 'vortex') {
             const gradSea = ctx.createLinearGradient(0, 0, 0, h); gradSea.addColorStop(0, '#020617'); gradSea.addColorStop(0.6, '#082f49'); gradSea.addColorStop(1, '#0e7490'); ctx.fillStyle = gradSea; ctx.fillRect(0, 0, w, h); ctx.translate(cX, cY); const floatY = Math.sin(t * 8) * 10; ctx.save(); ctx.translate(0, floatY - 50); ctx.scale(1.2, 1.2); PlayerRenderer.drawCharacterBody(ctx, game.character.avatarColor, true, game.character.id); ctx.restore(); const riseProgress = Math.min(1.0, t / 0.8); if (t < 0.5) { ctx.save(); ctx.resetTransform(); ctx.translate(cX, h); ctx.fillStyle = 'rgba(186, 230, 253, 0.5)'; for(let i=0; i<10; i++) { const bx = (Math.random() - 0.5) * w * 0.5; const by = -Math.random() * 100 * (t * 2); const bSize = Math.random() * 20; ctx.beginPath(); ctx.arc(bx, by, bSize, 0, Math.PI*2); ctx.fill(); } ctx.restore(); } else { const eruptionT = (t - 0.5) * 1.5; const height = h * Math.min(1.2, eruptionT); ctx.save(); ctx.resetTransform(); const pillarGrad = ctx.createLinearGradient(cX - 150, 0, cX + 150, 0); pillarGrad.addColorStop(0, 'rgba(6, 182, 212, 0)'); pillarGrad.addColorStop(0.2, 'rgba(6, 182, 212, 0.8)'); pillarGrad.addColorStop(0.5, 'rgba(207, 250, 254, 0.9)'); pillarGrad.addColorStop(0.8, 'rgba(6, 182, 212, 0.8)'); pillarGrad.addColorStop(1, 'rgba(6, 182, 212, 0)'); ctx.fillStyle = pillarGrad; ctx.fillRect(cX - 150, h - height, 300, height); ctx.strokeStyle = 'rgba(165, 243, 252, 0.6)'; ctx.lineWidth = 5; ctx.beginPath(); for(let y=0; y<height; y+=20) { const width = 140 + Math.sin(y * 0.05 - t * 10) * 20; const px = cX + Math.sin(y * 0.02 - t * 15) * width; const py = h - y; if (y===0) ctx.moveTo(px, py); else ctx.lineTo(px, py); } ctx.stroke(); ctx.fillStyle = 'white'; for(let i=0; i<20; i++) { const by = (h - (t * 1000 + i * 100) % h); if (by > h - height) { const bx = cX + Math.sin(by * 0.01) * 100 + (Math.random()-0.5)*50; ctx.beginPath(); ctx.arc(bx, by, 5 + Math.random()*10, 0, Math.PI*2); ctx.fill(); } } ctx.restore(); } if (t > 0.8) { ctx.fillStyle = '#22d3ee'; ctx.font = 'bold 70px Bangers'; ctx.textAlign = 'center'; ctx.shadowColor = '#0891b2'; ctx.shadowBlur = 30; ctx.fillText("THỦY LONG", 0, -100); ctx.fillText("QUYỂN", 0, -30); }

        // --- 6. MẶT HỒ TĨNH LẶNG (CALM WATERS) ---
        } else if (skill.id === 'calm_waters') {
            const gradSky = ctx.createLinearGradient(0, 0, 0, h); gradSky.addColorStop(0, '#0f172a'); gradSky.addColorStop(1, '#312e81'); ctx.fillStyle = gradSky; ctx.fillRect(0, 0, w, h); ctx.fillStyle = '#fef3c7'; ctx.shadowColor = '#fcd34d'; ctx.shadowBlur = 50; ctx.beginPath(); ctx.arc(w * 0.5, h * 0.2, 60, 0, Math.PI * 2); ctx.fill(); ctx.shadowBlur = 0; ctx.fillStyle = 'rgba(255, 255, 255, 0.1)'; ctx.fillRect(0, h*0.6, w, h*0.4); ctx.translate(cX, cY + 50); const p = Math.min(1, t / 1.5); ctx.scale(p, p); const petalCount = 8; ctx.fillStyle = `rgba(244, 114, 182, ${0.8})`; ctx.shadowColor = '#fbcfe8'; ctx.shadowBlur = 20; for(let i=0; i<petalCount; i++) { ctx.save(); ctx.rotate((Math.PI*2 / petalCount) * i + t * 0.2); ctx.beginPath(); ctx.ellipse(0, -60, 20, 60, 0, 0, Math.PI*2); ctx.fill(); ctx.restore(); } ctx.shadowBlur = 0; PlayerRenderer.drawCharacterBody(ctx, game.character.avatarColor, false, game.character.id); ctx.resetTransform(); ctx.translate(cX, cY); if (t > 1.0) { ctx.fillStyle = '#e0f2fe'; ctx.font = 'bold 40px Arial'; ctx.textAlign = 'center'; ctx.shadowColor = '#7dd3fc'; ctx.shadowBlur = 15; ctx.fillText("MẶT HỒ TĨNH LẶNG", 0, -150); }

        // --- 7. LƯỚI THẦN (DIVINE NET) --- 
        } else if (skill.id === 'divine_net') {
            ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, h); ctx.fillStyle = '#fff'; for(let i=0; i<50; i++) { const sx = (i * 137) % w; const sy = (i * 53) % h; ctx.beginPath(); ctx.arc(sx, sy, Math.random()*2, 0, Math.PI*2); ctx.fill(); } ctx.translate(cX, cY); const netY = -h + (t / 2.0) * h * 1.5; ctx.translate(0, netY); ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2; ctx.shadowColor = '#0ea5e9'; ctx.shadowBlur = 10; const gridSize = 60; const rows = 5; const cols = 8; ctx.beginPath(); for(let r=0; r<=rows; r++) { ctx.moveTo(-cols*gridSize/2, r*gridSize); ctx.lineTo(cols*gridSize/2, r*gridSize); } for(let c=0; c<=cols; c++) { ctx.moveTo(-cols*gridSize/2 + c*gridSize, 0); ctx.lineTo(-cols*gridSize/2 + c*gridSize, rows*gridSize); } ctx.stroke(); ctx.fillStyle = '#fff'; for(let r=0; r<=rows; r++) { for(let c=0; c<=cols; c++) { ctx.beginPath(); ctx.arc(-cols*gridSize/2 + c*gridSize, r*gridSize, 4, 0, Math.PI*2); ctx.fill(); } } ctx.resetTransform(); ctx.translate(cX, cY); ctx.fillStyle = '#bae6fd'; ctx.font = 'bold 60px Bangers'; ctx.textAlign = 'center'; ctx.fillText("THIÊN LA ĐỊA VÕNG", 0, 100);

        // --- 8. CUỒNG NỘ (BERSERK) ---
        } else if (skill.id === 'berserk') {
             const grad = ctx.createRadialGradient(cX, cY, 10, cX, cY, w); grad.addColorStop(0, '#7f1d1d'); grad.addColorStop(1, '#000000'); ctx.fillStyle = grad; ctx.fillRect(0, 0, w, h); ctx.translate(cX, cY + 100); const scale = 3.5; ctx.scale(scale, scale); if (t > 1.0) { const shake = (Math.random() - 0.5) * 4; ctx.translate(shake, shake); } else { ctx.translate(0, Math.sin(t * 10) * 2); } if (t > 1.0) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = '#ef4444'; for(let i=0; i<10; i++) { const ang = (Date.now()/500 + i) % (Math.PI*2); const dist = 30 + Math.random() * 10; const fy = -40 - Math.random() * 40; ctx.beginPath(); ctx.arc(Math.cos(ang)*20, fy, 15, 0, Math.PI*2); ctx.fill(); } ctx.restore(); } PlayerRenderer.drawCharacterBody(ctx, game.character.avatarColor, false, game.character.id); ctx.fillStyle = '#fce7f3'; ctx.beginPath(); ctx.arc(0, -55, 18, 0, Math.PI*2); ctx.fill(); if (t < 1.0) { ctx.strokeStyle = '#000'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(-10, -55); ctx.lineTo(-4, -53); ctx.stroke(); ctx.beginPath(); ctx.moveTo(4, -53); ctx.lineTo(10, -55); ctx.stroke(); } else { if (t < 1.2) { ctx.shadowBlur = 50; ctx.shadowColor = '#ef4444'; } ctx.fillStyle = '#ef4444'; ctx.shadowBlur = 20; ctx.shadowColor = '#ef4444'; ctx.beginPath(); ctx.ellipse(-6, -56, 5, 3, 0.2, 0, Math.PI*2); ctx.fill(); ctx.beginPath(); ctx.ellipse(6, -56, 5, 3, -0.2, 0, Math.PI*2); ctx.fill(); ctx.fillStyle = '#fff'; ctx.shadowBlur = 0; ctx.beginPath(); ctx.arc(-6, -56, 1.5, 0, Math.PI*2); ctx.fill(); ctx.beginPath(); ctx.arc(6, -56, 1.5, 0, Math.PI*2); ctx.fill(); ctx.strokeStyle = '#000'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-12, -63); ctx.lineTo(-2, -59); ctx.stroke(); ctx.beginPath(); ctx.moveTo(12, -63); ctx.lineTo(2, -59); ctx.stroke(); } ctx.font = '20px Arial'; ctx.fillStyle = '#ef4444'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowBlur = 0; if (t > 1.0) ctx.fillText("💢", 0, -85); if (t > 1.2) ctx.fillText("💢", -25, -80); if (t > 1.4) ctx.fillText("💢", 25, -80); ctx.resetTransform(); ctx.translate(cX, cY); if(t > 1.0) { ctx.fillStyle = '#ef4444'; ctx.font = 'bold italic 60px Arial'; ctx.textAlign = 'center'; ctx.shadowColor = '#b91c1c'; ctx.shadowBlur = 10; ctx.fillText("CUỒNG NỘ", 0, 200); }
        
        // --- 9. CÀN MÔN (GAN MON) ---
        } else if (skill.id === 'gan_mon') {
            const spins = game.ganMonSpins;
            const phase = game.ganMonPhase;
            const time = Date.now();
            const grad = ctx.createRadialGradient(cX, cY, 10, cX, cY, w); grad.addColorStop(0, '#1a0000'); grad.addColorStop(0.4, '#450a0a'); grad.addColorStop(0.8, '#000000'); grad.addColorStop(1, '#111111'); ctx.fillStyle = grad; ctx.fillRect(0, 0, w, h); if (Math.random() < 0.25) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const isPurple = Math.random() < 0.7; ctx.strokeStyle = isPurple ? '#d946ef' : '#ffffff'; ctx.shadowBlur = 25; ctx.shadowColor = isPurple ? '#a21caf' : '#fff'; ctx.lineWidth = 4; ctx.beginPath(); const startX = Math.random() < 0.5 ? 0 : w; const startY = 0; const targetX = cX + (Math.random() - 0.5) * w * 0.8; const targetY = h * (0.5 + Math.random() * 0.5); ctx.moveTo(startX, startY); let curX = startX; let curY = startY; const dist = Math.hypot(targetX - startX, targetY - startY); const steps = Math.floor(dist / 40); const dx = (targetX - startX) / steps; const dy = (targetY - startY) / steps; for(let i=0; i<steps; i++) { curX += dx + (Math.random() - 0.5) * 50; curY += dy + (Math.random() - 0.5) * 50; ctx.lineTo(curX, curY); } ctx.stroke(); ctx.fillStyle = isPurple ? 'rgba(217, 70, 239, 0.8)' : 'rgba(255, 255, 255, 0.8)'; ctx.beginPath(); ctx.arc(curX, curY, 20 + Math.random() * 40, 0, Math.PI*2); ctx.fill(); ctx.restore(); } if (phase === 'spin' && spins >= 500) { const flicker = Math.sin(time / 50) * 20; const isEmpowered = spins >= 1000; const riseProgress = Math.min(1.0, (spins - 500) / 120); const currentHeight = h * riseProgress; const pillarWidthBase = isEmpowered ? 200 : 150; const createRedGrad = (height: number) => { const g = ctx.createLinearGradient(0, h, 0, h - height); g.addColorStop(0, '#7f1d1d'); g.addColorStop(0.5, '#dc2626'); g.addColorStop(1, '#ef4444'); return g; }; const drawTwistingBlack = (startX: number, endX: number, height: number, offset: number) => { ctx.save(); ctx.beginPath(); const centerX = (startX + endX) / 2; const width = Math.abs(endX - startX); ctx.fillStyle = 'rgba(0, 0, 0, 0.6)'; for(let y = h; y > h - height; y -= 10) { const progress = (h - y) / height; const twistX = Math.sin(y * 0.02 - time * 0.01 + offset) * (width * 0.4); ctx.fillRect(centerX + twistX - width*0.1, y, width*0.2, 8); } ctx.restore(); }; const drawPillar = (p1: number, p2: number, p3: number, p4: number, alpha: number, offset: number) => { ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = createRedGrad(currentHeight); ctx.beginPath(); ctx.moveTo(p1 - flicker, h - currentHeight); ctx.lineTo(p2 + flicker, h - currentHeight); ctx.lineTo(p3 + flicker, h); ctx.lineTo(p4 - flicker, h); ctx.fill(); ctx.clip(); drawTwistingBlack(p1, p2, currentHeight, offset); ctx.restore(); }; drawPillar(-100, pillarWidthBase, 50, -200, 1.0, 0); drawPillar(w - pillarWidthBase, w + 100, w + 200, w - 50, 1.0, Math.PI); const innerAlpha = isEmpowered ? 0.9 : 0.5; drawPillar(w * 0.2, w * 0.4, w * 0.3, w * 0.1, innerAlpha, Math.PI * 0.5); drawPillar(w * 0.6, w * 0.8, w * 0.9, w * 0.7, innerAlpha, Math.PI * 1.5); } if (phase === 'spin') { ctx.save(); ctx.translate(cX, cY); const speedMultiplier = 1 + (spins / 40); const rotationAngle = (time / 1000 * 5 * Math.log(speedMultiplier + 1)) % (Math.PI * 2); const spinCycle1000 = spins % 1000; if (spins >= 1000 && spinCycle1000 < 120) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; for(let i=0; i<12; i++) { ctx.rotate(Math.PI / 6); const isRed = i % 2 === 0; ctx.strokeStyle = isRed ? '#ef4444' : '#000000'; ctx.lineWidth = 5 + Math.random() * 8; ctx.shadowBlur = 30; ctx.shadowColor = isRed ? '#b91c1c' : '#ffffff'; ctx.beginPath(); ctx.moveTo(0, 0); let lx = 0; let ly = 0; for(let j=0; j<15; j++) { lx += (Math.random() - 0.5) * 40; ly -= 50 + Math.random() * 50; ctx.lineTo(lx, ly); } ctx.stroke(); } ctx.fillStyle = `rgba(220, 38, 38, ${0.8 + Math.random() * 0.2})`; ctx.beginPath(); ctx.arc(0, 0, 100 + Math.random()*30, 0, Math.PI*2); ctx.fill(); ctx.restore(); } const burstCycle = spins % 200; if (spins > 0 && burstCycle < 25) { ctx.save(); const burstProgress = burstCycle / 25; const maxRadius = w * 0.8; const currentRadius = burstProgress * maxRadius; const alpha = 1 - burstProgress; ctx.beginPath(); ctx.arc(0, 0, currentRadius, 0, Math.PI*2); ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.5})`; ctx.lineWidth = 50 * alpha; ctx.stroke(); ctx.strokeStyle = `rgba(220, 38, 38, ${alpha})`; ctx.lineWidth = 10; ctx.stroke(); ctx.restore(); } ctx.rotate(rotationAngle); const forceCount = 12; const maxDist = 200 + spins * 0.5; for(let i=0; i<forceCount; i++) { ctx.save(); ctx.rotate((Math.PI * 2 / forceCount) * i); const gradBlade = ctx.createLinearGradient(0, 0, maxDist, 0); gradBlade.addColorStop(0, '#000000'); gradBlade.addColorStop(0.5, '#262626'); gradBlade.addColorStop(1, '#000000'); ctx.fillStyle = gradBlade; ctx.beginPath(); ctx.moveTo(20, -5); ctx.lineTo(maxDist, 0); ctx.lineTo(20, 5); ctx.fill(); ctx.shadowColor = '#ef4444'; ctx.shadowBlur = 15; ctx.strokeStyle = '#b91c1c'; ctx.lineWidth = 2; ctx.stroke(); ctx.fillStyle = 'rgba(255,255,255,0.4)'; ctx.beginPath(); ctx.ellipse(60, -2, 40, 1, 0, 0, Math.PI*2); ctx.fill(); ctx.restore(); } if (spins < 50) { ctx.fillStyle = '#450a0a'; ctx.fillRect(-10, -150, 20, 300); ctx.save(); ctx.scale(1.5, 1.5); PlayerRenderer.drawCharacterBody(ctx, game.character.avatarColor, true, game.character.id); ctx.shadowBlur = 10; ctx.shadowColor = 'red'; ctx.fillStyle = '#ff0000'; ctx.beginPath(); ctx.arc(-5, -57, 3, 0, Math.PI*2); ctx.fill(); ctx.beginPath(); ctx.arc(5, -57, 3, 0, Math.PI*2); ctx.fill(); ctx.restore(); } else { ctx.fillStyle = '#000000'; ctx.shadowColor = '#ffffff'; ctx.shadowBlur = 10; ctx.beginPath(); ctx.arc(0, 0, 60, 0, Math.PI*2); ctx.fill(); ctx.shadowBlur = 0; const rings = 8; for(let i=0; i<rings; i++) { ctx.beginPath(); const r = 80 + i * 20; ctx.arc(0, 0, r, 0, Math.PI*2); if (i % 2 === 0) { ctx.strokeStyle = 'rgba(0, 0, 0, 0.8)'; ctx.lineWidth = 25; ctx.stroke(); ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)'; ctx.lineWidth = 2; ctx.stroke(); } else { ctx.strokeStyle = `rgba(185, 28, 28, ${0.4 + Math.random()*0.4})`; ctx.lineWidth = 15; ctx.shadowColor = '#ef4444'; ctx.shadowBlur = 20; ctx.stroke(); ctx.shadowBlur = 0; } } } ctx.restore(); if (spins >= 2000) { const relativeSpins = spins - 2000; const spinCycle = relativeSpins % 150; if (spinCycle < 90) { ctx.save(); ctx.globalCompositeOperation = 'difference'; ctx.fillStyle = 'white'; ctx.fillRect(0, 0, w, h); ctx.restore(); } } ctx.textAlign = 'right'; ctx.font = 'bold italic 80px Bangers'; ctx.shadowColor = '#ef4444'; ctx.shadowBlur = 10; ctx.fillStyle = '#ffffff'; ctx.fillText(`${spins}`, w - 50, 150); const damagePercent = Math.floor(spins / 100) * 1.5; ctx.font = 'bold 30px Bangers'; ctx.fillStyle = '#b91c1c'; ctx.fillText(`DMG: ${damagePercent.toFixed(1)}% HP`, w - 50, 190); if (spins >= 400) { ctx.font = 'bold 20px Roboto'; ctx.fillStyle = '#fca5a5'; ctx.fillText("ĐÃ SẴN SÀNG ĐẬP!", w - 50, 220); } } else { const p = t / 0.5; ctx.translate(cX, cY); const shake = (Math.random()-0.5) * 60 * Math.max(0, 1.0 - t); ctx.translate(shake, shake); if (t < 0.2) { ctx.fillStyle = `rgba(255, 255, 255, ${1 - t/0.2})`; ctx.fillRect(-w, -h, w*2, h*2); } if (t < 2.5) { const explosionP = Math.min(1.0, t / 0.6); const decay = Math.max(0, 1.0 - (t - 1.5)); const colWidth = 300 + Math.sin(t * 30) * 50 + (t * 50); const gradCol = ctx.createLinearGradient(0, h, 0, -h); gradCol.addColorStop(0, '#ffffff'); gradCol.addColorStop(0.1, '#fef08a'); gradCol.addColorStop(0.3, '#ef4444'); gradCol.addColorStop(0.6, '#7f1d1d'); gradCol.addColorStop(0.9, '#000000'); gradCol.addColorStop(1, 'rgba(0,0,0,0)'); ctx.save(); ctx.globalAlpha = decay; ctx.globalCompositeOperation = 'lighter'; const startY = h/2 + 200; const targetY = -h * 1.5; const currentTop = startY + (targetY - startY) * explosionP; ctx.fillStyle = gradCol; ctx.beginPath(); ctx.moveTo(-colWidth/2, startY); ctx.lineTo(colWidth/2, startY); ctx.lineTo(colWidth * 0.8, currentTop); ctx.lineTo(-colWidth * 0.8, currentTop); ctx.fill(); ctx.fillStyle = '#fffbeb'; ctx.beginPath(); ctx.moveTo(-colWidth/4, startY); ctx.lineTo(colWidth/4, startY); ctx.lineTo(colWidth/6, currentTop + 200); ctx.lineTo(-colWidth/6, currentTop + 200); ctx.fill(); ctx.strokeStyle = `rgba(255, 200, 200, ${decay})`; ctx.lineWidth = 10; for(let i=0; i<5; i++) { const waveT = (t * 2 - i * 0.3); if (waveT > 0 && waveT < 1.5) { const yPos = h/2 - (h * waveT * 0.8); const xRad = colWidth * (1 + waveT); const yRad = 30 * (1 - waveT/1.5); ctx.beginPath(); ctx.ellipse(0, yPos, xRad, yRad, 0, 0, Math.PI*2); ctx.stroke(); } } ctx.restore(); } if (t > 0.3) { ctx.scale(1, 3.33); ctx.font = 'bold 100px Bangers'; ctx.fillStyle = '#000'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.textAlign = 'center'; ctx.globalAlpha = Math.min(1.0, (t - 0.3) * 2); ctx.shadowColor = '#ef4444'; ctx.shadowBlur = 30; ctx.strokeText("CÀN MÔN", 0, -50); ctx.fillText("CÀN MÔN", 0, -50); ctx.fillStyle = '#b91c1c'; ctx.fillText("ĐOẠN DIỆT!", 0, 50); ctx.globalAlpha = 1.0; } }

        // --- 10. THÁI CỰC QUYỀN (THAI CUC) - UPDATED 5 PHASE SEQUENCE ---
        } else if (skill.id === 'thai_cuc') {
            ctx.translate(cX, cY);
            
            // Text logic based on 5 phases (Total ~7.0s)
            let phaseText = "";
            let phase = 0;
            if (t < 1.5) { phaseText = "THÁI CỰC QUYỀN PHÁP"; phase = 1; }
            else if (t < 3.0) { phaseText = "THÁI CỰC SINH LƯỠNG NGHI"; phase = 2; }
            else if (t < 4.5) { phaseText = "LƯỠNG NGHI SINH TỨ TƯỢNG"; phase = 3; }
            else if (t < 5.8) { phaseText = "TỨ TƯỢNG SINH BÁT QUÁI"; phase = 4; }
            else { phaseText = "BÁT QUÁI ĐỊNH CÀN KHÔN"; phase = 5; }

            // Dynamic rotation speed (accelerating)
            const rotationSpeed = t * t * 0.2;
            
            // 1. Background (Dark Void)
            const bgGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, w);
            bgGrad.addColorStop(0, '#0f172a');
            bgGrad.addColorStop(1, '#000000');
            ctx.fillStyle = bgGrad;
            ctx.fillRect(-cX, -cY, w, h);

            // 2. Rotating BAGUA (Trigrams) Background - ALWAYS VISIBLE FROM START
            ctx.save();
            ctx.rotate(rotationSpeed * 0.2);
            ctx.globalAlpha = Math.min(1.0, t * 2); // Fade in quickly at start
            
            // Draw 8 Trigrams
            const trigrams = 8;
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)'; // More visible
            ctx.lineWidth = 4;
            
            for(let i=0; i<trigrams; i++) {
                ctx.save();
                ctx.rotate((Math.PI * 2 / trigrams) * i);
                ctx.translate(0, -280); 
                
                // Simple representation of trigram lines (3 rows)
                const isSolid = (r: number) => (i + r) % 2 === 0;
                
                for(let r=0; r<3; r++) {
                    const yOff = r * 15;
                    ctx.beginPath();
                    if (isSolid(r)) {
                            // Solid Line
                            ctx.moveTo(-40, yOff); ctx.lineTo(40, yOff);
                    } else {
                            // Broken Line
                            ctx.moveTo(-40, yOff); ctx.lineTo(-10, yOff);
                            ctx.moveTo(10, yOff); ctx.lineTo(40, yOff);
                    }
                    ctx.stroke();
                }
                ctx.restore();
            }
            
            // Ring
            ctx.beginPath();
            ctx.arc(0, 0, 240, 0, Math.PI*2);
            ctx.strokeStyle = 'rgba(255,255,255,0.2)';
            ctx.stroke();
            
            ctx.restore();

            // 3. Center Yin Yang (Spinning faster)
            ctx.save();
            ctx.rotate(-rotationSpeed); // Spin opposite to Bagua
            const scale = phase >= 5 ? 4.0 : 1.5 + Math.sin(t * 5) * 0.1;
            ctx.scale(scale, scale);
            PlayerRenderer.drawYinYang(ctx);
            ctx.restore();

            // 4. Character Actions
            if (phase < 5) {
                // Practice Movement
                ctx.save();
                ctx.scale(1.5, 1.5);
                const sway = Math.sin(t * 3);
                ctx.translate(sway * 10, 0); 
                PlayerRenderer.drawCharacterBody(ctx, game.character.avatarColor, true, game.character.id);
                
                // Trails/Afterimage
                if (phase >= 3) {
                     ctx.globalAlpha = 0.3;
                     ctx.translate(-20, 0);
                     PlayerRenderer.drawCharacterBody(ctx, '#fff', true, game.character.id);
                     ctx.translate(40, 0);
                     PlayerRenderer.drawCharacterBody(ctx, '#000', true, game.character.id);
                }
                ctx.restore();
            } else {
                // PHASE 5: SMASH ACTION
                ctx.save();
                ctx.scale(1.8, 1.8);
                // Action Pose: Holding Rod overhead
                PlayerRenderer.drawCharacterBody(ctx, game.character.avatarColor, true, game.character.id);
                
                // Draw Golden Rod Impact
                ctx.save();
                ctx.rotate(Math.PI/2); // Horizontal smash
                ctx.fillStyle = '#fef08a';
                ctx.shadowColor = 'gold';
                ctx.shadowBlur = 30;
                ctx.fillRect(-10, -100, 20, 200); // Glowing rod
                ctx.restore();
                
                ctx.restore();
                
                // GOLDEN LIGHT FLASH
                const flashAlpha = Math.max(0, 1 - (t - 5.8) * 1.5);
                ctx.fillStyle = `rgba(255, 255, 200, ${flashAlpha})`;
                ctx.globalCompositeOperation = 'lighter';
                ctx.fillRect(-cX, -cY, w, h);
                
                // Shockwaves
                ctx.strokeStyle = '#facc15';
                ctx.lineWidth = 10;
                ctx.beginPath(); ctx.arc(0, 0, (t - 5.8) * 1500, 0, Math.PI*2); ctx.stroke();
            }

            // 5. Swirling Qi / "Gí xung quanh" (Leaves/Energy)
            ctx.save();
            ctx.globalCompositeOperation = 'source-over';
            const particleCount = 20 + phase * 10;
            ctx.rotate(rotationSpeed * 0.5);
            for(let i=0; i<particleCount; i++) {
                const angle = (Math.PI * 2 / particleCount) * i;
                const radius = 150 + Math.sin(t * 10 + i) * 50 + (phase * 30);
                
                const px = Math.cos(angle) * radius;
                const py = Math.sin(angle) * radius;
                
                ctx.beginPath();
                if (i % 2 === 0) {
                     // White/Light Qi
                     ctx.fillStyle = 'rgba(255,255,255,0.6)';
                     ctx.ellipse(px, py, 10, 3, angle + Math.PI/2, 0, Math.PI*2);
                } else {
                     // Black/Dark Qi (or Green Leaves)
                     ctx.fillStyle = phase >= 4 ? 'rgba(0,0,0,0.6)' : '#166534'; 
                     ctx.ellipse(px, py, 8, 4, angle, 0, Math.PI*2);
                }
                ctx.fill();
            }
            ctx.restore();

            // 6. Text Overlay
            ctx.resetTransform();
            ctx.translate(cX, h * 0.85);
            ctx.textAlign = 'center';
            ctx.font = phase === 5 ? 'bold 60px Bangers' : 'bold 40px Bangers';
            
            ctx.shadowBlur = 10;
            ctx.shadowColor = phase === 5 ? '#ef4444' : '#fff';
            ctx.fillStyle = phase === 5 ? '#ef4444' : '#ffffff';
            
            ctx.fillText(phaseText, 0, 0);
            
            // Subtext for phases
            if (phase === 5) {
                 ctx.font = 'bold 30px Roboto';
                 ctx.fillStyle = '#fca5a5';
                 ctx.fillText("VẠN VẬT QUY HƯ!!", 0, 40);
            }
        }

        ctx.restore();
    }
}

function drawGoldenBell(ctx: CanvasRenderingContext2D, size: number, alpha: number) {
    // ... (Keep existing helper)
    ctx.save(); ctx.globalAlpha = alpha; ctx.shadowBlur = 40; ctx.shadowColor = '#facc15'; ctx.beginPath(); ctx.moveTo(-size/2, size/2); ctx.quadraticCurveTo(-size/2, -size/2, 0, -size); ctx.quadraticCurveTo(size/2, -size/2, size/2, size/2); ctx.closePath(); const grad = ctx.createLinearGradient(-size/2, 0, size/2, 0); grad.addColorStop(0, '#b45309'); grad.addColorStop(0.3, '#fcd34d'); grad.addColorStop(0.7, '#d97706'); grad.addColorStop(1, '#b45309'); ctx.fillStyle = grad; ctx.fill(); ctx.fillStyle = '#92400e'; ctx.fillRect(-size/2 - 10, size/2, size + 20, 20); ctx.strokeStyle = 'rgba(255,255,255,0.3)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-size/2.2, 0); ctx.lineTo(size/2.2, 0); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-size/2.5, -size/3); ctx.lineTo(size/2.5, -size/3); ctx.stroke(); ctx.restore();
}
