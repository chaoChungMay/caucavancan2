
import React from 'react';

interface Props {
    onPress: () => void;
}

export const ButtonCast: React.FC<Props> = ({ onPress }) => {
    return (
        <button
            onClick={onPress}
            className="w-24 h-24 rounded-full border-4 border-white shadow-[0_0_20px_cyan] flex items-center justify-center bg-gradient-to-br from-cyan-500 to-blue-600 animate-pulse active:scale-95 transition-transform"
        >
            <span className="text-4xl font-bold text-white drop-shadow-md">CAST</span>
        </button>
    );
};
