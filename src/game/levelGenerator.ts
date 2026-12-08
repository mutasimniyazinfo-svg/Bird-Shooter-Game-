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
  } else if (levelNum === 21) {
    title = 'Orbital Shield Matrix';
    birds = ['trio', 'dash', 'kaboom', 'pip'];
    buildLevel21(baseX, groundY, obstacles, bottles);
  } else if (levelNum === 22) {
    title = 'Ricochet Mushroom Canyon';
    birds = ['dash', 'pip', 'trio', 'kaboom'];
    buildLevel22(baseX, groundY, obstacles, bottles);
  } else if (levelNum === 23) {
    title = 'The Twin Orbiting Gates';
    birds = ['dash', 'trio', 'kaboom', 'dash'];
    buildLevel23(baseX, groundY, obstacles, bottles, movingPlatforms);
  } else if (levelNum === 24) {
    title = 'Zero-G Laser Vault (Mini-Boss)';
    birds = ['kaboom', 'trio', 'dash', 'kaboom', 'pip'];
    buildLevel24(baseX, groundY, obstacles, bottles);
  } else if (levelNum === 25) {
    title = 'The Slanted Fortress Roof';
    birds = ['pip', 'dash', 'trio', 'kaboom'];
    buildLevel25(baseX, groundY, obstacles, bottles);
  } else if (levelNum === 26) {
    title = 'Triple Bunker Trench';
    birds = ['trio', 'kaboom', 'dash', 'pip'];
    buildLevel26(baseX, groundY, obstacles, bottles);
  } else if (levelNum === 27) {
    title = 'Domino Sky-Bridge Fortress';
    birds = ['pip', 'dash', 'trio', 'kaboom'];
    buildLevel27(baseX, groundY, obstacles, bottles);
  } else if (levelNum === 28) {
    title = 'The Pendulum Guillotine';
    birds = ['dash', 'trio', 'kaboom', 'dash', 'pip'];
    buildLevel28(baseX, groundY, obstacles, bottles, movingPlatforms);
  } else if (levelNum === 29) {
    title = "Sunken Pharaoh's Tomb";
    birds = ['kaboom', 'dash', 'trio', 'kaboom'];
    buildLevel29(baseX, groundY, obstacles, bottles);
  } else if (levelNum === 30) {
    title = 'Mirage Ricochet Obelisks (Boss 3)';
    birds = ['dash', 'trio', 'kaboom', 'dash', 'trio'];
    buildLevel30(baseX, groundY, obstacles, bottles);
  } else if (levelNum === 31) {
    title = 'Sandstorm Funnel & TNT Core';
    birds = ['trio', 'kaboom', 'dash', 'pip'];
    buildLevel31(baseX, groundY, obstacles, bottles);
  } else if (levelNum === 32) {
    title = 'Caravan Moving Towers';
    birds = ['dash', 'trio', 'kaboom', 'dash', 'pip'];
    buildLevel32(baseX, groundY, obstacles, bottles, movingPlatforms);
  } else if (levelNum === 33) {
    title = 'Bouncy Canopy Treehouse';
    birds = ['trio', 'dash', 'kaboom', 'pip', 'trio'];
    buildLevel33(baseX, groundY, obstacles, bottles);
  } else if (levelNum === 34) {
    title = 'The Crossfire Stockade';
    birds = ['kaboom', 'trio', 'dash', 'pip'];
    buildLevel34(baseX, groundY, obstacles, bottles);
  } else if (levelNum === 35) {
    title = 'Twisted Log Cascade';
    birds = ['pip', 'dash', 'trio', 'kaboom'];
    buildLevel35(baseX, groundY, obstacles, bottles);
  } else if (levelNum === 36) {
    title = "Elder Guardian's Bastion";
    birds = ['trio', 'kaboom', 'dash', 'trio', 'pip'];
    buildLevel36(baseX, groundY, obstacles, bottles, movingPlatforms);
  } else if (levelNum === 37) {
    title = 'Glacier Ice Fortress';
    birds = ['trio', 'dash', 'kaboom', 'trio'];
    buildLevel37(baseX, groundY, obstacles, bottles);
  } else if (levelNum === 38) {
    title = 'Avalanche Cliffside';
    birds = ['dash', 'trio', 'kaboom', 'pip'];
    buildLevel38(baseX, groundY, obstacles, bottles);
  } else if (levelNum === 39) {
    title = 'Cryo-Core Gauntlet';
    birds = ['kaboom', 'dash', 'trio', 'kaboom', 'dash'];
    buildLevel39(baseX, groundY, obstacles, bottles, movingPlatforms);
  } else if (levelNum === 40) {
    title = "Supreme Emperor's Omega Citadel (Boss 4)";
    birds = ['pip', 'dash', 'trio', 'kaboom', 'dash', 'kaboom'];
    buildLevel40(baseX, groundY, obstacles, bottles, movingPlatforms);
  } else {
    // Procedural Generator for Endless Fortress Sectors (Level 41+)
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

// --- Handcrafted Hard Levels 21 - 40 ---

function buildLevel21(baseX: number, groundY: number, obstacles: ObstacleDef[], bottles: BottleDef[]) {
  // Static floating orbital steel shields blocking straight shots
  obstacles.push(
    { id: 'l21_sh_low', x: baseX - 190, y: groundY - 110, width: 20, height: 130, material: 'metal', isStatic: true },
    { id: 'l21_sh_top', x: baseX - 35, y: groundY - 255, width: 155, height: 18, material: 'metal', isStatic: true },
    // Left armored pod
    { id: 'l21_l1', x: baseX - 120, y: groundY - 45, width: 22, height: 90, material: 'stone' },
    { id: 'l21_l2', x: baseX - 60, y: groundY - 45, width: 22, height: 90, material: 'stone' },
    { id: 'l21_lrf', x: baseX - 90, y: groundY - 98, width: 92, height: 16, material: 'wood' },
    // Right armored pod
    { id: 'l21_r1', x: baseX + 60, y: groundY - 45, width: 22, height: 90, material: 'stone' },
    { id: 'l21_r2', x: baseX + 120, y: groundY - 45, width: 22, height: 90, material: 'stone' },
    { id: 'l21_rrf', x: baseX + 90, y: groundY - 98, width: 92, height: 16, material: 'wood' },
    // Center TNT
    { id: 'l21_tnt', x: baseX, y: groundY - 22, width: 42, height: 42, material: 'tnt' }
  );

  bottles.push(
    { id: 'l21_b1', x: baseX - 90, y: groundY - 31, type: 'ice', width: 28, height: 60, maxHealth: 25, score: 150 },
    { id: 'l21_b2', x: baseX + 90, y: groundY - 31, type: 'ice', width: 28, height: 60, maxHealth: 25, score: 150 },
    { id: 'l21_b3', x: baseX - 90, y: groundY - 137, type: 'explosive', width: 28, height: 60, maxHealth: 25, score: 220 },
    { id: 'l21_b4', x: baseX + 90, y: groundY - 139, type: 'golden', width: 32, height: 64, maxHealth: 45, score: 400 }
  );
}

function buildLevel22(baseX: number, groundY: number, obstacles: ObstacleDef[], bottles: BottleDef[]) {
  // Bouncy mushroom pads + enclosed steel U-bunker
  obstacles.push(
    { id: 'l22_pad_g', x: baseX - 230, y: groundY - 15, width: 76, height: 28, material: 'mushroom', isStatic: true },
    { id: 'l22_pad_air', x: baseX - 110, y: groundY - 245, width: 72, height: 22, material: 'mushroom', angle: 0.45, isStatic: true },
    // Enclosed U-bunker
    { id: 'l22_wall_l', x: baseX - 65, y: groundY - 85, width: 22, height: 170, material: 'metal', isStatic: true },
    { id: 'l22_wall_r', x: baseX + 145, y: groundY - 85, width: 22, height: 170, material: 'metal', isStatic: true },
    { id: 'l22_p1', x: baseX - 20, y: groundY - 41, width: 18, height: 82, material: 'wood' },
    { id: 'l22_p2', x: baseX + 100, y: groundY - 41, width: 18, height: 82, material: 'wood' },
    { id: 'l22_mid_fl', x: baseX + 40, y: groundY - 90, width: 160, height: 16, material: 'stone' },
    { id: 'l22_top_ice', x: baseX + 40, y: groundY - 178, width: 184, height: 16, material: 'ice' },
    { id: 'l22_tnt', x: baseX + 40, y: groundY - 22, width: 42, height: 42, material: 'tnt' }
  );

  bottles.push(
    { id: 'l22_b1', x: baseX + 5, y: groundY - 31, type: 'green', width: 28, height: 60, maxHealth: 25, score: 150 },
    { id: 'l22_b2', x: baseX + 75, y: groundY - 31, type: 'potion', width: 28, height: 60, maxHealth: 25, score: 180 },
    { id: 'l22_b3', x: baseX + 40, y: groundY - 129, type: 'explosive', width: 28, height: 60, maxHealth: 25, score: 220 },
    { id: 'l22_b4', x: baseX + 40, y: groundY - 219, type: 'golden', width: 32, height: 64, maxHealth: 45, score: 400 }
  );
}

function buildLevel23(
  baseX: number,
  groundY: number,
  obstacles: ObstacleDef[],
  bottles: BottleDef[],
  movingPlatforms: MovingPlatformDef[]
) {
  // Twin vertical orbiting security gates
  movingPlatforms.push(
    {
      id: 'l23_gate1',
      startX: baseX - 190,
      startY: groundY - 250,
      endX: baseX - 190,
      endY: groundY - 70,
      width: 22,
      height: 100,
      speed: 1.9,
      material: 'metal'
    },
    {
      id: 'l23_gate2',
      startX: baseX - 125,
      startY: groundY - 70,
      endX: baseX - 125,
      endY: groundY - 250,
      width: 22,
      height: 100,
      speed: 1.9,
      material: 'metal'
    }
  );

  const cx = baseX + 40;
  obstacles.push(
    // Tier 1
    { id: 'l23_t1_l', x: cx - 50, y: groundY - 45, width: 22, height: 90, material: 'stone' },
    { id: 'l23_t1_r', x: cx + 50, y: groundY - 45, width: 22, height: 90, material: 'stone' },
    { id: 'l23_t1_rf', x: cx, y: groundY - 98, width: 132, height: 16, material: 'stone' },
    { id: 'l23_tnt', x: cx, y: groundY - 22, width: 42, height: 42, material: 'tnt' },
    // Tier 2
    { id: 'l23_t2_l', x: cx - 35, y: groundY - 146, width: 18, height: 80, material: 'ice' },
    { id: 'l23_t2_r', x: cx + 35, y: groundY - 146, width: 18, height: 80, material: 'ice' },
    { id: 'l23_t2_rf', x: cx, y: groundY - 194, width: 105, height: 16, material: 'stone' },
    // Tier 3
    { id: 'l23_t3_l', x: cx - 25, y: groundY - 237, width: 16, height: 70, material: 'wood' },
    { id: 'l23_t3_r', x: cx + 25, y: groundY - 237, width: 16, height: 70, material: 'wood' },
    { id: 'l23_t3_rf', x: cx, y: groundY - 280, width: 82, height: 16, material: 'wood' }
  );

  bottles.push(
    { id: 'l23_b1', x: cx - 95, y: groundY - 31, type: 'explosive', width: 28, height: 60, maxHealth: 25, score: 200 },
    { id: 'l23_b2', x: cx + 95, y: groundY - 31, type: 'explosive', width: 28, height: 60, maxHealth: 25, score: 200 },
    { id: 'l23_b3', x: cx, y: groundY - 137, type: 'potion', width: 28, height: 60, maxHealth: 30, score: 220 },
    { id: 'l23_b4', x: cx, y: groundY - 233, type: 'ice', width: 28, height: 60, maxHealth: 25, score: 220 },
    { id: 'l23_b5', x: cx, y: groundY - 321, type: 'golden', width: 32, height: 64, maxHealth: 45, score: 450 }
  );
}

function buildLevel24(baseX: number, groundY: number, obstacles: ObstacleDef[], bottles: BottleDef[]) {
  // Zero-G Laser Vault (Mini-Boss)
  const vx = baseX + 50;
  obstacles.push(
    // Outer ice/wood barrier
    { id: 'l24_out_w', x: baseX - 150, y: groundY - 45, width: 22, height: 90, material: 'wood' },
    { id: 'l24_out_i', x: baseX - 150, y: groundY - 138, width: 22, height: 95, material: 'ice' },
    { id: 'l24_out_cap', x: baseX - 150, y: groundY - 196, width: 42, height: 20, material: 'metal', isStatic: true },
    // Steel-roofed vault
    { id: 'l24_v_l', x: vx - 85, y: groundY - 80, width: 26, height: 160, material: 'stone' },
    { id: 'l24_v_r', x: vx + 85, y: groundY - 80, width: 26, height: 160, material: 'stone' },
    { id: 'l24_v_rf', x: vx, y: groundY - 172, width: 215, height: 22, material: 'metal', isStatic: true },
    { id: 'l24_tnt', x: vx, y: groundY - 22, width: 42, height: 42, material: 'tnt' },
    // Rear crate pedestal
    { id: 'l24_rear', x: vx + 145, y: groundY - 26, width: 52, height: 52, material: 'stone' }
  );

  bottles.push(
    { id: 'l24_b1', x: vx - 45, y: groundY - 31, type: 'explosive', width: 28, height: 60, maxHealth: 25, score: 220 },
    { id: 'l24_b2', x: vx + 45, y: groundY - 31, type: 'explosive', width: 28, height: 60, maxHealth: 25, score: 220 },
    { id: 'l24_b3', x: vx, y: groundY - 216, type: 'golden', width: 32, height: 64, maxHealth: 50, score: 450 },
    { id: 'l24_b4', x: vx - 65, y: groundY - 214, type: 'potion', width: 28, height: 60, maxHealth: 30, score: 200 },
    { id: 'l24_b5', x: vx + 145, y: groundY - 85, type: 'golden', width: 32, height: 64, maxHealth: 45, score: 400 }
  );
}

function buildLevel25(baseX: number, groundY: number, obstacles: ObstacleDef[], bottles: BottleDef[]) {
  // Steeply angled static deflector ramp in front + multi-tier collapsible fort
  const fx = baseX + 50;
  obstacles.push(
    { id: 'l25_ramp', x: baseX - 150, y: groundY - 135, width: 145, height: 18, material: 'metal', angle: -0.46, isStatic: true },
    // Fragile wooden lower legs holding heavy stone deck
    { id: 'l25_leg_l', x: fx - 75, y: groundY - 55, width: 20, height: 110, material: 'wood' },
    { id: 'l25_leg_r', x: fx + 75, y: groundY - 55, width: 20, height: 110, material: 'wood' },
    { id: 'l25_deck1', x: fx, y: groundY - 119, width: 190, height: 18, material: 'stone' },
    { id: 'l25_tnt', x: fx, y: groundY - 22, width: 42, height: 42, material: 'tnt' },
    // Second tier
    { id: 'l25_t2_l', x: fx - 45, y: groundY - 173, width: 18, height: 90, material: 'wood' },
    { id: 'l25_t2_r', x: fx + 45, y: groundY - 173, width: 18, height: 90, material: 'wood' },
    { id: 'l25_deck2', x: fx, y: groundY - 226, width: 124, height: 16, material: 'metal' }
  );

  bottles.push(
    { id: 'l25_b1', x: fx - 40, y: groundY - 31, type: 'green', width: 28, height: 60, maxHealth: 25, score: 150 },
    { id: 'l25_b2', x: fx + 40, y: groundY - 31, type: 'potion', width: 28, height: 60, maxHealth: 30, score: 180 },
    { id: 'l25_b3', x: fx, y: groundY - 159, type: 'explosive', width: 28, height: 60, maxHealth: 25, score: 220 },
    { id: 'l25_b4', x: fx, y: groundY - 267, type: 'golden', width: 32, height: 64, maxHealth: 45, score: 400 }
  );
}

function buildLevel26(baseX: number, groundY: number, obstacles: ObstacleDef[], bottles: BottleDef[]) {
  // Triple spaced trenches with front metal blast shields
  const centers = [baseX - 150, baseX + 20, baseX + 190];
  centers.forEach((cx, idx) => {
    obstacles.push(
      { id: `l26_sh_${idx}`, x: cx - 54, y: groundY - 35, width: 16, height: 70, material: 'metal', isStatic: true },
      { id: `l26_wl_${idx}`, x: cx - 32, y: groundY - 40, width: 18, height: 80, material: 'stone' },
      { id: `l26_wr_${idx}`, x: cx + 32, y: groundY - 40, width: 18, height: 80, material: 'stone' },
      { id: `l26_rf_${idx}`, x: cx, y: groundY - 88, width: 88, height: 16, material: 'wood' }
    );
    bottles.push({
      id: `l26_bin_${idx}`,
      x: cx,
      y: groundY - 31,
      type: idx === 1 ? 'explosive' : 'potion',
      width: 28,
      height: 60,
      maxHealth: 25,
      score: 180
    });
  });

  obstacles.push({ id: 'l26_tnt_top', x: centers[0], y: groundY - 117, width: 40, height: 40, material: 'tnt' });
  bottles.push(
    { id: 'l26_btop_1', x: centers[1], y: groundY - 127, type: 'ice', width: 28, height: 60, maxHealth: 25, score: 200 },
    { id: 'l26_btop_2', x: centers[2], y: groundY - 129, type: 'golden', width: 32, height: 64, maxHealth: 45, score: 420 }
  );
}

function buildLevel27(baseX: number, groundY: number, obstacles: ObstacleDef[], bottles: BottleDef[]) {
  // Domino chain leading into twin-tier skybridge fortress
  const dominoHeights = [105, 130, 155, 175];
  dominoHeights.forEach((h, idx) => {
    obstacles.push({
      id: `l27_dom_${idx}`,
      x: baseX - 210 + idx * 45,
      y: groundY - h / 2,
      width: 16,
      height: h,
      material: idx % 2 === 0 ? 'wood' : 'stone'
    });
  });

  const fx = baseX + 70;
  obstacles.push(
    { id: 'l27_tnt', x: baseX - 20, y: groundY - 22, width: 42, height: 42, material: 'tnt' },
    { id: 'l27_c1', x: fx - 55, y: groundY - 55, width: 22, height: 110, material: 'stone' },
    { id: 'l27_c2', x: fx + 55, y: groundY - 55, width: 22, height: 110, material: 'stone' },
    { id: 'l27_br', x: fx, y: groundY - 118, width: 146, height: 16, material: 'wood' },
    { id: 'l27_ic1', x: fx - 35, y: groundY - 166, width: 18, height: 80, material: 'ice' },
    { id: 'l27_ic2', x: fx + 35, y: groundY - 166, width: 18, height: 80, material: 'ice' },
    { id: 'l27_top', x: fx, y: groundY - 214, width: 100, height: 16, material: 'stone' }
  );

  bottles.push(
    { id: 'l27_b1', x: fx, y: groundY - 31, type: 'potion', width: 28, height: 60, maxHealth: 25, score: 180 },
    { id: 'l27_b2', x: fx, y: groundY - 157, type: 'explosive', width: 28, height: 60, maxHealth: 25, score: 220 },
    { id: 'l27_b3', x: fx, y: groundY - 255, type: 'golden', width: 32, height: 64, maxHealth: 45, score: 400 },
    { id: 'l27_b4', x: fx + 105, y: groundY - 31, type: 'green', width: 28, height: 60, maxHealth: 25, score: 150 }
  );
}

function buildLevel28(
  baseX: number,
  groundY: number,
  obstacles: ObstacleDef[],
  bottles: BottleDef[],
  movingPlatforms: MovingPlatformDef[]
) {
  // Fast vertical guillotine shutter + elevated static deck & ground vault
  movingPlatforms.push({
    id: 'l28_guil',
    startX: baseX - 125,
    startY: groundY - 255,
    endX: baseX - 125,
    endY: groundY - 60,
    width: 24,
    height: 110,
    speed: 2.3,
    material: 'metal'
  });

  const fx = baseX + 40;
  obstacles.push(
    // Ground chamber
    { id: 'l28_gl', x: fx - 70, y: groundY - 55, width: 24, height: 110, material: 'stone' },
    { id: 'l28_gr', x: fx + 70, y: groundY - 55, width: 24, height: 110, material: 'stone' },
    { id: 'l28_grf', x: fx, y: groundY - 118, width: 170, height: 16, material: 'stone' },
    { id: 'l28_tnt', x: fx, y: groundY - 22, width: 42, height: 42, material: 'tnt' },
    // Static upper perch
    { id: 'l28_deck', x: fx, y: groundY - 250, width: 150, height: 18, material: 'metal', isStatic: true },
    { id: 'l28_ul', x: fx - 40, y: groundY - 294, width: 16, height: 70, material: 'wood' },
    { id: 'l28_ur', x: fx + 40, y: groundY - 294, width: 16, height: 70, material: 'wood' },
    { id: 'l28_urf', x: fx, y: groundY - 337, width: 106, height: 16, material: 'wood' }
  );

  bottles.push(
    { id: 'l28_b1', x: fx - 38, y: groundY - 31, type: 'explosive', width: 28, height: 60, maxHealth: 25, score: 200 },
    { id: 'l28_b2', x: fx + 38, y: groundY - 31, type: 'potion', width: 28, height: 60, maxHealth: 25, score: 200 },
    { id: 'l28_b3', x: fx, y: groundY - 290, type: 'ice', width: 28, height: 60, maxHealth: 25, score: 220 },
    { id: 'l28_b4', x: fx, y: groundY - 378, type: 'golden', width: 32, height: 64, maxHealth: 50, score: 450 }
  );
}

function buildLevel29(baseX: number, groundY: number, obstacles: ObstacleDef[], bottles: BottleDef[]) {
  // Sunken Pharaoh's Tomb with narrow center ice skylight shaft over TNT core
  obstacles.push(
    { id: 'l29_out_l', x: baseX - 105, y: groundY - 60, width: 30, height: 120, material: 'stone' },
    { id: 'l29_in_l', x: baseX - 38, y: groundY - 60, width: 20, height: 120, material: 'stone' },
    { id: 'l29_in_r', x: baseX + 38, y: groundY - 60, width: 20, height: 120, material: 'stone' },
    { id: 'l29_out_r', x: baseX + 105, y: groundY - 60, width: 30, height: 120, material: 'stone' },
    { id: 'l29_rf_l', x: baseX - 72, y: groundY - 128, width: 98, height: 16, material: 'stone' },
    { id: 'l29_rf_r', x: baseX + 72, y: groundY - 128, width: 98, height: 16, material: 'stone' },
    { id: 'l29_sky', x: baseX, y: groundY - 128, width: 42, height: 14, material: 'ice' },
    { id: 'l29_tnt', x: baseX, y: groundY - 22, width: 42, height: 42, material: 'tnt' }
  );

  bottles.push(
    { id: 'l29_b1', x: baseX - 72, y: groundY - 31, type: 'potion', width: 28, height: 60, maxHealth: 25, score: 180 },
    { id: 'l29_b2', x: baseX + 72, y: groundY - 31, type: 'potion', width: 28, height: 60, maxHealth: 25, score: 180 },
    { id: 'l29_b3', x: baseX - 72, y: groundY - 167, type: 'explosive', width: 28, height: 60, maxHealth: 25, score: 220 },
    { id: 'l29_b4', x: baseX + 72, y: groundY - 167, type: 'explosive', width: 28, height: 60, maxHealth: 25, score: 220 },
    { id: 'l29_b5', x: baseX, y: groundY - 168, type: 'golden', width: 32, height: 64, maxHealth: 50, score: 450 }
  );
}

function buildLevel30(baseX: number, groundY: number, obstacles: ObstacleDef[], bottles: BottleDef[]) {
  // Mirage Ricochet Obelisks (Boss 3)
  obstacles.push(
    { id: 'l30_pad', x: baseX - 230, y: groundY - 15, width: 74, height: 28, material: 'mushroom', isStatic: true },
    // Obelisk 1
    { id: 'l30_ob1', x: baseX - 120, y: groundY - 60, width: 46, height: 120, material: 'stone' },
    { id: 'l30_ob1_i', x: baseX - 120, y: groundY - 145, width: 38, height: 48, material: 'ice' },
    // Obelisk 2 (Armored Boss Chamber)
    { id: 'l30_c2_l', x: baseX - 25, y: groundY - 75, width: 22, height: 150, material: 'stone' },
    { id: 'l30_c2_r', x: baseX + 75, y: groundY - 75, width: 22, height: 150, material: 'stone' },
    { id: 'l30_c2_cap', x: baseX + 25, y: groundY - 161, width: 132, height: 20, material: 'metal', isStatic: true },
    { id: 'l30_c2_sp', x: baseX + 25, y: groundY - 216, width: 48, height: 88, material: 'stone' },
    { id: 'l30_tnt', x: baseX + 44, y: groundY - 22, width: 40, height: 40, material: 'tnt' },
    // Obelisk 3
    { id: 'l30_ob3', x: baseX + 170, y: groundY - 60, width: 46, height: 120, material: 'stone' }
  );

  bottles.push(
    { id: 'l30_b1', x: baseX - 120, y: groundY - 200, type: 'potion', width: 28, height: 60, maxHealth: 25, score: 200 },
    { id: 'l30_b2', x: baseX + 4, y: groundY - 31, type: 'explosive', width: 28, height: 60, maxHealth: 25, score: 220 },
    { id: 'l30_b3', x: baseX + 25, y: groundY - 295, type: 'golden', width: 34, height: 68, maxHealth: 55, score: 550 },
    { id: 'l30_b4', x: baseX + 170, y: groundY - 153, type: 'golden', width: 32, height: 64, maxHealth: 45, score: 400 },
    { id: 'l30_b5', x: baseX + 225, y: groundY - 31, type: 'explosive', width: 28, height: 60, maxHealth: 25, score: 220 }
  );
}

function buildLevel31(baseX: number, groundY: number, obstacles: ObstacleDef[], bottles: BottleDef[]) {
  // Sandstorm Funnel & TNT Core
  const cx = baseX + 20;
  obstacles.push(
    { id: 'l31_pit_l', x: cx - 100, y: groundY - 65, width: 24, height: 130, material: 'metal', isStatic: true },
    { id: 'l31_pit_r', x: cx + 100, y: groundY - 65, width: 24, height: 130, material: 'metal', isStatic: true },
    { id: 'l31_fun_l', x: cx - 140, y: groundY - 165, width: 95, height: 16, material: 'metal', angle: 0.48, isStatic: true },
    { id: 'l31_fun_r', x: cx + 140, y: groundY - 165, width: 95, height: 16, material: 'metal', angle: -0.48, isStatic: true },
    { id: 'l31_lid', x: cx, y: groundY - 135, width: 174, height: 16, material: 'ice' },
    { id: 'l31_tnt_1', x: cx - 42, y: groundY - 22, width: 40, height: 40, material: 'tnt' },
    { id: 'l31_tnt_2', x: cx + 42, y: groundY - 22, width: 40, height: 40, material: 'tnt' }
  );

  bottles.push(
    { id: 'l31_b1', x: cx, y: groundY - 31, type: 'potion', width: 28, height: 60, maxHealth: 30, score: 200 },
    { id: 'l31_b2', x: cx - 50, y: groundY - 174, type: 'ice', width: 28, height: 60, maxHealth: 25, score: 180 },
    { id: 'l31_b3', x: cx + 50, y: groundY - 174, type: 'ice', width: 28, height: 60, maxHealth: 25, score: 180 },
    { id: 'l31_b4', x: cx, y: groundY - 176, type: 'golden', width: 32, height: 64, maxHealth: 45, score: 420 },
    { id: 'l31_b5', x: cx + 165, y: groundY - 31, type: 'explosive', width: 28, height: 60, maxHealth: 25, score: 220 }
  );
}

function buildLevel32(
  baseX: number,
  groundY: number,
  obstacles: ObstacleDef[],
  bottles: BottleDef[],
  movingPlatforms: MovingPlatformDef[]
) {
  // Opposing horizontal moving shields guarding staggered stone pedestals
  movingPlatforms.push(
    {
      id: 'l32_sh1',
      startX: baseX - 200,
      startY: groundY - 105,
      endX: baseX - 115,
      endY: groundY - 105,
      width: 22,
      height: 115,
      speed: 1.8,
      material: 'metal'
    },
    {
      id: 'l32_sh2',
      startX: baseX - 100,
      startY: groundY - 245,
      endX: baseX - 195,
      endY: groundY - 245,
      width: 22,
      height: 100,
      speed: 2.1,
      material: 'metal'
    }
  );

  obstacles.push(
    { id: 'l32_ped1', x: baseX - 35, y: groundY - 40, width: 52, height: 80, material: 'stone' },
    { id: 'l32_ped2', x: baseX + 65, y: groundY - 70, width: 52, height: 140, material: 'stone' },
    { id: 'l32_tnt', x: baseX + 65, y: groundY - 160, width: 40, height: 40, material: 'tnt' },
    { id: 'l32_ped3', x: baseX + 165, y: groundY - 100, width: 54, height: 200, material: 'stone' },
    { id: 'l32_c_l', x: baseX + 144, y: groundY - 236, width: 12, height: 70, material: 'wood' },
    { id: 'l32_c_r', x: baseX + 186, y: groundY - 236, width: 12, height: 70, material: 'wood' },
    { id: 'l32_c_rf', x: baseX + 165, y: groundY - 278, width: 64, height: 14, material: 'wood' }
  );

  bottles.push(
    { id: 'l32_b1', x: baseX - 35, y: groundY - 111, type: 'potion', width: 28, height: 60, maxHealth: 25, score: 180 },
    { id: 'l32_b2', x: baseX + 65, y: groundY - 211, type: 'explosive', width: 28, height: 60, maxHealth: 25, score: 220 },
    { id: 'l32_b3', x: baseX + 165, y: groundY - 231, type: 'golden', width: 28, height: 60, maxHealth: 45, score: 420 },
    { id: 'l32_b4', x: baseX + 15, y: groundY - 31, type: 'green', width: 28, height: 60, maxHealth: 25, score: 160 }
  );
}

function buildLevel33(baseX: number, groundY: number, obstacles: ObstacleDef[], bottles: BottleDef[]) {
  // Bouncy Canopy Treehouse with 2 mushroom pads & 2 static canopy decks
  obstacles.push(
    { id: 'l33_pad1', x: baseX - 220, y: groundY - 15, width: 70, height: 28, material: 'mushroom', isStatic: true },
    { id: 'l33_pad2', x: baseX - 105, y: groundY - 15, width: 70, height: 28, material: 'mushroom', isStatic: true },
    // Lower ground ambush
    { id: 'l33_tnt', x: baseX + 65, y: groundY - 22, width: 42, height: 42, material: 'tnt' },
    // Mid static deck
    { id: 'l33_deck1', x: baseX + 20, y: groundY - 145, width: 170, height: 18, material: 'metal', isStatic: true },
    { id: 'l33_w1_l', x: baseX - 45, y: groundY - 193, width: 18, height: 78, material: 'wood' },
    { id: 'l33_w1_r', x: baseX + 85, y: groundY - 193, width: 18, height: 78, material: 'wood' },
    { id: 'l33_rf1', x: baseX + 20, y: groundY - 240, width: 160, height: 16, material: 'stone' },
    // Upper canopy deck
    { id: 'l33_deck2', x: baseX + 140, y: groundY - 320, width: 130, height: 16, material: 'metal', isStatic: true },
    { id: 'l33_w2_l', x: baseX + 95, y: groundY - 365, width: 16, height: 74, material: 'ice' },
    { id: 'l33_w2_r', x: baseX + 185, y: groundY - 365, width: 16, height: 74, material: 'ice' },
    { id: 'l33_rf2', x: baseX + 140, y: groundY - 409, width: 120, height: 14, material: 'wood' }
  );

  bottles.push(
    { id: 'l33_b1', x: baseX - 20, y: groundY - 31, type: 'explosive', width: 28, height: 60, maxHealth: 25, score: 200 },
    { id: 'l33_b2', x: baseX + 20, y: groundY - 31, type: 'potion', width: 28, height: 60, maxHealth: 25, score: 180 },
    { id: 'l33_b3', x: baseX + 20, y: groundY - 185, type: 'ice', width: 28, height: 60, maxHealth: 25, score: 200 },
    { id: 'l33_b4', x: baseX + 140, y: groundY - 361, type: 'golden', width: 32, height: 64, maxHealth: 50, score: 450 }
  );
}

function buildLevel34(baseX: number, groundY: number, obstacles: ObstacleDef[], bottles: BottleDef[]) {
  // Crossfire 3-compartment stockade with lookout tower
  const cx = baseX + 25;
  obstacles.push(
    { id: 'l34_d1', x: cx - 135, y: groundY - 55, width: 22, height: 110, material: 'metal' },
    { id: 'l34_d2', x: cx - 45, y: groundY - 55, width: 22, height: 110, material: 'stone' },
    { id: 'l34_d3', x: cx + 45, y: groundY - 55, width: 22, height: 110, material: 'stone' },
    { id: 'l34_d4', x: cx + 135, y: groundY - 55, width: 22, height: 110, material: 'metal' },
    { id: 'l34_rfl', x: cx - 90, y: groundY - 118, width: 112, height: 16, material: 'ice' },
    { id: 'l34_rfm', x: cx, y: groundY - 118, width: 66, height: 16, material: 'wood' },
    { id: 'l34_rfr', x: cx + 90, y: groundY - 118, width: 112, height: 16, material: 'ice' },
    // Upper lookout
    { id: 'l34_ul', x: cx - 32, y: groundY - 166, width: 18, height: 80, material: 'wood' },
    { id: 'l34_ur', x: cx + 32, y: groundY - 166, width: 18, height: 80, material: 'wood' },
    { id: 'l34_urf', x: cx, y: groundY - 214, width: 96, height: 16, material: 'stone' },
    { id: 'l34_tnt', x: cx + 90, y: groundY - 147, width: 40, height: 40, material: 'tnt' }
  );

  bottles.push(
    { id: 'l34_b1', x: cx - 90, y: groundY - 31, type: 'potion', width: 28, height: 60, maxHealth: 25, score: 180 },
    { id: 'l34_b2', x: cx, y: groundY - 31, type: 'explosive', width: 28, height: 60, maxHealth: 25, score: 220 },
    { id: 'l34_b3', x: cx + 90, y: groundY - 31, type: 'ice', width: 28, height: 60, maxHealth: 25, score: 180 },
    { id: 'l34_b4', x: cx - 90, y: groundY - 157, type: 'green', width: 28, height: 60, maxHealth: 25, score: 180 },
    { id: 'l34_b5', x: cx, y: groundY - 255, type: 'golden', width: 32, height: 64, maxHealth: 50, score: 450 }
  );
}

function buildLevel35(baseX: number, groundY: number, obstacles: ObstacleDef[], bottles: BottleDef[]) {
  // Twisted Log Cascade: heavy boulders perched on thin ice pillars over cellar bottles
  const cx = baseX + 20;
  obstacles.push(
    { id: 'l35_ice_l', x: cx - 65, y: groundY - 45, width: 20, height: 90, material: 'ice' },
    { id: 'l35_ice_r', x: cx + 65, y: groundY - 45, width: 20, height: 90, material: 'ice' },
    { id: 'l35_deck', x: cx, y: groundY - 98, width: 185, height: 16, material: 'wood' },
    { id: 'l35_bld_1', x: cx - 55, y: groundY - 131, width: 46, height: 48, material: 'stone' },
    { id: 'l35_bld_2', x: cx, y: groundY - 131, width: 46, height: 48, material: 'stone' },
    { id: 'l35_bld_3', x: cx + 55, y: groundY - 131, width: 46, height: 48, material: 'stone' },
    { id: 'l35_top_beam', x: cx, y: groundY - 165, width: 165, height: 16, material: 'wood', angle: -0.06 },
    { id: 'l35_tnt', x: cx, y: groundY - 22, width: 42, height: 42, material: 'tnt' }
  );

  bottles.push(
    { id: 'l35_b1', x: cx - 35, y: groundY - 31, type: 'green', width: 28, height: 60, maxHealth: 25, score: 160 },
    { id: 'l35_b2', x: cx + 35, y: groundY - 31, type: 'potion', width: 28, height: 60, maxHealth: 25, score: 180 },
    { id: 'l35_b3', x: cx - 55, y: groundY - 208, type: 'ice', width: 28, height: 60, maxHealth: 25, score: 200 },
    { id: 'l35_b4', x: cx + 5, y: groundY - 208, type: 'golden', width: 32, height: 64, maxHealth: 45, score: 420 },
    { id: 'l35_b5', x: cx + 135, y: groundY - 31, type: 'explosive', width: 28, height: 60, maxHealth: 25, score: 220 }
  );
}

function buildLevel36(
  baseX: number,
  groundY: number,
  obstacles: ObstacleDef[],
  bottles: BottleDef[],
  movingPlatforms: MovingPlatformDef[]
) {
  // Elder Guardian's Bastion: twin towers + center vertical moving shield
  movingPlatforms.push({
    id: 'l36_elev',
    startX: baseX + 20,
    startY: groundY - 270,
    endX: baseX + 20,
    endY: groundY - 80,
    width: 58,
    height: 18,
    speed: 1.8,
    material: 'metal'
  });

  const lx = baseX - 95;
  const rx = baseX + 135;
  obstacles.push(
    // Static armor front wall on left tower
    { id: 'l36_sh_l', x: lx - 55, y: groundY - 80, width: 20, height: 160, material: 'metal', isStatic: true },
    // Left 2-tier tower
    { id: 'l36_lw1', x: lx - 30, y: groundY - 45, width: 20, height: 90, material: 'stone' },
    { id: 'l36_lw2', x: lx + 30, y: groundY - 45, width: 20, height: 90, material: 'stone' },
    { id: 'l36_lrf', x: lx, y: groundY - 98, width: 86, height: 16, material: 'wood' },
    // Center ground TNT
    { id: 'l36_tnt', x: baseX + 20, y: groundY - 22, width: 44, height: 44, material: 'tnt' },
    // Right 2-tier tower
    { id: 'l36_rw1', x: rx - 32, y: groundY - 50, width: 22, height: 100, material: 'stone' },
    { id: 'l36_rw2', x: rx + 32, y: groundY - 50, width: 22, height: 100, material: 'stone' },
    { id: 'l36_rrf1', x: rx, y: groundY - 108, width: 92, height: 16, material: 'stone' },
    { id: 'l36_rw3', x: rx - 24, y: groundY - 156, width: 16, height: 80, material: 'ice' },
    { id: 'l36_rw4', x: rx + 24, y: groundY - 156, width: 16, height: 80, material: 'ice' },
    { id: 'l36_rrf2', x: rx, y: groundY - 204, width: 76, height: 14, material: 'wood' }
  );

  bottles.push(
    { id: 'l36_b1', x: lx, y: groundY - 31, type: 'explosive', width: 28, height: 60, maxHealth: 25, score: 220 },
    { id: 'l36_b2', x: lx, y: groundY - 137, type: 'potion', width: 28, height: 60, maxHealth: 25, score: 180 },
    { id: 'l36_b3', x: rx, y: groundY - 31, type: 'explosive', width: 28, height: 60, maxHealth: 25, score: 220 },
    { id: 'l36_b4', x: rx, y: groundY - 147, type: 'ice', width: 28, height: 60, maxHealth: 25, score: 200 },
    { id: 'l36_b5', x: rx, y: groundY - 244, type: 'golden', width: 32, height: 64, maxHealth: 50, score: 450 }
  );
}

function buildLevel37(baseX: number, groundY: number, obstacles: ObstacleDef[], bottles: BottleDef[]) {
  // Glacier Ice Fortress split by tall central static steel spire
  const cx = baseX + 20;
  obstacles.push(
    { id: 'l37_spire', x: cx, y: groundY - 115, width: 24, height: 230, material: 'metal', isStatic: true },
    // Left Ice Wing
    { id: 'l37_il1', x: cx - 135, y: groundY - 45, width: 20, height: 90, material: 'ice' },
    { id: 'l37_il2', x: cx - 40, y: groundY - 45, width: 20, height: 90, material: 'ice' },
    { id: 'l37_irf', x: cx - 88, y: groundY - 98, width: 118, height: 16, material: 'ice' },
    { id: 'l37_tnt', x: cx - 70, y: groundY - 22, width: 34, height: 34, material: 'tnt' },
    // Right Stone-Ice Wing
    { id: 'l37_rl1', x: cx + 45, y: groundY - 50, width: 22, height: 100, material: 'stone' },
    { id: 'l37_rl2', x: cx + 125, y: groundY - 50, width: 22, height: 100, material: 'stone' },
    { id: 'l37_rrf', x: cx + 85, y: groundY - 108, width: 110, height: 16, material: 'stone' }
  );

  bottles.push(
    { id: 'l37_b1', x: cx - 105, y: groundY - 31, type: 'ice', width: 26, height: 60, maxHealth: 25, score: 180 },
    { id: 'l37_b2', x: cx - 88, y: groundY - 137, type: 'ice', width: 28, height: 60, maxHealth: 25, score: 200 },
    { id: 'l37_b3', x: cx + 85, y: groundY - 31, type: 'explosive', width: 28, height: 60, maxHealth: 25, score: 220 },
    { id: 'l37_b4', x: cx + 85, y: groundY - 147, type: 'potion', width: 28, height: 60, maxHealth: 30, score: 200 },
    { id: 'l37_b5', x: cx, y: groundY - 263, type: 'golden', width: 32, height: 64, maxHealth: 50, score: 500 }
  );
}

function buildLevel38(baseX: number, groundY: number, obstacles: ObstacleDef[], bottles: BottleDef[]) {
  // Avalanche Cliffside: heavy boulders & TNT perched on thin ice pillars above floor bottles
  obstacles.push(
    { id: 'l38_ip1', x: baseX - 55, y: groundY - 75, width: 22, height: 150, material: 'ice' },
    { id: 'l38_ip2', x: baseX + 25, y: groundY - 75, width: 22, height: 150, material: 'ice' },
    { id: 'l38_slab', x: baseX - 15, y: groundY - 159, width: 120, height: 18, material: 'stone' },
    { id: 'l38_b1_s', x: baseX - 42, y: groundY - 193, width: 42, height: 48, material: 'stone' },
    { id: 'l38_b2_s', x: baseX + 12, y: groundY - 193, width: 42, height: 48, material: 'stone' },
    { id: 'l38_tnt', x: baseX - 15, y: groundY - 239, width: 42, height: 42, material: 'tnt' },
    // Static cliff ledge to the right
    { id: 'l38_ledge', x: baseX + 145, y: groundY - 230, width: 155, height: 20, material: 'metal', isStatic: true }
  );

  bottles.push(
    { id: 'l38_b1', x: baseX - 105, y: groundY - 31, type: 'green', width: 28, height: 60, maxHealth: 25, score: 160 },
    { id: 'l38_b2', x: baseX - 15, y: groundY - 31, type: 'potion', width: 28, height: 60, maxHealth: 25, score: 180 },
    { id: 'l38_b3', x: baseX + 75, y: groundY - 31, type: 'ice', width: 28, height: 60, maxHealth: 25, score: 180 },
    { id: 'l38_b4', x: baseX + 120, y: groundY - 273, type: 'golden', width: 32, height: 64, maxHealth: 50, score: 450 },
    { id: 'l38_b5', x: baseX + 180, y: groundY - 271, type: 'explosive', width: 28, height: 60, maxHealth: 25, score: 220 }
  );
}

function buildLevel39(
  baseX: number,
  groundY: number,
  obstacles: ObstacleDef[],
  bottles: BottleDef[],
  movingPlatforms: MovingPlatformDef[]
) {
  // Cryo-Core Gauntlet: two fast oscillating gates + triple-wall cryo vault
  movingPlatforms.push(
    {
      id: 'l39_g1',
      startX: baseX - 185,
      startY: groundY - 265,
      endX: baseX - 185,
      endY: groundY - 65,
      width: 24,
      height: 105,
      speed: 2.2,
      material: 'metal'
    },
    {
      id: 'l39_g2',
      startX: baseX - 120,
      startY: groundY - 65,
      endX: baseX - 120,
      endY: groundY - 265,
      width: 24,
      height: 105,
      speed: 2.2,
      material: 'metal'
    }
  );

  const vx = baseX + 65;
  obstacles.push(
    { id: 'l39_ice_w', x: vx - 105, y: groundY - 70, width: 22, height: 140, material: 'ice' },
    { id: 'l39_met_w', x: vx - 62, y: groundY - 70, width: 22, height: 140, material: 'metal' },
    { id: 'l39_st_w', x: vx + 90, y: groundY - 70, width: 26, height: 140, material: 'stone' },
    { id: 'l39_v_rf', x: vx + 14, y: groundY - 149, width: 185, height: 18, material: 'stone' },
    { id: 'l39_tnt1', x: vx - 18, y: groundY - 22, width: 40, height: 40, material: 'tnt' },
    { id: 'l39_tnt2', x: vx + 52, y: groundY - 22, width: 40, height: 40, material: 'tnt' },
    // Upper dome
    { id: 'l39_dl', x: vx - 28, y: groundY - 196, width: 18, height: 76, material: 'ice' },
    { id: 'l39_dr', x: vx + 56, y: groundY - 196, width: 18, height: 76, material: 'ice' },
    { id: 'l39_drf', x: vx + 14, y: groundY - 241, width: 120, height: 14, material: 'ice' }
  );

  bottles.push(
    { id: 'l39_b1', x: vx - 142, y: groundY - 31, type: 'green', width: 28, height: 60, maxHealth: 25, score: 160 },
    { id: 'l39_b2', x: vx + 17, y: groundY - 31, type: 'explosive', width: 26, height: 58, maxHealth: 25, score: 220 },
    { id: 'l39_b3', x: vx + 14, y: groundY - 189, type: 'potion', width: 28, height: 60, maxHealth: 30, score: 220 },
    { id: 'l39_b4', x: vx + 14, y: groundY - 281, type: 'golden', width: 32, height: 64, maxHealth: 50, score: 480 },
    { id: 'l39_b5', x: vx + 135, y: groundY - 31, type: 'ice', width: 28, height: 60, maxHealth: 25, score: 200 }
  );
}

function buildLevel40(
  baseX: number,
  groundY: number,
  obstacles: ObstacleDef[],
  bottles: BottleDef[],
  movingPlatforms: MovingPlatformDef[]
) {
  // Final Boss 4: Supreme Emperor's Omega Citadel
  const cx = baseX + 35;

  obstacles.push(
    { id: 'l40_pad', x: baseX - 235, y: groundY - 15, width: 72, height: 28, material: 'mushroom', isStatic: true }
  );

  movingPlatforms.push({
    id: 'l40_gate',
    startX: baseX - 140,
    startY: groundY - 255,
    endX: baseX - 140,
    endY: groundY - 70,
    width: 22,
    height: 100,
    speed: 2.0,
    material: 'metal'
  });

  // Tier 1: Three Armored Ground Bunkers
  [-105, 0, 105].forEach((ox, idx) => {
    obstacles.push(
      { id: `l40_t1l_${idx}`, x: cx + ox - 30, y: groundY - 46, width: 18, height: 92, material: 'stone' },
      { id: `l40_t1r_${idx}`, x: cx + ox + 30, y: groundY - 46, width: 18, height: 92, material: 'stone' },
      { id: `l40_t1rf_${idx}`, x: cx + ox, y: groundY - 100, width: 86, height: 16, material: 'stone' }
    );
  });

  obstacles.push(
    { id: 'l40_tnt_l', x: cx - 105, y: groundY - 22, width: 38, height: 38, material: 'tnt' },
    { id: 'l40_tnt_r', x: cx + 105, y: groundY - 22, width: 38, height: 38, material: 'tnt' },
    // Tier 2
    { id: 'l40_t2_l', x: cx - 80, y: groundY - 158, width: 20, height: 100, material: 'wood' },
    { id: 'l40_t2_r', x: cx + 80, y: groundY - 158, width: 20, height: 100, material: 'wood' },
    { id: 'l40_t2_rf', x: cx, y: groundY - 217, width: 208, height: 18, material: 'metal', isStatic: true },
    // Tier 3
    { id: 'l40_t3_l', x: cx - 45, y: groundY - 271, width: 18, height: 90, material: 'metal' },
    { id: 'l40_t3_r', x: cx + 45, y: groundY - 271, width: 18, height: 90, material: 'metal' },
    { id: 'l40_t3_rf', x: cx, y: groundY - 324, width: 130, height: 16, material: 'stone' },
    // Tier 4 Peak Spire
    { id: 'l40_t4_l', x: cx - 28, y: groundY - 369, width: 16, height: 74, material: 'ice' },
    { id: 'l40_t4_r', x: cx + 28, y: groundY - 369, width: 16, height: 74, material: 'ice' },
    { id: 'l40_t4_rf', x: cx, y: groundY - 413, width: 90, height: 14, material: 'ice' }
  );

  bottles.push(
    { id: 'l40_b1', x: cx, y: groundY - 31, type: 'explosive', width: 28, height: 60, maxHealth: 25, score: 250 },
    { id: 'l40_b2', x: cx - 115, y: groundY - 139, type: 'ice', width: 28, height: 60, maxHealth: 25, score: 220 },
    { id: 'l40_b3', x: cx + 115, y: groundY - 139, type: 'ice', width: 28, height: 60, maxHealth: 25, score: 220 },
    { id: 'l40_b4', x: cx, y: groundY - 139, type: 'potion', width: 28, height: 60, maxHealth: 30, score: 250 },
    { id: 'l40_b5', x: cx, y: groundY - 257, type: 'explosive', width: 28, height: 60, maxHealth: 30, score: 300 },
    { id: 'l40_king', x: cx, y: groundY - 458, type: 'golden', width: 38, height: 74, maxHealth: 65, score: 1000 }
  );
}

