import type { Item, Skill, Enemy, NPC, MapData } from '../types/game';

export const ITEMS: Record<string, Item> = {
  sword_iron: {
    id: 'sword_iron',
    name: 'Iron Sword',
    description: 'A basic iron blade',
    type: 'weapon',
    rarity: 'common',
    stats: { attack: 5 },
    value: 50
  },
  sword_neon: {
    id: 'sword_neon',
    name: 'Neon Blade',
    description: 'A glowing cyan blade',
    type: 'weapon',
    rarity: 'rare',
    stats: { attack: 15, mana: 10 },
    value: 300
  },
  armor_leather: {
    id: 'armor_leather',
    name: 'Leather Armor',
    description: 'Basic protection',
    type: 'armor',
    rarity: 'common',
    stats: { defense: 3 },
    value: 40
  },
  armor_cyber: {
    id: 'armor_cyber',
    name: 'Cyber Suit',
    description: 'Advanced protective suit',
    type: 'armor',
    rarity: 'epic',
    stats: { defense: 12, health: 20 },
    value: 500
  },
  potion_health: {
    id: 'potion_health',
    name: 'Health Potion',
    description: 'Restores 50 HP',
    type: 'potion',
    rarity: 'common',
    effect: 'heal:50',
    value: 25
  },
  potion_mana: {
    id: 'potion_mana',
    name: 'Mana Potion',
    description: 'Restores 30 MP',
    type: 'potion',
    rarity: 'common',
    effect: 'restore_mana:30',
    value: 30
  }
};

export const SKILLS: Record<string, Skill> = {
  slash: {
    id: 'slash',
    name: 'Slash',
    description: 'Basic melee attack',
    type: 'attack',
    manaCost: 0,
    cooldown: 0,
    level: 1,
    maxLevel: 5,
    damage: 10
  },
  cyber_strike: {
    id: 'cyber_strike',
    name: 'Cyber Strike',
    description: 'Strike with cyan energy',
    type: 'attack',
    manaCost: 15,
    cooldown: 2,
    level: 1,
    maxLevel: 5,
    damage: 20
  },
  shield_bash: {
    id: 'shield_bash',
    name: 'Shield Bash',
    description: 'Defensive strike',
    type: 'defense',
    manaCost: 10,
    cooldown: 3,
    level: 1,
    maxLevel: 3,
    effect: 'reduce_damage:30'
  },
  void_pulse: {
    id: 'void_pulse',
    name: 'Void Pulse',
    description: 'Release dark energy',
    type: 'magic',
    manaCost: 25,
    cooldown: 4,
    level: 1,
    maxLevel: 5,
    damage: 30
  }
};

export const ENEMY_TYPES: Record<string, Partial<Enemy>> = {
  glitch_sprite: {
    id: 'glitch_sprite',
    type: 'enemy',
    maxHealth: 20,
    health: 20,
    mana: 0,
    maxMana: 0,
    facing: 'down',
    level: 1,
    experience: 25,
    lootTable: ['potion_health', 'gold_10'],
    behavior: 'aggressive',
    detectionRange: 5
  },
  data_wraith: {
    id: 'data_wraith',
    type: 'enemy',
    maxHealth: 50,
    health: 50,
    mana: 30,
    maxMana: 30,
    facing: 'down',
    level: 3,
    experience: 75,
    lootTable: ['sword_neon', 'potion_mana', 'gold_50'],
    behavior: 'aggressive',
    detectionRange: 7
  },
  void_echo: {
    id: 'void_echo',
    type: 'enemy',
    maxHealth: 80,
    health: 80,
    mana: 50,
    maxMana: 50,
    facing: 'down',
    level: 5,
    experience: 150,
    lootTable: ['armor_cyber', 'gold_100'],
    behavior: 'aggressive',
    detectionRange: 8
  },
  void_knight: {
    id: 'void_knight',
    type: 'enemy',
    maxHealth: 300,
    health: 300,
    mana: 100,
    maxMana: 100,
    facing: 'down',
    level: 10,
    experience: 500,
    lootTable: ['sword_neon', 'armor_cyber', 'gold_500'],
    behavior: 'aggressive',
    detectionRange: 10
  }
};

export const NPCS: Record<string, NPC> = {
  elder_cyan: {
    id: 'elder_cyan',
    name: 'Elder Cyan',
    position: { x: 2, y: 2 },
    type: 'questgiver',
    dialogue: ['Welcome to the Glitch Forest...', 'Strange data streams have been appearing lately.', 'Will you help us investigate?'],
    quests: ['quest_investigate']
  },
  merchant_spark: {
    id: 'merchant_spark',
    name: 'Merchant Spark',
    position: { x: 10, y: 12 },
    type: 'merchant',
    dialogue: ['Welcome to my shop!', 'Everything must go!']
  }
};

export const MAPS: Record<string, MapData> = {
  glitch_forest: {
    id: 'glitch_forest',
    name: 'Glitch Forest',
    width: 20,
    height: 15,
    tileSize: 48,
    enemies: [
      { id: 'enemy_1', type: 'glitch_sprite', position: { x: 4, y: 4 }, level: 1, count: 2 },
      { id: 'enemy_2', type: 'glitch_sprite', position: { x: 14, y: 6 }, level: 1, count: 2 },
      { id: 'enemy_3', type: 'data_wraith', position: { x: 8, y: 10 }, level: 3, count: 1 },
      { id: 'enemy_4', type: 'void_knight', position: { x: 16, y: 3 }, level: 10, count: 1 }
    ],
    npcs: [
      NPCS.elder_cyan,
      NPCS.merchant_spark
    ],
    lootSpots: [{ x: 5, y: 7 }, { x: 15, y: 9 }],
    connections: [
      { to: 'cyber_vault', position: { x: 19, y: 7 } }
    ]
  },
  cyber_vault: {
    id: 'cyber_vault',
    name: 'Cyber Vault',
    width: 20,
    height: 15,
    tileSize: 48,
    enemies: [
      { id: 'enemy_5', type: 'data_wraith', position: { x: 6, y: 3 }, level: 3, count: 3 },
      { id: 'enemy_6', type: 'void_echo', position: { x: 14, y: 8 }, level: 5, count: 2 }
    ],
    npcs: [],
    lootSpots: [{ x: 10, y: 5 }, { x: 18, y: 12 }],
    connections: [
      { to: 'glitch_forest', position: { x: 0, y: 7 } }
    ]
  }
};

export const QUESTS = {
  quest_investigate: {
    id: 'quest_investigate',
    title: 'Investigate the Anomaly',
    description: 'Defeat the Void Knight causing glitches in the forest',
    giver: 'elder_cyan',
    status: 'active' as const,
    progress: 0,
    rewards: {
      experience: 500,
      gold: 200,
      items: ['sword_neon']
    },
    objectives: [
      {
        id: 'kill_knight',
        description: 'Defeat the Void Knight',
        target: 1,
        current: 0,
        type: 'kill' as const
      }
    ]
  }
};

export const TILE_SIZE = 48;
export const GRID_WIDTH = 20;
export const GRID_HEIGHT = 15;