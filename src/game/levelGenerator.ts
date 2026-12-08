import { BiomeType, BirdType, BottleDef, LevelConfig, MovingPlatformDef, ObstacleDef } from '../types';

const BIOMES: BiomeType[] = ['field', 'desert', 'forest', 'snow', 'city', 'space'];

export function generateLevel(levelNum: number): LevelConfig {
  const biomeIndex = Math.floor((levelNum - 1) / 4) % BIOMES.length;
  const biome = BIOMES[biomeIndex];

  // Ground level in physics world coordinates (1200 x 675 canvas)
  const groundY = 560;
  // Targets are centered around baseX = 820, comfortably visible in 16:9 view
  const baseX = 820;

  const bottles: BottleDef[] = [];
  const obstacles: ObstacleDef[] = [];
  const movingPlatforms: MovingPlatformDef[] = [];
  let birds: BirdType[] = [];
  let title = `Level ${levelNum}`;

  // --- Handcrafted Unique Level Designs for Levels 1 - 20 ---

  if (levelNum === 1) {
    title = "The Woodcutter's Shelter";
    birds = ['pip', 'pip', 'pip'];

    const colW = 20;
    const colH = 90;
    const beamW = 140;
    const beamH = 18;

    // 2 vertical wooden pillars
    obstacles.push(
      { id: 'l1_p1', x: baseX - 45, y: groundY - colH / 2, width: colW, height: colH, material: 'wood' },
      { id: 'l1_p2', x: baseX + 45, y: groundY - colH / 2, width: colW, height: colH, material: 'wood' },
      { id: 'l1_beam', x: baseX, y: groundY - colH - beamH / 2, width: beamW, height: beamH, material: 'wood' },
      { id: 'l1_crate', x: baseX + 120, y: groundY - 26, width: 52, height: 52, material: 'wood' }
    );

    // Bottles
    bottles.push(
      { id: 'l1_b1', x: baseX, y: groundY - 32, type: 'green', width: 28, height: 60, maxHealth: 20, score: 100 },
      { id: 'l1_b2', x: baseX, y: groundY - colH - beamH - 32, type: 'green', width: 28, height: 60, maxHealth: 20, score: 150 },
      { id: 'l1_b3', x: baseX + 120, y: groundY - 52 - 32, type: 'potion', width: 30, height: 62, maxHealth: 25, score: 200 }
    );
  } else if (levelNum === 2) {
    title = 'Twin Stone Fort & Dash Boost';
    birds = ['dash', 'dash', 'pip'];

    // Left stone bunker
    obstacles.push(
      { id: 'l2_st_l1', x: baseX - 90, y: groundY - 38, width: 28, height: 76, material: 'stone' },
      { id: 'l2_st_l2', x: baseX - 30, y: groundY - 38, width: 28, height: 76, material: 'stone' },
      { id: 'l2_beam_l', x: baseX - 60, y: groundY - 84, width: 100, height: 16, material: 'wood' },
      // Center TNT
      { id: 'l2_tnt', x: baseX, y: groundY - 22, width: 44, height: 44, material: 'tnt' },
      // Right 2-tier tower
      { id: 'l2_st_r1', x: baseX + 40, y: groundY - 45, width: 26, height: 90, material: 'stone' },
      { id: 'l2_st_r2', x: baseX + 100, y: groundY - 45, width: 26, height: 90, material: 'stone' },
      { id: 'l2_beam_r', x: baseX + 70, y: groundY - 98, width: 95, height: 16, material: 'stone' }
    );

    bottles.push(
      { id: 'l2_b1', x: baseX - 60, y: groundY - 32, type: 'green', width: 28, height: 60, maxHealth: 20, score: 100 },
      { id: 'l2_b2', x: baseX - 60, y: groundY - 92 - 32, type: 'explosive', width: 28, height: 60, maxHealth: 20, score: 180 },
      { id: 'l2_b3', x: baseX + 70, y: groundY - 106 - 32, type: 'golden', width: 30, height: 62, maxHealth: 35, score: 300 }
    );
  } else if (levelNum === 3) {
    title = 'Triple Arch Spire & Trio Bird';
    birds = ['trio', 'trio', 'pip', 'dash'];

    // Left ice pedestal
    obstacles.push(
      { id: 'l3_ice_l', x: baseX - 110, y: groundY - 40, width: 48, height: 80, material: 'ice' },
      // Center wooden gazebo
      { id: 'l3_wd_c1', x: baseX - 35, y: groundY - 50, width: 18, height: 100, material: 'wood' },
      { id: 'l3_wd_c2', x: baseX + 35, y: groundY - 50, width: 18, height: 100, material: 'wood' },
      { id: 'l3_wd_roof', x: baseX, y: groundY - 108, width: 105, height: 16, material: 'wood' },
      // Right stone fort with TNT
      { id: 'l3_st_r', x: baseX + 110, y: groundY - 25, width: 50, height: 50, material: 'stone' },
      { id: 'l3_tnt_r', x: baseX + 110, y: groundY - 72, width: 42, height: 42, material: 'tnt' }
    );

    bottles.push(
      { id: 'l3_b1', x: baseX - 110, y: groundY - 80 - 32, type: 'ice', width: 28, height: 60, maxHealth: 20, score: 150 },
      { id: 'l3_b2', x: baseX, y: groundY - 32, type: 'potion', width: 28, height: 60, maxHealth: 25, score: 150 },
      { id: 'l3_b3', x: baseX, y: groundY - 116 - 32, type: 'green', width: 28, height: 60, maxHealth: 20, score: 120 },
      { id: 'l3_b4', x: baseX + 110, y: groundY - 93 - 32, type: 'explosive', width: 30, height: 62, maxHealth: 20, score: 200 }
    );
  } else if (levelNum === 4) {
    title = 'Armored Bunker & Kaboom Bomb';
    birds = ['kaboom', 'kaboom', 'pip'];

    // Thick reinforced stone roof over deep chamber
    obstacles.push(
      { id: 'l4_st_w1', x: baseX - 75, y: groundY - 60, width: 30, height: 120, material: 'stone' },
      { id: 'l4_st_w2', x: baseX + 75, y: groundY - 60, width: 30, height: 120, material: 'stone' },
      { id: 'l4_st_roof', x: baseX, y: groundY - 130, width: 190, height: 22, material: 'stone' },
      { id: 'l4_tnt_mid', x: baseX, y: groundY - 22, width: 44, height: 44, material: 'tnt' },
      { id: 'l4_wd_deck', x: baseX, y: groundY - 170, width: 100, height: 16, material: 'wood' }
    );

    bottles.push(
      { id: 'l4_b1', x: baseX - 38, y: groundY - 32, type: 'green', width: 28, height: 60, maxHealth: 20, score: 100 },
      { id: 'l4_b2', x: baseX + 38, y: groundY - 32, type: 'potion', width: 28, height: 60, maxHealth: 25, score: 150 },
      { id: 'l4_b3', x: baseX, y: groundY - 178 - 32, type: 'explosive', width: 30, height: 62, maxHealth: 20, score: 250 }
    );
  } else if (levelNum === 5) {
    title = 'The Canyon Suspension Bridge';
    birds = ['dash', 'trio', 'pip', 'kaboom'];

    const cliffH = 170;
    const span = 220;

    // Two stone cliffs
    obstacles.push(
      { id: 'l5_cliff_l', x: baseX - span / 2, y: groundY - cliffH / 2, width: 40, height: cliffH, material: 'stone' },
      { id: 'l5_cliff_r', x: baseX + span / 2, y: groundY - cliffH / 2, width: 40, height: cliffH, material: 'stone' },
      // 3-piece wooden bridge
      { id: 'l5_br_1', x: baseX - 55, y: groundY - cliffH - 8, width: 55, height: 14, material: 'wood' },
      { id: 'l5_br_2', x: baseX, y: groundY - cliffH - 8, width: 55, height: 14, material: 'wood' },
      { id: 'l5_br_3', x: baseX + 55, y: groundY - cliffH - 8, width: 55, height: 14, material: 'wood' },
      // Center TNT on bridge
      { id: 'l5_tnt_br', x: baseX, y: groundY - cliffH - 32, width: 36, height: 36, material: 'tnt' }
    );

    bottles.push(
      { id: 'l5_b_br_l', x: baseX - 55, y: groundY - cliffH - 45, type: 'green', width: 28, height: 60, maxHealth: 20, score: 120 },
      { id: 'l5_b_br_r', x: baseX + 55, y: groundY - cliffH - 45, type: 'potion', width: 28, height: 60, maxHealth: 25, score: 150 },
      { id: 'l5_b_can_1', x: baseX - 30, y: groundY - 32, type: 'explosive', width: 28, height: 60, maxHealth: 20, score: 180 },
      { id: 'l5_b_can_2', x: baseX + 30, y: groundY - 32, type: 'green', width: 28, height: 60, maxHealth: 20, score: 100 }
    );
  } else if (levelNum === 6) {
    title = 'The Gliding Sky Platform';
    birds = ['dash', 'trio', 'kaboom', 'pip'];

    // Ground stone bunker
    obstacles.push(
      { id: 'l6_st1', x: baseX - 50, y: groundY - 45, width: 24, height: 90, material: 'stone' },
      { id: 'l6_st2', x: baseX + 50, y: groundY - 45, width: 24, height: 90, material: 'stone' },
      { id: 'l6_roof', x: baseX, y: groundY - 98, width: 130, height: 16, material: 'wood' },
      { id: 'l6_tnt', x: baseX, y: groundY - 22, width: 44, height: 44, material: 'tnt' }
    );

    // Moving horizontal sky platform
    movingPlatforms.push({
      id: 'l6_mov_plat',
      startX: baseX - 110,
      startY: groundY - 250,
      endX: baseX + 110,
      endY: groundY - 250,
      width: 90,
      height: 16,
      speed: 1.5,
      material: 'wood'
    });

    bottles.push(
      { id: 'l6_b1', x: baseX - 40, y: groundY - 106 - 32, type: 'potion', width: 28, height: 60, maxHealth: 25, score: 150 },
      { id: 'l6_b2', x: baseX + 40, y: groundY - 106 - 32, type: 'green', width: 28, height: 60, maxHealth: 20, score: 100 },
      { id: 'l6_mov_b', x: baseX, y: groundY - 285, type: 'golden', width: 30, height: 62, maxHealth: 35, score: 350 }
    );
  } else if (levelNum === 7) {
    title = 'The Fragile Ice Skyscraper';
    birds = ['trio', 'dash', 'pip', 'trio'];

    // Ultra-tall 4-tier delicate Ice skyscraper
    const tierH = 65;
    for (let t = 0; t < 4; t++) {
      const ty = groundY - t * (tierH + 16);
      obstacles.push(
        { id: `l7_ice_${t}_l`, x: baseX - 30, y: ty - tierH / 2, width: 16, height: tierH, material: 'ice' },
        { id: `l7_ice_${t}_r`, x: baseX + 30, y: ty - tierH / 2, width: 16, height: tierH, material: 'ice' },
        { id: `l7_beam_${t}`, x: baseX, y: ty - tierH - 8, width: 85, height: 14, material: 'ice' }
      );
      bottles.push({
        id: `l7_b_${t}`,
        x: baseX,
        y: ty - 32,
        type: t === 3 ? 'golden' : 'ice',
        width: 28,
        height: 60,
        maxHealth: 20,
        score: 120 + t * 50
      });
    }
  } else if (levelNum === 8) {
    title = 'Domino Physics Cascade';
    birds = ['pip', 'dash', 'kaboom'];

    // 5 domino slabs of increasing heights
    const dominos = [55, 75, 95, 115, 135];
    dominos.forEach((h, idx) => {
      const dx = baseX - 160 + idx * 45;
      obstacles.push({
        id: `l8_dom_${idx}`,
        x: dx,
        y: groundY - h / 2,
        width: 14,
        height: h,
        material: 'wood'
      });
    });

    // Raised pedestal with TNT & heavy explosive payload
    obstacles.push(
      { id: 'l8_ped', x: baseX + 100, y: groundY - 45, width: 65, height: 90, material: 'stone' },
      { id: 'l8_tnt', x: baseX + 100, y: groundY - 110, width: 40, height: 40, material: 'tnt' }
    );

    bottles.push(
      { id: 'l8_b1', x: baseX + 45, y: groundY - 32, type: 'explosive', width: 28, height: 60, maxHealth: 20, score: 180 },
      { id: 'l8_b2', x: baseX + 100, y: groundY - 130 - 32, type: 'golden', width: 30, height: 62, maxHealth: 35, score: 300 },
      { id: 'l8_b3', x: baseX + 150, y: groundY - 32, type: 'potion', width: 28, height: 60, maxHealth: 25, score: 150 }
    );
  } else if (levelNum === 9) {
    title = 'Twin Orbiting Airships';
    birds = ['trio', 'dash', 'kaboom', 'trio'];

    // Ground bunker
    obstacles.push(
      { id: 'l9_st_l', x: baseX - 40, y: groundY - 35, width: 24, height: 70, material: 'stone' },
      { id: 'l9_st_r', x: baseX + 40, y: groundY - 35, width: 24, height: 70, material: 'stone' },
      { id: 'l9_st_rf', x: baseX, y: groundY - 78, width: 110, height: 16, material: 'stone' }
    );

    // Platform 1 (Lower)
    movingPlatforms.push({
      id: 'l9_mov_1',
      startX: baseX - 120,
      startY: groundY - 180,
      endX: baseX + 40,
      endY: groundY - 180,
      width: 75,
      height: 14,
      speed: 1.6,
      material: 'wood'
    });

    // Platform 2 (Upper)
    movingPlatforms.push({
      id: 'l9_mov_2',
      startX: baseX - 40,
      startY: groundY - 300,
      endX: baseX + 120,
      endY: groundY - 300,
      width: 75,
      height: 14,
      speed: 2.0,
      material: 'wood'
    });

    bottles.push(
      { id: 'l9_b_g', x: baseX, y: groundY - 32, type: 'green', width: 28, height: 60, maxHealth: 20, score: 100 },
      { id: 'l9_b_m1', x: baseX - 40, y: groundY - 212, type: 'explosive', width: 28, height: 60, maxHealth: 20, score: 200 },
      { id: 'l9_b_m2', x: baseX + 40, y: groundY - 332, type: 'golden', width: 30, height: 62, maxHealth: 40, score: 350 }
    );
  } else if (levelNum === 10) {
    title = "King Bottle's Citadel (Boss 1)";
    birds = ['pip', 'dash', 'trio', 'kaboom', 'dash'];

    // Massive 3-tower castle
    const spacing = 85;
    // 3 base towers
    [-spacing, 0, spacing].forEach((ox, idx) => {
      obstacles.push(
        { id: `l10_tw_${idx}_l`, x: baseX + ox - 24, y: groundY - 50, width: 18, height: 100, material: 'stone' },
        { id: `l10_tw_${idx}_r`, x: baseX + ox + 24, y: groundY - 50, width: 18, height: 100, material: 'stone' },
        { id: `l10_tw_${idx}_rf`, x: baseX + ox, y: groundY - 108, width: 75, height: 16, material: 'wood' }
      );
    });

    // Central Grand Belfry
    obstacles.push(
      { id: 'l10_bel_l', x: baseX - 25, y: groundY - 165, width: 16, height: 95, material: 'wood' },
      { id: 'l10_bel_r', x: baseX + 25, y: groundY - 165, width: 16, height: 95, material: 'wood' },
      { id: 'l10_bel_rf', x: baseX, y: groundY - 220, width: 80, height: 16, material: 'stone' },
      { id: 'l10_tnt_c', x: baseX, y: groundY - 25, width: 44, height: 44, material: 'tnt' }
    );

    bottles.push(
      { id: 'l10_b_l', x: baseX - spacing, y: groundY - 116 - 32, type: 'potion', width: 28, height: 60, maxHealth: 25, score: 150 },
      { id: 'l10_b_r', x: baseX + spacing, y: groundY - 116 - 32, type: 'explosive', width: 28, height: 60, maxHealth: 20, score: 200 },
      { id: 'l10_b_mid', x: baseX, y: groundY - 116 - 32, type: 'green', width: 28, height: 60, maxHealth: 20, score: 100 },
      { id: 'l10_king', x: baseX, y: groundY - 228 - 32, type: 'golden', width: 34, height: 68, maxHealth: 50, score: 500 }
    );
  } else if (levelNum === 11) {
    title = 'Step Pyramid of Pharaoh';
    birds = ['dash', 'trio', 'kaboom', 'pip'];
    buildPyramidStructure(baseX, groundY, 4, obstacles, bottles, 'stone');
  } else if (levelNum === 12) {
    title = 'The Double Pendulum Gorge';
    birds = ['trio', 'dash', 'kaboom', 'pip'];
    buildDualPendulumLevel(baseX, groundY, obstacles, bottles, movingPlatforms);
  } else if (levelNum === 13) {
    title = 'The TNT Volcano Caldera';
    birds = ['kaboom', 'pip', 'dash', 'kaboom'];
    buildVolcanoLevel(baseX, groundY, obstacles, bottles);
  } else if (levelNum === 14) {
    title = 'Skyline Twin High-Rises';
    birds = ['dash', 'trio', 'dash', 'kaboom'];
    buildTwinSkyScrapers(baseX, groundY, obstacles, bottles);
  } else if (levelNum === 15) {
    title = 'The Frozen Maze of Ice';
    birds = ['trio', 'dash', 'pip', 'trio'];
    buildIceMazeLevel(baseX, groundY, obstacles, bottles);
  } else if (levelNum === 16) {
    title = 'Triple Floating Archipelago';
    birds = ['trio', 'dash', 'kaboom', 'pip', 'trio'];
    buildTripleFloatingLevel(baseX, groundY, obstacles, bottles, movingPlatforms);
  } else if (levelNum === 17) {
    title = 'The Counterweight Crane';
    birds = ['pip', 'dash', 'kaboom', 'dash'];
    buildCraneLevel(baseX, groundY, obstacles, bottles);
  } else if (levelNum === 18) {
    title = 'The Diamond Crystal Cage';
    birds = ['kaboom', 'trio', 'dash', 'pip'];
    buildDiamondCageLevel(baseX, groundY, obstacles, bottles);
  } else if (levelNum === 19) {
    title = 'Staggered Stepping Spires';
    birds = ['trio', 'dash', 'trio', 'kaboom'];
    buildStaggeredSpiresLevel(baseX, groundY, obstacles, bottles);
  } else if (levelNum === 20) {
    title = "Emperor Bottle's Mega Titan (Boss 2)";
    birds = ['pip', 'dash', 'trio', 'kaboom', 'dash', 'trio'];
    buildMegaTitanBoss(baseX, groundY, obstacles, bottles, movingPlatforms);
  } else {
    // Procedural Generator for Level 21+
    const archetypes = ['pyramid', 'multi_tower', 'volcano', 'bridge', 'sky_bunker', 'staggered'];
    const chosen = archetypes[(levelNum + Math.floor(levelNum / 3)) % archetypes.length];
    title = `Fortress Sector ${levelNum}`;

    birds = ['pip', 'dash', 'trio', 'kaboom', 'dash'];

    if (chosen === 'pyramid') {
      buildPyramidStructure(baseX, groundY, 4, obstacles, bottles, biome === 'desert' ? 'stone' : 'wood');
    } else if (chosen === 'volcano') {
      buildVolcanoLevel(baseX, groundY, obstacles, bottles);
    } else if (chosen === 'bridge') {
      buildDualPendulumLevel(baseX, groundY, obstacles, bottles, movingPlatforms);
    } else if (chosen === 'sky_bunker') {
      buildTripleFloatingLevel(baseX, groundY, obstacles, bottles, movingPlatforms);
    } else {
      buildTwinSkyScrapers(baseX, groundY, obstacles, bottles);
    }
  }

  return {
    levelNumber: levelNum,
    biome,
    title,
    parBirds: Math.max(1, Math.min(birds.length - 1, Math.ceil(bottles.length / 2))),
    birds,
    bottles,
    obstacles,
    movingPlatforms,
    targetScore: bottles.reduce((sum, b) => sum + b.score, 0) + 500
  };
}

