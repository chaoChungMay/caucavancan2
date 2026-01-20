
import { Character, Rarity } from '../../types';
import { CharNovice } from './characters/tanthu';
import { CharBoy } from './characters/caube';
import { CharExpert } from './characters/laongu';
import { CharLegend } from './characters/thuytinh';
import { CharGod } from './characters/poseidon';

// Re-export individual characters if needed elsewhere
export { CharNovice, CharBoy, CharExpert, CharLegend, CharGod };

// Export the main list used by the game
export const CHARACTERS: Character[] = [CharNovice, CharBoy, CharExpert, CharLegend, CharGod];