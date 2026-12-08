import { BirdData, BirdType } from '../types';

export const BIRD_DEFINITIONS: Record<BirdType, Omit<BirdData, 'id' | 'abilityUsed'>> = {
  pip: {
    type: 'pip',
    name: 'Pip the Swift',
    color: '#EF4444',
    accentColor: '#FEE2E2',
    radius: 22,
    mass: 1.0,
    abilityName: 'Direct Impact',
    abilityDesc: 'Balanced weight and aerodynamic strike.'
  },
  dash: {
    type: 'dash',
    name: 'Dash the Comet',
    color: '#F59E0B',
    accentColor: '#FEF3C7',
    radius: 19,
    mass: 0.9,
    abilityName: 'Turbo Boost',
    abilityDesc: 'Tap mid-air to accelerate at 2.5x supersonic speed!'
  },
  trio: {
    type: 'trio',
    name: 'Trio the Splitter',
    color: '#06B6D4',
    accentColor: '#CFFAFE',
    radius: 17,
    mass: 0.8,
    abilityName: 'Triple Split',
    abilityDesc: 'Tap mid-air to split into 3 birds covering wide area!'
  },
  kaboom: {
    type: 'kaboom',
    name: 'Kaboom the Heavy',
    color: '#8B5CF6',
    accentColor: '#EDE9FE',
    radius: 26,
    mass: 1.8,
    abilityName: 'Shockwave Blast',
    abilityDesc: 'Tap or on impact: creates a massive kinetic explosion!'
  }
};

export function createBirdInstance(type: BirdType, index: number): BirdData {
  const def = BIRD_DEFINITIONS[type];
  return {
    ...def,
    id: `bird_${type}_${index}_${Math.random().toString(36).substr(2, 6)}`,
    abilityUsed: false
  };
}
