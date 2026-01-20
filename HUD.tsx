
import React, { useEffect } from 'react';
import { Character, Skill } from '../types';

interface HUDProps {
  tension: number; // 0-100
  stamina: number;
  maxStamina: number;
  score: number;
  combo: number;
  character: Character;
  onSkillUse: (skill: Skill) => void;
  onPause: () => void;
  energy: number;
  maxEnergy: number;
  isSkillLocked?: boolean;
}

export const HUD: React.FC<HUDProps> = ({ 
  tension, stamina, maxStamina, score, combo, character, onSkillUse, onPause, energy, maxEnergy, isSkillLocked
}) => {
  
  const tensionColor = tension > 80 ? 'bg-red-600' : (tension > 50 ? 'bg-yellow-500' : 'bg-green-500');
  const tensionAnim = tension > 80 ? 'animate-pulse' : '';

  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-4">
      {/* TOP BAR */}
      <div className="flex justify-between items-start pointer-events-auto">
        <div className="bg-slate-900/80 p-3 rounded-lg border border-slate-700 backdrop-blur-sm text-white min-w-[150px]">
          <div className="text-xs text-slate-400 uppercase">Sản Lượng</div>
          <div className="text-2xl font-bold text-yellow-400">{score} kg</div>
          {combo > 1 && (
            <div className="mt-1 text-sm font-bold text-cyan-400 animate-pulse">
              COMBO x{combo} <span className="text-xs text-slate-300">(+{Math.round((combo - 1) * 10)}%)</span>
            </div>
          )}
        </div>
        
        {/* PLAYER ENERGY BAR (Top Right near Pause) */}
        <div className="flex flex-col items-end gap-2">
            <button 
              onClick={onPause}
              className="bg-slate-900/80 w-10 h-10 rounded-full flex items-center justify-center border border-slate-700 text-white hover:bg-slate-700"
            >
              ⏸
            </button>
            
            <div className="bg-slate-900/80 p-2 rounded-lg border border-slate-600 min-w-[150px]">
                <div className="text-xs text-blue-300 uppercase font-bold mb-1">Năng Lượng</div>
                <div className="w-full h-4 bg-slate-800 rounded-full overflow-hidden relative">
                    <div 
                        className="h-full bg-blue-500 transition-all duration-300" 
                        style={{ width: `${(energy / maxEnergy) * 100}%` }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center text-[10px] text-white font-mono">
                        {Math.floor(energy)}/{maxEnergy}
                    </div>
                </div>
            </div>
        </div>
      </div>

      {/* VERTICAL TENSION BAR (Bottom Right) */}
      <div className="absolute bottom-24 right-4 bg-slate-900/90 p-2 rounded-full border-2 border-slate-600 w-12 h-64 flex flex-col justify-end items-center pointer-events-auto">
          <div className="relative w-full h-full bg-slate-800 rounded-full overflow-hidden">
             <div 
                className={`absolute bottom-0 left-0 right-0 transition-all duration-100 ease-out ${tensionColor} ${tensionAnim}`}
                style={{ height: `${Math.min(100, tension)}%` }}
             ></div>
          </div>
          <div className={`mt-2 text-xs font-bold ${tension > 80 ? 'text-red-500 animate-blink' : 'text-white'}`}>
            {Math.round(tension)}%
          </div>
          <div className="text-[10px] text-slate-400 uppercase tracking-widest -rotate-90 mt-4 whitespace-nowrap">Lực Căng</div>
      </div>

      {/* BOTTOM BAR: CONTROLS & SKILLS */}
      <div className="flex justify-between items-end pointer-events-auto">
         {/* Skills */}
         <div className="flex gap-3 mx-auto mb-4">
            {character.skills.map(skill => (
               <SkillButton key={skill.id} skill={skill} onUse={onSkillUse} currentEnergy={energy} isLocked={isSkillLocked} />
            ))}
         </div>
      </div>
    </div>
  );
};

const SkillButton: React.FC<{ skill: Skill; onUse: (s: Skill) => void; currentEnergy: number; isLocked?: boolean }> = ({ skill, onUse, currentEnergy, isLocked }) => {
  const [cd, setCd] = React.useState(0);

  useEffect(() => {
    if (cd > 0) {
      const interval = setInterval(() => setCd(prev => Math.max(0, prev - 1)), 1000);
      return () => clearInterval(interval);
    }
  }, [cd]);

  const hasEnergy = currentEnergy >= (skill.energyCost || 0);
  const isDisabled = cd > 0 || !hasEnergy || isLocked;

  const handleClick = () => {
    if (!isDisabled) {
      onUse(skill);
      setCd(skill.cooldown);
    }
  };

  return (
    <div className="flex flex-col items-center">
        <button 
        onClick={handleClick}
        disabled={isDisabled}
        className={`relative w-20 h-20 rounded-full border-2 flex items-center justify-center text-3xl transition-all shadow-lg
            ${isDisabled ? 'bg-slate-800 border-slate-600 opacity-50 cursor-not-allowed' : 
            'bg-cyan-900 border-cyan-400 hover:scale-110 hover:bg-cyan-800 cursor-pointer'}
        `}
        >
        {skill.icon}
        {cd > 0 ? (
            <div className="absolute inset-0 flex items-center justify-center bg-black/60 rounded-full text-white text-sm font-bold">
            {cd}
            </div>
        ) : isLocked ? (
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-full text-white text-xs font-bold uppercase">
            BUSY
            </div>
        ) : null}
        </button>
        <span className={`text-[10px] font-bold mt-1 px-1 rounded ${hasEnergy ? 'text-blue-300 bg-black/50' : 'text-red-400 bg-black/50'}`}>
            {skill.energyCost} NL
        </span>
    </div>
  );
};
