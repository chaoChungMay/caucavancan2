
import { Character } from '../types';

export class CharacterManager {
    
    // Check if character has an empty slot
    static hasEmptySlot(char: Character, equippedSkills: string[]): boolean {
        return equippedSkills.length < char.maxSlots;
    }

    // Check if a specific skill is already equipped
    static isEquipped(skillId: string, equippedSkills: string[]): boolean {
        return equippedSkills.includes(skillId);
    }

    // Equip a skill
    static equipSkill(char: Character, skillId: string, currentEquipped: string[]): string[] {
        if (this.isEquipped(skillId, currentEquipped)) return currentEquipped;
        if (!this.hasEmptySlot(char, currentEquipped)) return currentEquipped;
        
        return [...currentEquipped, skillId];
    }

    // Unequip a skill
    static unequipSkill(skillId: string, currentEquipped: string[]): string[] {
        return currentEquipped.filter(id => id !== skillId);
    }

    // Get display text for slots
    static getSlotInfo(char: Character, currentEquipped: string[]): string {
        return `${currentEquipped.length} / ${char.maxSlots}`;
    }
}
