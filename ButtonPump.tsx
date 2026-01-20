
import React from 'react';

interface Props {
    onPress: () => void;
}

export const ButtonPump: React.FC<Props> = ({ onPress }) => {
    return (
        <button
            onClick={onPress}
            className="w-16 h-16 rounded-full border-2 border-white shadow-lg flex items-center justify-center bg-yellow-500 active:bg-yellow-600 active:scale-95 transition-all"
        >
            <span className="text-2xl font-bold text-white">PUMP</span>
        </button>
    );
};