// --- Specialized Level Construction Helpers ---

function buildPyramidStructure(
  baseX: number,
  groundY: number,
  rows: number,
  obstacles: ObstacleDef[],
  bottles: BottleDef[],
  mat: 'wood' | 'stone' | 'ice'
) {
  const boxSize = 44;
  for (let r = 0; r < rows; r++) {
    const count = rows - r;
    const rowY = groundY - r * (boxSize + 2) - boxSize / 2;
    const startX = baseX - ((count - 1) * boxSize) / 2;

    for (let c = 0; c < count; c++) {
      const cx = startX + c * boxSize;
      if (r === 1 && c === 1) {
        obstacles.push({ id: `pyr_tnt_${r}_${c}`, x: cx, y: rowY, width: boxSize - 2, height: boxSize - 2, material: 'tnt' });
      } else {
        obstacles.push({ id: `pyr_bx_${r}_${c}`, x: cx, y: rowY, width: boxSize - 2, height: boxSize - 2, material: mat });
      }
    }
  }

  // Bottles on the tiers
  bottles.push(
    { id: 'pyr_b1', x: baseX - 70, y: groundY - 32, type: 'green', width: 28, height: 60, maxHealth: 20, score: 100 },
    { id: 'pyr_b2', x: baseX + 70, y: groundY - 32, type: 'potion', width: 28, height: 60, maxHealth: 25, score: 150 },
    { id: 'pyr_top', x: baseX, y: groundY - rows * (boxSize + 2) - 30, type: 'golden', width: 32, height: 64, maxHealth: 40, score: 350 }
  );
}

