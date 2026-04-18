/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import type { Screen, PlayerStats } from './types';
import { Splash } from './components/screens/Splash';
import { Login } from './components/screens/Login';
import { Lobby } from './components/screens/Lobby';
import { Game } from './components/screens/Game';
import { Results } from './components/screens/Results';
import { Profile } from './components/screens/Profile';
import { Leaderboard } from './components/screens/Leaderboard';
import { Settings } from './components/screens/Settings';
import { Shop } from './components/screens/Shop';
import { TopBar } from './components/layout/TopBar';
import { BottomNav } from './components/layout/BottomNav';

const MOCK_STATS: PlayerStats = {
  level: 24,
  totalGames: 482,
  winRatio: 0.68,
  longestWord: 'RENAISSANCE',
  kwatCoins: 1240,
  hearts: 5,
  streak: 7,
  rank: 1248,
};

export default function App() {
  const [screen, setScreen] = useState<Screen>('splash');
  const [isLogged, setIsLogged] = useState(false);

  useEffect(() => {
    if (screen === 'splash') {
      const timer = setTimeout(() => {
        setScreen(isLogged ? 'lobby' : 'login');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [screen, isLogged]);

  const handleLogin = () => {
    setIsLogged(true);
    setScreen('lobby');
  };

  const showShell = !['splash', 'login', 'game'].includes(screen);

  return (
    <div className="min-h-screen bg-surface selection:bg-primary/20">
      {showShell && (
        <TopBar 
          coins={MOCK_STATS.kwatCoins} 
          onSettingsClick={() => setScreen('settings')} 
        />
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={screen}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="min-h-screen"
        >
          {screen === 'splash' && <Splash />}
          {screen === 'login' && <Login onLogin={handleLogin} />}
          {screen === 'lobby' && <Lobby stats={MOCK_STATS} onStartGame={() => setScreen('game')} />}
          {screen === 'game' && <Game onEndGame={() => setScreen('results')} onCancel={() => setScreen('lobby')} />}
          {screen === 'results' && <Results onPlayAgain={() => setScreen('game')} onGoHome={() => setScreen('lobby')} />}
          {screen === 'profile' && <Profile />}
          {screen === 'leaderboard' && <Leaderboard />}
          {screen === 'settings' && <Settings />}
          {screen === 'shop' && <Shop />}
        </motion.div>
      </AnimatePresence>

      {showShell && (
        <BottomNav 
          activeScreen={screen} 
          onNavigate={(s) => setScreen(s)} 
        />
      )}
    </div>
  );
}
