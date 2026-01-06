import { useState, useEffect, useCallback } from 'react';
import { MainMenu } from './components/MainMenu';
import { GameCanvas } from './components/GameCanvas';
import { GameUI } from './components/GameUI';
import { InventoryScreen } from './components/InventoryScreen';
import { SkillsScreen } from './components/SkillsScreen';
import { DialogueScreen } from './components/DialogueScreen';
import { PauseScreen } from './components/PauseScreen';
import { ObjectivesPanel } from './components/ObjectivesPanel';
import { supabase } from './services/supabaseClient';
import { gameService } from './services/gameService';
import type { PlayerState, Enemy, GameSession, NPC } from './types/game';
import { MAPS, ENEMY_TYPES, TILE_SIZE, GRID_WIDTH, GRID_HEIGHT } from './utils/gameConstants';

function App() {
  const [session, setSession] = useState<any>(null);
  const [gameState, setGameState] = useState<'menu' | 'game'>('menu');
  const [player, setPlayer] = useState<PlayerState | null>(null);
  const [enemies, setEnemies] = useState<Enemy[]>([]);
  const [inBattle, setInBattle] = useState(false);
  const [currentEnemy, setCurrentEnemy] = useState<Enemy | null>(null);
  const [gameMessage, setGameMessage] = useState('Welcome to Glitch Forest');
  const [savedGames, setSavedGames] = useState<GameSession[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showInventory, setShowInventory] = useState(false);
  const [showSkills, setShowSkills] = useState(false);
  const [showDialogue, setShowDialogue] = useState(false);
  const [showPause, setShowPause] = useState(false);
  const [currentNPC, setCurrentNPC] = useState<NPC | null>(null);

  const currentMap = player ? MAPS[player.area as keyof typeof MAPS] || MAPS.glitch_forest : MAPS.glitch_forest;

  useEffect(() => {
    const checkSession = async () => {
      const {
        data: { session: currentSession }
      } = await supabase.auth.getSession();
      setSession(currentSession);

      if (currentSession) {
        const games = await gameService.listGameSaves();
        setSavedGames(games);
      }
    };

    checkSession();

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
      if (!newSession) {
        setGameState('menu');
        setPlayer(null);
      }
    });

    return () => subscription?.unsubscribe();
  }, []);

  const spawnEnemies = useCallback((map: typeof currentMap) => {
    const newEnemies: Enemy[] = [];
    map.enemies.forEach(spawn => {
      const baseEnemy = ENEMY_TYPES[spawn.type];
      if (baseEnemy) {
        for (let i = 0; i < spawn.count; i++) {
          const offsetX = (Math.random() - 0.5) * 3;
          const offsetY = (Math.random() - 0.5) * 3;
          newEnemies.push({
            id: spawn.type,
            pos: {
              x: Math.max(0, Math.min(GRID_WIDTH - 1, spawn.position.x + offsetX)),
              y: Math.max(0, Math.min(GRID_HEIGHT - 1, spawn.position.y + offsetY))
            },
            health: baseEnemy.health || 20,
            maxHealth: baseEnemy.maxHealth || 20,
            mana: baseEnemy.mana || 0,
            maxMana: baseEnemy.maxMana || 0,
            facing: 'down',
            type: 'enemy',
            level: spawn.level,
            experience: baseEnemy.experience || 25,
            lootTable: baseEnemy.lootTable || [],
            behavior: baseEnemy.behavior || 'aggressive',
            detectionRange: baseEnemy.detectionRange || 5
          });
        }
      }
    });
    setEnemies(newEnemies);
  }, []);

  const handleNewGame = async (playerName: string) => {
    setIsLoading(true);
    try {
      const newPlayer = await gameService.createNewGame(playerName);
      setPlayer(newPlayer);
      setGameState('game');
      setGameMessage(`Welcome, ${playerName}! Explore the Glitch Forest and defeat the Void Knight!`);
      spawnEnemies(MAPS.glitch_forest);
    } catch (error) {
      console.error('Failed to create game:', error);
      setGameMessage('Error creating game');
    }
    setIsLoading(false);
  };

  const handleLoadGame = async (saveId: string) => {
    setIsLoading(true);
    try {
      const loadedPlayer = await gameService.loadGame(saveId);
      if (loadedPlayer) {
        setPlayer(loadedPlayer);
        setGameState('game');
        const map = MAPS[loadedPlayer.area as keyof typeof MAPS] || MAPS.glitch_forest;
        spawnEnemies(map);
        setGameMessage(`Welcome back, ${loadedPlayer.name}!`);
      }
    } catch (error) {
      console.error('Failed to load game:', error);
      setGameMessage('Error loading game');
    }
    setIsLoading(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setSession(null);
    setGameState('menu');
    setPlayer(null);
  };

  const handleKeyPress = useCallback(
    (e: KeyboardEvent) => {
      if (!player || inBattle || gameState !== 'game') return;

      const key = e.key.toLowerCase();
      let newPos = { ...player.position };
      let newFacing = player.facing;

      switch (key) {
        case 'w':
          newPos.y = Math.max(0, player.position.y - 1);
          newFacing = 'up';
          break;
        case 's':
          newPos.y = Math.min(GRID_HEIGHT - 1, player.position.y + 1);
          newFacing = 'down';
          break;
        case 'a':
          newPos.x = Math.max(0, player.position.x - 1);
          newFacing = 'left';
          break;
        case 'd':
          newPos.x = Math.min(GRID_WIDTH - 1, player.position.x + 1);
          newFacing = 'right';
          break;
        default:
          return;
      }

      const updatedPlayer = { ...player, position: newPos, facing: newFacing };
      setPlayer(updatedPlayer);

      const nearbyNPC = currentMap.npcs.find(npc => {
        const distance = Math.abs(newPos.x - npc.position.x) + Math.abs(newPos.y - npc.position.y);
        return distance <= 1.5;
      });

      if (nearbyNPC) {
        setCurrentNPC(nearbyNPC);
        setShowDialogue(true);
        setGameMessage(`You see ${nearbyNPC.name}. Press 'I' to interact.`);
        return;
      }

      const nearbyEnemy = enemies.find(enemy => {
        const distance = Math.abs(newPos.x - enemy.pos.x) + Math.abs(newPos.y - enemy.pos.y);
        return distance <= 1.5;
      });

      if (nearbyEnemy) {
        setInBattle(true);
        setCurrentEnemy(nearbyEnemy);
        setGameMessage(`Encountered ${nearbyEnemy.id}! Level ${nearbyEnemy.level}`);
      } else {
        const closestEnemy = enemies.reduce((closest, enemy) => {
          const distance = Math.sqrt(
            Math.pow(newPos.x - enemy.pos.x, 2) + Math.pow(newPos.y - enemy.pos.y, 2)
          );
          const closestDistance = Math.sqrt(
            Math.pow(newPos.x - closest.pos.x, 2) + Math.pow(newPos.y - closest.pos.y, 2)
          );
          return distance < closestDistance ? enemy : closest;
        });
        const closestDistance = Math.sqrt(
          Math.pow(newPos.x - closestEnemy.pos.x, 2) + Math.pow(newPos.y - closestEnemy.pos.y, 2)
        );
        setGameMessage(`Exploring... Closest enemy: ${Math.round(closestDistance)} tiles away`);
      }
    },
    [player, inBattle, gameState, enemies, currentMap]
  );

  useEffect(() => {
    const handleEscapeKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !showInventory && !showSkills && !showDialogue) {
        setShowPause(!showPause);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    window.addEventListener('keydown', handleEscapeKey);
    return () => {
      window.removeEventListener('keydown', handleKeyPress);
      window.removeEventListener('keydown', handleEscapeKey);
    };
  }, [handleKeyPress, showPause, showInventory, showSkills, showDialogue]);

  const handleAttack = () => {
    if (!player || !currentEnemy) return;

    const baseDamage = player.stats.attack + Math.floor(Math.random() * 10);
    const damage = Math.max(1, baseDamage - currentEnemy.level);
    const newEnemyHealth = Math.max(0, currentEnemy.health - damage);

    const updatedEnemy = { ...currentEnemy, health: newEnemyHealth };
    setCurrentEnemy(updatedEnemy);

    if (newEnemyHealth === 0) {
      const updatedEnemies = enemies.filter(e => e !== currentEnemy);
      setEnemies(updatedEnemies);

      const expGain = currentEnemy.experience;
      const newExp = player.experience + expGain;
      const levelUp = Math.floor(newExp / 100) > player.level;

      setPlayer({
        ...player,
        experience: newExp % 100,
        level: levelUp ? player.level + 1 : player.level,
        gold: player.gold + currentEnemy.experience * 10
      });

      setInBattle(false);
      setCurrentEnemy(null);
      setGameMessage(`Victory! Gained ${expGain} EXP and ${currentEnemy.experience * 10} gold!`);
    } else {
      const counterDamage = Math.floor(Math.random() * 15) + 5;
      const newPlayerHealth = Math.max(0, player.health - counterDamage);

      if (newPlayerHealth === 0) {
        setInBattle(false);
        setGameMessage('Defeated... Respawning at start...');
        setPlayer({
          ...player,
          health: player.maxHealth,
          position: { x: 6, y: 8 }
        });
      } else {
        setPlayer({ ...player, health: newPlayerHealth });
        setGameMessage(`You dealt ${damage} damage! Enemy counters for ${counterDamage} damage!`);
      }
    }
  };

  const handleDefend = () => {
    if (!player || !currentEnemy) return;

    const healing = Math.floor(Math.random() * 10) + 10;
    const newHealth = Math.min(player.maxHealth, player.health + healing);
    setPlayer({ ...player, health: newHealth });

    const counterDamage = Math.floor(Math.random() * 8) + 2;
    const finalHealth = Math.max(0, newHealth - counterDamage);

    if (finalHealth === 0) {
      setInBattle(false);
      setGameMessage('Defeated... Respawning at start...');
      setPlayer({
        ...player,
        health: player.maxHealth,
        position: { x: 6, y: 8 }
      });
    } else {
      setPlayer({ ...player, health: finalHealth });
      setGameMessage(`You defended and healed ${healing} HP! Enemy attacks for ${counterDamage} damage!`);
    }
  };

  const handleFlee = () => {
    setInBattle(false);
    setCurrentEnemy(null);
    setPlayer(player ? { ...player, position: { x: 6, y: 8 } } : null);
    setGameMessage('You fled from battle!');
  };

  const handleUseItem = (itemId: string) => {
    if (!player) return;

    const item = player.inventory.find(inv => inv.item.id === itemId);
    if (!item) return;

    if (item.item.effect?.startsWith('heal')) {
      const amount = parseInt(item.item.effect.split(':')[1]);
      const newHealth = Math.min(player.maxHealth, player.health + amount);
      const updatedInventory = player.inventory.map(inv =>
        inv.item.id === itemId ? { ...inv, quantity: inv.quantity - 1 } : inv
      ).filter(inv => inv.quantity > 0);

      setPlayer({
        ...player,
        health: newHealth,
        inventory: updatedInventory
      });
      setGameMessage(`Used ${item.item.name}! Healed ${newHealth - player.health} HP!`);
    }
  };

  const handleLoadMap = (mapId: string) => {
    if (!player) return;
    const map = MAPS[mapId as keyof typeof MAPS];
    if (!map) return;

    setPlayer({
      ...player,
      area: mapId,
      position: { x: 6, y: 8 }
    });
    spawnEnemies(map);
    setGameMessage(`Traveling to ${map.name}...`);
  };

  const handleSaveGame = async () => {
    if (!player) return;
    try {
      await gameService.saveGame(player);
      setGameMessage('Game saved successfully!');
    } catch (error) {
      console.error('Failed to save game:', error);
      setGameMessage('Error saving game');
    }
  };

  if (!session) {
    return (
      <MainMenu
        savedGames={savedGames}
        onNewGame={handleNewGame}
        onLoadGame={handleLoadGame}
        onLogout={handleLogout}
        isLoading={isLoading}
      />
    );
  }

  if (gameState === 'menu' || !player) {
    return (
      <MainMenu
        savedGames={savedGames}
        onNewGame={handleNewGame}
        onLoadGame={handleLoadGame}
        onLogout={handleLogout}
        isLoading={isLoading}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900 to-gray-900 flex flex-col items-center justify-center p-4">
      <div className="mb-4 text-center">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
          GLITCH FOREST
        </h1>
      </div>

      <div className="relative mb-4">
        <ObjectivesPanel player={player} />
        <GameCanvas
          player={player}
          enemies={enemies}
          npcs={currentMap.npcs}
          mapData={currentMap}
          inBattle={inBattle}
        />
      </div>

      <GameUI
        player={player}
        currentEnemy={currentEnemy || undefined}
        gameMessage={gameMessage}
        inBattle={inBattle}
        onAttack={handleAttack}
        onDefend={handleDefend}
        onFlee={handleFlee}
        onUseItem={handleUseItem}
        onOpenInventory={() => setShowInventory(true)}
        onOpenSkills={() => setShowSkills(true)}
        onOpenMap={() => setShowPause(true)}
      />

      {showInventory && (
        <InventoryScreen
          player={player}
          onClose={() => setShowInventory(false)}
          onEquip={(itemId) => {
            setPlayer({
              ...player,
              inventory: player.inventory.map(inv =>
                inv.item.id === itemId
                  ? { ...inv, equipped: !inv.equipped }
                  : inv.item.type === inv.item.type ? { ...inv, equipped: false } : inv
              )
            });
          }}
          onUseItem={handleUseItem}
        />
      )}

      {showSkills && (
        <SkillsScreen
          player={player}
          onClose={() => setShowSkills(false)}
        />
      )}

      {showDialogue && currentNPC && (
        <DialogueScreen
          npc={currentNPC}
          onClose={() => {
            setShowDialogue(false);
            setCurrentNPC(null);
          }}
        />
      )}

      {showPause && (
        <PauseScreen
          player={player}
          onClose={() => setShowPause(false)}
          onSave={handleSaveGame}
          onLoadMap={handleLoadMap}
          onQuit={() => {
            setGameState('menu');
            setPlayer(null);
            setShowPause(false);
          }}
        />
      )}
    </div>
  );
}

export default App;