function buildDualPendulumLevel(
  baseX: number,
  groundY: number,
  obstacles: ObstacleDef[],
  bottles: BottleDef[],
  movingPlatforms: MovingPlatformDef[]
) {
  obstacles.push(
    { id: 'dp_c1', x: baseX - 80, y: groundY - 60, width: 26, height: 120, material: 'stone' },
    { id: 'dp_c2', x: baseX + 80, y: groundY - 60, width: 26, height: 120, material: 'stone' },
    { id: 'dp_tnt', x: baseX, y: groundY - 22, width: 44, height: 44, material: 'tnt' }
  );

  movingPlatforms.push({
    id: 'dp_mov1',
    startX: baseX - 90,
    startY: groundY - 180,
    endX: baseX + 90,
    endY: groundY - 180,
    width: 80,
    height: 16,
    speed: 1.4,
    material: 'wood'
  });

  bottles.push(
    { id: 'dp_b1', x: baseX - 80, y: groundY - 128 - 32, type: 'potion', width: 28, height: 60, maxHealth: 25, score: 150 },
    { id: 'dp_b2', x: baseX + 80, y: groundY - 128 - 32, type: 'explosive', width: 28, height: 60, maxHealth: 20, score: 200 },
    { id: 'dp_mov_b', x: baseX, y: groundY - 212, type: 'golden', width: 30, height: 62, maxHealth: 35, score: 300 }
  );
}

