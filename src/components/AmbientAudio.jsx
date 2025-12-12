import React, { useEffect, useRef, useState } from 'react';

const AmbientAudio = () => {
    const [isMuted, setIsMuted] = useState(true);
    const audioContextRef = useRef(null);
    const gainNodeRef = useRef(null);
    const oscillatorRef = useRef(null);

    useEffect(() => {
        // Initialize Audio Context on user interaction (handled by mute toggle)
        return () => {
            if (audioContextRef.current) {
                audioContextRef.current.close();
            }
        };
    }, []);

    const toggleAudio = () => {
        if (isMuted) {
            // Start Audio
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            audioContextRef.current = new AudioContext();

            // Create a low drone sound
            oscillatorRef.current = audioContextRef.current.createOscillator();
            gainNodeRef.current = audioContextRef.current.createGain();

            oscillatorRef.current.type = 'sine';
            oscillatorRef.current.frequency.setValueAtTime(60, audioContextRef.current.currentTime); // 60Hz hum

            // Add some noise/static (simulated with modulation)
            const lfo = audioContextRef.current.createOscillator();
            lfo.type = 'sawtooth';
            lfo.frequency.setValueAtTime(0.5, audioContextRef.current.currentTime);
            const lfoGain = audioContextRef.current.createGain();
            lfoGain.gain.setValueAtTime(5, audioContextRef.current.currentTime);

            lfo.connect(lfoGain);
            lfoGain.connect(oscillatorRef.current.frequency);
            lfo.start();

            gainNodeRef.current.gain.setValueAtTime(0.05, audioContextRef.current.currentTime); // Low volume

            oscillatorRef.current.connect(gainNodeRef.current);
            gainNodeRef.current.connect(audioContextRef.current.destination);

            oscillatorRef.current.start();
            setIsMuted(false);
        } else {
            // Stop Audio
            if (audioContextRef.current) {
                audioContextRef.current.suspend();
            }
            setIsMuted(true);
        }
    };

    return (
        <button
            onClick={toggleAudio}
            className="fixed bottom-4 right-4 z-50 text-xs font-mono text-terminal-green opacity-50 hover:opacity-100 border border-terminal-green px-2 py-1 uppercase tracking-widest"
        >
            {isMuted ? '[UNMUTE AUDIO]' : '[MUTE AUDIO]'}
        </button>
    );
};

export default AmbientAudio;
