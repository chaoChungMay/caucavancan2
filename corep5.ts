
import { Rarity } from '../types';
import type { GameCore } from './core';
import { PlayerRenderer } from './corep3';
import { FishRenderer } from './corep4';

export class EnvironmentRenderer {
    
    static drawSky(ctx: CanvasRenderingContext2D, w: number, h: number, island: any) {
        const skyColors = island.skyColors || ['#0ea5e9', '#38bdf8', '#bae6fd'];
        const gradSky = ctx.createLinearGradient(0, 0, 0, h * 0.7);
        gradSky.addColorStop(0, skyColors[0]); 
        gradSky.addColorStop(0.4, skyColors[1]); 
        gradSky.addColorStop(1, skyColors[2]); 
        ctx.fillStyle = gradSky;
        ctx.fillRect(0, 0, w, h);

        // --- SUN / MOON GLOW ---
        const isNight = island.id === 'island_3';
        const sunX = w * 0.2;
        const sunY = h * 0.15;
        const sunColor = isNight ? 'rgba(200, 220, 255, 0.2)' : 'rgba(255, 253, 208, 0.3)';
        const coreColor = isNight ? '#e2e8f0' : '#fef08a';

        // Outer Glow
        const gradGlow = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 150);
        gradGlow.addColorStop(0, sunColor);
        gradGlow.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = gradGlow;
        ctx.beginPath(); ctx.arc(sunX, sunY, 150, 0, Math.PI*2); ctx.fill();

        // Core
        ctx.fillStyle = coreColor;
        ctx.shadowColor = coreColor;
        ctx.shadowBlur = 20;
        ctx.beginPath(); ctx.arc(sunX, sunY, isNight ? 25 : 40, 0, Math.PI*2); ctx.fill();
        ctx.shadowBlur = 0;

