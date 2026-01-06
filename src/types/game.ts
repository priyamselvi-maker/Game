export interface Vector2 {
  x: number;
  y: number;
}

export interface Character {
  id: string;
  pos: Vector2;
  health: number;
  maxHealth: number;
  mana: number;
  maxMana: number;
  facing: 'up' | 'down' | 'left' | 'right';
  type: 'hero' | 'enemy' | 'npc';
  sprite?: string;
}

export interface Enemy extends Character {
  type: 'enemy';
  level: number;
  experience: number;
  lootTable: string[];
  behavior: 'patrol' | 'aggressive' | 'neutral';
  detectionRange: number;
}

export interface Item {
  id: string;
  name: string;
  description: string;
  type: 'weapon' | 'armor' | 'potion' | 'quest';
  rarity: 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';
  stats?: {
    attack?: number;
    defense?: number;
    health?: number;
    mana?: number;
  };
  effect?: string;
  value: number;
}

export interface InventoryItem {
  item: Item;
  quantity: number;
  equipped?: boolean;
}

export interface Skill {
  id: string;
  name: string;
  description: string;
  type: 'attack' | 'defense' | 'utility' | 'magic';
  manaCost: number;
  cooldown: number;
  level: number;
  maxLevel: number;
  damage?: number;
  effect?: string;
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  giver: string;
  rewards: {
    experience: number;
    gold: number;
    items?: string[];
  };
  objectives: QuestObjective[];
  status: 'active' | 'completed' | 'failed';
  progress: number;
}

export interface QuestObjective {
  id: string;
  description: string;
  target: number;
  current: number;
  type: 'kill' | 'collect' | 'talk' | 'explore';
}

export interface PlayerState {
  id: string;
  name: string;
  level: number;
  experience: number;
  health: number;
  maxHealth: number;
  mana: number;
  maxMana: number;
  position: Vector2;
  area: string;
  gold: number;
  inventory: InventoryItem[];
  skills: Skill[];
  quests: Quest[];
  stats: {
    attack: number;
    defense: number;
    attackSpeed: number;
  };
}

export interface GameState {
  player: PlayerState;
  enemies: Enemy[];
  npcs: Character[];
  currentMap: string;
  gamePhase: 'menu' | 'exploration' | 'combat' | 'dialogue' | 'pause' | 'gameOver' | 'victory';
  inBattle: boolean;
  currentEnemy?: Enemy;
  message: string;
  time: number;
}

export interface NPC {
  id: string;
  name: string;
  position: Vector2;
  dialogue: string[];
  quests?: string[];
  type: 'merchant' | 'questgiver' | 'npc';
}

export interface MapData {
  id: string;
  name: string;
  width: number;
  height: number;
  tileSize: number;
  enemies: EnemySpawn[];
  npcs: NPC[];
  lootSpots: Vector2[];
  connections: MapConnection[];
}

export interface EnemySpawn {
  id: string;
  type: string;
  position: Vector2;
  level: number;
  count: number;
}

export interface MapConnection {
  to: string;
  position: Vector2;
}

export interface GameSession {
  id: string;
  userId: string;
  playerName: string;
  level: number;
  experience: number;
  health: number;
  maxHealth: number;
  mana: number;
  maxMana: number;
  positionX: number;
  positionY: number;
  currentArea: string;
  gold: number;
  createdAt: string;
  updatedAt: string;
}