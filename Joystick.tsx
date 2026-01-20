
import React, { useState, useRef, useEffect } from 'react';

interface Props {
    onMove: (data: { x: number, y: number }) => void;
}

export const Joystick: React.FC<Props> = ({ onMove }) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [isDragging, setIsDragging] = useState(false);
    
    // Config
    const maxRadius = 40; // Max distance the stick can move from center

    const handleStart = (e: React.TouchEvent | React.MouseEvent) => {
        // Prevent default to stop scrolling
        // e.preventDefault(); // Sometimes problematic in React 18 with passive events, handled by style touch-action: none usually.
        setIsDragging(true);
        updatePosition(e);
    };

    const handleMoveEvent = (e: React.TouchEvent | React.MouseEvent) => {
        if (!isDragging) return;
        updatePosition(e);
    };

    const handleEnd = () => {
        setIsDragging(false);
        setPosition({ x: 0, y: 0 });
        onMove({ x: 0, y: 0 });
    };

    const updatePosition = (e: React.TouchEvent | React.MouseEvent) => {
        if (!containerRef.current) return;

        let clientX, clientY;
        if ('touches' in e) {
            clientX = e.touches[0].clientX;
            clientY = e.touches[0].clientY;
        } else {
            clientX = (e as React.MouseEvent).clientX;
            clientY = (e as React.MouseEvent).clientY;
        }

        const rect = containerRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const dx = clientX - centerX;
        const dy = clientY - centerY;
        const distance = Math.sqrt(dx * dx + dy * dy);

        let x = dx;
        let y = dy;

        // Clamp to radius
        if (distance > maxRadius) {
            const angle = Math.atan2(dy, dx);
            x = Math.cos(angle) * maxRadius;
            y = Math.sin(angle) * maxRadius;
        }

        setPosition({ x, y });
        
        // Normalize (-1 to 1)
        onMove({
            x: x / maxRadius,
            y: y / maxRadius
        });
    };

    // Global listeners for drag consistency outside the div
    useEffect(() => {
        const moveHandler = (e: TouchEvent | MouseEvent) => {
            if (isDragging) {
                // Manually call update logic adapted for global event
                // We need access to the container ref, which is available in closure
                // But we need to duplicate the logic or extract it.
                // For simplicity in React, we often bind to window if dragging starts.
                // However, attaching to the div itself is often enough for fixed UI if the finger doesn't wander too far off, 
                // but strictly proper implementation uses window listeners.
                
                // Adapting handleMoveEvent logic for native event
                let clientX, clientY;
                if ('touches' in e) {
                    clientX = e.touches[0].clientX;
                    clientY = e.touches[0].clientY;
                } else {
                    clientX = (e as MouseEvent).clientX;
                    clientY = (e as MouseEvent).clientY;
                }

                if (!containerRef.current) return;
                const rect = containerRef.current.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;

                const dx = clientX - centerX;
                const dy = clientY - centerY;
                const distance = Math.sqrt(dx * dx + dy * dy);

                let x = dx;
                let y = dy;

                if (distance > maxRadius) {
                    const angle = Math.atan2(dy, dx);
                    x = Math.cos(angle) * maxRadius;
                    y = Math.sin(angle) * maxRadius;
                }

                setPosition({ x, y });
                onMove({ x: x / maxRadius, y: y / maxRadius });
            }
        };

        const upHandler = () => {
            if (isDragging) handleEnd();
        };

        if (isDragging) {
            window.addEventListener('touchmove', moveHandler);
            window.addEventListener('touchend', upHandler);
            window.addEventListener('mousemove', moveHandler);
            window.addEventListener('mouseup', upHandler);
        }

        return () => {
            window.removeEventListener('touchmove', moveHandler);
            window.removeEventListener('touchend', upHandler);
            window.removeEventListener('mousemove', moveHandler);
            window.removeEventListener('mouseup', upHandler);
        };
    }, [isDragging]);

    return (
        <div 
            ref={containerRef}
            className="w-32 h-32 rounded-full bg-slate-900/50 border-2 border-slate-500 backdrop-blur-sm flex items-center justify-center touch-none relative shadow-[0_0_15px_rgba(0,0,0,0.5)]"
            onTouchStart={handleStart}
            onMouseDown={handleStart}
        >
            {/* Center Decor */}
            <div className="absolute w-2 h-2 bg-slate-500/50 rounded-full" />
            
            {/* Stick */}
            <div 
                className="w-12 h-12 rounded-full bg-gradient-to-b from-slate-300 to-slate-500 shadow-lg border border-slate-400 absolute transition-transform duration-75 ease-out"
                style={{
                    transform: `translate(${position.x}px, ${position.y}px)`
                }}
            >
                {/* Stick Gloss */}
                <div className="w-10 h-6 bg-white/20 rounded-full mx-auto mt-1 blur-[1px]" />
            </div>
        </div>
    );
};