        // --- CLOUDS ---
        this.drawClouds(ctx, w, h, isNight);
    }

    private static drawClouds(ctx: CanvasRenderingContext2D, w: number, h: number, isNight: boolean) {
        const time = Date.now() / 20000;
        ctx.fillStyle = isNight ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.3)';
        
        const drawCloudShape = (x: number, y: number, scale: number) => {
            ctx.save();
            ctx.translate(x, y);
            ctx.scale(scale, scale);
            ctx.beginPath();
            ctx.arc(0, 0, 30, 0, Math.PI*2);
            ctx.arc(25, -10, 35, 0, Math.PI*2);
            ctx.arc(50, 0, 30, 0, Math.PI*2);
            ctx.fill();
            ctx.restore();
        };

        // Render 3 distinct cloud layers moving at different speeds
        for(let i=0; i<5; i++) {
             const x = ((w * (0.2 + i * 0.3)) + time * (20 + i * 10)) % (w + 200) - 100;
             const y = h * (0.05 + i * 0.05);
             drawCloudShape(x, y, 1 + i * 0.2);
        }
    }

    static drawMountains(ctx: CanvasRenderingContext2D, w: number, h: number, islandId: string) {
        // Theme Config
        let theme = {
            hillFront: '#15803d', hillBack: '#334155', trees: '#064e3b', outline: '#4ade80'
        };

        if (islandId === 'island_new') {
            theme = { hillFront: '#65a30d', hillBack: '#365314', trees: '#1a2e05', outline: '#a3e635' };
        } else if (islandId === 'island_2') {
            theme = { hillFront: '#475569', hillBack: '#1e293b', trees: '#0f172a', outline: '#94a3b8' };
        } else if (islandId === 'island_3') {
            theme = { hillFront: '#312e81', hillBack: '#020617', trees: '#000000', outline: '#6366f1' };
        }

        const mountainBase = h * 0.35;
        // Atmospheric Fog Gradient for Back Layer
        const backGrad = ctx.createLinearGradient(0, 0, 0, mountainBase);
        backGrad.addColorStop(0, theme.hillBack); // Top (fade to sky color effectively if matched)
        backGrad.addColorStop(1, theme.hillBack);

        // Layer 1 (Back)
        this.drawMountainLayer(ctx, w, h, mountainBase, theme.hillBack, 1.5, false, theme.trees, theme.outline);
        
        // Mist between layers
        ctx.fillStyle = 'rgba(255,255,255,0.05)';
        ctx.fillRect(0, mountainBase - 100, w, 100);

        // Layer 2 (Front)
        this.drawMountainLayer(ctx, w, h, mountainBase, theme.hillFront, 1.2, true, theme.trees, theme.outline);
    }

    private static drawMountainLayer(ctx: CanvasRenderingContext2D, w: number, h: number, baseY: number, color: string, heightScale: number, drawTrees: boolean, treeColor: string, outlineColor: string) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(0, baseY);
        
        const peaks = [0.0, 0.2, 0.4, 0.6, 0.8, 1.0];
        const heights = [0.4, 0.7, 0.5, 0.8, 0.6, 0.4]; 
        
        const segments: any[] = [];

        peaks.forEach((p, i) => {
            const x = w * p;
            const hVal = heights[i] * 200 * heightScale;
            if (i === 0) {
                ctx.lineTo(x, baseY - hVal);
            } else {
                const prevX = w * peaks[i-1];
                const prevH = heights[i-1] * 200 * heightScale;
                const p0 = {x: prevX, y: baseY - prevH};
                const p2 = {x: x, y: baseY - hVal};
                const cpX = (prevX + x) / 2;
                const cpY = baseY - Math.max(prevH, hVal) - 50; 
                const p1 = {x: cpX, y: cpY};
                ctx.quadraticCurveTo(cpX, cpY, x, baseY - hVal);
                segments.push({p0, p1, p2});
            }
        });
        
        ctx.lineTo(w, h); 
        ctx.lineTo(0, h);
        ctx.fill();
        
        // Rim Light (Highlight on top edge)
        ctx.strokeStyle = 'rgba(255,255,255,0.1)'; 
        ctx.lineWidth = 2;
        ctx.beginPath();
        peaks.forEach((p, i) => {
            const x = w * p;
            const hVal = heights[i] * 200 * heightScale;
            if (i === 0) {
                ctx.moveTo(x, baseY - hVal);
            } else {
                const prevX = w * peaks[i-1];
                const prevH = heights[i-1] * 200 * heightScale;
                const cpX = (prevX + x) / 2;
                const cpY = baseY - Math.max(prevH, hVal) - 50;
                ctx.quadraticCurveTo(cpX, cpY, x, baseY - hVal);
            }
        });
        ctx.stroke();

        if (drawTrees) {
            ctx.fillStyle = treeColor;
            segments.forEach(seg => {
                const treeCount = 4 + Math.floor(Math.random() * 3);
                for(let k=0; k<treeCount; k++) {
                    const t = (k + 0.2 + Math.random() * 0.6) / treeCount;
                    const invT = 1 - t;
                    const tx = invT*invT*seg.p0.x + 2*invT*t*seg.p1.x + t*t*seg.p2.x;
                    const ty = invT*invT*seg.p0.y + 2*invT*t*seg.p1.y + t*t*seg.p2.y;
                    const scale = 0.8 + Math.random() * 0.6;
                    const treeW = 15 * scale;
                    const treeH = 40 * scale;
                    ctx.beginPath();
                    ctx.moveTo(tx, ty);
                    ctx.lineTo(tx - treeW/2, ty + treeH);
                    ctx.lineTo(tx + treeW/2, ty + treeH);
                    ctx.fill();
                }
            });
        }
    }

    static drawWater(ctx: CanvasRenderingContext2D, game: GameCore, w: number, h: number, waterTime: number) {
        const horizonY = h * 0.3;
        const skyColors = game.island.skyColors || ['#0ea5e9', '#38bdf8', '#bae6fd'];

        // Config based on map
        let waterParams = {
            horizonColor: skyColors[2],
            deepColor: '#1e3a8a',
            surfaceColor: '#38bdf8',
            foamColor: 'rgba(255, 255, 255, 0.4)',
            waveHeight: 1.0,
            roughness: 1.0,
            specular: true
        };

        if (game.island.id === 'island_new') {
            waterParams.deepColor = '#0891b2'; waterParams.surfaceColor = '#22d3ee';
            waterParams.waveHeight = 0.6; waterParams.foamColor = 'rgba(207, 250, 254, 0.3)';
        } else if (game.island.id === 'island_2') {
            waterParams.deepColor = '#1e293b'; waterParams.surfaceColor = '#475569';
            waterParams.waveHeight = 1.8; waterParams.roughness = 2.0; waterParams.foamColor = 'rgba(241, 245, 249, 0.6)';
        } else if (game.island.id === 'island_3') {
            waterParams.deepColor = '#020617'; waterParams.surfaceColor = '#172554';
            waterParams.waveHeight = 1.5; waterParams.foamColor = 'rgba(167, 139, 250, 0.15)';
            waterParams.specular = false;
        }

        // Base Water Gradient
        const gradWater = ctx.createLinearGradient(0, horizonY, 0, h);
        gradWater.addColorStop(0, waterParams.horizonColor);
        gradWater.addColorStop(0.3, waterParams.deepColor);
        gradWater.addColorStop(1, '#020617');
        
        ctx.fillStyle = gradWater;
        ctx.beginPath();
        ctx.moveTo(0, horizonY);
        for(let y = horizonY; y <= h; y += 20) {
            ctx.lineTo(game.getShoreX(y), y);
        }
        ctx.lineTo(0, h);
        ctx.fill();

        // Surface Waves
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(0, horizonY);
        for(let y = horizonY; y <= h; y += 10) {
            ctx.lineTo(game.getShoreX(y), y);
        }
        ctx.lineTo(0, h);
        ctx.clip();

        const waterHeightPx = h - horizonY;
        let y = horizonY;
        let rowIdx = 0;
        const sunX = w * 0.25; 

        while (y < h) {
            const p = (y - horizonY) / waterHeightPx;
            const rowHeight = 2 + Math.pow(p, 1.5) * 25; 
            y += rowHeight;
            rowIdx++;
            if (y > h) break;

            const scale = 0.5 + p * 2.0; 
            const opacity = Math.min(1, 0.1 + p * 0.9);
            const xStep = (15 + (1-p)*10) * scale;
            const shoreX = game.getShoreX(y);
            const rowShift = Math.sin(rowIdx * 0.5 + waterTime) * 20 * scale;

            for (let x = -100; x < shoreX + 50; x += xStep) {
                const xx = x + rowShift;
                const waveVal = Math.sin((xx * 0.01) + waterTime) + 
                              Math.sin((xx * 0.02) + (rowIdx * 0.2) - waterTime * 0.5) * 0.8 +
                              Math.sin((xx * 0.05) + waterTime * 1.5) * 0.3;
                
                if (waveVal > 0) {
                    const waveWidth = xStep * 1.5;
                    const waveH = rowHeight * 0.6 * waterParams.waveHeight * waveVal;
                    
                    // Shadow
                    ctx.fillStyle = 'rgba(0,0,0,0.2)';
                    ctx.beginPath(); ctx.ellipse(xx, y + waveH * 0.2, waveWidth, waveH, 0, 0, Math.PI * 2); ctx.fill();

                    // Body
                    ctx.fillStyle = waterParams.surfaceColor;
                    ctx.globalAlpha = opacity * 0.6;
                    ctx.beginPath(); ctx.ellipse(xx, y, waveWidth, waveH, 0, 0, Math.PI * 2); ctx.fill();

                    // Specular
                    if (waterParams.specular) {
                        const distToSun = Math.abs(xx - sunX);
                        const reflectionIntensity = Math.max(0, 1 - distToSun / (w * 0.4));
                        if (reflectionIntensity > 0) {
                            ctx.fillStyle = 'white';
                            ctx.globalAlpha = opacity * reflectionIntensity * 0.4 * waveVal;
                            ctx.beginPath(); ctx.ellipse(xx, y - waveH*0.3, waveWidth * 0.5, waveH * 0.3, 0, 0, Math.PI * 2); ctx.fill();
                        }
                    }

                    // Foam
                    const foamThreshold = 1.2 / waterParams.roughness;
                    if (waveVal > foamThreshold) {
                        ctx.fillStyle = waterParams.foamColor;
                        ctx.globalAlpha = opacity * (waveVal - foamThreshold);
                        ctx.beginPath(); ctx.ellipse(xx, y - waveH*0.4, waveWidth * 0.7, waveH * 0.2, 0, 0, Math.PI * 2); ctx.fill();
                    }
                }
            }
        }
        
        // Sparkles
        const sparkleCount = 15;
        ctx.globalAlpha = 0.7;
        ctx.fillStyle = 'white';
        const t = Date.now() / 300;
        for(let s=0; s<sparkleCount; s++) {
            const rx = (Math.sin(s * 12.9898 + t) * 0.5 + 0.5) * (w * 0.8);
            const ry = horizonY + (Math.cos(s * 78.233 + t*0.5) * 0.5 + 0.5) * waterHeightPx;
            if (rx < game.getShoreX(ry)) {
                if (Math.sin(t * 5 + s) > 0.8) {
                    ctx.shadowBlur = 4; ctx.shadowColor = 'white';
                    ctx.beginPath(); ctx.arc(rx, ry, 1 + Math.random() * 2, 0, Math.PI * 2); ctx.fill();
                    ctx.shadowBlur = 0;
                }
            }
        }
        ctx.restore();
    }

    static drawLand(ctx: CanvasRenderingContext2D, game: GameCore, w: number, h: number) {
        // Land Gradient
        const gradLand = ctx.createLinearGradient(w * 0.6, 0, w, 0);
        gradLand.addColorStop(0, '#fcd34d'); // Sand
        gradLand.addColorStop(0.3, '#bef264'); // Light grass
        gradLand.addColorStop(1, '#15803d');   // Dark grass
        
        ctx.fillStyle = gradLand;
        ctx.beginPath();
        ctx.moveTo(w, h * 0.3);
        ctx.lineTo(w, h);
        for(let y = h; y >= h * 0.3; y -= 20) {
            ctx.lineTo(game.getShoreX(y), y);
        }
        ctx.closePath();
        ctx.fill();

        // --- DRAW CAUGHT FISH ON SHORE (NEW) ---
        if (game.caughtFishStack && game.caughtFishStack.length > 0) {
            game.caughtFishStack.forEach(item => {
                ctx.save();
                ctx.translate(item.x, item.y);
                ctx.rotate(item.rotation);
                
                // Draw Fish Dead
                FishRenderer.drawFish(ctx, item.fish, 0, 0, {x:0, y:0}, 0, 100, w, null, 0.4); // Scale down

                ctx.restore();
            });
        }
        
        // --- ANIMATED GRASS ---
        const time = Date.now() / 500;
        ctx.fillStyle = '#166534'; // Dark green grass color
        
        // Only draw grass on the right side where land exists
        for(let y = h * 0.35; y < h; y += 30) {
            const shoreX = game.getShoreX(y);
            const startX = shoreX + 20;
            const endX = w - 10;
            
            // Randomly scatter grass tufts, but stable via pseudo-random based on coords
            for(let x = startX; x < endX; x += 40) {
                // Pseudo-random check
                if (Math.sin(x * y) > 0.3) {
                    const sway = Math.sin(time + x * 0.01 + y * 0.01) * 3;
                    const grassH = 8 + Math.abs(Math.sin(x)) * 5;
                    
                    ctx.beginPath();
                    ctx.moveTo(x, y);
                    ctx.quadraticCurveTo(x + sway, y - grassH/2, x + sway*1.5, y - grassH);
                    ctx.lineTo(x + 5 + sway, y);
                    ctx.fill();
                }
            }
        }

        // Shoreline
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 4;
        ctx.beginPath();
        for(let y = h * 0.3; y <= h; y += 20) {
           const shoreX = game.getShoreX(y);
           if (y === h * 0.3) ctx.moveTo(shoreX, y);
           else ctx.lineTo(shoreX, y);
        }
        ctx.stroke();
        
        // Horizon
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(0, h * 0.3); ctx.lineTo(w, h * 0.3); ctx.stroke();
    }

    static drawEnvironmentEffects(ctx: CanvasRenderingContext2D, game: GameCore, w: number, h: number) {
        if (game.island.id === 'island_3' || game.currentFish?.rarity === Rarity.GOD || game.currentFish?.name === 'Hắc Ngư Biến Dị') {
            const time = Date.now();
            const cycle = game.island.id === 'island_3' ? 1200 : 3000; 
            const phase = time % cycle;
            
            if (phase < 300) {
                const seed = Math.floor(time / cycle);
                const rnd = (n: number) => (Math.sin(seed * 1234.56 + n) + 1) / 2;
                const flashAlpha = 1 - (phase / 300);
                
                ctx.fillStyle = `rgba(230, 210, 255, ${0.4 * flashAlpha})`; 
                ctx.fillRect(0, 0, w, h);
                
                ctx.save();
                ctx.lineCap = 'round';
                ctx.lineJoin = 'round';

                const startX = rnd(1) * w;
                const startY = -50; 
                const targetX = w * 0.1 + rnd(2) * (w * 0.8);
                const targetY = h * 0.4 + rnd(3) * (h * 0.5);

                const createBoltPath = () => {
                    ctx.beginPath();
                    ctx.moveTo(startX, startY);
                    const steps = 15;
                    const dx = (targetX - startX) / steps;
                    const dy = (targetY - startY) / steps;
                    for(let i=1; i<=steps; i++) {
                        const jitter = 40 + rnd(i * 10) * 40;
                        const jx = (rnd(i * 20) - 0.5) * jitter;
                        const jy = (rnd(i * 30) - 0.5) * jitter;
                        ctx.lineTo(startX + dx * i + jx, startY + dy * i + jy);
                    }
                };
                
                ctx.shadowBlur = 40; ctx.shadowColor = '#d946ef'; ctx.lineWidth = 8 + rnd(99) * 4;
                ctx.strokeStyle = `rgba(217, 70, 239, ${flashAlpha})`;
                createBoltPath(); ctx.stroke();

                ctx.shadowBlur = 10; ctx.shadowColor = '#fff'; ctx.lineWidth = 3;
                ctx.strokeStyle = `rgba(255, 255, 255, ${flashAlpha})`;
                createBoltPath(); ctx.stroke();
                ctx.restore();
            }
        }
    }
}
