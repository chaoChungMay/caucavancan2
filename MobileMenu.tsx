
import React, { useState } from 'react';
import { Character, Rod, Rarity, Island, Skill, InventoryItem, Quest } from '../../types';
import { CHARACTERS, RODS, ISLANDS, FISH_TYPES, FISH_MONSTERS } from '../../game/constants';
import { getProgressToNextLevel } from '../../game/lv/level';
import { MARTIAL_ART_SCHOOLS, MartialArtSchool } from '../../menu/bikip';
import { CharacterManager } from '../../menu/nhanvat';

interface MobileMenuProps {
  onStart: (char: Character, rod: Rod, island: Island) => void;
  onStart2P: (island: Island) => void;
  money: number;
  ownedItems: string[];
  
  unlockedSkills: string[];
  equippedSkills: Record<string, string[]>;
  onUnlockSkill: (skill: Skill) => void;
  onEquipSkill: (charId: string, skillId: string) => void;
  onUnequipSkill: (charId: string, skillId: string) => void;

  unlockedFish: string[];

  selectedCharId: string;
  setSelectedCharId: (id: string) => void;
  selectedRodId: string;
  setSelectedRodId: (id: string) => void;

  onBuy: (item: Character | Rod) => void;
  inventory: InventoryItem[];
  onSellAll: () => void;
  onSellItem: (id: string) => void;
  quest: Quest | null;
  onClaimQuest: () => void;
  xp: number;
}

const RarityColors: Record<Rarity, string> = {
  [Rarity.COMMON]: 'text-gray-400',
  [Rarity.RARE]: 'text-green-400',
  [Rarity.EPIC]: 'text-purple-400',
  [Rarity.LEGENDARY]: 'text-orange-400',
  [Rarity.MYTHICAL]: 'text-red-500',
  [Rarity.GOD]: 'text-yellow-400',
};

type Tab = 'map' | 'shop' | 'skills' | 'bag';

