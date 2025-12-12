import React from 'react';
import { motion } from 'framer-motion';

const TerminalLayout = ({ children }) => {
    return (
        <div className="relative w-full h-screen overflow-hidden bg-terminal-black text-terminal-green font-mono">
            {/* CRT Overlay Elements */}
            <div className="overlay"></div>
            <div className="scanline"></div>

            <div className="wrapper">
                <div className="content clearfix h-full flex flex-col">
                    {/* Header / Status Bar */}
                    <header className="flex justify-between items-center border-b border-terminal-green/30 pb-2 mb-4 shrink-0">
                        <div className="flex items-center gap-4">
                            <span className="text-terminal-amber font-bold">TERMINAL_01</span>
                            <span className="text-xs opacity-60">STATUS: ONLINE</span>
                        </div>
                        <div className="text-xs opacity-60">
                            HASH: 0xRESURRECTED
                        </div>
                    </header>

                    {/* Main Content Area */}
                    <main className="flex-1 overflow-y-auto relative custom-scrollbar">
                        {children}
                    </main>

                    {/* Footer / Command Line */}
                    <footer className="mt-4 border-t border-terminal-green/30 pt-2 shrink-0">
                        <div className="flex items-center gap-2">
                            <span className="text-terminal-amber">{'>'}</span>
                            <span className="animate-pulse">_</span>
                        </div>
                    </footer>
                </div>
            </div>
        </div>
    );
};

export default TerminalLayout;
