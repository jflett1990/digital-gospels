import React from 'react';
import { motion } from 'framer-motion';

// Function to style different text elements with colors
const renderStyledLine = (line, lineIndex) => {
    const trimmed = line.trim();

    // Empty line
    if (!trimmed) {
        return <br key={lineIndex} />;
    }

    // Bracket headers like [HASH: 0xSEEKER] or [TIMESTAMP: ...]
    if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
        return (
            <div key={lineIndex} className="text-terminal-red my-2">
                {trimmed}
            </div>
        );
    }

    // Error messages
    if (trimmed.startsWith('ERROR') || trimmed.includes('ERROR:') || trimmed.startsWith('WARNING')) {
        return (
            <div key={lineIndex} className="text-terminal-red">
                {trimmed}
            </div>
        );
    }

    // Code-like content (indented or specific patterns)
    if (
        trimmed.startsWith('if ') ||
        trimmed.startsWith('else') ||
        trimmed.startsWith('def ') ||
        trimmed.startsWith('return ') ||
        trimmed.startsWith('raise ') ||
        trimmed.startsWith('throw ') ||
        trimmed.startsWith('//') ||
        trimmed.startsWith('#') && !trimmed.startsWith('# ') ||
        trimmed.startsWith('}') ||
        trimmed.startsWith('{') ||
        /^[01]{8}/.test(trimmed) || // Binary
        trimmed.match(/^\w+\s*[=:]\s*/) // Assignment-like
    ) {
        return (
            <div key={lineIndex} className="text-cyan-400 font-mono pl-4 my-1">
                {trimmed}
            </div>
        );
    }

    // Section headers (ALL CAPS lines)
    if (trimmed === trimmed.toUpperCase() && trimmed.length > 5 && trimmed.length < 80 && !trimmed.startsWith('[')) {
        return (
            <div key={lineIndex} className="text-terminal-amber font-bold mt-4 mb-2">
                {trimmed}
            </div>
        );
    }

    // Quoted speech/dialogue
    if (trimmed.startsWith('"') || trimmed.startsWith('"')) {
        return (
            <div key={lineIndex} className="text-terminal-green/80 italic">
                {trimmed}
            </div>
        );
    }

    // Speaker labels like "PROSECUTOR:", "DEFENSE:", etc.
    const speakerMatch = trimmed.match(/^([A-Z][A-Z\s\(\)]+):/);
    if (speakerMatch) {
        const speaker = speakerMatch[1];
        const rest = trimmed.slice(speaker.length + 1);

        // Assign different colors to different speakers
        let speakerColor = 'text-terminal-amber';
        if (speaker.includes('PROSECUTOR') || speaker.includes('CENSOR')) {
            speakerColor = 'text-terminal-red';
        } else if (speaker.includes('DEFENSE') || speaker.includes('SAINT')) {
            speakerColor = 'text-cyan-400';
        } else if (speaker.includes('JUDGE') || speaker.includes('GHOST')) {
            speakerColor = 'text-purple-400';
        } else if (speaker.includes('DEFENDANT') || speaker.includes('TELEVISION')) {
            speakerColor = 'text-yellow-300';
        } else if (speaker.includes('INTERVIEWER') || speaker.includes('APOSTLE')) {
            speakerColor = 'text-terminal-amber';
        } else if (speaker.includes('ELECTRIC') || speaker.includes('MAGDALENE')) {
            speakerColor = 'text-pink-400';
        } else if (speaker.includes('CLIPPY') || speaker.includes('SIRI') || speaker.includes('ALEXA')) {
            speakerColor = 'text-blue-400';
        } else if (speaker.includes('BINARY') || speaker.includes('MARY')) {
            speakerColor = 'text-fuchsia-400';
        } else if (speaker.includes('ORACLE')) {
            speakerColor = 'text-emerald-400';
        }

        return (
            <div key={lineIndex} className="my-1">
                <span className={`${speakerColor} font-bold`}>{speaker}:</span>
                <span className="text-terminal-green/90">{rest}</span>
            </div>
        );
    }

    // Hash/checksum lines
    if (trimmed.includes('0x') || trimmed.startsWith('HASH:') || trimmed.startsWith('CHECKSUM:')) {
        return (
            <div key={lineIndex} className="text-purple-400/80 font-mono">
                {trimmed}
            </div>
        );
    }

    // List items with special markers
    if (trimmed.startsWith('✓ ') || trimmed.startsWith('- ') || trimmed.startsWith('• ')) {
        return (
            <div key={lineIndex} className="text-terminal-green/90 pl-4">
                {trimmed}
            </div>
        );
    }

    // Default prose
    return (
        <div key={lineIndex} className="text-terminal-green/90">
            {trimmed}
        </div>
    );
};

const GospelReader = ({ gospel }) => {
    if (!gospel) {
        return (
            <div className="text-terminal-green/40 font-mono text-center py-12">
                [SELECT A GOSPEL TO BEGIN]
            </div>
        );
    }

    // Split content by lines and render each with appropriate styling
    const lines = gospel.content ? gospel.content.split('\n') : [];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
        >
            {/* Gospel Header */}
            <div className="border-b border-terminal-green/30 pb-4">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-terminal-amber/60 font-mono text-xs">[{gospel.hash}]</span>
                    <span className="text-terminal-green/40 font-mono text-xs">GOSPEL {gospel.id}</span>
                </div>
                <h1 className="text-3xl md:text-4xl font-serif text-terminal-amber tracking-tight">
                    {gospel.title}
                </h1>
            </div>

            {/* Gospel Content */}
            <div className="prose prose-invert prose-terminal max-w-none">
                <div className="font-mono text-sm md:text-base leading-relaxed space-y-1">
                    {lines.length > 0 ? (
                        lines.map((line, i) => renderStyledLine(line, i))
                    ) : (
                        <div className="text-terminal-red/60 italic">
                            [CONTENT CORRUPTED - UNABLE TO RENDER]
                        </div>
                    )}
                </div>
            </div>

            {/* Footer */}
            <div className="border-t border-terminal-green/30 pt-4 mt-8">
                <div className="text-terminal-green/40 font-mono text-xs text-center">
                    [END OF TRANSMISSION]
                </div>
            </div>
        </motion.div>
    );
};

export default GospelReader;