function buildVolcanoLevel(
  baseX: number,
  groundY: number,
  obstacles: ObstacleDef[],
  bottles: BottleDef[]
) {
  // Stone crater walls
  obstacles.push(
    { id: 'volc_w1', x: baseX - 80, y: groundY - 50, width: 32, height: 100, material: 'stone' },
    { id: 'volc_w2', x: baseX + 80, y: groundY - 50, width: 32, height: 100, material: 'stone' },
    { id: 'volc_lip_l', x: baseX - 60, y: groundY - 110, width: 28, height: 35, material: 'stone' },
    { id: 'volc_lip_r', x: baseX + 60, y: groundY - 110, width: 28, height: 35, material: 'stone' },
    // Triple TNT core in magma chamber
    { id: 'volc_tnt_1', x: baseX - 22, y: groundY - 22, width: 40, height: 40, material: 'tnt' },
    { id: 'volc_tnt_2', x: baseX + 22, y: groundY - 22, width: 40, height: 40, material: 'tnt' },
    { id: 'volc_tnt_3', x: baseX, y: groundY - 62, width: 40, height: 40, material: 'tnt' }
  );

  bottles.push(
    { id: 'volc_b1', x: baseX - 25, y: groundY - 100, type: 'explosive', width: 28, height: 60, maxHealth: 20, score: 200 },
    { id: 'volc_b2', x: baseX + 25, y: groundY - 100, type: 'explosive', width: 28, height: 60, maxHealth: 20, score: 200 },
    { id: 'volc_b_top', x: baseX, y: groundY - 150, type: 'golden', width: 32, height: 64, maxHealth: 40, score: 350 }
  );
}

