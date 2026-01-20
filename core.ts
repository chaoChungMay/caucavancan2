
import { Character, Rod, FishType, Rarity, Island, VFX, Skill, InventoryItem } from '../types';
import { FISH_TYPES, FISH_MONSTERS } from './data/fish';
import { GameRenderer } from './corep2';
import { FishMechanics } from './corep7';

interface Point { x: number; y: number; }

export type InternalState = 'ROAMING' | 'CASTING' | 'FISHING' | 'CINEMATIC';

export class GameCore {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  renderer: GameRenderer;
  
  // Game State
  character: Character;
  rod: Rod;
  island: Island;
  internalState: InternalState = 'ROAMING';
  
  // Physics State
  playerPos: Point = { x: 100, y: 100 }; 
  playerVel: Point = { x: 0, y: 0 };
  facingRight: boolean = false; 
  
  rodBase: Point = { x: 0, y: 0 };
  rodTipPos: Point = { x: 0, y: 0 };
  fishPos: Point = { x: 0, y: 0 };
  fishVelocity: Point = { x: 0, y: 0 };
  
  // NPC State
  npcPos: Point = { x: 150, y: 150 }; 
  isNearNPC: boolean = false;
  isNearWater: boolean = false;

  // Gameplay State
  tension: number = 0; 
  lineLength: number = 300;
  maxLineLength: number = 800;
  fishStamina: number = 100;
  maxFishStamina: number = 100;
  currentFish: FishType | null = null;
  score: number = 0;
  combo: number = 0; 

  // New Mechanics
  playerEnergy: number = 5000;
  maxPlayerEnergy: number = 5000;
  activeSkillDuration: number = 0; 
  
  // Current active skill tracking for damage multipliers
  lastUsedSkill: Skill | null = null;

  // Caught Fish Visuals (Pile on shore)
  caughtFishStack: { x: number, y: number, rotation: number, fish: FishType }[] = [];
  
  // Cinematic State
  cinematicSkill: Skill | null = null;
  cinematicTimer: number = 0;
  cinematicDuration: number = 0;
  
  // Gan Mon (Thục Đạo Sơn) State
  ganMonSpins: number = 0;
  ganMonPhase: 'spin' | 'smash' = 'spin';
  
  // Fish AI State
  fishCycleTimer: number = 0;
  isFishTired: boolean = false; 
  fishCycleCount: number = 0;
  isJumping: boolean = false; 
  fishAttackTimer: number = 0;
  
  // Shore Attack State
  shoreAttackTimer: number = 0;
  isShoreAttacking: boolean = false;

  // FISH SKILL AI & BOSS MECHANICS
  fishSkillCooldown: number = 0;
  activeFishSkill: { type: string, duration: number } | null = null;
  bossBiteCount: number = 0;      // Tracks number of attacks (jumps/shore bites)
  lastSkillBiteCount: number = 0; // Tracks when the last skill was triggered

  // Animation State
  playerAnimState: 'idle' | 'walk' | 'cast' | 'reel' | 'pump' | 'skill' | 'hold' = 'idle';
  playerAnimTimer: number = 0;
  walkFrame: number = 0;
  
  // Post Skill State
  postSkillTimer: number = 0; 
  
  // Inputs
  input = { up: false, down: false, left: false, right: false };
  isReeling: boolean = false;
  isEasing: boolean = false; 
  rodAngle: number = -0.5;
  
  // Modifiers
  modifiers = {
    tensionLocked: false,
    stunned: false,
    unbreakable: false, 
    slowed: false, 
    vortexActive: false,
    poisoned: false, 
    softTension: false, // New: Reduces tension gain by 20%
  };
  
  // Special Skill States
  lightningChannelTimer: number = 0;

  // Visuals
  screenShake: number = 0;
  
  // Callbacks
  onLineBreak: () => void;
  onCatch: (fish: FishType, weight: number, dropItem?: string) => void; 
  onStatsUpdate: (stats: any) => void;
  onReadyToCast: () => void;
  onOpenQuest: () => void; 
  onStateChange: (state: InternalState) => void; // New Callback

