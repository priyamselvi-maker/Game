import { supabase } from './supabaseClient';
import type { PlayerState, GameSession, InventoryItem, Skill } from '../types/game';
import { ITEMS, SKILLS } from '../utils/gameConstants';

export const gameService = {
  async createNewGame(playerName: string): Promise<PlayerState> {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) throw new Error('Not authenticated');

    const playerState: PlayerState = {
      id: crypto.randomUUID(),
      name: playerName,
      level: 1,
      experience: 0,
      health: 100,
      maxHealth: 100,
      mana: 50,
      maxMana: 50,
      position: { x: 6, y: 8 },
      area: 'glitch_forest',
      gold: 0,
      inventory: [
        { item: ITEMS.sword_iron, quantity: 1, equipped: true },
        { item: ITEMS.armor_leather, quantity: 1, equipped: true },
        { item: ITEMS.potion_health, quantity: 3 }
      ],
      skills: [
        { ...SKILLS.slash, level: 1 },
        { ...SKILLS.cyber_strike, level: 1 }
      ],
      quests: [],
      stats: {
        attack: 5,
        defense: 3,
        attackSpeed: 1
      }
    };

    const { data, error } = await supabase.from('game_saves').insert({
      user_id: user.id,
      player_name: playerName,
      level: playerState.level,
      experience: playerState.experience,
      health: playerState.health,
      max_health: playerState.maxHealth,
      mana: playerState.mana,
      max_mana: playerState.maxMana,
      position_x: playerState.position.x,
      position_y: playerState.position.y,
      current_area: playerState.area,
      gold: playerState.gold
    });

    if (error) throw error;

    return playerState;
  },

  async loadGame(saveId: string): Promise<PlayerState | null> {
    const { data, error } = await supabase
      .from('game_saves')
      .select('*')
      .eq('id', saveId)
      .maybeSingle();

    if (error || !data) return null;

    const playerState: PlayerState = {
      id: data.id,
      name: data.player_name,
      level: data.level,
      experience: data.experience,
      health: data.health,
      maxHealth: data.max_health,
      mana: data.mana,
      maxMana: data.max_mana,
      position: { x: data.position_x, y: data.position_y },
      area: data.current_area,
      gold: data.gold,
      inventory: [],
      skills: [],
      quests: [],
      stats: {
        attack: 5 + data.level,
        defense: 3 + data.level,
        attackSpeed: 1
      }
    };

    return playerState;
  },

  async saveGame(player: PlayerState): Promise<void> {
    const { error } = await supabase
      .from('game_saves')
      .update({
        level: player.level,
        experience: player.experience,
        health: player.health,
        max_health: player.maxHealth,
        mana: player.mana,
        max_mana: player.maxMana,
        position_x: player.position.x,
        position_y: player.position.y,
        current_area: player.area,
        gold: player.gold,
        updated_at: new Date().toISOString()
      })
      .eq('id', player.id);

    if (error) throw error;
  },

  async listGameSaves(): Promise<GameSession[]> {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) throw new Error('Not authenticated');

    const { data, error } = await supabase
      .from('game_saves')
      .select('*')
      .eq('user_id', user.id)
      .order('updated_at', { ascending: false });

    if (error) throw error;

    return data || [];
  },

  async deleteGameSave(saveId: string): Promise<void> {
    const { error } = await supabase
      .from('game_saves')
      .delete()
      .eq('id', saveId);

    if (error) throw error;
  }
};