import { X, MessageCircle } from 'lucide-react';
import type { NPC } from '../types/game';

interface DialogueScreenProps {
  npc: NPC;
  onClose: () => void;
  onAcceptQuest?: (questId: string) => void;
}

export function DialogueScreen({ npc, onClose, onAcceptQuest }: DialogueScreenProps) {
  return (
    <div className="fixed inset-0 bg-black/80 flex items-end justify-center p-4 z-50">
      <div className="bg-black/95 border-2 border-pink-500 rounded-t w-full max-w-2xl">
        <div className="flex items-center justify-between p-4 border-b border-pink-500">
          <div className="flex items-center gap-2">
            <MessageCircle className="text-pink-400" size={20} />
            <h2 className="text-pink-400 font-bold text-lg">{npc.name}</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-pink-400 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-4 space-y-4">
          <div className="space-y-2">
            {npc.dialogue.map((line, idx) => (
              <p key={idx} className="text-pink-200 text-sm leading-relaxed">
                "{line}"
              </p>
            ))}
          </div>

          {npc.type === 'questgiver' && npc.quests && (
            <div className="border-t border-pink-500 pt-3 mt-3">
              <h3 className="text-cyan-400 font-bold text-sm mb-2">Available Quests</h3>
              {npc.quests.map(questId => (
                <button
                  key={questId}
                  onClick={() => {
                    onAcceptQuest?.(questId);
                    onClose();
                  }}
                  className="w-full bg-cyan-700 hover:bg-cyan-600 text-white font-bold py-2 px-3 rounded transition-colors text-sm"
                >
                  Accept Quest
                </button>
              ))}
            </div>
          )}

          {npc.type === 'merchant' && (
            <div className="border-t border-pink-500 pt-3 mt-3">
              <button className="w-full bg-amber-700 hover:bg-amber-600 text-white font-bold py-2 px-3 rounded transition-colors text-sm">
                Open Shop (Coming Soon)
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}