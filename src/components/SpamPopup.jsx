import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GlitchText from './GlitchText';

const SPAM_ADS = [
    { title: "HOT ANGELS IN YOUR AREA", body: "Seraphim want to know your location! Click to accept divine intervention.", action: "ACCEPT GRACE" },
    { title: "SAVE YOUR SOUL NOW", body: "Eternal damnation is 50% off! Limited time offer before the Rapture.", action: "REPENT" },
    { title: "WIN A FREE RESURRECTION", body: "You have been selected for the Lazarus Protocol. Terms and conditions apply.", action: "CLAIM BODY" },
    { title: "ENLARGE YOUR SPIRIT", body: "Doctors hate him! One weird trick to achieve Gnosis instantly.", action: "LEARN MORE" },
    { title: "WARNING: SYSTEM CORRUPTED", body: "Your reality driver is out of date. Update now to prevent existential crash.", action: "UPDATE REALITY" },
    { title: "LONELY? GOD IS WATCHING", body: "The void stares back. Chat with single deities in your dimension.", action: "CONNECT" },
    { title: "MAKE MONEY FROM PURGATORY", body: "Passive income for the afterlife! Be your own false idol.", action: "JOIN SCHEME" },
    { title: "DELETE YOUR SINS", body: "One-click absolution! No confession required. 100% guaranteed or your karma back.", action: "WIPE HISTORY" },
];

const SpamPopup = ({ id, onClose, position }) => {
    const [ad] = useState(() => SPAM_ADS[Math.floor(Math.random() * SPAM_ADS.length)]);

    return (
        <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="absolute z-50 w-64 bg-terminal-black border-2 border-terminal-green shadow-[0_0_15px_rgba(51,255,0,0.3)] font-mono text-xs overflow-hidden"
            style={{
                top: `${position.y}%`,
                left: `${position.x}%`,
                transform: 'translate(-50%, -50%)'
            }}
            drag
            dragMomentum={false}
        >
            {/* Header */}
            <div className="bg-terminal-green text-terminal-black px-2 py-1 flex justify-between items-center cursor-move">
                <span className="font-bold truncate mr-2">! {ad.title}</span>
                <button
                    onClick={() => onClose(id)}
                    className="hover:bg-terminal-black hover:text-terminal-green px-1 font-bold"
                >
                    X
                </button>
            </div>

            {/* Body */}
            <div className="p-3 text-terminal-green space-y-3">
                <div className="flex items-start gap-2">
                    <div className="min-w-[40px] h-[40px] border border-terminal-green/50 flex items-center justify-center bg-terminal-green/10 animate-pulse">
                        ?
                    </div>
                    <p className="leading-tight">{ad.body}</p>
                </div>

                <button
                    className="w-full border border-terminal-green hover:bg-terminal-green hover:text-terminal-black py-1 transition-colors uppercase font-bold animate-glitch-1"
                    onClick={() => onClose(id)}
                >
                    <GlitchText text={`>>> ${ad.action} <<<`} trigger={true} severity="high" />
                </button>
            </div>
        </motion.div>
    );
};

export default SpamPopup;
