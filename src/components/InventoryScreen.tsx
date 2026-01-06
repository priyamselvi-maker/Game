import { X, Trash2, Shield, Sword, Zap } from 'lucide-react';
import type { PlayerState, Item } from '../types/game';

interface InventoryScreenProps {
  player: PlayerState;
  onClose: () => void;
  onEquip?: (itemId: string) => void;
  onUseItem?: (itemId: string) => void;
  onDrop?: (itemId: string) => void;
}

export function InventoryScreen({
  player,
  onClose,
  onEquip,
  onUseItem,
  onDrop
}: InventoryScreenProps) {
  const weaponSlots = player.inventory.filter(inv => inv.item.type === 'weapon' && inv.equipped);
  const armorSlots = player.inventory.filter(inv => inv.item.type === 'armor' && inv.equipped);

  const weapons = player.inventory.filter(inv => inv.item.type === 'weapon');
  const armors = player.inventory.filter(inv => inv.item.type === 'armor');
  const potions = player.inventory.filter(inv => inv.item.type === 'potion');
  const quests = player.inventory.filter(inv => inv.item.type === 'quest');

  const getRarityColor = (rarity: string) => {
    const colors: Record<string, string> = {
      common: 'text-gray-300',
      uncommon: 'text-green-400',
      rare: 'text-blue-400',
      epic: 'text-purple-400',
      legendary: 'text-yellow-400'
    };
    return colors[rarity] || 'text-gray-300';
  };

  const ItemSlot = ({ item, quantity, equipped }: any) => (
    <div className={`bg-black/50 border rounded p-2 text-xs ${equipped ? 'border-cyan-500' : 'border-gray-600'}`}>
      <p className={`font-bold ${getRarityColor(item.rarity)}`}>{item.name}</p>
      <p className="text-gray-300 text-xs">{item.description}</p>
      {quantity > 1 && <p className="text-gray-400 text-xs">x{quantity}</p>}
      {equipped && <p className="text-cyan-400 text-xs font-bold">EQUIPPED</p>}
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
      <div className="bg-black/95 border-2 border-cyan-500 rounded max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b border-cyan-500 sticky top-0 bg-black/95">
          <h2 className="text-cyan-400 font-bold text-lg">INVENTORY</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-cyan-400 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-4 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h3 className="text-pink-400 font-bold mb-2 text-sm flex items-center gap-2">
                <Sword size={16} />
                Equipment
              </h3>
              <div className="space-y-2">
                {weaponSlots.length > 0 ? (
                  weaponSlots.map(slot => (
                    <ItemSlot key={slot.item.id} item={slot.item} quantity={slot.quantity} equipped={true} />
                  ))
                ) : (
                  <p className="text-gray-400 text-xs">No weapon equipped</p>
                )}
                {armorSlots.length > 0 ? (
                  armorSlots.map(slot => (
                    <ItemSlot key={slot.item.id} item={slot.item} quantity={slot.quantity} equipped={true} />
                  ))
                ) : (
                  <p className="text-gray-400 text-xs">No armor equipped</p>
                )}
              </div>
            </div>

            <div>
              <h3 className="text-purple-400 font-bold mb-2 text-sm">Stats Boost</h3>
              <div className="bg-black/50 border border-purple-500/50 rounded p-3 text-xs space-y-1">
                <p>Base ATK: <span className="text-purple-300 font-bold">{player.stats.attack}</span></p>
                <p>Base DEF: <span className="text-purple-300 font-bold">{player.stats.defense}</span></p>
                {weapons.some(w => w.equipped && w.item.stats?.attack) && (
                  <p className="text-cyan-300">+{weapons.find(w => w.equipped)?.item.stats?.attack || 0} Attack</p>
                )}
                {armors.some(a => a.equipped && a.item.stats?.defense) && (
                  <p className="text-cyan-300">+{armors.find(a => a.equipped)?.item.stats?.defense || 0} Defense</p>
                )}
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 pt-4">
            <h3 className="text-amber-400 font-bold mb-2 text-sm">Weapons ({weapons.length})</h3>
            <div className="grid grid-cols-2 gap-2 mb-4">
              {weapons.map(inv => (
                <div key={inv.item.id} className="bg-black/50 border border-amber-600 rounded p-2">
                  <ItemSlot item={inv.item} quantity={inv.quantity} equipped={inv.equipped} />
                  <button
                    onClick={() => onEquip?.(inv.item.id)}
                    className="w-full bg-amber-700 hover:bg-amber-600 text-white text-xs py-1 mt-1 rounded transition-colors"
                  >
                    {inv.equipped ? 'Equipped' : 'Equip'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-gray-700 pt-4">
            <h3 className="text-blue-400 font-bold mb-2 text-sm">Armor ({armors.length})</h3>
            <div className="grid grid-cols-2 gap-2 mb-4">
              {armors.map(inv => (
                <div key={inv.item.id} className="bg-black/50 border border-blue-600 rounded p-2">
                  <ItemSlot item={inv.item} quantity={inv.quantity} equipped={inv.equipped} />
                  <button
                    onClick={() => onEquip?.(inv.item.id)}
                    className="w-full bg-blue-700 hover:bg-blue-600 text-white text-xs py-1 mt-1 rounded transition-colors"
                  >
                    {inv.equipped ? 'Equipped' : 'Equip'}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-gray-700 pt-4">
            <h3 className="text-green-400 font-bold mb-2 text-sm">Consumables ({potions.length})</h3>
            <div className="grid grid-cols-3 gap-2 mb-4">
              {potions.map(inv => (
                <div key={inv.item.id} className="bg-black/50 border border-green-600 rounded p-2">
                  <ItemSlot item={inv.item} quantity={inv.quantity} />
                  <button
                    onClick={() => onUseItem?.(inv.item.id)}
                    className="w-full bg-green-700 hover:bg-green-600 text-white text-xs py-1 mt-1 rounded transition-colors"
                  >
                    Use
                  </button>
                </div>
              ))}
            </div>
          </div>

          {quests.length > 0 && (
            <div className="border-t border-gray-700 pt-4">
              <h3 className="text-cyan-400 font-bold mb-2 text-sm">Quest Items ({quests.length})</h3>
              <div className="grid grid-cols-2 gap-2">
                {quests.map(inv => (
                  <ItemSlot key={inv.item.id} item={inv.item} quantity={inv.quantity} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}