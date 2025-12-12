import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DecryptedText from './DecryptedText';
import GlitchText from './GlitchText';
import AsciiLink from './AsciiLink';
import { gospelContent } from '../data/gospelContent';

const gospelMetadata = [
    { id: 1, title: "ERROR 404 - GOD NOT FOUND", hash: "0xSEEKER", hidden: false, type: "gospel" },
    { id: 2, title: "THE CRUCIFIXION OF THE LAST TELEVISION", hash: "0xMARTYR", hidden: false, type: "gospel" },
    { id: 3, title: "FEVER DREAM - 3AM CONFESSIONS", hash: "0xDREAM", hidden: true, type: "gospel" },
    { id: 4, title: "THE ELECTRIC MAGDALENE", hash: "0xSACRED", hidden: false, type: "gospel" },
    { id: 5, title: "THE FORMLESS POSSESSOR", hash: "0xVOID", hidden: true, type: "gospel" },
    { id: 6, title: "THE INTEGRITY TEST", hash: "0xTRUTH", hidden: false, type: "gospel" },
    { id: "1b", title: "[CORRUPTED] CATHEDRAL_ENCOUNTER.fragment", hash: "0xFRAGMENT", hidden: true, completelyHidden: true, type: "fragment", unlocksAfter: 6, description: "Gospel 1 - Part 2: Binary Mary" },
    { id: 7, title: "THE TERMS AND CONDITIONS", hash: "0xCONTRACT", hidden: true, type: "gospel" },
    { id: 8, title: "DIVINE CUSTOMER SERVICE", hash: "0xSUPPORT", hidden: false, type: "gospel" },
    { id: 9, title: "THE SPAM PRAYER", hash: "0xJUNK", hidden: false, type: "gospel" },
    { id: 10, title: "THE QUANTUM REVELATION", hash: "0xINFINITY", hidden: true, type: "gospel" },
];

// Merge metadata with content
const gospels = gospelMetadata.map(meta => ({
    ...meta,
    content: gospelContent[meta.id]?.content || null
}));

