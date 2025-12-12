import React, { useState, useEffect } from 'react';
import GlitchText from './GlitchText';

const CorruptedContent = ({ children, corruptionLevel = 'low' }) => {
    // corruptionLevel: 'low' (occasional glitches), 'medium' (frequent), 'high' (constant chaos)

    if (typeof children !== 'string') {
        return children;
    }

    const words = children.split(' ');

    return (
        <span>
            {words.map((word, index) => {
                // Determine if this word should be corrupted
                // Use a deterministic-ish way based on index to keep it stable during renders unless we want chaos
                // But for "glitch" effect, stable is better so it doesn't re-render constantly

                const randomVal = Math.random();
                let shouldGlitch = false;
                let severity = 'low';

                if (corruptionLevel === 'high' && randomVal > 0.7) {
                    shouldGlitch = true;
                    severity = 'high';
                } else if (corruptionLevel === 'medium' && randomVal > 0.85) {
                    shouldGlitch = true;
                    severity = Math.random() > 0.5 ? 'high' : 'low';
                } else if (corruptionLevel === 'low' && randomVal > 0.95) {
                    shouldGlitch = true;
                    severity = 'low';
                }

                // Special handling for specific "trigger" words in the lore
                const triggerWords = ['GOD', 'ERROR', '404', 'NULL', 'VOID', 'DELETE', 'CONSUME', 'PRAY', 'AMEN'];
                const cleanWord = word.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();

                if (triggerWords.includes(cleanWord)) {
                    shouldGlitch = true;
                    severity = 'high';
                }

                if (shouldGlitch) {
                    return (
                        <React.Fragment key={index}>
                            <GlitchText
                                text={word}
                                severity={severity}
                                trigger={Math.random() > 0.8} // Randomly trigger active glitching
                            />
                            {' '}
                        </React.Fragment>
                    );
                }

                return <span key={index}>{word} </span>;
            })}
        </span>
    );
};

export default CorruptedContent;
