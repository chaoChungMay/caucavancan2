
import { Skill } from '../types';
import { 
    SKILL_SUPER_PUMP, SKILL_CALM_WATERS, SKILL_BERSERK, SKILL_REJUVENATE, 
    SKILL_STUN, SKILL_VORTEX, SKILL_LOCK_TENSION, SKILL_NET, SKILL_EXECUTE, SKILL_IRON_WILL 
} from '../game/data/skills';
import { SKILL_GAN_MON } from '../game/data/skills/tds';
import { SKILL_THAI_CUC } from '../game/data/skills/thai_cuc';

export interface MartialArtSchool {
    id: string;
    name: string;
    description: string;
    icon: string;
    color: string; // Visual theme for the school
    skills: Skill[];
}

// Grouping existing skills into Schools (Quyền Pháp)
export const SCHOOL_THUY_LONG: MartialArtSchool = {
    id: 'school_water',
    name: 'Thủy Long Quyền',
    description: 'Quyền pháp mềm mại của nước, chuyên về kiểm soát và hồi phục.',
    icon: '🌊',
    color: '#3b82f6', // Blue
    skills: [
        { ...SKILL_CALM_WATERS, price: 500 },
        { ...SKILL_VORTEX, price: 3000 },
        { ...SKILL_REJUVENATE, price: 2000 }
    ]
};

export const SCHOOL_LOI_DINH: MartialArtSchool = {
    id: 'school_thunder',
    name: 'Lôi Đình Chưởng',
    description: 'Sức mạnh hủy diệt của sấm sét, gây sát thương lớn và làm choáng.',
    icon: '⚡',
    color: '#eab308', // Yellow
    skills: [
        { ...SKILL_SUPER_PUMP, price: 200 }, // Basic skill costs a bit now
        { ...SKILL_STUN, price: 1500 },
        { ...SKILL_EXECUTE, price: 5000 }
    ]
};

export const SCHOOL_KIM_CANG: MartialArtSchool = {
    id: 'school_iron',
    name: 'Kim Cang Thân',
    description: 'Phòng thủ tối thượng, mình đồng da sắt, không thể phá vỡ.',
    icon: '🧱',
    color: '#d97706', // Orange/Bronze
    skills: [
        { ...SKILL_IRON_WILL, price: 4000 },
        { ...SKILL_LOCK_TENSION, price: 2500 }
    ]
};

export const SCHOOL_SAT_THAN: MartialArtSchool = {
    id: 'school_slayer',
    name: 'Sát Thần Đao',
    description: 'Tuyệt kỹ săn bắt quái vật cổ đại. Tấn công là cách phòng thủ tốt nhất.',
    icon: '⚔️',
    color: '#dc2626', // Red
    skills: [
        { ...SKILL_BERSERK, price: 1200 },
        { ...SKILL_NET, price: 3500 }
    ]
};

export const SCHOOL_THAI_CUC: MartialArtSchool = {
    id: 'school_thai_cuc',
    name: 'Thái Cực Đạo',
    description: 'Lấy nhu thắng cương. Mượn lực đánh lực. Vạn vật quy về hư vô.',
    icon: '☯️',
    color: '#111827', // Dark Grey/Black
    skills: [
        SKILL_THAI_CUC
    ]
};

export const SCHOOL_THUC_DAO: MartialArtSchool = {
    id: 'school_thuc_dao',
    name: 'Thục Đạo Sơn',
    description: 'Điếu pháp bí truyền. Tích tụ sức mạnh vô hạn để nhất kích tất sát.',
    icon: '⛩️',
    color: '#7f1d1d', // Dark Red
    skills: [
        SKILL_GAN_MON
    ]
};

export const MARTIAL_ART_SCHOOLS = [
    SCHOOL_THUY_LONG,
    SCHOOL_LOI_DINH,
    SCHOOL_KIM_CANG,
    SCHOOL_SAT_THAN,
    SCHOOL_THAI_CUC,
    SCHOOL_THUC_DAO
];

// Helper to find a skill by ID across all schools
export const findSkillById = (id: string): Skill | undefined => {
    for (const school of MARTIAL_ART_SCHOOLS) {
        const found = school.skills.find(s => s.id === id);
        if (found) return found;
    }
    return undefined;
};