function buildTwinSkyScrapers(
  baseX: number,
  groundY: number,
  obstacles: ObstacleDef[],
  bottles: BottleDef[]
) {
  const spacing = 100;
  // Left and Right 3-tier towers
  [-spacing / 2, spacing / 2].forEach((tx, idx) => {
    for (let t = 0; t < 3; t++) {
      const ty = groundY - t * 80;
      obstacles.push(
        { id: `tw_${idx}_${t}_l`, x: baseX + tx - 22, y: ty - 35, width: 14, height: 70, material: 'wood' },
        { id: `tw_${idx}_${t}_r`, x: baseX + tx + 22, y: ty - 35, width: 14, height: 70, material: 'wood' },
        { id: `tw_${idx}_${t}_rf`, x: baseX + tx, y: ty - 75, width: 68, height: 14, material: 'wood' }
      );
      bottles.push({
        id: `tw_b_${idx}_${t}`,
        x: baseX + tx,
        y: ty - 30,
        type: t === 2 ? 'golden' : 'potion',
        width: 28,
        height: 60,
        maxHealth: 20,
        score: 150
      });
    }
  });

  // Connecting skybridge
  obstacles.push(
    { id: 'tw_bridge', x: baseX, y: groundY - 155, width: spacing + 20, height: 14, material: 'stone' },
    { id: 'tw_tnt', x: baseX, y: groundY - 180, width: 36, height: 36, material: 'tnt' }
  );
}