export const MobileMenu: React.FC<MobileMenuProps> = (props) => {
  const [activeTab, setActiveTab] = useState<Tab>('map');
  const [selectedIsland, setSelectedIsland] = useState<Island>(ISLANDS[0]);
  const [shopCategory, setShopCategory] = useState<'char' | 'rod'>('char');
  const [selectedSchool, setSelectedSchool] = useState<MartialArtSchool>(MARTIAL_ART_SCHOOLS[0]);

  const levelInfo = getProgressToNextLevel(props.xp);
  const currentChar = CHARACTERS.find(c => c.id === props.selectedCharId) || CHARACTERS[0];
  const currentRod = RODS.find(r => r.id === props.selectedRodId) || RODS[0];
  
  const isIslandLocked = (selectedIsland.requiredLevel || 0) > levelInfo.level;
  const canStart = props.ownedItems.includes(props.selectedCharId) && props.ownedItems.includes(props.selectedRodId);

  // --- RENDER HELPERS ---

  const renderHeader = () => (
    <div className="flex justify-between items-center p-3 bg-slate-900 border-b border-slate-700 sticky top-0 z-20 shadow-md">
       <div className="flex flex-col">
           <div className="text-xs text-blue-300 font-bold">LV. {levelInfo.level}</div>
           <div className="w-24 h-1.5 bg-slate-800 rounded-full mt-1">
               <div className="h-full bg-blue-500 rounded-full" style={{width: `${levelInfo.percent}%`}}></div>
           </div>
       </div>
       <div className="bg-slate-800 px-3 py-1 rounded-full border border-yellow-600">
           <span className="text-yellow-400 font-bold">💰 {props.money.toLocaleString()}</span>
       </div>
    </div>
  );

  const renderBottomNav = () => (
    <div className="flex justify-around items-center h-16 bg-slate-900 border-t border-slate-700 shrink-0 pb-safe">
        <NavBtn icon="🗺️" label="Bản Đồ" active={activeTab === 'map'} onClick={() => setActiveTab('map')} />
        <NavBtn icon="🛒" label="Cửa Hàng" active={activeTab === 'shop'} onClick={() => setActiveTab('shop')} />
        <NavBtn icon="📜" label="Bí Kíp" active={activeTab === 'skills'} onClick={() => setActiveTab('skills')} />
        <NavBtn icon="🎒" label="Túi Đồ" active={activeTab === 'bag'} onClick={() => setActiveTab('bag')} />
    </div>
  );

  return (
    <div className="fixed inset-0 bg-slate-950 flex flex-col font-sans text-white select-none">
        {renderHeader()}
        
        <div className="flex-1 overflow-y-auto p-4 custom-scroll pb-24">
            
            {/* --- MAP TAB --- */}
            {activeTab === 'map' && (
                <div className="space-y-4">
                    {/* Character Preview Card */}
                    <div className="bg-gradient-to-r from-slate-800 to-slate-900 p-4 rounded-xl border border-slate-700 flex items-center gap-4 shadow-lg">
                        <div className="w-16 h-16 rounded-full bg-slate-700 border-2 border-slate-500 flex items-center justify-center text-4xl shadow-[0_0_10px_rgba(0,0,0,0.5)]" style={{ color: currentChar.avatarColor }}>
                            👤
                        </div>
                        <div>
                            <div className="font-bold text-lg">{currentChar.name}</div>
                            <div className="text-xs text-slate-400">{currentRod.name}</div>
                            <div className="flex gap-1 mt-1">
                                {Array.from({length: currentChar.maxSlots}).map((_, i) => {
                                    const skillId = props.equippedSkills[currentChar.id]?.[i];
                                    return <div key={i} className={`w-2 h-2 rounded-full ${skillId ? 'bg-cyan-400' : 'bg-slate-700'}`} />;
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Island List */}
                    <h3 className="text-cyan-400 font-bold uppercase tracking-widest text-sm mt-6 mb-2">Chọn Địa Điểm</h3>
                    <div className="grid grid-cols-1 gap-3">
                        {ISLANDS.map(island => {
                            const locked = (island.requiredLevel || 0) > levelInfo.level;
                            const isSelected = selectedIsland.id === island.id;
                            return (
                                <div 
                                    key={island.id}
                                    onClick={() => !locked && setSelectedIsland(island)}
                                    className={`relative p-4 rounded-xl border-2 transition-all ${isSelected ? 'border-cyan-500 bg-slate-800' : 'border-slate-700 bg-slate-900'} ${locked ? 'opacity-60 grayscale' : ''}`}
                                >
                                    <div className="flex justify-between items-center">
                                        <span className="font-bold text-lg">{island.name}</span>
                                        {locked && <span className="text-xs bg-red-900 text-red-300 px-2 py-1 rounded">Lv.{island.requiredLevel}</span>}
                                    </div>
                                    {!locked && <div className="text-xs text-slate-400 mt-1">{island.description}</div>}
                                    <div className="absolute top-0 right-0 p-2 opacity-10 text-4xl">🏝️</div>
                                </div>
                            );
                        })}
                    </div>
                    
                    {/* Floating Play Button Area */}
                    <div className="fixed bottom-20 left-4 right-4 z-30 flex gap-2">
                         <button 
                            onClick={() => !isIslandLocked && props.onStart2P(selectedIsland)}
                            disabled={isIslandLocked}
                            className={`flex-1 py-4 bg-pink-600 rounded-xl font-bold text-white shadow-lg border-b-4 border-pink-800 active:border-b-0 active:translate-y-1 ${isIslandLocked ? 'opacity-50 grayscale' : ''}`}
                        >
                            🚜 2P
                        </button>
                        <button 
                            onClick={() => canStart && !isIslandLocked && props.onStart(currentChar, currentRod, selectedIsland)}
                            disabled={!canStart || isIslandLocked}
                            className={`flex-[2] py-4 bg-gradient-to-r from-red-600 to-orange-600 rounded-xl font-bold text-xl text-white shadow-lg border-b-4 border-red-800 active:border-b-0 active:translate-y-1 ${(!canStart || isIslandLocked) ? 'opacity-50 grayscale' : ''}`}
                        >
                            {isIslandLocked ? 'CẦN CẤP ĐỘ' : 'CÂU NGAY!'}
                        </button>
                    </div>
                    <div className="h-16"></div> {/* Spacer */}
                </div>
            )}

            {/* --- SHOP TAB --- */}
            {activeTab === 'shop' && (
                <div className="space-y-4">
                    <div className="flex bg-slate-800 p-1 rounded-lg">
                        <button onClick={() => setShopCategory('char')} className={`flex-1 py-2 rounded-md font-bold text-sm ${shopCategory === 'char' ? 'bg-slate-600 text-white shadow' : 'text-slate-400'}`}>Nhân Vật</button>
                        <button onClick={() => setShopCategory('rod')} className={`flex-1 py-2 rounded-md font-bold text-sm ${shopCategory === 'rod' ? 'bg-slate-600 text-white shadow' : 'text-slate-400'}`}>Cần Câu</button>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                        {(shopCategory === 'char' ? CHARACTERS : RODS).map((item: any) => {
                            const owned = props.ownedItems.includes(item.id);
                            const selected = (shopCategory === 'char' ? props.selectedCharId : props.selectedRodId) === item.id;
                            
                            return (
                                <div 
                                    key={item.id} 
                                    onClick={() => shopCategory === 'char' ? props.setSelectedCharId(item.id) : props.setSelectedRodId(item.id)}
                                    className={`p-3 rounded-xl border-2 flex flex-col justify-between min-h-[140px] relative ${selected ? 'border-cyan-500 bg-slate-800' : 'border-slate-700 bg-slate-900'}`}
                                >
                                    <div>
                                        <div className="font-bold text-sm">{item.name}</div>
                                        <div className={`text-[10px] font-bold ${RarityColors[item.rarity as Rarity]}`}>{item.rarity}</div>
                                        <div className="text-[10px] text-slate-400 mt-2 line-clamp-2">{item.description || item.passiveDescription}</div>
                                    </div>
                                    
                                    <div className="mt-3">
                                        {owned ? (
                                            <div className="text-green-500 font-bold text-xs bg-green-900/20 py-1 px-2 rounded text-center">ĐÃ CÓ</div>
                                        ) : (
                                            <button 
                                                onClick={(e) => { e.stopPropagation(); props.onBuy(item); }}
                                                className={`w-full py-1.5 rounded text-xs font-bold ${props.money >= item.price ? 'bg-yellow-600 text-white' : 'bg-slate-700 text-slate-500'}`}
                                            >
                                                ${item.price.toLocaleString()}
                                            </button>
                                        )}
                                    </div>
                                    {selected && <div className="absolute top-2 right-2 w-3 h-3 bg-cyan-500 rounded-full shadow-[0_0_5px_cyan]"></div>}
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* --- SKILLS TAB --- */}
            {activeTab === 'skills' && (
                <div className="space-y-4">
                    {/* School Selector (Horizontal Scroll) */}
                    <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
                        {MARTIAL_ART_SCHOOLS.map(school => (
                            <button
                                key={school.id}
                                onClick={() => setSelectedSchool(school)}
                                className={`flex-shrink-0 px-4 py-2 rounded-full border text-sm font-bold whitespace-nowrap transition-all ${selectedSchool.id === school.id ? 'bg-slate-100 text-slate-900 border-white' : 'bg-slate-800 text-slate-400 border-slate-700'}`}
                            >
                                {school.icon} {school.name}
                            </button>
                        ))}
                    </div>

                    {/* Active School Skills */}
                    <div className="space-y-3">
                        <div className="text-xs text-slate-400 italic mb-2 px-1">{selectedSchool.description}</div>
                        {selectedSchool.skills.map(skill => {
                            const isUnlocked = props.unlockedSkills.includes(skill.id);
                            const isEquipped = CharacterManager.isEquipped(skill.id, props.equippedSkills[currentChar.id] || []);
                            const canEquip = CharacterManager.hasEmptySlot(currentChar, props.equippedSkills[currentChar.id] || []);
                            
                            return (
                                <div key={skill.id} className="bg-slate-900 border border-slate-700 rounded-xl p-3 flex gap-3">
                                    <div className="w-12 h-12 rounded bg-slate-800 flex items-center justify-center text-2xl border border-slate-600 shrink-0">
                                        {skill.icon}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-start">
                                            <div className="font-bold text-sm truncate pr-2">{skill.name}</div>
                                            <div className="text-[10px] text-blue-300 font-mono bg-blue-900/30 px-1 rounded">{skill.energyCost}NL</div>
                                        </div>
                                        <div className="text-[10px] text-slate-400 mt-1 line-clamp-2">{skill.description}</div>
                                        
                                        <div className="mt-2 flex justify-end">
                                            {!isUnlocked ? (
                                                <button 
                                                    onClick={() => props.onUnlockSkill(skill)}
                                                    disabled={props.money < skill.price}
                                                    className={`px-3 py-1 text-xs font-bold rounded ${props.money >= skill.price ? 'bg-yellow-600 text-white' : 'bg-slate-700 text-slate-500'}`}
                                                >
                                                    HỌC (${skill.price})
                                                </button>
                                            ) : isEquipped ? (
                                                <button onClick={() => props.onUnequipSkill(currentChar.id, skill.id)} className="px-3 py-1 text-xs font-bold rounded bg-red-900/50 text-red-400 border border-red-800">GỠ</button>
                                            ) : (
                                                <button 
                                                    onClick={() => props.onEquipSkill(currentChar.id, skill.id)}
                                                    disabled={!canEquip}
                                                    className={`px-3 py-1 text-xs font-bold rounded ${canEquip ? 'bg-cyan-700 text-white' : 'bg-slate-700 text-slate-500'}`}
                                                >
                                                    TRANG BỊ
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            )}

            {/* --- BAG TAB --- */}
            {activeTab === 'bag' && (
                <div className="space-y-4">
                    <div className="bg-slate-900 p-4 rounded-xl border border-slate-700 text-center">
                        <div className="text-slate-400 text-xs uppercase">Tổng Giá Trị</div>
                        <div className="text-3xl font-bold text-yellow-400 mt-1">
                            ${props.inventory.reduce((a,b) => a + b.value, 0).toLocaleString()}
                        </div>
                        <button 
                            onClick={props.onSellAll} 
                            disabled={props.inventory.length === 0}
                            className={`mt-3 w-full py-2 rounded-lg font-bold text-sm ${props.inventory.length > 0 ? 'bg-green-600 text-white' : 'bg-slate-700 text-slate-500'}`}
                        >
                            BÁN TẤT CẢ
                        </button>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                        {props.inventory.map(item => (
                            <div key={item.id} onClick={() => props.onSellItem(item.id)} className="bg-slate-800 rounded-lg p-2 flex flex-col items-center border border-slate-700 active:scale-95 transition-transform">
                                <div className="text-2xl mb-1">{getFishIcon(item.fish.visualType)}</div>
                                <div className="text-[10px] font-bold truncate w-full text-center">{item.fish.name}</div>
                                <div className="text-[10px] text-yellow-500 font-bold">${item.value}</div>
                            </div>
                        ))}
                        {props.inventory.length === 0 && (
                            <div className="col-span-3 text-center text-slate-500 text-sm py-10 italic">
                                Giỏ cá trống.
                            </div>
                        )}
                    </div>
                </div>
            )}

        </div>
        
        {renderBottomNav()}
    </div>
  );
};

const NavBtn: React.FC<{ icon: string, label: string, active: boolean, onClick: () => void }> = ({ icon, label, active, onClick }) => (
    <button onClick={onClick} className={`flex flex-col items-center justify-center w-full h-full transition-colors ${active ? 'text-cyan-400' : 'text-slate-500'}`}>
        <span className={`text-2xl mb-1 ${active ? 'scale-110' : ''} transition-transform`}>{icon}</span>
        <span className="text-[10px] font-bold">{label}</span>
    </button>
);

const getFishIcon = (type: any) => {
    switch(type) {
        case 'simple': return '🐟';
        case 'tuna': return '🦈';
        case 'shark': return '🦈';
        case 'octopus': return '🐙';
        case 'serpent': return '🐉';
        case 'blob': return '🦠';
        default: return '🐠';
    }
}
