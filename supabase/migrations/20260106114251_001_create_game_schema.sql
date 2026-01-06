/*
  # Game Save System and Player Data

  1. New Tables
    - `game_saves`: Store player game progress
      - `id` (uuid, primary key)
      - `user_id` (uuid, foreign key to auth.users)
      - `player_name` (text)
      - `level` (integer)
      - `experience` (integer)
      - `health` (integer)
      - `max_health` (integer)
      - `mana` (integer)
      - `max_mana` (integer)
      - `position_x` (integer)
      - `position_y` (integer)
      - `current_area` (text)
      - `gold` (integer)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `player_inventory`: Track inventory items
      - `id` (uuid, primary key)
      - `save_id` (uuid, foreign key)
      - `item_id` (text)
      - `quantity` (integer)
      - `equipped` (boolean)
    
    - `player_skills`: Track learned skills
      - `id` (uuid, primary key)
      - `save_id` (uuid, foreign key)
      - `skill_id` (text)
      - `level` (integer)
    
    - `game_quests`: Track quest progress
      - `id` (uuid, primary key)
      - `save_id` (uuid, foreign key)
      - `quest_id` (text)
      - `status` (text: 'active', 'completed', 'failed')
      - `progress` (integer)

  2. Security
    - Enable RLS on all tables
    - Users can only access their own game saves
*/

CREATE TABLE IF NOT EXISTS game_saves (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  player_name text NOT NULL DEFAULT 'Code-Breaker',
  level integer DEFAULT 1,
  experience integer DEFAULT 0,
  health integer DEFAULT 100,
  max_health integer DEFAULT 100,
  mana integer DEFAULT 50,
  max_mana integer DEFAULT 50,
  position_x integer DEFAULT 6,
  position_y integer DEFAULT 8,
  current_area text DEFAULT 'glitch_forest',
  gold integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS player_inventory (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  save_id uuid REFERENCES game_saves(id) ON DELETE CASCADE NOT NULL,
  item_id text NOT NULL,
  quantity integer DEFAULT 1,
  equipped boolean DEFAULT false
);

CREATE TABLE IF NOT EXISTS player_skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  save_id uuid REFERENCES game_saves(id) ON DELETE CASCADE NOT NULL,
  skill_id text NOT NULL,
  level integer DEFAULT 1
);

CREATE TABLE IF NOT EXISTS game_quests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  save_id uuid REFERENCES game_saves(id) ON DELETE CASCADE NOT NULL,
  quest_id text NOT NULL,
  status text DEFAULT 'active',
  progress integer DEFAULT 0
);

ALTER TABLE game_saves ENABLE ROW LEVEL SECURITY;
ALTER TABLE player_inventory ENABLE ROW LEVEL SECURITY;
ALTER TABLE player_skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE game_quests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own saves"
  ON game_saves FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create saves"
  ON game_saves FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own saves"
  ON game_saves FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own saves"
  ON game_saves FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can access own inventory"
  ON player_inventory FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM game_saves
      WHERE game_saves.id = player_inventory.save_id
      AND game_saves.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can access own skills"
  ON player_skills FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM game_saves
      WHERE game_saves.id = player_skills.save_id
      AND game_saves.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can access own quests"
  ON game_quests FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM game_saves
      WHERE game_saves.id = game_quests.save_id
      AND game_saves.user_id = auth.uid()
    )
  );