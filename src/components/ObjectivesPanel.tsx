import { CheckCircle, Circle, Zap } from 'lucide-react';
import type { PlayerState } from '../types/game';

interface ObjectivesPanelProps {
  player: PlayerState;
}

export function ObjectivesPanel({ player }: ObjectivesPanelProps) {
  const activeQuests = player.quests.filter(q => q.status === 'active');

  if (activeQuests.length === 0) {
    return (
      <div className="absolute top-4 left-4 bg-black/80 border border-purple-500/50 rounded p-3 max-w-xs">
        <div className="flex items-center gap-2 mb-1">
          <Zap size={14} className="text-purple-400" />
          <h3 className="text-purple-300 font-bold text-xs">Objectives</h3>
        </div>
        <p className="text-gray-400 text-xs">No active quests. Visit NPCs to get quests!</p>
      </div>
    );
  }

  return (
    <div className="absolute top-4 left-4 bg-black/80 border border-purple-500/50 rounded p-3 max-w-xs space-y-2">
      {activeQuests.map(quest => (
        <div key={quest.id} className="text-xs">
          <div className="flex items-center gap-2 mb-1">
            <Zap size={12} className="text-purple-400" />
            <h4 className="text-purple-300 font-bold">{quest.title}</h4>
          </div>
          {quest.objectives.map(obj => (
            <div key={obj.id} className="flex items-center gap-1 ml-4 text-gray-300">
              {obj.current >= obj.target ? (
                <CheckCircle size={10} className="text-green-400 flex-shrink-0" />
              ) : (
                <Circle size={10} className="text-gray-500 flex-shrink-0" />
              )}
              <span>{obj.description}: {obj.current}/{obj.target}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}