function buildIceMazeLevel(
  baseX: number,
  groundY: number,
  obstacles: ObstacleDef[],
  bottles: BottleDef[]
) {
  // Grid of ice columns and slabs
  [-70, 0, 70].forEach((xOffset, idx) => {
    obstacles.push(
      { id: `ice_mz_${idx}`, x: baseX + xOffset, y: groundY - 55, width: 22, height: 110, material: 'ice' },
      { id: `ice_mz_beam_${idx}`, x: baseX + xOffset, y: groundY - 118, width: 65, height: 16, material: 'ice' }
    );
  });

  obstacles.push(
    { id: 'ice_tnt_1', x: baseX - 35, y: groundY - 22, width: 40, height: 40, material: 'tnt' },
    { id: 'ice_tnt_2', x: baseX + 35, y: groundY - 22, width: 40, height: 40, material: 'tnt' }
  );

  bottles.push(
    { id: 'ice_b1', x: baseX - 70, y: groundY - 126 - 32, type: 'ice', width: 28, height: 60, maxHealth: 20, score: 150 },
    { id: 'ice_b2', x: baseX, y: groundY - 126 - 32, type: 'ice', width: 28, height: 60, maxHealth: 20, score: 150 },
    { id: 'ice_b3', x: baseX + 70, y: groundY - 126 - 32, type: 'golden', width: 30, height: 62, maxHealth: 35, score: 300 }
  );
}

