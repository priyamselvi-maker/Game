import { useState } from 'react';
import { Play, LogOut } from 'lucide-react';
import type { GameSession } from '../types/game';

interface MainMenuProps {
  savedGames: GameSession[];
  onNewGame: (playerName: string) => void;
  onLoadGame: (saveId: string) => void;
  onLogout: () => void;
  isLoading: boolean;
}

export function MainMenu({ savedGames, onNewGame, onLoadGame, onLogout, isLoading }: MainMenuProps) {
  const [showNewGame, setShowNewGame] = useState(false);
  const [playerName, setPlayerName] = useState('Code-Breaker');

  const handleNewGame = () => {
    if (playerName.trim()) {
      onNewGame(playerName.trim());
      setShowNewGame(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900 to-gray-900 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="mb-8 text-center">
          <h1 className="text-6xl font-bold bg-gradient-to-r from-cyan-400 via-pink-500 to-purple-600 bg-clip-text text-transparent mb-2">
            GLITCH FOREST
          </h1>
          <p className="text-cyan-300 text-sm tracking-widest">CYBER REALM RPG</p>
          <p className="text-gray-400 text-xs mt-2">64-Bit Pixel Adventure</p>
        </div>

        {!showNewGame ? (
          <div className="space-y-3">
            <button
              onClick={() => setShowNewGame(true)}
              className="w-full bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-700 hover:to-cyan-600 text-white font-bold py-3 px-4 rounded transition-all flex items-center justify-center gap-2"
            >
              <Play size={20} />
              New Game
            </button>

            {savedGames.length > 0 && (
              <div className="border-2 border-cyan-500 rounded p-4">
                <h3 className="text-cyan-300 font-bold mb-3 text-sm">Load Game</h3>
                <div className="space-y-2">
                  {savedGames.map(save => (
                    <button
                      key={save.id}
                      onClick={() => onLoadGame(save.id)}
                      disabled={isLoading}
                      className="w-full bg-black/50 hover:bg-black/70 border border-cyan-500/50 hover:border-cyan-500 text-cyan-100 py-2 px-3 rounded transition-colors text-sm disabled:opacity-50"
                    >
                      <div className="text-left">
                        <p className="font-bold">{save.player_name}</p>
                        <p className="text-xs text-cyan-200">Lv. {save.level} • {save.gold} Gold</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button
              onClick={onLogout}
              className="w-full bg-gray-700 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded transition-colors flex items-center justify-center gap-2"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        ) : (
          <div className="bg-black/80 border-2 border-pink-500 p-6 rounded">
            <h2 className="text-pink-400 font-bold mb-4">Create Character</h2>
            <input
              type="text"
              value={playerName}
              onChange={e => setPlayerName(e.target.value)}
              placeholder="Enter character name"
              className="w-full bg-black/50 border border-pink-500 text-pink-100 px-3 py-2 rounded mb-4 placeholder-pink-600 focus:outline-none focus:border-pink-300"
              maxLength={20}
            />
            <div className="flex gap-2">
              <button
                onClick={handleNewGame}
                disabled={isLoading}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded transition-colors disabled:opacity-50"
              >
                Start
              </button>
              <button
                onClick={() => {
                  setShowNewGame(false);
                  setPlayerName('Code-Breaker');
                }}
                className="flex-1 bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 rounded transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}