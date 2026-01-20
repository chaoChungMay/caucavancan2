
import React from 'react';

interface Props {
    onPress: () => void;
    onRelease: () => void;
    active: boolean;
}

export const ButtonEase: React.FC<Props> = ({ onPress, onRelease, active }) => {
    return (
        <button
            onTouchStart={(e) => { e.preventDefault(); onPress(); }}
            onTouchEnd={(e) => { e.preventDefault(); onRelease(); }}
            onMouseDown={onPress}
            onMouseUp={onRelease}
            className={`w-16 h-16 rounded-full border-2 border-white shadow-lg flex items-center justify-center transition-all ${active ? 'bg-orange-600 scale-95' : 'bg-orange-500'}`}
        >
            <span className="text-xl font-bold text-white">NHẢ</span>
        </button>
    );
};