function buildTripleFloatingLevel(
  baseX: number,
  groundY: number,
  obstacles: ObstacleDef[],
  bottles: BottleDef[],
  movingPlatforms: MovingPlatformDef[]
) {
  obstacles.push(
    { id: 'tf_ground_l', x: baseX - 50, y: groundY - 30, width: 30, height: 60, material: 'stone' },
    { id: 'tf_ground_r', x: baseX + 50, y: groundY - 30, width: 30, height: 60, material: 'stone' },
    { id: 'tf_ground_rf', x: baseX, y: groundY - 68, width: 130, height: 16, material: 'wood' }
  );

  // 3 moving platforms at 3 different altitudes
  movingPlatforms.push(
    { id: 'tf_m1', startX: baseX - 110, startY: groundY - 150, endX: baseX - 10, endY: groundY - 150, width: 70, height: 14, speed: 1.3, material: 'wood' },
    { id: 'tf_m2', startX: baseX + 10, startY: groundY - 240, endX: baseX + 110, endY: groundY - 240, width: 70, height: 14, speed: 1.8, material: 'wood' },
    { id: 'tf_m3', startX: baseX - 60, startY: groundY - 330, endX: baseX + 60, endY: groundY - 330, width: 70, height: 14, speed: 2.2, material: 'wood' }
  );

  bottles.push(
    { id: 'tf_b_g', x: baseX, y: groundY - 76 - 32, type: 'potion', width: 28, height: 60, maxHealth: 25, score: 150 },
    { id: 'tf_b_m1', x: baseX - 60, y: groundY - 182, type: 'green', width: 28, height: 60, maxHealth: 20, score: 100 },
    { id: 'tf_b_m2', x: baseX + 60, y: groundY - 272, type: 'explosive', width: 28, height: 60, maxHealth: 20, score: 200 },
    { id: 'tf_b_m3', x: baseX, y: groundY - 362, type: 'golden', width: 30, height: 62, maxHealth: 40, score: 400 }
  );
}

function buildCraneLevel(
  baseX: number,
  groundY: number,
  obstacles: ObstacleDef[],
  bottles: BottleDef[]
) {
  // Main crane tower
  obstacles.push(
    { id: 'cr_mast', x: baseX - 40, y: groundY - 110, width: 30, height: 220, material: 'stone' },
    { id: 'cr_jib', x: baseX + 20, y: groundY - 225, width: 180, height: 18, material: 'wood' },
    { id: 'cr_wt', x: baseX - 110, y: groundY - 225, width: 45, height: 45, material: 'stone' },
    { id: 'cr_tnt_base', x: baseX + 60, y: groundY - 22, width: 44, height: 44, material: 'tnt' }
  );

  bottles.push(
    { id: 'cr_b1', x: baseX + 40, y: groundY - 32, type: 'potion', width: 28, height: 60, maxHealth: 25, score: 150 },
    { id: 'cr_b2', x: baseX + 80, y: groundY - 32, type: 'explosive', width: 28, height: 60, maxHealth: 20, score: 200 },
    { id: 'cr_b_jib', x: baseX + 60, y: groundY - 233 - 32, type: 'golden', width: 30, height: 62, maxHealth: 35, score: 300 }
  );
}

function buildDiamondCageLevel(
  baseX: number,
  groundY: number,
  obstacles: ObstacleDef[],
  bottles: BottleDef[]
) {
  // Diamond-shaped protective chamber
  obstacles.push(
    { id: 'dc_b_l', x: baseX - 60, y: groundY - 45, width: 24, height: 90, material: 'stone' },
    { id: 'dc_b_r', x: baseX + 60, y: groundY - 45, width: 24, height: 90, material: 'stone' },
    { id: 'dc_fl', x: baseX, y: groundY - 98, width: 140, height: 16, material: 'wood' },
    { id: 'dc_up_l', x: baseX - 40, y: groundY - 145, width: 20, height: 80, material: 'ice' },
    { id: 'dc_up_r', x: baseX + 40, y: groundY - 145, width: 20, height: 80, material: 'ice' },
    { id: 'dc_rf', x: baseX, y: groundY - 192, width: 100, height: 16, material: 'ice' }
  );

  bottles.push(
    { id: 'dc_b1', x: baseX, y: groundY - 32, type: 'explosive', width: 28, height: 60, maxHealth: 20, score: 200 },
    { id: 'dc_b2', x: baseX, y: groundY - 106 - 32, type: 'potion', width: 28, height: 60, maxHealth: 25, score: 150 },
    { id: 'dc_b_top', x: baseX, y: groundY - 200 - 32, type: 'golden', width: 32, height: 64, maxHealth: 45, score: 400 }
  );
}

