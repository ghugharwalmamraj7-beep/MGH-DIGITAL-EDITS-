import React from 'react';

interface Props {
    children: React.ReactNode;
    className?: string;
    glow?: 'yellow' | 'cyan' | 'none';
    onClick?: () => void;
}

const GlassCard: React.FC<Props> = ({ children, className = '', glow = 'none', onClick }) => {
    const glowClasses = {
        yellow: 'shadow-[0_0_20px_rgba(255,214,0,0.15)] border-neon-yellow/30',
        cyan: 'shadow-[0_0_20px_rgba(0,224,255,0.15)] border-neon-cyan/30',
        none: 'border-white/10 hover:border-white/20'
    };

    return (
        <div 
            onClick={onClick}
            className={`glass-panel rounded-3xl p-6 transition-all duration-300 relative overflow-hidden ${glowClasses[glow]} ${className} ${onClick ? 'cursor-pointer hover:-translate-y-1' : ''}`}
        >
            {/* Ambient Light effect */}
            {glow === 'yellow' && <div className="absolute -top-10 -right-10 w-32 h-32 bg-neon-yellow/10 blur-[50px] rounded-full pointer-events-none" />}
            {glow === 'cyan' && <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-neon-cyan/10 blur-[50px] rounded-full pointer-events-none" />}
            
            <div className="relative z-10">
                {children}
            </div>
        </div>
    );
};

export default GlassCard;