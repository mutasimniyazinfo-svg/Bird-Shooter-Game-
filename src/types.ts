export type BiomeType = 'field' | 'forest' | 'desert' | 'snow' | 'city' | 'space';

export type BirdType = 'pip' | 'dash' | 'trio' | 'kaboom';

export type ObstacleMaterial = 'wood' | 'stone' | 'ice' | 'metal' | 'tnt' | 'mushroom';

export type BottleType = 'green' | 'potion' | 'explosive' | 'ice' | 'golden';

export interface BirdData {
  id: string;
  type: BirdType;
  name: string;
  color: string;
  accentColor: string;
  radius: number;
  mass: number;
  abilityName: string;
  abilityDesc: string;
  abilityUsed: boolean;
}

export interface BottleDef {
  id: string;
  x: number;
  y: number;
  type: BottleType;
  width: number;
  height: number;
  maxHealth: number;
  score: number;
}

export interface ObstacleDef {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  material: ObstacleMaterial;
  shape?: 'box' | 'circle';
  radius?: number;
  angle?: number;
  isStatic?: boolean;
}

export interface MovingPlatformDef {
  id: string;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  width: number;
  height: number;
  speed: number;
  material: ObstacleMaterial;
}

export interface LevelConfig {
  levelNumber: number;
  biome: BiomeType;
  title: string;
  parBirds: number;
  birds: BirdType[];
  bottles: BottleDef[];
  obstacles: ObstacleDef[];
  movingPlatforms?: MovingPlatformDef[];
  targetScore: number;
}

export interface GlassFragment {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  angle: number;
  vRot: number;
  color: string;
  alpha: number;
  lifetime: number;
  maxLifetime: number;
}

export interface ParticleEffect {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  lifetime: number;
  maxLifetime: number;
  shape?: 'circle' | 'star' | 'smoke' | 'spark';
}

export interface ScorePopup {
  id: string;
  x: number;
  y: number;
  text: string;
  color: string;
  alpha: number;
  scale: number;
  lifetime: number;
}

export interface GameSettings {
  soundEnabled: boolean;
  musicEnabled: boolean;
  soundVolume: number;
  musicVolume: number;
  showTrajectory: boolean;
  vibration: boolean;
}

export interface LevelProgress {
  levelNumber: number;
  stars: number;
  highScore: number;
  completed: boolean;
}

export type GameScreen = 'menu' | 'level_select' | 'playing' | 'paused' | 'level_up_video' | 'level_win' | 'level_fail' | 'settings';
