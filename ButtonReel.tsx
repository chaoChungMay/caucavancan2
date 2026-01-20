
import React from 'react';

interface Props {
    onPress: () => void;
    onRelease: () => void;
    active: boolean;
}

export const ButtonReel: React.FC<Props> = ({ onPress, onRelease, active }) => {
    return (
        <button
            onTouchStart={(e) => { e.preventDefault(); onPress(); }}
            onTouchEnd={(e) => { e.preventDefault(); onRelease(); }}
            onMouseDown={onPress}
            onMouseUp={onRelease}
            className={`w-20 h-20 rounded-full border-4 border-white shadow-lg flex items-center justify-center transition-all ${active ? 'bg-green-600 scale-95' : 'bg-green-500'}`}
        >
            <span className="text-3xl">🎣</span>
        </button>
    );
};
