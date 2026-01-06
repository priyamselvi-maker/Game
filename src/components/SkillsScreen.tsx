import { X, Zap, Wand2 } from 'lucide-react';
import type { PlayerState } from '../types/game';

interface SkillsScreenProps {
  player: PlayerState;
  onClose: () => void;
  onUseSkill?: (skillId: string) => void;
}

export function SkillsScreen({ player, onClose, onUseSkill }: SkillsScreenProps) {
  const skills = player.skills;

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      attack: 'text-red-400',
      defense: 'text-blue-400',
      utility: 'text-green-400',
      magic: 'text-purple-400'
    };
    return colors[type] || 'text-gray-300';
  };

  const getTypeIcon = (type: string) => {
    const icons: Record<string, string> = {
      attack: '⚔️',
      defense: '🛡️',
      utility: '🔧',
      magic: '✨'
    };
    return icons[type] || '•';
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
      <div className="bg-black/95 border-2 border-purple-500 rounded max-w-2xl w-full max-h-[80vh] overflow-y-auto">
        <div className="flex items-center justify-between p-4 border-b border-purple-500 sticky top-0 bg-black/95">
          <div className="flex items-center gap-2">
            <Wand2 className="text-purple-400" size={20} />
            <h2 className="text-purple-400 font-bold text-lg">SKILLS</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-purple-400 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-4 space-y-3">
          {skills.length === 0 ? (
            <p className="text-gray-400 text-center py-8">No skills learned yet</p>
          ) : (
            skills.map(skill => (
              <div key={skill.id} className="bg-black/50 border border-purple-600 rounded p-3">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg">{getTypeIcon(skill.type)}</span>
                      <h3 className={`font-bold ${getTypeColor(skill.type)}`}>{skill.name}</h3>
                      <span className="text-xs text-gray-400 ml-auto">Lv. {skill.level}/{skill.maxLevel}</span>
                    </div>
                    <p className="text-gray-300 text-xs mb-2">{skill.description}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs mb-2">
                  <div className="bg-black/50 border border-purple-500/30 rounded p-2">
                    <p className="text-gray-400">Mana Cost</p>
                    <p className="text-purple-300 font-bold">{skill.manaCost}</p>
                  </div>
                  <div className="bg-black/50 border border-purple-500/30 rounded p-2">
                    <p className="text-gray-400">Cooldown</p>
                    <p className="text-purple-300 font-bold">{skill.cooldown}s</p>
                  </div>
                </div>

                {skill.damage && (
                  <div className="bg-black/50 border border-red-500/30 rounded p-2 mb-2">
                    <p className="text-gray-400 text-xs">Damage</p>
                    <p className="text-red-300 font-bold">{skill.damage}</p>
                  </div>
                )}

                <button
                  onClick={() => onUseSkill?.(skill.id)}
                  className="w-full bg-purple-700 hover:bg-purple-600 text-white font-bold py-2 rounded transition-colors text-sm flex items-center justify-center gap-2"
                >
                  <Zap size={16} />
                  Use Skill
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}