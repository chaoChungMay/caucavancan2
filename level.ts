
// Infinite Leveling System
// Formula: XP required for next level grows quadratically
// XP = Base * (Level ^ Exponent)

const BASE_XP = 100;
const EXPONENT = 1.5;

export const getLevelFromXP = (xp: number): number => {
    // Inverse formula approx: Level = (XP / BASE)^(1/EXP)
    if (xp < BASE_XP) return 1;
    return Math.floor(Math.pow(xp / BASE_XP, 1 / EXPONENT)) + 1;
};

export const getXPForLevel = (level: number): number => {
    if (level <= 1) return 0;
    return Math.floor(BASE_XP * Math.pow(level - 1, EXPONENT));
};

export const getProgressToNextLevel = (xp: number) => {
    const currentLevel = getLevelFromXP(xp);
    const currentLevelXP = getXPForLevel(currentLevel);
    const nextLevelXP = getXPForLevel(currentLevel + 1);
    
    const needed = nextLevelXP - currentLevelXP;
    const current = xp - currentLevelXP;
    
    return {
        level: currentLevel,
        current,
        needed,
        percent: Math.min(100, (current / needed) * 100)
    };
};
