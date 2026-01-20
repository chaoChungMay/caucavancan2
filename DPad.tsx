
import React from 'react';

interface Props {
    onDirection: (dir: 'up' | 'down' | 'left' | 'right', active: boolean) => void;
}

export const DPad: React.FC<Props> = ({ onDirection }) => {
    const btnClass = "w-12 h-12 bg-slate-800/80 border border-slate-500 rounded flex items-center justify-center text-white active:bg-cyan-600 active:scale-95 touch-none select-none";
    
    const handleStart = (dir: 'up' | 'down' | 'left' | 'right') => (e: React.TouchEvent | React.MouseEvent) => {
        // Prevent default only for touch events to stop scrolling/zooming, 
        // but allow mouse events to propagate if needed (though usually we prevent default for games)
        if (e.type === 'touchstart') e.preventDefault();
        onDirection(dir, true);
    };
    
    const handleEnd = (dir: 'up' | 'down' | 'left' | 'right') => (e: React.TouchEvent | React.MouseEvent) => {
        if (e.type === 'touchend') e.preventDefault();
        onDirection(dir, false);
    };

    return (
        <div className="flex flex-col items-center gap-1 p-2 bg-black/20 rounded-full backdrop-blur-sm pointer-events-auto">
            <button 
                className={btnClass}
                onTouchStart={handleStart('up')} onTouchEnd={handleEnd('up')}
                onMouseDown={handleStart('up')} onMouseUp={handleEnd('up')}
                onMouseLeave={handleEnd('up')}
            >
                ▲
            </button>
            <div className="flex gap-1">
                <button 
                    className={btnClass}
                    onTouchStart={handleStart('left')} onTouchEnd={handleEnd('left')}
                    onMouseDown={handleStart('left')} onMouseUp={handleEnd('left')}
                    onMouseLeave={handleEnd('left')}
                >
                    ◀
                </button>
                <button 
                    className={btnClass}
                    onTouchStart={handleStart('down')} onTouchEnd={handleEnd('down')}
                    onMouseDown={handleStart('down')} onMouseUp={handleEnd('down')}
                    onMouseLeave={handleEnd('down')}
                >
                    ▼
                </button>
                <button 
                    className={btnClass}
                    onTouchStart={handleStart('right')} onTouchEnd={handleEnd('right')}
                    onMouseDown={handleStart('right')} onMouseUp={handleEnd('right')}
                    onMouseLeave={handleEnd('right')}
                >
                    ▶
                </button>
            </div>
        </div>
    );
};
