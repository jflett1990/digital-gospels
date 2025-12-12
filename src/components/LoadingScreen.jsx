import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingScreen = ({ onComplete }) => {
    const [text, setText] = useState('');
    const [phase, setPhase] = useState(0);

    const bootSequence = [
        "INITIALIZING CONNECTION...",
        "ESTABLISHING HANDSHAKE WITH SERVER: 0xDEADBEEF",
        "WARNING: INTEGRITY COMPROMISED",
        "BYPASSING FIREWALL...",
        "ACCESS GRANTED."
    ];

    useEffect(() => {
        let currentLine = 0;
        let currentChar = 0;
        let timeout;

        const typeWriter = () => {
            if (currentLine < bootSequence.length) {
                const line = bootSequence[currentLine];

                if (currentChar < line.length) {
                    setText(prev => {
                        // If starting a new line, append newline
                        if (currentChar === 0 && currentLine > 0) {
                            return prev + '\n' + line[currentChar];
                        }
                        return prev + line[currentChar];
                    });
                    currentChar++;
                    timeout = setTimeout(typeWriter, 30 + Math.random() * 50); // Random typing speed
                } else {
                    currentLine++;
                    currentChar = 0;
                    timeout = setTimeout(typeWriter, 500); // Pause between lines
                }
            } else {
                setTimeout(() => {
                    setPhase(1);
                    setTimeout(onComplete, 1000);
                }, 1500);
            }
        };

        timeout = setTimeout(typeWriter, 1000);

        return () => clearTimeout(timeout);
    }, []);

    return (
        <AnimatePresence>
            {phase === 0 && (
                <motion.div
                    className="fixed inset-0 bg-terminal-black flex items-center justify-center p-8 z-50"
                    exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
                    transition={{ duration: 1 }}
                >
                    <div className="w-full max-w-2xl font-mono text-terminal-green text-lg md:text-xl whitespace-pre-wrap leading-relaxed shadow-[0_0_20px_rgba(51,255,0,0.2)] p-6 border border-terminal-green/30 bg-black/50 backdrop-blur-sm">
                        {text}
                        <motion.span
                            animate={{ opacity: [0, 1, 0] }}
                            transition={{ repeat: Infinity, duration: 0.8 }}
                            className="inline-block w-3 h-5 bg-terminal-green ml-1 align-middle"
                        />
                    </div>

                    {/* CRT Scanline Overlay */}
                    <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-50 bg-[length:100%_2px,3px_100%] pointer-events-none" />
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default LoadingScreen;
