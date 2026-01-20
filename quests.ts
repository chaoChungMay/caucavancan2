
import { Quest, Rarity } from '../../types';
import { FISH_TYPES, FISH_MONSTERS } from './fish';

export const generateQuest = (difficultyLevel: number, npcType: 'old_man' | 'merchant' | 'pirate' | 'spirit' = 'old_man'): Quest => {
  const id = `quest_${Date.now()}`;
  
  // --- 1. LÃO NGƯ (OLD MAN) - Basic Fishing (Weight/Rarity) ---
  if (npcType === 'old_man') {
      const isRarityHunt = Math.random() > 0.5;
      if (isRarityHunt) {
          const rarities = [Rarity.COMMON, Rarity.RARE];
          const targetRarity = rarities[Math.floor(Math.random() * rarities.length)];
          const requiredWeight = 10 + Math.floor(Math.random() * 20) * difficultyLevel; 
          return {
              id, npcName: 'Lão Ngư', type: 'weight',
              description: `Thu thập ${requiredWeight}kg cá phẩm chất ${targetRarity}`,
              targetRarity,
              targetAmount: requiredWeight, currentAmount: 0,
              reward: requiredWeight * 12, isCompleted: false
          };
      } else {
          const requiredWeight = 50 + Math.floor(Math.random() * 50) * difficultyLevel;
          return {
              id, npcName: 'Lão Ngư', type: 'weight',
              description: `Cung cấp ${requiredWeight}kg cá bất kỳ cho Làng`,
              targetAmount: requiredWeight, currentAmount: 0,
              reward: requiredWeight * 5, isCompleted: false
          };
      }
  }

  // --- 2. THƯƠNG BUÔN (MERCHANT) - Economy (Value) ---
  else if (npcType === 'merchant') {
      const targetValue = 500 + Math.floor(Math.random() * 500) * difficultyLevel * 2;
      return {
          id, npcName: 'Thương Buôn', type: 'value',
          description: `Câu số cá có tổng trị giá $${targetValue}`,
          targetValue: targetValue,
          targetAmount: targetValue, currentAmount: 0,
          reward: targetValue * 0.5, // Reward is extra cash on top
          isCompleted: false
      };
  }

  // --- 3. CƯỚP BIỂN (PIRATE) - Bounty Hunting (Specific Species) ---
  else if (npcType === 'pirate') {
      // Filter for aggressive/cool looking fish
      const targets = FISH_TYPES.filter(f => f.visualType === 'shark' || f.visualType === 'tuna' || f.visualType === 'orca');
      const targetFish = targets[Math.floor(Math.random() * targets.length)] || FISH_TYPES[0];
      const count = 1 + Math.floor(Math.random() * 2) + Math.floor(difficultyLevel / 2);
      
      return {
          id, npcName: 'Cướp Biển', type: 'species',
          description: `Săn cho ta ${count} con ${targetFish.name}`,
          targetSpecies: targetFish.name,
          targetAmount: count, currentAmount: 0,
          reward: count * targetFish.value * 2,
          isCompleted: false
      };
  }

  // --- 4. TINH LINH (SPIRIT) - Mystical Items (Boss Drops/Rare Fish) ---
  else {
      const isBossHunt = Math.random() > 0.4 && difficultyLevel >= 1.5;
      
      if (isBossHunt) {
          // Hunt for Drop Items
          const bossesWithDrops = FISH_MONSTERS.filter(f => f.dropItem);
          if (bossesWithDrops.length > 0) {
              const target = bossesWithDrops[Math.floor(Math.random() * bossesWithDrops.length)];
              return {
                  id, npcName: 'Tinh Linh Biển', type: 'item',
                  description: `Tìm về vật phẩm: ${target.dropItem}`,
                  targetItem: target.dropItem,
                  targetAmount: 1, currentAmount: 0,
                  reward: 5000, isCompleted: false
              };
          }
      }
      
      // Default Spirit Quest: Catch Rare+ Fish Count
      const count = 3 + Math.floor(Math.random() * 3);
      return {
          id, npcName: 'Tinh Linh Biển', 
          description: `Thu thập ${count * 10}kg cá Hiếm (Rare) trở lên`,
          targetRarity: Rarity.RARE, // Logic in App.tsx will handle "Rare or better" check
          type: 'weight',
          targetAmount: count * 10, currentAmount: 0,
          reward: count * 500, isCompleted: false
      };
  }
};
