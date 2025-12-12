import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const CHARS = '!@#$%^&*()_+-=[]{}|;:\'",./<>?0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

const DecryptedText = ({ text, className = '', speed = 50, revealDirection = 'random' }) => {
    const [displayText, setDisplayText] = useState('');
    const [isHovered, setIsHovered] = useState(false);
    const intervalRef = useRef(null);
    const iterationsRef = useRef(0);

    // Initial scramble
    useEffect(() => {
        setDisplayText(text.split('').map(() => CHARS[Math.floor(Math.random() * CHARS.length)]).join(''));
    }, [text]);

    const startDecryption = () => {
        clearInterval(intervalRef.current);
        iterationsRef.current = 0;

        intervalRef.current = setInterval(() => {
            setDisplayText(prev =>
                text.split('').map((char, index) => {
                    if (index < iterationsRef.current) {
                        return text[index];
                    }
                    return CHARS[Math.floor(Math.random() * CHARS.length)];
                }).join('')
            );

            if (iterationsRef.current >= text.length) {
                clearInterval(intervalRef.current);
            }

            iterationsRef.current += 1 / 3; // Controls the speed of the "wave"
        }, speed);
    };

    const scramble = () => {
        clearInterval(intervalRef.current);
        intervalRef.current = setInterval(() => {
            setDisplayText(text.split('').map(() => CHARS[Math.floor(Math.random() * CHARS.length)]).join(''));
        }, 100);
    };

    // Auto-decrypt on mount for effect, or wait for interaction?
    // Let's make it interactive: Scrambled by default, decrypts on hover.

    useEffect(() => {
        if (isHovered) {
            startDecryption();
        } else {
            // Optional: Re-scramble when mouse leaves? Or stay decrypted?
            // Let's stay decrypted for readability, but maybe re-scramble slowly if we wanted to be annoying (cryptic).
            // For now, let's just keep it decrypted once hovered, or maybe reset.
            // Let's reset to scramble to force interaction.
            setDisplayText(text.split('').map(() => CHARS[Math.floor(Math.random() * CHARS.length)]).join(''));
        }
        return () => clearInterval(intervalRef.current);
    }, [isHovered, text]);

    return (
        <motion.span
            className={`inline-block cursor-pointer font-mono ${className}`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            initial={{ opacity: 0.8 }}
            whileHover={{ opacity: 1, textShadow: "0 0 8px rgba(51, 255, 0, 0.8)" }}
        >
            {displayText}
        </motion.span>
    );
};

export default DecryptedText;
