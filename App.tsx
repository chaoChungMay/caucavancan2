
import React, { useState, useRef, useEffect } from 'react';
import { GameCore, InternalState } from './game/core';
import { TwoPlayerGame } from './game/2playersolo/playersolo';
import { MainMenu } from './components/MainMenu';
import { MobileMenu } from './components/mobile/MobileMenu'; // Import MobileMenu
import { HUD } from './components/HUD';
import { Character, Rod, GameState, FishType, Skill, SaveData, Island, InventoryItem, Quest } from './types';
import { generateQuest } from './game/data/quests';
import { findSkillById } from './menu/bikip';
import { CHARACTERS, RODS } from './game/constants';
import { v4 as uuidv4 } from 'uuid'; 
import { getLevelFromXP } from './game/lv/level';

// Mobile Buttons
import { ButtonReel } from './components/mobile/ButtonReel';
import { ButtonCast } from './components/mobile/ButtonCast';
import { ButtonPump } from './components/mobile/ButtonPump';
import { ButtonEase } from './components/mobile/ButtonEase';
import { Joystick } from './components/mobile/Joystick'; // Updated Import

const SAVE_KEY = 'cau_ca_van_can_data_v9'; // Version Bump

export default function App() {
  const [gameState, setGameState] = useState<GameState>(GameState.MENU);
  
  // Detect Mobile
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
      const checkMobile = () => setIsMobile(window.innerWidth < 768);
      checkMobile();
      window.addEventListener('resize', checkMobile);
      return () => window.removeEventListener('resize', checkMobile);
  }, []);
  
  // Game Configuration State
  const [character, setCharacter] = useState<Character | null>(null);
  const [rod, setRod] = useState<Rod | null>(null);
  const [island, setIsland] = useState<Island | null>(null);
  const [island2P, setIsland2P] = useState<Island | null>(null);
  
  // Persistence State
  const [money, setMoney] = useState(0);
  const [xp, setXp] = useState(0);
  const [ownedItems, setOwnedItems] = useState<string[]>(['char_default', 'rod_basic']);
  
  // Upgrade States
  const [charLevels, setCharLevels] = useState<Record<string, number>>({});
  const [skillLevels, setSkillLevels] = useState<Record<string, number>>({});

  // Unlocked Skills (ID string array)
  const [unlockedSkills, setUnlockedSkills] = useState<string[]>(['super_pump']); 
  const [unlockedFish, setUnlockedFish] = useState<string[]>([]);

  // Equipped Skills Map (CharID -> SkillID[])
  const [equippedSkills, setEquippedSkills] = useState<Record<string, string[]>>({
      'char_default': ['super_pump']
  });
  
  // Persisted Selection
  const [selectedCharId, setSelectedCharId] = useState<string>('char_default');
  const [selectedRodId, setSelectedRodId] = useState<string>('rod_basic');

  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [currentQuest, setCurrentQuest] = useState<Quest | null>(null);
  
  // Stats & UI
  const [stats, setStats] = useState({
    tension: 0,
    stamina: 100,
    maxStamina: 100,
    combo: 0,
    energy: 5000,
    maxEnergy: 5000,
    isSkillLocked: false 
  });
  const [score, setScore] = useState(0);
  const [lastCatch, setLastCatch] = useState<{fish: FishType, weight: number} | null>(null);
  const [lineBroken, setLineBroken] = useState(false);
  const [waitingForCast, setWaitingForCast] = useState(false);
  const [isReeling, setIsReeling] = useState(false);
  const [isEasing, setIsEasing] = useState(false);
  const [showQuestDialog, setShowQuestDialog] = useState(false);
  
  // New State for Mobile Controls
  const [isRoaming, setIsRoaming] = useState(true);
  
  // Special UI for Gan Mon
  const [ganMonSpins, setGanMonSpins] = useState(0);
  const [isGanMonActive, setIsGanMonActive] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameCoreRef = useRef<GameCore | null>(null);
  const twoPlayerRef = useRef<TwoPlayerGame | null>(null);

  // Load Data
  useEffect(() => {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) {
      const data: SaveData = JSON.parse(raw);
      setMoney(data.money);
      setXp(data.xp || 0);
      setOwnedItems(Array.from(new Set([...data.ownedItems, 'char_default', 'rod_basic'])));
      setUnlockedSkills(data.unlockedSkills || ['super_pump']);
      setUnlockedFish(data.unlockedFish || []);
      setEquippedSkills(data.equippedSkills || { 'char_default': ['super_pump'] });
      
      if (data.selectedCharId) setSelectedCharId(data.selectedCharId);
      if (data.selectedRodId) setSelectedRodId(data.selectedRodId);

      setInventory(data.inventory || []);
      setCurrentQuest(data.quest || generateQuest(1, 'old_man'));
      
      setCharLevels(data.charLevels || {});
      setSkillLevels(data.skillLevels || {});
    } else {
        setCurrentQuest(generateQuest(1, 'old_man'));
    }
  }, []);

  // Save Data
  useEffect(() => {
    const data: SaveData = { 
        money, xp, ownedItems, unlockedSkills, unlockedFish, equippedSkills, 
        selectedCharId, selectedRodId, highScore: 0, inventory, quest: currentQuest,
        charLevels, skillLevels
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(data));
  }, [money, xp, ownedItems, unlockedSkills, unlockedFish, equippedSkills, selectedCharId, selectedRodId, inventory, currentQuest, charLevels, skillLevels]);

  const handleBuy = (item: Character | Rod) => {
    if (money >= item.price && !ownedItems.includes(item.id)) {
      setMoney(prev => prev - item.price);
      setOwnedItems(prev => [...prev, item.id]);
    }
  };

  const handleUnlockSkill = (skill: Skill) => {
    if (skill.isUnique) return; // Cannot buy unique skills
    if (money >= skill.price && !unlockedSkills.includes(skill.id)) {
      setMoney(prev => prev - skill.price);
      setUnlockedSkills(prev => [...prev, skill.id]);
    }
  };

  const handleUpgradeCharacter = (charId: string, cost: number) => {
      if (money >= cost) {
          setMoney(prev => prev - cost);
          setCharLevels(prev => ({
              ...prev,
              [charId]: (prev[charId] || 1) + 1
          }));
      }
  };

  const handleUpgradeSkill = (skillId: string, cost: number) => {
      if (money >= cost) {
          setMoney(prev => prev - cost);
          setSkillLevels(prev => ({
              ...prev,
              [skillId]: (prev[skillId] || 1) + 1
          }));
      }
  };

  const handleEquipSkill = (charId: string, skillId: string) => {
      setEquippedSkills(prev => {
          const charSkills = prev[charId] || [];
          const charObj = CHARACTERS.find(c => c.id === charId);
          if (!charObj) return prev;
          
          const skillObj = findSkillById(skillId);

          // Allowed Char Check
          if (skillObj?.allowedCharIds && !skillObj.allowedCharIds.includes(charId)) {
              alert("Nhân vật này không thể học chiêu này!");
              return prev;
          }
          
          if (charSkills.length < charObj.maxSlots && !charSkills.includes(skillId)) {
              return { ...prev, [charId]: [...charSkills, skillId] };
          }
          return prev;
      });
  };

  const handleUnequipSkill = (charId: string, skillId: string) => {
      setEquippedSkills(prev => {
          const charSkills = prev[charId] || [];
          return { ...prev, [charId]: charSkills.filter(id => id !== skillId) };
      });
  };

  const handleClaimQuest = () => {
      if (currentQuest && currentQuest.isCompleted) {
          setMoney(prev => prev + currentQuest.reward);
          setXp(prev => prev + currentQuest.reward * 10); 
          const currentNpc = island?.npcType || 'old_man';
          const difficulty = island?.difficulty || 1.0;
          setCurrentQuest(generateQuest(difficulty, currentNpc));
      }
      setShowQuestDialog(false);
  };

  const handleStart = (char: Character, r: Rod, i: Island) => {
    const equippedIds = equippedSkills[char.id] || [];
    
    // Inject Level & Multiplier into Active Skills
    const activeSkills = equippedIds.map(id => {
        const base = findSkillById(id);
        if (!base) return undefined;
        const level = skillLevels[id] || 1;
        // Damage multiplier: Base 1.0 + 20% per extra level
        const multiplier = 1.0 + (level - 1) * 0.2;
        return { ...base, level, damageMultiplier: multiplier };
    }).filter(s => s !== undefined) as Skill[];

    if (activeSkills.length === 0 && unlockedSkills.includes('super_pump')) {
        const basic = findSkillById('super_pump');
        if (basic) {
            const level = skillLevels['super_pump'] || 1;
            activeSkills.push({ ...basic, level, damageMultiplier: 1.0 + (level-1)*0.1 });
        }
    }
    
    // Apply Character Level Bonus to Strength
    const cLevel = charLevels[char.id] || 1;
    // Base bonus + 10% per level (Starts at level 1, so level - 1)
    const leveledStrengthBonus = char.strengthBonus + (cLevel - 1) * 0.1;

    const activeCharacter = { 
        ...char, 
        strengthBonus: leveledStrengthBonus,
        skills: activeSkills 
    };

    setCharacter(activeCharacter);
    setRod(r);
    setIsland(i);
    setGameState(GameState.PLAYING);
    setScore(0);
    setWaitingForCast(false);
    setIsRoaming(true); // Reset roaming
  };
  
  const handleStart2P = (selectedIsland: Island) => {
      setIsland2P(selectedIsland);
      setGameState(GameState.PLAYING_2P);
  };

  const handleCast = () => {
    if (gameCoreRef.current) {
        gameCoreRef.current.castLine();
        setWaitingForCast(false);
    }
  };

  const handleSellAll = () => {
      const totalValue = inventory.reduce((sum, item) => sum + item.value, 0);
      setMoney(prev => prev + totalValue);
      setInventory([]);
  };

  const handleSellItem = (id: string) => {
      const item = inventory.find(i => i.id === id);
      if (item) {
          setMoney(prev => prev + item.value);
          setInventory(prev => prev.filter(i => i.id !== id));
      }
  };
  
  const handleGanMonSmash = () => {
      if (gameCoreRef.current) {
          gameCoreRef.current.triggerGanMonSmash();
          setIsGanMonActive(false);
      }
  };

  // --- GAME LOOP & RESIZE HANDLING ---
  useEffect(() => {
    if ((gameState === GameState.PLAYING || gameState === GameState.PLAYING_2P) && canvasRef.current) {
      const canvas = canvasRef.current;
      const setCanvasSize = () => {
        const dpr = window.devicePixelRatio || 1;
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        if (gameState === GameState.PLAYING && gameCoreRef.current) gameCoreRef.current.resize(canvas.width, canvas.height);
        else if (gameState === GameState.PLAYING_2P && twoPlayerRef.current) twoPlayerRef.current.resize(canvas.width, canvas.height);
      };
      setCanvasSize();
      
      if (gameState === GameState.PLAYING && character && rod && island) {
           const initialLevel = getLevelFromXP(xp);
           gameCoreRef.current = new GameCore(
            canvas, character, rod, island, initialLevel,
            (fish: FishType, weight: number, dropItem?: string) => {
               setScore(prev => prev + weight);
               setIsReeling(false); setIsEasing(false);
               const value = Math.floor(fish.value * (weight / fish.baseWeight));
               const xpGain = Math.floor(value / 5) + 10;
               setXp(prev => prev + xpGain);

               const newItem: InventoryItem = { 
                   fish, weight, value, 
                   timestamp: Date.now(),
                   id: Date.now() + Math.random().toString(),
                   isSpecialItem: !!dropItem,
                   itemName: dropItem
               };
               setInventory(prev => [...prev, newItem]);
               
               setUnlockedFish(prev => {
                   if (!prev.includes(fish.name)) return [...prev, fish.name];
                   return prev;
               });

               setCurrentQuest(prev => {
                   if (!prev || prev.isCompleted) return prev;
                   let isMatch = false;
                   let amountToAdd = 0;

                   if (prev.type === 'weight') {
                       if (prev.targetRarity) {
                           if (fish.rarity === prev.targetRarity) { isMatch = true; amountToAdd = weight; }
                       } else {
                           isMatch = true; amountToAdd = weight;
                       }
                   } else if (prev.type === 'value') {
                       isMatch = true; amountToAdd = value;
                   } else if (prev.type === 'species') {
                       if (prev.targetSpecies && fish.name === prev.targetSpecies) { isMatch = true; amountToAdd = 1; }
                   } else if (prev.type === 'item') {
                       if (dropItem && dropItem === prev.targetItem) { isMatch = true; amountToAdd = 1; }
                   }

                   if (isMatch) {
                       const newAmount = prev.currentAmount + amountToAdd;
                       const isCompleted = newAmount >= prev.targetAmount;
                       return { ...prev, currentAmount: newAmount, isCompleted };
                   }
                   return prev;
               });

               setLastCatch({ fish, weight });
               setTimeout(() => { setLastCatch(null); }, 1500);
            },
            () => {
               setLineBroken(true); setIsReeling(false); setIsEasing(false);
               setTimeout(() => { setLineBroken(false); }, 1500);
            },
            (newStats: any) => setStats(newStats),
            () => { setWaitingForCast(true); },
            () => setShowQuestDialog(true),
            (state: InternalState) => {
                setIsRoaming(state === 'ROAMING');
            }
          );
      } else if (gameState === GameState.PLAYING_2P && island2P) {
          twoPlayerRef.current = new TwoPlayerGame(canvas, island2P, (rewards) => {
              setMoney(prev => prev + rewards.money);
              setXp(prev => prev + rewards.xp);
          });
      }

      window.addEventListener('resize', setCanvasSize);
      let animationId: number;
      let lastTime = 0;
      const loop = (timestamp: number) => {
        if (!lastTime) lastTime = timestamp;
        const dt = (timestamp - lastTime) / 1000;
        lastTime = timestamp;
        if (gameState === GameState.PLAYING && gameCoreRef.current) { 
            gameCoreRef.current.update(dt); 
            gameCoreRef.current.draw();
            
            if (gameCoreRef.current.internalState === 'CINEMATIC' && 
                gameCoreRef.current.cinematicSkill?.id === 'gan_mon' &&
                gameCoreRef.current.ganMonPhase === 'spin'
            ) {
                setGanMonSpins(gameCoreRef.current.ganMonSpins);
                setIsGanMonActive(true);
            } else {
                setIsGanMonActive(false);
            }
        }
        else if (gameState === GameState.PLAYING_2P && twoPlayerRef.current) { twoPlayerRef.current.update(dt); twoPlayerRef.current.draw(); }
        animationId = requestAnimationFrame(loop);
      };
      animationId = requestAnimationFrame(loop);
      return () => { window.removeEventListener('resize', setCanvasSize); cancelAnimationFrame(animationId); }
    }
  }, [gameState, character, rod, island, island2P]);

  // --- INPUT HANDLING ---
  const handleMouseDown = (e: React.MouseEvent | React.TouchEvent) => {
      // Touch/Mouse handled by buttons for Playing
      if (gameState === GameState.PLAYING) {
          if (gameCoreRef.current?.internalState === 'ROAMING') {
              gameCoreRef.current?.interact();
          } else if (gameCoreRef.current?.internalState === 'FISHING' && !isMobile) {
              // PC: Left click to Reel (button 0) instead of Right Click
              if ('button' in e && (e as React.MouseEvent).button === 0) {
                  gameCoreRef.current.setReel(true);
                  setIsReeling(true);
              }
          }
      }
  };
  const handleMouseUp = () => { if (gameState === GameState.PLAYING) { gameCoreRef.current?.setReel(false); setIsReeling(false); } };
  const handleRightClick = (e: React.MouseEvent) => { e.preventDefault(); };
  
  const handleKeyDown = (e: KeyboardEvent) => {
     if (gameState === GameState.PLAYING) {
         if (e.key === 'w' || e.key === 'ArrowUp') gameCoreRef.current?.setInput('up', true);
         if (e.key === 's' || e.key === 'ArrowDown') gameCoreRef.current?.setInput('down', true);
         if (e.key === 'a' || e.key === 'ArrowLeft') gameCoreRef.current?.setInput('left', true);
         if (e.key === 'd' || e.key === 'ArrowRight') gameCoreRef.current?.setInput('right', true);
         
         if (e.key.toLowerCase() === 'e') {
             if (gameCoreRef.current?.internalState === 'ROAMING') gameCoreRef.current?.interact();
             else if (waitingForCast && !lastCatch) handleCast();
             else gameCoreRef.current?.pump();
         }
         
         if (e.key.toLowerCase() === 'q') { if (gameCoreRef.current?.internalState === 'FISHING') { gameCoreRef.current?.setEase(true); setIsEasing(true); } }
         if (e.key.toLowerCase() === 'r') { if (gameCoreRef.current?.internalState === 'FISHING') { gameCoreRef.current.cancelFishing(); setWaitingForCast(false); setIsEasing(false); } }
         
         if (e.code === 'Space') {
             if (gameCoreRef.current?.internalState === 'ROAMING') gameCoreRef.current?.interact();
             else if (waitingForCast && !lastCatch) handleCast();
             else if (gameCoreRef.current?.internalState === 'FISHING') { 
                 // Space is Pump (E is also Pump)
                 gameCoreRef.current?.pump(); 
             }
         }
     }
  };
  const handleKeyUp = (e: KeyboardEvent) => {
    if (gameState === GameState.PLAYING) {
        if (e.key === 'w' || e.key === 'ArrowUp') gameCoreRef.current?.setInput('up', false);
        if (e.key === 's' || e.key === 'ArrowDown') gameCoreRef.current?.setInput('down', false);
        if (e.key === 'a' || e.key === 'ArrowLeft') gameCoreRef.current?.setInput('left', false);
        if (e.key === 'd' || e.key === 'ArrowRight') gameCoreRef.current?.setInput('right', false);
        if (e.key.toLowerCase() === 'q') { gameCoreRef.current?.setEase(false); setIsEasing(false); }
        // Note: Space pump doesn't need keyup logic usually as it's an impulse, but good to be clean
    }
  };
  useEffect(() => { window.addEventListener('keydown', handleKeyDown); window.addEventListener('keyup', handleKeyUp); return () => { window.removeEventListener('keydown', handleKeyDown); window.removeEventListener('keyup', handleKeyUp); } }, [waitingForCast, lastCatch, gameState]);
  const handleSkill = (skill: Skill) => { if (gameCoreRef.current) gameCoreRef.current.useSkill(skill); };
  
  // Mobile Button Handlers
  const handleReelPress = () => { if (gameCoreRef.current?.internalState === 'FISHING') { gameCoreRef.current.setReel(true); setIsReeling(true); } };
  const handleReelRelease = () => { if (gameCoreRef.current) { gameCoreRef.current.setReel(false); setIsReeling(false); } };
  const handlePumpPress = () => { if (gameCoreRef.current) gameCoreRef.current.pump(); };
  const handleEasePress = () => { if (gameCoreRef.current?.internalState === 'FISHING') { gameCoreRef.current.setEase(true); setIsEasing(true); } };
  const handleEaseRelease = () => { if (gameCoreRef.current) { gameCoreRef.current.setEase(false); setIsEasing(false); } };
  
  // Mobile Joystick Handler
  const handleJoystickMove = (data: { x: number, y: number }) => {
      if (gameCoreRef.current) {
          const threshold = 0.2; // Deadzone
          gameCoreRef.current.setInput('right', data.x > threshold);
          gameCoreRef.current.setInput('left', data.x < -threshold);
          gameCoreRef.current.setInput('down', data.y > threshold);
          gameCoreRef.current.setInput('up', data.y < -threshold);
      }
  };

  return (
    <div className="w-full h-screen bg-black overflow-hidden relative font-sans">
      {gameState === GameState.MENU && (
        isMobile ? (
            <MobileMenu 
                onStart={handleStart} 
                onStart2P={handleStart2P}
                money={money} 
                xp={xp}
                ownedItems={ownedItems} 
                
                unlockedSkills={unlockedSkills}
                equippedSkills={equippedSkills}
                onUnlockSkill={handleUnlockSkill}
                onEquipSkill={handleEquipSkill}
                onUnequipSkill={handleUnequipSkill}

                unlockedFish={unlockedFish}

                selectedCharId={selectedCharId}
                setSelectedCharId={setSelectedCharId}
                selectedRodId={selectedRodId}
                setSelectedRodId={setSelectedRodId}

                onBuy={handleBuy} 
                inventory={inventory}
                onSellAll={handleSellAll}
                onSellItem={handleSellItem}
                quest={currentQuest}
                onClaimQuest={handleClaimQuest}
            />
        ) : (
            <MainMenu 
            onStart={handleStart} 
            onStart2P={handleStart2P}
            money={money} 
            xp={xp}
            ownedItems={ownedItems} 
            
            unlockedSkills={unlockedSkills}
            equippedSkills={equippedSkills}
            onUnlockSkill={handleUnlockSkill}
            onEquipSkill={handleEquipSkill}
            onUnequipSkill={handleUnequipSkill}

            unlockedFish={unlockedFish}

            selectedCharId={selectedCharId}
            setSelectedCharId={setSelectedCharId}
            selectedRodId={selectedRodId}
            setSelectedRodId={setSelectedRodId}

            onBuy={handleBuy} 
            inventory={inventory}
            onSellAll={handleSellAll}
            onSellItem={handleSellItem}
            quest={currentQuest}
            onClaimQuest={handleClaimQuest}
            
            // Pass level data and upgrade handlers
            charLevels={charLevels}
            skillLevels={skillLevels}
            onUpgradeChar={handleUpgradeCharacter}
            onUpgradeSkill={handleUpgradeSkill}
            />
        )
      )}
      
      {(gameState === GameState.PLAYING || gameState === GameState.PLAYING_2P) && (
        <>
          <canvas ref={canvasRef} className="w-full h-full cursor-crosshair touch-none" onMouseDown={handleMouseDown} onMouseUp={handleMouseUp} onContextMenu={handleRightClick} onMouseLeave={handleMouseUp} />
          {gameState === GameState.PLAYING && character && (
            <>
                <HUD 
                    tension={stats.tension} 
                    stamina={stats.stamina} 
                    maxStamina={stats.maxStamina} 
                    combo={stats.combo} 
                    score={score} 
                    character={character} 
                    onSkillUse={handleSkill} 
                    onPause={() => setGameState(GameState.PAUSED)} 
                    energy={stats.energy} 
                    maxEnergy={stats.maxEnergy}
                    isSkillLocked={stats.isSkillLocked} 
                />
                
                {/* --- MOBILE CONTROLS (Only visible on Mobile) --- */}
                {isMobile && (
                    <>
                        {/* FISHING CONTROLS (Only when NOT Roaming) */}
                        {!isRoaming && !waitingForCast && (
                            <div className="absolute bottom-4 right-4 flex gap-4 pointer-events-auto z-20">
                                <ButtonEase onPress={handleEasePress} onRelease={handleEaseRelease} active={isEasing} />
                                <ButtonPump onPress={handlePumpPress} />
                                <ButtonReel onPress={handleReelPress} onRelease={handleReelRelease} active={isReeling} />
                            </div>
                        )}
                        
                        {/* CAST BUTTON (When ready to cast) */}
                        {!isRoaming && waitingForCast && !lastCatch && (
                            <div className="absolute bottom-20 right-4 pointer-events-auto z-20">
                                <ButtonCast onPress={handleCast} />
                            </div>
                        )}

                        {/* JOYSTICK MOVEMENT (Only when Roaming) */}
                        {isRoaming && (
                            <div className="absolute bottom-4 left-4 pointer-events-auto z-20 p-4">
                                <Joystick onMove={handleJoystickMove} />
                            </div>
                        )}
                    </>
                )}
            </>
          )}
          
          {/* ... (Keep existing Gan Mon Button and Overlays) ... */}
          {isGanMonActive && ganMonSpins >= 400 && (
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50">
                  <button onClick={handleGanMonSmash} className="animate-pulse bg-red-600 border-4 border-yellow-400 text-white font-black text-4xl px-12 py-6 rounded-full shadow-[0_0_50px_red] hover:scale-110 transition-transform uppercase">KHAI MỞ CÀN MÔN!</button>
              </div>
          )}
          
          {gameState === GameState.PLAYING && (
              <>
                {showQuestDialog && currentQuest && (
                    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm" onClick={() => setShowQuestDialog(false)}>
                        <div className="bg-[#fef3c7] text-slate-900 p-8 rounded-xl border-4 border-[#92400e] shadow-2xl animate-fade-in max-w-md w-full relative" onClick={e => e.stopPropagation()}>
                                <button className="absolute top-2 right-2 text-2xl font-bold text-slate-500" onClick={() => setShowQuestDialog(false)}>✕</button>
                                <h3 className="font-bold text-2xl mb-4 text-[#92400e] uppercase text-center border-b-2 border-[#92400e] pb-2">Nhiệm Vụ: {currentQuest.npcName}</h3>
                                <p className="text-lg mb-6 italic text-center">"{currentQuest.description}"</p>
                                <div className="w-full bg-slate-300 h-6 rounded-full overflow-hidden border border-slate-400 mb-2">
                                    <div className="h-full bg-green-500 transition-all" style={{ width: `${Math.min(100, (currentQuest.currentAmount / (currentQuest.targetAmount || 1)) * 100)}%` }}></div>
                                </div>
                                <div className="flex justify-between font-bold mb-6 text-slate-700"><span>Tiến độ</span><span>{currentQuest.currentAmount}/{currentQuest.targetAmount}</span></div>
                                {currentQuest.isCompleted ? ( <button onClick={() => handleClaimQuest()} className="w-full py-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold rounded shadow hover:scale-105 transition-transform text-xl">NHẬN THƯỞNG (+${currentQuest.reward})</button> ) : ( <div className="text-center text-slate-500 font-bold">Hãy tiếp tục câu!</div> )}
                        </div>
                    </div>
                )}
                
                {waitingForCast && !lastCatch && (
                    <div className="absolute inset-0 flex items-center justify-center z-40 bg-black/20 pointer-events-none">
                       {!isMobile && <div className="text-3xl font-black text-white uppercase tracking-widest drop-shadow-md animate-pulse">NHẤN SPACE ĐỂ CÂU</div>}
                       {isMobile && !isRoaming && <div className="text-3xl font-black text-white uppercase tracking-widest drop-shadow-md animate-pulse">CHẠM NÚT CAST ĐỂ CÂU</div>}
                    </div>
                )}
                {lastCatch && (
                   <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 pointer-events-none">
                       <div className="text-yellow-400 font-bold text-2xl drop-shadow-lg animate-fade-out-up">
                           +{lastCatch.weight}kg {lastCatch.fish.name}
                       </div>
                   </div>
                )}
                {lineBroken && ( <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center z-50 animate-shake pointer-events-none"><h2 className="text-6xl font-black text-red-600 drop-shadow-[0_0_10px_rgba(255,0,0,0.8)] uppercase">ĐỨT DÂY!</h2><div className="text-white font-bold text-xl mt-2 bg-black/50 px-4 py-1 rounded">Mất combo...</div></div> )}
              </>
          )}
        </>
      )}
      {/* Pause Menu kept same */}
      {gameState === GameState.PAUSED && (
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
           <div className="bg-slate-800 p-8 rounded-xl border border-slate-600 text-white text-center shadow-2xl">
             <h2 className="text-3xl font-bold mb-6 text-cyan-400">TẠM DỪNG</h2>
             <div className="flex gap-4">
                <button onClick={() => setGameState(GameState.PLAYING)} className="px-6 py-3 bg-cyan-600 rounded-lg hover:bg-cyan-500 font-bold">Tiếp Tục</button>
                <button onClick={() => setGameState(GameState.MENU)} className="px-6 py-3 bg-slate-600 rounded-lg hover:bg-slate-500 font-bold">Về Menu</button>
             </div>
           </div>
        </div>
      )}
    </div>
  );
}
