
import { Island } from '../../types';

export const ISLANDS: Island[] = [
  {
    id: 'island_1',
    name: 'Hồ Ba Bể',
    difficulty: 1.0,
    skyColors: ['#0f172a', '#1e293b', '#0c4a6e'],
    waterColor: '#0ea5e955',
    description: 'Nước lặng, thích hợp cho người mới.',
    npcType: 'old_man'
  },
  {
    id: 'island_new',
    name: 'Vịnh San Hô',
    difficulty: 1.25,
    skyColors: ['#0077b6', '#0096c7', '#48cae4'],
    waterColor: '#48cae466',
    description: 'Nước trong xanh, nhiều cá lạ.',
    requiredLevel: 5,
    npcType: 'merchant'
  },
  {
    id: 'island_2',
    name: 'Biển Đông',
    difficulty: 1.5,
    skyColors: ['#4c1d95', '#be185d', '#fb923c'],
    waterColor: '#1e3a8a66',
    description: 'Sóng lớn, cá dữ, phần thưởng cao.',
    requiredLevel: 10,
    npcType: 'pirate'
  },
  {
    id: 'island_3',
    name: 'Tam Giác Quỷ',
    difficulty: 2.5,
    skyColors: ['#020617', '#1e1b4b', '#312e81'],
    waterColor: '#0f172aAA',
    description: 'Vùng biển chết chóc. Chỉ có quái vật.',
    requiredLevel: 20,
    npcType: 'spirit'
  },
  {
    id: 'island_leviathan',
    name: 'VỰC THẲM CỔ ĐẠI',
    difficulty: 10.0,
    skyColors: ['#000000', '#0f172a', '#000000'],
    waterColor: '#000000DD',
    description: 'Nơi Leviathan trú ngụ. Cần Level 50!',
    requiredLevel: 50,
    npcType: 'spirit'
  }
];
