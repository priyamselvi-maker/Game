import { X, MapPin, Save, LogOut } from 'lucide-react';
import type { PlayerState } from '../types/game';
import { MAPS } from '../utils/gameConstants';

interface PauseScreenProps {
  player: PlayerState;
  onClose: () => void;
  onSave: () => void;
  onLoadMap: (mapId: string) => void;
  onQuit: () => void;
}

export function PauseScreen({ player, onClose, onSave, onLoadMap, onQuit }: PauseScreenProps) {
  const currentMapName = Object.values(MAPS).find(m => m.id === player.area)?.name || 'Unknown Area';

  return (
    <div className="fixed inset-0 bg-black/90 flex items-center justify-center p-4 z-50">
      <div className="bg-black/95 border-2 border-cyan-500 rounded max-w-2xl w-full">
        <div className="flex items-center justify-between p-4 border-b border-cyan-500">
          <div className="flex items-center gap-2">
            <MapPin className="text-cyan-400" size={20} />
            <h2 className="text-cyan-400 font-bold text-lg">PAUSED</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-cyan-400 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="bg-black/50 border border-cyan-500/30 rounded p-4">
            <h3 className="text-cyan-300 font-bold mb-2">Current Status</h3>
            <div className="grid grid-cols-2 gap-2 text-sm text-cyan-100">
              <p>Character: {player.name}</p>
              <p>Level: {player.level}</p>
              <p>Area: {currentMapName}</p>
              <p>Gold: {player.gold}</p>
              <p>Health: {player.health}/{player.maxHealth}</p>
              <p>Mana: {player.mana}/{player.maxMana}</p>
            </div>
          </div>

          <div>
            <h3 className="text-purple-400 font-bold mb-2">Available Locations</h3>
            <div className="grid grid-cols-1 gap-2">
              {Object.values(MAPS).map(map => (
                <button
                  key={map.id}
                  onClick={() => {
                    onLoadMap(map.id);
                    onClose();
                  }}
                  className={`w-full text-left p-3 rounded transition-colors ${
                    player.area === map.id
                      ? 'bg-cyan-700 border border-cyan-400 text-cyan-100'
                      : 'bg-black/50 border border-purple-500/30 text-purple-200 hover:bg-black/70'
                  }`}
                >
                  <p className="font-bold">{map.name}</p>
                  <p className="text-xs opacity-75">{map.enemies.length} enemies • {map.npcs.length} NPCs</p>
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-cyan-500/30 pt-4 flex gap-2">
            <button
              onClick={() => {
                onSave();
                onClose();
              }}
              className="flex-1 bg-green-700 hover:bg-green-600 text-white font-bold py-2 px-4 rounded transition-colors flex items-center justify-center gap-2"
            >
              <Save size={16} />
              Save Game
            </button>
            <button
              onClick={onQuit}
              className="flex-1 bg-red-700 hover:bg-red-600 text-white font-bold py-2 px-4 rounded transition-colors flex items-center justify-center gap-2"
            >
              <LogOut size={16} />
              Quit to Menu
            </button>
          </div>

          <button
            onClick={onClose}
            className="w-full bg-gray-700 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded transition-colors"
          >
            Resume Game
          </button>
        </div>
      </div>
    </div>
  );
}