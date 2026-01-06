import { Heart, Zap, Shield, Swords, Backpack, BookOpen, Menu } from 'lucide-react';
import type { PlayerState, Enemy } from '../types/game';

interface GameUIProps {
  player: PlayerState;
  currentEnemy?: Enemy;
  gameMessage: string;
  inBattle: boolean;
  onAttack: () => void;
  onDefend: () => void;
  onFlee: () => void;
  onUseItem?: (itemId: string) => void;
  onOpenInventory?: () => void;
  onOpenSkills?: () => void;
  onOpenMap?: () => void;
}

export function GameUI({
  player,
  currentEnemy,
  gameMessage,
  inBattle,
  onAttack,
  onDefend,
  onFlee,
  onUseItem,
  onOpenInventory,
  onOpenSkills,
  onOpenMap
}: GameUIProps) {
  const healthPercent = (player.health / player.maxHealth) * 100;
  const manaPercent = (player.mana / player.maxMana) * 100;
  const expPercent = (player.experience % 100);

  const potions = player.inventory.filter(inv => inv.item.type === 'potion');

  return (
    <div className="w-full max-w-6xl space-y-4">
      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="bg-gradient-to-r from-cyan-900 to-cyan-950 border-2 border-cyan-500 p-3 rounded">
          <div className="flex items-center gap-2 mb-1">
            <Heart className="text-cyan-400" size={16} />
            <span className="text-cyan-300 font-bold text-sm">{player.name}</span>
          </div>
          <p className="text-xs text-cyan-200 mb-1">Lv. {player.level}</p>
          <div className="bg-black/50 h-4 rounded overflow-hidden mb-1">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 to-cyan-300 transition-all duration-300"
              style={{ width: `${healthPercent}%` }}
            />
          </div>
          <p className="text-cyan-100 text-xs">{player.health}/{player.maxHealth} HP</p>
        </div>

        <div className="bg-gradient-to-r from-purple-900 to-purple-950 border-2 border-purple-500 p-3 rounded">
          <div className="flex items-center gap-2 mb-1">
            <Zap className="text-purple-400" size={16} />
            <span className="text-purple-300 font-bold text-sm">Mana</span>
          </div>
          <div className="bg-black/50 h-4 rounded overflow-hidden mb-1">
            <div
              className="h-full bg-gradient-to-r from-purple-500 to-purple-300 transition-all duration-300"
              style={{ width: `${manaPercent}%` }}
            />
          </div>
          <p className="text-purple-100 text-xs">{player.mana}/{player.maxMana} MP</p>
        </div>

        <div className="bg-gradient-to-r from-amber-900 to-amber-950 border-2 border-amber-500 p-3 rounded">
          <div className="flex items-center gap-2 mb-1">
            <BookOpen className="text-amber-400" size={16} />
            <span className="text-amber-300 font-bold text-sm">Experience</span>
          </div>
          <div className="bg-black/50 h-4 rounded overflow-hidden mb-1">
            <div
              className="h-full bg-gradient-to-r from-amber-500 to-amber-300 transition-all duration-300"
              style={{ width: `${expPercent}%` }}
            />
          </div>
          <p className="text-amber-100 text-xs">{player.gold} Gold</p>
        </div>
      </div>

      {inBattle && currentEnemy && (
        <div className="bg-gradient-to-r from-red-950 to-red-900 border-2 border-red-500 p-4 rounded">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Swords className="text-red-400" size={20} />
              <div>
                <h3 className="text-red-300 font-bold">{currentEnemy.id.toUpperCase()}</h3>
                <p className="text-red-200 text-xs">Lv. {currentEnemy.level}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-red-100 text-sm font-bold">{currentEnemy.health}/{currentEnemy.maxHealth} HP</p>
            </div>
          </div>
          <div className="bg-black/50 h-5 rounded overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-red-600 to-red-400 transition-all duration-300"
              style={{ width: `${(currentEnemy.health / currentEnemy.maxHealth) * 100}%` }}
            />
          </div>
        </div>
      )}

      <div className="bg-black/80 border-2 border-pink-500 p-3 rounded">
        <p className="text-pink-300 text-center font-mono text-sm min-h-8">{gameMessage}</p>
      </div>

      {inBattle && (
        <div className="bg-black/80 border-2 border-red-500 p-4 rounded">
          <h3 className="text-red-400 font-bold text-center mb-3 text-sm">COMBAT</h3>
          <div className="grid grid-cols-3 gap-2 mb-3">
            <button
              onClick={onAttack}
              className="flex items-center justify-center gap-1 bg-red-600 hover:bg-red-700 text-white px-3 py-2 font-bold transition-colors text-sm rounded"
            >
              <Swords size={16} />
              ATTACK
            </button>
            <button
              onClick={onDefend}
              className="flex items-center justify-center gap-1 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 font-bold transition-colors text-sm rounded"
            >
              <Shield size={16} />
              DEFEND
            </button>
            <button
              onClick={onFlee}
              className="flex items-center justify-center gap-1 bg-gray-600 hover:bg-gray-700 text-white px-3 py-2 font-bold transition-colors text-sm rounded"
            >
              <Zap size={16} />
              FLEE
            </button>
          </div>
          {potions.length > 0 && (
            <div className="grid grid-cols-2 gap-2">
              {potions.slice(0, 2).map(potion => (
                <button
                  key={potion.item.id}
                  onClick={() => onUseItem?.(potion.item.id)}
                  className="flex items-center justify-center gap-1 bg-green-700 hover:bg-green-800 text-white px-3 py-2 font-bold transition-colors text-xs rounded"
                >
                  <Heart size={14} />
                  {potion.item.name} x{potion.quantity}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-black/80 border-2 border-cyan-500/50 p-3 rounded">
          <div className="flex items-center gap-2 mb-2">
            <Shield size={16} className="text-cyan-400" />
            <h4 className="text-cyan-300 font-bold text-sm">Stats</h4>
          </div>
          <div className="text-cyan-100 text-xs space-y-1">
            <p>ATK: {player.stats.attack}</p>
            <p>DEF: {player.stats.defense}</p>
            <p>SPD: {player.stats.attackSpeed}</p>
          </div>
        </div>

        <div className="bg-black/80 border-2 border-pink-500/50 p-3 rounded">
          <div className="flex items-center gap-2 mb-2">
            <Backpack size={16} className="text-pink-400" />
            <h4 className="text-pink-300 font-bold text-sm">Inventory</h4>
          </div>
          <p className="text-pink-100 text-xs">{player.inventory.length} items</p>
        </div>
      </div>

      <div className="text-center text-gray-400 text-xs">
        <p>Area: {player.area.toUpperCase().replace('_', ' ')}</p>
      </div>

      {!inBattle && (
        <div className="grid grid-cols-3 gap-2">
          <button
            onClick={onOpenInventory}
            className="flex items-center justify-center gap-2 bg-blue-700 hover:bg-blue-600 text-white font-bold py-2 px-3 rounded transition-colors text-sm"
          >
            <Backpack size={16} />
            Inventory
          </button>
          <button
            onClick={onOpenSkills}
            className="flex items-center justify-center gap-2 bg-purple-700 hover:bg-purple-600 text-white font-bold py-2 px-3 rounded transition-colors text-sm"
          >
            <Zap size={16} />
            Skills
          </button>
          <button
            onClick={onOpenMap}
            className="flex items-center justify-center gap-2 bg-green-700 hover:bg-green-600 text-white font-bold py-2 px-3 rounded transition-colors text-sm"
          >
            <Menu size={16} />
            Map
          </button>
        </div>
      )}
    </div>
  );
}