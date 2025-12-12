import React, { useState, useEffect } from 'react';
import LoadingScreen from './components/LoadingScreen';
import TerminalLayout from './components/TerminalLayout';
import AmbientAudio from './components/AmbientAudio';
import CrypticNavigation from './components/CrypticNavigation';
import GospelReader from './components/GospelReader';
import SpamPopup from './components/SpamPopup';
import AsciiLink from './components/AsciiLink';
import { AnimatePresence } from 'framer-motion';

function App() {
  const [loading, setLoading] = useState(true);
  const [selectedGospel, setSelectedGospel] = useState(null);
  const [popups, setPopups] = useState([]);

  const handleBack = () => {
    setSelectedGospel(null);
  };

  // Spam Popup Logic
  useEffect(() => {
    if (loading) return;

    const spawnPopup = () => {
      const id = Date.now();
      const x = Math.random() * 60 + 20; // 20% to 80% width
      const y = Math.random() * 60 + 20; // 20% to 80% height

      setPopups(prev => [...prev, { id, x, y }]);

      // Auto-close after random time (optional, maybe annoying if they stack too much)
      // setTimeout(() => removePopup(id), 10000);
    };

    // Initial random spawn
    const initialTimeout = setTimeout(spawnPopup, 5000);

    // Periodic spawns
    const interval = setInterval(() => {
      if (Math.random() > 0.7) { // 30% chance every check
        spawnPopup();
      }
    }, 15000); // Check every 15 seconds

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
    };
  }, [loading]);

  const removePopup = (id) => {
    setPopups(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div className="min-h-screen bg-terminal-black text-terminal-green font-mono selection:bg-terminal-green selection:text-terminal-black relative overflow-hidden">
      {loading ? (
        <LoadingScreen onComplete={() => setLoading(false)} />
      ) : (
        <>
          <TerminalLayout>
            {!selectedGospel ? (
              /* Navigation Page */
              <div className="max-w-4xl mx-auto py-8">
                <CrypticNavigation onSelectGospel={setSelectedGospel} />
              </div>
            ) : (
              /* Gospel Reading Page */
              <div className="max-w-4xl mx-auto py-8">
                {/* Back Button */}
                {/* Back Button */}
                <div
                  className="mb-6 text-terminal-green/60 hover:text-terminal-amber font-mono text-sm flex items-center gap-2 transition-colors cursor-pointer group"
                  onClick={handleBack}
                >
                  <span>←</span>
                  <AsciiLink
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="group-hover:text-terminal-amber"
                  >
                    [RETURN TO DIRECTORY]
                  </AsciiLink>
                </div>

                <GospelReader gospel={selectedGospel} />
              </div>
            )}
            <AmbientAudio />
          </TerminalLayout>

          {/* Spam Popups Layer */}
          <AnimatePresence>
            {popups.map(popup => (
              <SpamPopup
                key={popup.id}
                id={popup.id}
                position={{ x: popup.x, y: popup.y }}
                onClose={removePopup}
              />
            ))}
          </AnimatePresence>
        </>
      )}
    </div>
  );
}

export default App;