function buildStaggeredSpiresLevel(
  baseX: number,
  groundY: number,
  obstacles: ObstacleDef[],
  bottles: BottleDef[]
) {
  const heights = [60, 100, 150, 190, 120];
  const spacing = 50;
  const startX = baseX - ((heights.length - 1) * spacing) / 2;

  heights.forEach((h, idx) => {
    const px = startX + idx * spacing;
    obstacles.push({
      id: `sp_${idx}`,
      x: px,
      y: groundY - h / 2,
      width: 22,
      height: h,
      material: idx % 2 === 0 ? 'wood' : 'stone'
    });
    bottles.push({
      id: `sp_b_${idx}`,
      x: px,
      y: groundY - h - 32,
      type: idx === 3 ? 'golden' : idx === 2 ? 'explosive' : 'potion',
      width: 28,
      height: 60,
      maxHealth: 20,
      score: 120 + idx * 40
    });
  });
}

function buildMegaTitanBoss(
  baseX: number,
  groundY: number,
  obstacles: ObstacleDef[],
  bottles: BottleDef[],
  movingPlatforms: MovingPlatformDef[]
) {
  // Massive 4-tier fortress
  [-110, 0, 110].forEach((ox, idx) => {
    obstacles.push(
      { id: `mg_${idx}_l`, x: baseX + ox - 25, y: groundY - 45, width: 22, height: 90, material: 'stone' },
      { id: `mg_${idx}_r`, x: baseX + ox + 25, y: groundY - 45, width: 22, height: 90, material: 'stone' },
      { id: `mg_${idx}_rf`, x: baseX + ox, y: groundY - 98, width: 80, height: 16, material: 'stone' }
    );
  });

  // Second & Third Tier
  obstacles.push(
    { id: 'mg_t2_l', x: baseX - 55, y: groundY - 150, width: 20, height: 90, material: 'wood' },
    { id: 'mg_t2_r', x: baseX + 55, y: groundY - 150, width: 20, height: 90, material: 'wood' },
    { id: 'mg_t2_rf', x: baseX, y: groundY - 202, width: 140, height: 18, material: 'stone' },
    // Spire
    { id: 'mg_sp_l', x: baseX - 25, y: groundY - 250, width: 16, height: 80, material: 'ice' },
    { id: 'mg_sp_r', x: baseX + 25, y: groundY - 250, width: 16, height: 80, material: 'ice' },
    { id: 'mg_sp_rf', x: baseX, y: groundY - 296, width: 75, height: 14, material: 'ice' },
    // Triple TNT
    { id: 'mg_tnt_1', x: baseX - 110, y: groundY - 25, width: 44, height: 44, material: 'tnt' },
    { id: 'mg_tnt_2', x: baseX + 110, y: groundY - 25, width: 44, height: 44, material: 'tnt' }
  );

  movingPlatforms.push({
    id: 'mg_mov',
    startX: baseX - 80,
    startY: groundY - 340,
    endX: baseX + 80,
    endY: groundY - 340,
    width: 80,
    height: 16,
    speed: 1.7,
    material: 'wood'
  });

  bottles.push(
    { id: 'mg_b1', x: baseX - 110, y: groundY - 106 - 32, type: 'explosive', width: 28, height: 60, maxHealth: 20, score: 200 },
    { id: 'mg_b2', x: baseX + 110, y: groundY - 106 - 32, type: 'explosive', width: 28, height: 60, maxHealth: 20, score: 200 },
    { id: 'mg_b3', x: baseX, y: groundY - 106 - 32, type: 'potion', width: 28, height: 60, maxHealth: 25, score: 150 },
    { id: 'mg_b4', x: baseX, y: groundY - 210 - 32, type: 'ice', width: 28, height: 60, maxHealth: 20, score: 150 },
    { id: 'mg_king', x: baseX, y: groundY - 304 - 32, type: 'golden', width: 36, height: 72, maxHealth: 60, score: 600 },
    { id: 'mg_mov_b', x: baseX, y: groundY - 372, type: 'golden', width: 28, height: 60, maxHealth: 35, score: 350 }
  );
}
