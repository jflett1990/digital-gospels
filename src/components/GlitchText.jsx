import React from 'react';
import { motion } from 'framer-motion';

const GlitchText = ({ text, as: Component = 'span', className = '', trigger = false, severity = 'low' }) => {
    // Determine animation classes based on severity
    const glitch1Class = severity === 'high' ? 'animate-glitch-severe' : 'animate-glitch-1';
    const glitch2Class = severity === 'high' ? 'animate-glitch-severe' : 'animate-glitch-2';

    // Determine when to show glitch: on hover (group-hover) or when triggered
    const activeClass = trigger ? 'opacity-70' : 'opacity-0 group-hover:opacity-70';
    const activeAnim1 = trigger ? glitch1Class : `group-hover:${glitch1Class}`;
    const activeAnim2 = trigger ? glitch2Class : `group-hover:${glitch2Class}`;

    return (
        <Component className={`relative inline-block group ${className}`}>
            <span className="relative z-10">{text}</span>

            {/* Glitch Layer 1 - Red Shift */}
            <span
                className={`absolute top-0 left-0 -z-10 w-full h-full text-terminal-red ${activeClass} ${activeAnim1} select-none`}
                aria-hidden="true"
            >
                {text}
            </span>

            {/* Glitch Layer 2 - Blue Shift */}
            <span
                className={`absolute top-0 left-0 -z-10 w-full h-full text-blue-500 ${activeClass} ${activeAnim2} select-none`}
                aria-hidden="true"
            >
                {text}
            </span>
        </Component>
    );
};

export default GlitchText;