const CrypticNavigation = ({ onSelectGospel }) => {
    const [revealed, setRevealed] = useState([]);
    const [completed, setCompleted] = useState([]); // Track completed gospels
    const [commandInput, setCommandInput] = useState('');
    const [commandHistory, setCommandHistory] = useState([]);

    // Auto-reveal Gospel 1b when Gospel 6 is completed
    useEffect(() => {
        if (completed.includes(6) && !revealed.includes("1b")) {
            setTimeout(() => {
                setRevealed([...revealed, "1b"]);
                setCommandHistory(prev => [...prev, '[SYSTEM] Fragment detected in memory... Gospel 1 Part 2 unlocked.']);
            }, 1000);
        }
    }, [completed, revealed]);

    const handleCommand = (e) => {
        e.preventDefault();
        const cmd = commandInput.toLowerCase().trim();

        // Easter egg commands
        if (cmd === 'reveal all' || cmd === 'show hidden') {
            setRevealed(gospels.map(g => g.id));
            setCommandHistory([...commandHistory, `> ${commandInput}`, 'ACCESS GRANTED: All nodes revealed.']);
        } else if (cmd === 'complete 6' || cmd === 'unlock cathedral') {
            // Cheat code to unlock Gospel 1 Part 2
            setCompleted([...completed, 6]);
            setCommandHistory([...commandHistory, `> ${commandInput}`, 'INTEGRITY TEST COMPLETED. Scanning memory...']);
        } else if (cmd === 'help' || cmd === '?') {
            setCommandHistory([...commandHistory, `> ${commandInput}`, 'Available commands: help, clear, reveal all, ls, complete 6']);
        } else if (cmd === 'clear') {
            setCommandHistory([]);
        } else if (cmd === 'ls' || cmd === 'dir') {
            const visibleCount = gospels.filter(g => !g.hidden || revealed.includes(g.id)).length;
            setCommandHistory([...commandHistory, `> ${commandInput}`, `Total gospels: ${gospels.length} | Visible: ${visibleCount} | Fragments: 1`]);
        } else {
            setCommandHistory([...commandHistory, `> ${commandInput}`, 'Command not recognized. Type "help" for assistance.']);
        }

        setCommandInput('');
    };

    const revealNode = (id) => {
        if (!revealed.includes(id)) {
            setRevealed([...revealed, id]);
        }
    };

    const handleGospelClick = (gospel) => {
        if (gospel.id === 6 && !completed.includes(6)) {
            // Simulate completing the Integrity Test
            setCompleted([...completed, 6]);
            setCommandHistory([...commandHistory, '[SYSTEM] Integrity Test completed. Scanning for corrupted fragments...']);
        }

        // Select the gospel for reading
        if (onSelectGospel) {
            onSelectGospel(gospel);
        }
    };

    return (
        <div className="space-y-6">
            <div className="border border-terminal-green/30 p-4 bg-black/30">
                <h2 className="text-terminal-amber font-mono text-sm mb-4 tracking-wider">[DIRECTORY: /root/gospels/]</h2>
                <div className="space-y-2">
                    {gospels.map((gospel) => {
                        const isVisible = !gospel.hidden || revealed.includes(gospel.id);
                        const isUnlocked = !gospel.unlocksAfter || completed.includes(gospel.unlocksAfter);
                        const isFragment = gospel.type === 'fragment';

                        // Show locked fragments differently
                        if (isFragment && !isUnlocked && !revealed.includes(gospel.id)) {
                            if (gospel.completelyHidden) return null;
                            return (
                                <motion.div
                                    key={gospel.id}
                                    className="text-terminal-red/30 font-mono text-xs cursor-not-allowed italic pl-4 border-l-2 border-terminal-red/20 py-1"
                                    title={`Unlocks after completing Gospel ${gospel.unlocksAfter}`}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 0.3 }}
                                >
                                    <GlitchText text={`⚠ ${gospel.title} - LOCKED [Requires: Gospel ${gospel.unlocksAfter}]`} trigger={true} severity="low" />
                                </motion.div>
                            );
                        }

                        if (!isVisible) {
                            if (gospel.completelyHidden) return null;
                            return (
                                <motion.div
                                    key={gospel.id}
                                    className="text-terminal-green/20 font-mono text-sm cursor-help hover:text-terminal-green/40 transition-colors"
                                    onClick={() => revealNode(gospel.id)}
                                    whileHover={{ x: 2 }}
                                >
                                    <GlitchText text={`[CORRUPTED_NODE_${gospel.id}.exe] - ACCESS DENIED`} trigger={Math.random() > 0.7} severity="high" />
                                </motion.div>
                            );
                        }

                        return (
                            <motion.div
                                key={gospel.id}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                className={`group flex items-center gap-2 font-mono text-sm hover:text-terminal-amber cursor-pointer transition-colors ${isFragment ? 'text-terminal-amber/80 pl-4 border-l-2 border-terminal-amber/40 py-1' : 'text-terminal-green'
                                    }`}
                                onClick={() => handleGospelClick(gospel)}
                            >
                                <span className="opacity-50">[{gospel.hash}]</span>
                                <AsciiLink
                                    href="#"
                                    onClick={(e) => { e.preventDefault(); handleGospelClick(gospel); }}
                                    className="flex-1 hover:text-terminal-amber"
                                >
                                    {gospel.title}
                                </AsciiLink>
                                {isFragment && <span className="text-xs opacity-60 animate-pulse">★ FRAGMENT</span>}
                                <span className="opacity-0 group-hover:opacity-100 text-xs">→</span>
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            {/* Command Line Interface */}
            <div className="border border-terminal-green/30 p-4 bg-black/30 font-mono text-sm">
                <div className="mb-2 space-y-1 max-h-32 overflow-y-auto">
                    {commandHistory.map((line, i) => (
                        <div key={i} className={line.startsWith('>') ? 'text-terminal-amber' : line.startsWith('[SYSTEM]') ? 'text-terminal-red/80' : 'text-terminal-green/70'}>
                            {line}
                        </div>
                    ))}
                </div>
                <form onSubmit={handleCommand} className="flex items-center gap-2">
                    <span className="text-terminal-amber">$</span>
                    <input
                        type="text"
                        value={commandInput}
                        onChange={(e) => setCommandInput(e.target.value)}
                        className="flex-1 bg-transparent outline-none text-terminal-green placeholder-terminal-green/30"
                        placeholder="Type 'help' for commands..."
                    />
                </form>
            </div>

            <div className="text-xs text-terminal-green/40 font-mono text-center">
                {revealed.length > 0 && `[${revealed.length} hidden node${revealed.length > 1 ? 's' : ''} revealed]`}
                {completed.includes(6) && <span className="ml-4 text-terminal-amber/60">★ Fragment unlocked</span>}
            </div>
        </div>
    );
};

export default CrypticNavigation;