  constructor(
    canvas: HTMLCanvasElement, 
    character: Character, 
    rod: Rod, 
    island: Island, 
    level: number,
    onCatch: any, 
    onLineBreak: any, 
    onStatsUpdate: any, 
    onReadyToCast: any,
    onOpenQuest: any,
    onStateChange: any // New Callback
  ) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
    this.renderer = new GameRenderer(canvas);
    this.character = character;
    this.rod = rod;
    this.island = island;
    
    // Calculate Max Energy based on Level
    this.maxPlayerEnergy = 5000 + (level - 1) * 150;
    this.playerEnergy = this.maxPlayerEnergy;

    this.onCatch = onCatch;
    this.onLineBreak = onLineBreak;
    this.onStatsUpdate = onStatsUpdate;
    this.onReadyToCast = onReadyToCast;
    this.onOpenQuest = onOpenQuest;
    this.onStateChange = onStateChange;
    
    // Init Position
    const h = this.canvas.height;
    const w = this.canvas.width;
    
    this.playerPos = { x: w * 0.85, y: h * 0.6 };
    this.npcPos = { x: w * 0.88, y: h * 0.4 }; 
    this.facingRight = false; 
  }

  resize(width: number, height: number) {
      const oldW = this.canvas.width;
      const oldH = this.canvas.height;

      this.canvas.width = width;
      this.canvas.height = height;

      if (oldW > 0 && oldH > 0) {
          const scaleX = width / oldW;
          const scaleY = height / oldH;

          this.playerPos.x *= scaleX;
          this.playerPos.y *= scaleY;
          
          this.npcPos.x *= scaleX;
          this.npcPos.y *= scaleY;

          this.rodBase.x *= scaleX;
          this.rodBase.y *= scaleY;
          
          this.rodTipPos.x *= scaleX;
          this.rodTipPos.y *= scaleY;
          
          this.caughtFishStack.forEach(f => {
              f.x *= scaleX;
              f.y *= scaleY;
          });

          if (this.currentFish) {
              this.fishPos.x *= scaleX;
              this.fishPos.y *= scaleY;
          }
      } else {
          this.playerPos = { x: width * 0.85, y: height * 0.6 };
          this.npcPos = { x: width * 0.88, y: height * 0.4 };
      }
      
      this.renderer.canvas = this.canvas;
  }

  getShoreX(y: number) {
      const w = this.canvas.width;
      const h = this.canvas.height;
      const baseLine = w * 0.7;
      const curve = Math.sin(y / h * 3) * 40; 
      const slant = (y / h) * -40;
      return baseLine + curve + slant;
  }

  setInput(key: 'up' | 'down' | 'left' | 'right', active: boolean) {
      this.input[key] = active;
  }

  interact() {
      if (this.internalState === 'ROAMING') {
          if (this.isNearNPC) {
              this.onOpenQuest();
          } else if (this.isNearWater) {
              this.startFishingMode();
          }
      }
  }

  changeState(newState: InternalState) {
      this.internalState = newState;
      if (this.onStateChange) this.onStateChange(newState);
  }

  startFishingMode() {
      this.changeState('FISHING');
      this.rodBase = { ...this.playerPos }; 
      this.rodBase.x += this.facingRight ? 20 : -20;
      this.rodBase.y -= 45;
      this.resetLine();
      this.onReadyToCast(); 
  }

  cancelFishing() {
      if (this.internalState === 'FISHING' && !this.currentFish) {
          this.changeState('ROAMING');
      }
  }

  castLine() {
    if (this.internalState === 'ROAMING') return;
    this.resetLine();
    this.spawnFish();
    this.playerEnergy = this.maxPlayerEnergy; 
  }

  resetLine() {
    const direction = this.facingRight ? 1 : -1;
    this.rodTipPos = { x: this.rodBase.x + (150 * direction), y: this.rodBase.y - 100 };
    this.lineLength = 300;
    this.tension = 0;
    this.modifiers = { 
        tensionLocked: false, stunned: false, unbreakable: false, 
        slowed: false, vortexActive: false, poisoned: false, softTension: false 
    };
    this.lightningChannelTimer = 0;
    this.activeFishSkill = null;
    this.postSkillTimer = 0;
    this.activeSkillDuration = 0;
    this.lastUsedSkill = null;
    
    this.shoreAttackTimer = 0;
    this.isShoreAttacking = false;
    this.bossBiteCount = 0;
    this.lastSkillBiteCount = 0;

    this.triggerCastAnim();
  }
  
  triggerCastAnim() {
    this.playerAnimState = 'cast';
    this.playerAnimTimer = 30;
  }
  
  triggerSkillAnim() {
    this.playerAnimState = 'skill';
    this.playerAnimTimer = 60;
  }

  spawnFish() {
    let pool: FishType[] = [];
    
    // SPAWN LOGIC
    if (this.island.id === 'island_leviathan') {
        const leviathan = FISH_MONSTERS.find(f => f.name === 'LEVIATHAN');
        if (Math.random() < 0.2 && leviathan) {
             pool = [leviathan];
        } else {
             pool = FISH_MONSTERS.filter(f => f.rarity === Rarity.GOD || f.rarity === Rarity.MYTHICAL);
        }
    } else if (this.island.id === 'island_3') {
        pool = FISH_MONSTERS.filter(f => f.name !== 'LEVIATHAN');
    } else {
        const rand = Math.random() * 100;
        let targetRarity = Rarity.COMMON;
        if (rand > 99) targetRarity = Rarity.GOD;
        else if (rand > 95) targetRarity = Rarity.MYTHICAL;
        else if (rand > 85) targetRarity = Rarity.LEGENDARY;
        else if (rand > 70) targetRarity = Rarity.EPIC;
        else if (rand > 40) targetRarity = Rarity.RARE;
        else targetRarity = Rarity.COMMON;

        pool = FISH_TYPES.filter(f => f.rarity === targetRarity);
        if (pool.length === 0) pool = FISH_TYPES.filter(f => f.rarity === Rarity.COMMON);
    }

    if (pool.length === 0) pool = FISH_TYPES.filter(f => f.rarity === Rarity.COMMON);

    const template = pool[Math.floor(Math.random() * pool.length)];
    this.currentFish = { ...template };
    this.maxFishStamina = template.stamina * this.island.difficulty;
    this.fishStamina = this.maxFishStamina;
    
    this.fishCycleTimer = 0;
    this.isFishTired = false;
    this.fishCycleCount = 0;
    this.isJumping = false;
    this.fishAttackTimer = 0;
    
    this.shoreAttackTimer = 0;
    this.isShoreAttacking = false;
    
    this.fishSkillCooldown = 5 + Math.random() * 5; 
    this.activeFishSkill = null;
    this.bossBiteCount = 0;
    this.lastSkillBiteCount = 0;

    const w = this.canvas.width;
    const h = this.canvas.height;
    const shoreX = this.getShoreX(h/2);
    this.fishPos = { 
      x: (shoreX - 100) * Math.random(), 
      y: h * 0.35 + Math.random() * (h * 0.6) 
    };
    this.fishVelocity = { x: 0, y: 0 };
    this.lineLength = 400; 
    this.tension = 0;
  }

  setReel(active: boolean) { this.isReeling = active; }
  setEase(active: boolean) { this.isEasing = active; }
  setAngle(delta: number) { this.rodAngle = Math.max(-1.5, Math.min(0, this.rodAngle + delta)); }
  
  pump() {
    if (this.internalState !== 'FISHING') return;
    if (this.modifiers.stunned || !this.currentFish) return;
    
    this.playerAnimState = 'pump';
    this.playerAnimTimer = 20;

    const pullPower = 35 * this.character.strengthBonus;
    if (this.fishStamina > 0) {
      const dx = this.rodBase.x - this.fishPos.x;
      const dy = this.rodBase.y - this.fishPos.y;
      const dist = Math.sqrt(dx*dx + dy*dy);
      
      this.fishPos.x += (dx/dist) * pullPower * 0.4;
      this.fishPos.y += (dy/dist) * pullPower * 0.4;

      this.tension = Math.min(100, this.tension + 15);
      
      let staminaDmg = 5 * this.character.strengthBonus;
      if (this.activeFishSkill?.type === 'shield') {
          staminaDmg = 0;
          this.renderer.addVfxText(this.fishPos.x, this.fishPos.y, 'BLOCKED!');
      }

      this.fishStamina -= staminaDmg;
      this.checkBreak();
    }
  }
  
  addVfx(type: VFX['type'], x: number, y: number, targetX?: number, targetY?: number, text?: string) {
      if (type === 'text_popup') {
          this.renderer.addVfxText(x, y, text || '!');
      } else {
          this.renderer.addVfx(type, x, y, targetX, targetY);
      }
  }

  startJumpAttack() {
      if (this.isJumping) return;
      this.isJumping = true;
      const dx = this.rodBase.x - this.fishPos.x;
      this.fishVelocity.y = -15; 
      this.fishVelocity.x = dx / 60;
      this.addVfx('impact', this.fishPos.x, this.fishPos.y); 
  }

  endJumpAttack() {
      this.isJumping = false;
      this.addVfx('impact', this.fishPos.x, this.fishPos.y); 
      this.addVfx('bite', this.rodBase.x, this.rodBase.y - 50); 
      this.screenShake = 20;
      this.playerEnergy = Math.max(0, this.playerEnergy - 1000); 
      this.addVfx('text_popup', this.rodBase.x, this.rodBase.y - 100, 0, 0, "CẮN! -1000 NL");
      
      // BOSS LOGIC: Increment Bite Count
      if (this.currentFish && (this.currentFish.bossPhase || this.currentFish.rarity === Rarity.GOD || this.currentFish.rarity === Rarity.MYTHICAL)) {
          this.bossBiteCount++;
      }
  }

  updateLevel(level: number) {
      const oldMax = this.maxPlayerEnergy;
      this.maxPlayerEnergy = 5000 + (level - 1) * 150;
      if (this.maxPlayerEnergy > oldMax) {
          this.playerEnergy += (this.maxPlayerEnergy - oldMax);
          this.addVfx('text_popup', this.playerPos.x, this.playerPos.y - 120, undefined, undefined, "LEVEL UP!");
          this.addVfx('text_popup', this.playerPos.x, this.playerPos.y - 150, undefined, undefined, `MAX NL: ${this.maxPlayerEnergy}`);
      }
  }

  update(dt: number) {
      if (this.activeSkillDuration > 0) {
          this.activeSkillDuration -= dt;
      }

      if (this.internalState === 'ROAMING') {
          this.updateRoaming(dt);
      } else if (this.internalState === 'CINEMATIC') {
          this.updateCinematic(dt);
          this.onStatsUpdate({
              tension: this.tension,
              stamina: this.fishStamina,
              maxStamina: this.maxFishStamina,
              combo: this.combo,
              energy: this.playerEnergy,
              maxEnergy: this.maxPlayerEnergy,
              isSkillLocked: this.activeSkillDuration > 0
          });
      } else {
          this.updateFishing(dt);
      }
      this.renderer.updateVfx();
  }

  updateCinematic(dt: number) {
      if (this.cinematicSkill?.id === 'gan_mon') {
          if (this.ganMonPhase === 'spin') {
              this.ganMonSpins += 1; 
              this.fish.takeDamage(1);
              this.cinematicTimer = 0; 
              return;
          } else {
              this.cinematicTimer += dt;
              if (this.cinematicTimer >= 3.0) { 
                  this.finishCinematic();
              }
              return;
          }
      }
      
      // Special Handling for Thai Cuc: 7 Seconds total
      if (this.cinematicSkill?.id === 'thai_cuc') {
          this.cinematicDuration = 7.0; // Extended for 5-phase animation
          this.cinematicTimer += dt;
          
          if (this.cinematicTimer > 5.8 && this.cinematicTimer < 5.9) {
              // Trigger final damage exactly at smash
              this.fish.takeDamage(this.maxFishStamina * 0.205); // 20.5% Max HP
              this.shakeScreen(40);
              this.addVfx('impact', this.fishPos.x, this.fishPos.y);
              this.addVfx('ground_crack', this.canvas.width/2, this.canvas.height/2 + 100);
              this.renderer.addVfxText(this.fishPos.x, this.fishPos.y - 100, `-${Math.round(this.maxFishStamina * 0.205)} HP`);
              
              // Apply buff
              this.modifiers.softTension = true;
              // Reset later
              setTimeout(() => { this.modifiers.softTension = false; }, 10000); // Lasts 10s
          }
      } else {
          // Default timer logic
          this.cinematicTimer += dt;
      }

      if (this.cinematicTimer >= this.cinematicDuration) {
          this.finishCinematic();
      }
  }
  
  finishCinematic() {
      this.changeState('FISHING');
      if (this.cinematicSkill) {
         if (this.cinematicSkill.id !== 'gan_mon' && this.cinematicSkill.id !== 'thai_cuc') {
             this.cinematicSkill.effect(this);
         } else {
             // For Gan Mon and Thai Cuc, effect is during or after cinematic
             this.postSkillTimer = 1.0; 
         }
      }
      this.cinematicSkill = null;
  }
  
  triggerGanMonSmash() {
      if (this.internalState === 'CINEMATIC' && this.cinematicSkill?.id === 'gan_mon' && this.ganMonSpins >= 400) {
          this.ganMonPhase = 'smash';
          this.cinematicTimer = 0;
          
          // FIXED: Set active skill duration to the animation time so it unlocks after
          this.activeSkillDuration = 3.0; 
          
          const damagePercent = Math.floor(this.ganMonSpins / 100) * 1.5;
          const totalDmg = (damagePercent / 100) * this.maxFishStamina;
          
          this.fish.takeDamage(totalDmg);
          
          this.addVfx('impact', this.fishPos.x, this.fishPos.y);
          this.shakeScreen(40);
          this.renderer.addVfxText(this.rodBase.x, this.rodBase.y - 100, "CÀN MÔN!!");
          this.renderer.addVfxText(this.rodBase.x, this.rodBase.y - 150, `-${Math.round(totalDmg)} HP (${damagePercent.toFixed(1)}%)`);
      }
  }

  updateRoaming(dt: number) {
      const speed = 250 * dt;
      let dx = 0;
      let dy = 0;
      if (this.input.left) dx -= speed;
      if (this.input.right) dx += speed;
      if (this.input.up) dy -= speed;
      if (this.input.down) dy += speed;

      this.playerPos.x += dx;
      this.playerPos.y += dy;

      if (Math.abs(dx) > 0 || Math.abs(dy) > 0) {
          this.playerAnimState = 'walk';
          this.walkFrame += dt * 10;
          if (dx !== 0) this.facingRight = dx > 0;
      } else {
          this.playerAnimState = 'idle';
          this.walkFrame = 0;
      }
      
      const w = this.canvas.width;
      const h = this.canvas.height;
      const horizonY = h * 0.3;
      const shoreX = this.getShoreX(this.playerPos.y);
      
      this.playerPos.x = Math.max(shoreX + 20, Math.min(w - 20, this.playerPos.x));
      this.playerPos.y = Math.max(horizonY + 20, Math.min(h - 20, this.playerPos.y));

      this.rodBase = { 
          x: this.playerPos.x + (this.facingRight ? 10 : -10), 
          y: this.playerPos.y - 45 
      };
      this.rodTipPos = {
          x: this.rodBase.x + (this.facingRight ? -40 : 40),
          y: this.rodBase.y - 100
      };

      const distNPC = Math.hypot(this.playerPos.x - this.npcPos.x, this.playerPos.y - this.npcPos.y);
      this.isNearNPC = distNPC < 80;
      this.isNearWater = (this.playerPos.x - shoreX) < 60;
  }

  updateFishing(dt: number) {
      FishMechanics.update(this, dt);
      
      if (this.postSkillTimer > 0) {
          this.postSkillTimer -= dt;
      }
  }

  checkBreak() {
    if (this.modifiers.unbreakable) return;
    if (this.tension >= 100) {
      this.screenShake = Math.max(this.screenShake, 15);
      if (Math.random() < 0.05) this.handleLineSnap();
    }
  }
  
  handleLineSnap() {
    this.onLineBreak();
    this.combo = 0;
    this.addVfx('impact', this.rodTipPos.x, this.rodTipPos.y);
    this.currentFish = null;
    this.tension = 0;
    this.changeState('ROAMING'); 
    this.activeFishSkill = null;
  }

  catchFish() {
    if (this.currentFish) {
      this.combo++;
      const bonusMultiplier = 1 + (this.combo - 1) * 0.1;
      const effectiveWeight = Math.floor(this.currentFish.baseWeight * bonusMultiplier * this.island.difficulty);

      const pileX = this.playerPos.x + (Math.random() - 0.5) * 80;
      const pileY = this.playerPos.y + (Math.random() - 0.5) * 60;
      this.caughtFishStack.push({
          x: pileX,
          y: pileY,
          rotation: Math.random() * Math.PI * 2,
          fish: { ...this.currentFish } 
      });

      this.score += effectiveWeight;
      
      // Determine drops
      let droppedItem = undefined;
      if (this.currentFish.dropItem) {
          droppedItem = this.currentFish.dropItem;
          this.addVfx('text_popup', pileX, pileY - 60, 0, 0, `NHẶT: ${droppedItem}`);
      }

      this.onCatch(this.currentFish, effectiveWeight, droppedItem);
      
      this.addVfx('text_popup', pileX, pileY - 30, 0, 0, `+${effectiveWeight}kg`);
      
      this.currentFish = null;
      this.changeState('ROAMING');
      this.activeFishSkill = null;
    }
  }
  
  shakeScreen(amount: number) { this.screenShake = amount; }
  
  useSkill(skill: Skill) {
      if (this.activeSkillDuration > 0) {
           this.addVfx('text_popup', this.playerPos.x, this.playerPos.y - 100, undefined, undefined, "ĐANG HỒI CHIÊU!");
           return;
      }

      if (this.playerEnergy >= skill.energyCost) {
          this.playerEnergy -= skill.energyCost;
          
          // Track current active skill for damage calculations
          this.lastUsedSkill = skill;
          
          let lockTime = 0;
          
          if (skill.hasCinematic) {
              this.changeState('CINEMATIC');
              this.cinematicSkill = skill;
              this.cinematicTimer = 0;
              this.cinematicDuration = 3.0; 
              lockTime = 3.0; 
              
              if (skill.id === 'gan_mon') {
                  this.ganMonSpins = 0;
                  this.ganMonPhase = 'spin';
                  lockTime = 999; 
              } else if (skill.id === 'thai_cuc') {
                  this.cinematicDuration = 7.0; // Updated duration for Thai Cuc
                  lockTime = 7.0;
              }
          } else {
              skill.effect(this);
          }
          
          if (skill.duration > 0) {
              lockTime += skill.duration;
          }
          
          if (lockTime < 0.5) lockTime = 0.5;

          this.activeSkillDuration = lockTime;
          
          this.onStatsUpdate({
              tension: this.tension,
              stamina: this.fishStamina,
              maxStamina: this.maxFishStamina,
              combo: this.combo,
              energy: this.playerEnergy,
              maxEnergy: this.maxPlayerEnergy,
              isSkillLocked: true
          });
      }
  }
  
  get modifiersState() { return this.modifiers; }
  get fish() {
    return {
      stun: (ms: number) => {
        this.modifiers.stunned = true;
        setTimeout(() => this.modifiers.stunned = false, ms);
      },
      takeDamage: (amount: number) => {
        if (this.activeFishSkill?.type === 'shield') {
            this.renderer.addVfxText(this.fishPos.x, this.fishPos.y, 'BLOCKED');
            return;
        }
        
        let finalDamage = amount;
        
        // 1. Rod Bonus
        const rodBonus = this.rod.skillDamageBonus || 0;
        finalDamage *= (1 + rodBonus);
        
        // 2. Skill Level Multiplier (If applicable)
        // If specific skill logic didn't already multiply it, we could do it here
        // However, most damage logic is triggered by useSkill. 
        // We will assume 'amount' passed in here is base. 
        // We check if we are in a skill sequence (Cinematic or Last Used)
        const activeSkill = this.cinematicSkill || this.lastUsedSkill;
        if (activeSkill && activeSkill.damageMultiplier && activeSkill.damageMultiplier > 1) {
             finalDamage *= activeSkill.damageMultiplier;
        }
        
        this.fishStamina = Math.max(0, this.fishStamina - finalDamage);
        
        if (rodBonus > 0 && amount > 5 && Math.random() < 0.3) {
             this.addVfx('text_popup', this.fishPos.x, this.fishPos.y - 30, undefined, undefined, `+${Math.round(rodBonus*100)}% DMG`);
        }
      }
    }
  }

  draw() {
    this.renderer.draw(this);
  }
}
