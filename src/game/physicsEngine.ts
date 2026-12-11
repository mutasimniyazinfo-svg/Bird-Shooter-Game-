import Matter from 'matter-js';
import { BirdData, BirdType, BottleDef, BottleType, GameSettings, GlassFragment, LevelConfig, MovingPlatformDef, ObstacleDef, ParticleEffect, ScorePopup } from '../types';
import { BIRD_DEFINITIONS, createBirdInstance } from './birdRoster';
import { soundManager } from '../audio/soundManager';

const { Engine, World, Bodies, Body, Composite, Vector } = Matter;

export interface SlingshotState {
  anchorX: number;
  anchorY: number;
  dragX: number;
  dragY: number;
  isDragging: boolean;
  maxPull: number;
  pullTension: number; // 0 to 1
  canLaunch: boolean;
}

export interface CameraState {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  zoom: number;
  targetZoom: number;
  isUserPanning: boolean;
}

export class GamePhysicsEngine {
  public engine: Matter.Engine;
  public world: Matter.World;
  
  // Game Objects
  public currentLevel: LevelConfig | null = null;
  public availableBirds: BirdData[] = [];
  public currentBird: BirdData | null = null;
  public activeBirdBodies: { body: Matter.Body; data: BirdData; trail: { x: number; y: number }[] }[] = [];
  
  public bottleBodies: Map<string, { body: Matter.Body; def: BottleDef; health: number; isBroken: boolean }> = new Map();
  public obstacleBodies: Map<string, { body: Matter.Body; def: ObstacleDef; health: number; isBroken: boolean }> = new Map();
  public movingPlatformData: { body: Matter.Body; def: MovingPlatformDef; progress: number; direction: number }[] = [];
  
  // Visual Effects
  public glassFragments: GlassFragment[] = [];
  public particles: ParticleEffect[] = [];
  public scorePopups: ScorePopup[] = [];
  public screenShake: number = 0;
  
  // Slingshot
  public slingshot: SlingshotState = {
    anchorX: 180,
    anchorY: 440,
    dragX: 180,
    dragY: 440,
    isDragging: false,
    maxPull: 95,
    pullTension: 0,
    canLaunch: true
  };

  // Camera
  public camera: CameraState = {
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
    zoom: 1.0,
    targetZoom: 1.0,
    isUserPanning: false
  };

  // Game stats
  public score: number = 0;
  public bottlesBrokenCount: number = 0;
  public totalBottlesCount: number = 0;
  public birdsUsedCount: number = 0;
  public isLevelActive: boolean = false;
  public isWaitingForTurnEnd: boolean = false;
  public turnEndTimer: number = 0;
  public comboCount: number = 0;
  public lastHitTime: number = 0;
  public levelLoadTime: number = 0;
  private accumulator: number = 0;
  private endLevelTimeout: number | null = null;

  // Settings
  public settings: GameSettings = {
    soundEnabled: true,
    musicEnabled: true,
    soundVolume: 0.8,
    musicVolume: 0.4,
    showTrajectory: true,
    vibration: true
  };

  // Callbacks
  public onLevelComplete?: (score: number, stars: number) => void;
  public onLevelFailed?: () => void;
  public onScoreUpdate?: (score: number) => void;

  constructor() {
    this.engine = Engine.create({
      gravity: { x: 0, y: 1.05, scale: 0.001 }
    });
    this.world = this.engine.world;

    this.setupCollisionHandlers();
  }

  public loadLevel(levelConfig: LevelConfig, settings: GameSettings) {
    this.settings = settings;
    this.currentLevel = levelConfig;
    this.score = 0;
    this.bottlesBrokenCount = 0;
    this.totalBottlesCount = levelConfig.bottles.length;
    this.birdsUsedCount = 0;
    this.isLevelActive = true;
    this.isWaitingForTurnEnd = false;
    this.turnEndTimer = 0;
    this.comboCount = 0;
    this.screenShake = 0;
    this.accumulator = 0;
    this.levelLoadTime = Date.now();
    if (this.endLevelTimeout !== null) {
      window.clearTimeout(this.endLevelTimeout);
      this.endLevelTimeout = null;
    }
    soundManager.stopHorrorAudio();

    // Reset collections
    this.glassFragments = [];
    this.particles = [];
    this.scorePopups = [];
    this.activeBirdBodies = [];
    this.bottleBodies.clear();
    this.obstacleBodies.clear();
    this.movingPlatformData = [];

    // Clear world
    Composite.clear(this.world, false);

    // Setup Ground and Boundaries
    const groundY = 560;
    const ground = Bodies.rectangle(900, groundY + 30, 2200, 60, {
      isStatic: true,
      friction: 0.8,
      restitution: 0.15,
      label: 'ground'
    });

    const leftWall = Bodies.rectangle(-200, 300, 60, 1000, { isStatic: true, label: 'wall' });
    const rightWall = Bodies.rectangle(1900, 300, 60, 1000, { isStatic: true, label: 'wall' });
    const ceiling = Bodies.rectangle(900, -300, 2200, 60, { isStatic: true, label: 'ceiling' });

    // Slingshot wooden stand body (decorative static)
    const slingStand = Bodies.rectangle(this.slingshot.anchorX, 480, 24, 110, {
      isStatic: true,
      collisionFilter: { mask: 0 },
      label: 'slingshot_stand'
    });

    World.add(this.world, [ground, leftWall, rightWall, ceiling, slingStand]);

    // Setup Obstacles
    levelConfig.obstacles.forEach((obs) => {
      let density = 0.0015;
      let friction = 0.5;
      let restitution = 0.1;
      let health = 100;

      if (obs.material === 'wood') {
        density = 0.0012;
        health = 80;
      } else if (obs.material === 'stone') {
        density = 0.0035;
        health = 250;
        friction = 0.8;
      } else if (obs.material === 'ice') {
        density = 0.0008;
        health = 40;
        friction = 0.02;
        restitution = 0.2;
      } else if (obs.material === 'tnt') {
        density = 0.001;
        health = 20;
      } else if (obs.material === 'metal') {
        density = 0.0055;
        health = 550;
        friction = 0.6;
        restitution = 0.25;
      } else if (obs.material === 'mushroom') {
        density = 0.002;
        health = 9999;
        friction = 0.1;
        restitution = 1.05;
      }

      const body = Bodies.rectangle(obs.x, obs.y, obs.width, obs.height, {
        isStatic: obs.isStatic || false,
        density,
        friction,
        restitution,
        label: `obstacle_${obs.id}`,
        angle: obs.angle || 0
      });

      this.obstacleBodies.set(obs.id, {
        body,
        def: obs,
        health,
        isBroken: false
      });

      World.add(this.world, body);
    });

    // Setup Bottles
    levelConfig.bottles.forEach((b) => {
      const body = Bodies.rectangle(b.x, b.y, b.width, b.height, {
        density: 0.0009,
        friction: 0.3,
        restitution: 0.25,
        label: `bottle_${b.id}`
      });

      this.bottleBodies.set(b.id, {
        body,
        def: b,
        health: b.maxHealth,
        isBroken: false
      });

      World.add(this.world, body);
    });

    // Setup Moving Platforms
    if (levelConfig.movingPlatforms) {
      levelConfig.movingPlatforms.forEach((p) => {
        const body = Bodies.rectangle(p.startX, p.startY, p.width, p.height, {
          isStatic: true,
          label: `moving_plat_${p.id}`
        });

        this.movingPlatformData.push({
          body,
          def: p,
          progress: 0,
          direction: 1
        });

        World.add(this.world, body);
      });
    }

    // Setup Birds queue
    this.availableBirds = levelConfig.birds.map((type, idx) => createBirdInstance(type, idx));
    this.prepareNextBird();

    // Camera initial reset
    this.camera.x = 0;
    this.camera.y = 0;
    this.camera.targetX = 0;
    this.camera.targetY = 0;
    this.camera.zoom = 1.0;
    this.camera.targetZoom = 1.0;
  }

  public prepareNextBird() {
    if (this.availableBirds.length > 0) {
      this.currentBird = this.availableBirds.shift() || null;
      this.slingshot.canLaunch = true;
      this.slingshot.dragX = this.slingshot.anchorX;
      this.slingshot.dragY = this.slingshot.anchorY;
      this.slingshot.pullTension = 0;
      this.slingshot.isDragging = false;
      this.isWaitingForTurnEnd = false;
      this.turnEndTimer = 0;

      // Pan camera back to slingshot
      this.camera.targetX = 0;
      this.camera.targetY = 0;
      this.camera.targetZoom = 1.0;
    } else {
      this.currentBird = null;
      this.slingshot.canLaunch = false;
    }
  }

  // --- Input & Slingshot Handling ---

  public handleTouchStart(worldX: number, worldY: number) {
    if (!this.isLevelActive) return;

    // Check if active bird is flying -> activate Special Ability!
    if (this.activeBirdBodies.length > 0) {
      const activePrimary = this.activeBirdBodies[0];
      if (!activePrimary.data.abilityUsed && activePrimary.body.speed > 1.0) {
        this.triggerBirdAbility(activePrimary);
        return;
      }
    }

    // Check if touching slingshot
    if (!this.slingshot.canLaunch || !this.currentBird) return;

    const dx = worldX - this.slingshot.anchorX;
    const dy = worldY - this.slingshot.anchorY;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist <= 90) {
      this.slingshot.isDragging = true;
      this.updateSlingshotDrag(worldX, worldY);
      soundManager.playStretch(0.2);
    }
  }

  public handleTouchMove(worldX: number, worldY: number) {
    if (!this.slingshot.isDragging || !this.slingshot.canLaunch) return;
    this.updateSlingshotDrag(worldX, worldY);
  }

  private updateSlingshotDrag(worldX: number, worldY: number) {
    const dx = worldX - this.slingshot.anchorX;
    const dy = worldY - this.slingshot.anchorY;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist > this.slingshot.maxPull) {
      const angle = Math.atan2(dy, dx);
      this.slingshot.dragX = this.slingshot.anchorX + Math.cos(angle) * this.slingshot.maxPull;
      this.slingshot.dragY = this.slingshot.anchorY + Math.sin(angle) * this.slingshot.maxPull;
      this.slingshot.pullTension = 1.0;
    } else {
      this.slingshot.dragX = worldX;
      this.slingshot.dragY = worldY;
      this.slingshot.pullTension = dist / this.slingshot.maxPull;
    }

    // Play subtle tension sounds during drag
    if (Math.random() < 0.08) {
      soundManager.playStretch(this.slingshot.pullTension);
    }
  }

  public handleTouchEnd() {
    if (!this.slingshot.isDragging || !this.slingshot.canLaunch || !this.currentBird) {
      this.slingshot.isDragging = false;
      return;
    }

    this.slingshot.isDragging = false;

    const dx = this.slingshot.anchorX - this.slingshot.dragX;
    const dy = this.slingshot.anchorY - this.slingshot.dragY;
    const dist = Math.sqrt(dx * dx + dy * dy);

    // Minimum pull threshold to launch
    if (dist < 18) {
      this.slingshot.dragX = this.slingshot.anchorX;
      this.slingshot.dragY = this.slingshot.anchorY;
      this.slingshot.pullTension = 0;
      return;
    }

    // Launch Bird!
    this.launchBird(dx, dy, dist);
  }

  private launchBird(pullDx: number, pullDy: number, pullDist: number) {
    if (!this.currentBird) return;

    this.slingshot.canLaunch = false;
    this.birdsUsedCount++;
    soundManager.playLaunch();

    // Launch physics impulse
    const launchPower = 0.24;
    const vx = pullDx * launchPower;
    const vy = pullDy * launchPower;

    const birdBody = Bodies.circle(this.slingshot.dragX, this.slingshot.dragY, this.currentBird.radius, {
      density: 0.0022 * this.currentBird.mass,
      friction: 0.4,
      restitution: 0.4,
      frictionAir: 0.001,
      label: `bird_${this.currentBird.id}`
    });

    Body.setVelocity(birdBody, { x: vx, y: vy });
    Body.setAngularVelocity(birdBody, (Math.random() - 0.5) * 0.15);

    World.add(this.world, birdBody);

    this.activeBirdBodies.push({
      body: birdBody,
      data: { ...this.currentBird },
      trail: []
    });

    this.currentBird = null;
    this.isWaitingForTurnEnd = true;
    this.turnEndTimer = 0;

    // Trigger launch feather puff
    this.spawnFeatherPuff(this.slingshot.dragX, this.slingshot.dragY, '#FFFFFF', 8);
  }

  // --- Bird Special Abilities ---

  public triggerBirdAbility(birdItem: { body: Matter.Body; data: BirdData; trail: { x: number; y: number }[] }) {
    if (birdItem.data.abilityUsed || birdItem.data.type === 'pip') return;
    birdItem.data.abilityUsed = true;

    const { type } = birdItem.data;
    const { body } = birdItem;
    soundManager.playAbilitySound(type);

    if (type === 'dash') {
      // Supersonic Dash in current direction
      const currentSpeed = Body.getSpeed(body);
      const angle = Math.atan2(body.velocity.y, body.velocity.x);
      const newSpeed = Math.max(28, currentSpeed * 2.4);

      Body.setVelocity(body, {
        x: Math.cos(angle) * newSpeed,
        y: Math.sin(angle) * newSpeed
      });
      Body.setDensity(body, body.density * 2.0);

      this.spawnFeatherPuff(body.position.x, body.position.y, '#F59E0B', 20);
      this.screenShake = 6;
      this.addScorePopup(body.position.x, body.position.y - 30, '⚡ TURBO BOOST!', '#FBBF24');
    } else if (type === 'trio') {
      // Split into 3 cyan finches
      const currentAngle = Math.atan2(body.velocity.y, body.velocity.x);
      const speed = Body.getSpeed(body);
      const spreadAngles = [-0.22, 0.22]; // ~13 degrees up and down

      spreadAngles.forEach((offset, idx) => {
        const splitAngle = currentAngle + offset;
        const cloneData = createBirdInstance('trio', idx + 1);
        cloneData.abilityUsed = true;

        const cloneBody = Bodies.circle(body.position.x, body.position.y + (idx === 0 ? -12 : 12), cloneData.radius, {
          density: body.density,
          friction: body.friction,
          restitution: body.restitution,
          frictionAir: body.frictionAir,
          label: `bird_${cloneData.id}`
        });

        Body.setVelocity(cloneBody, {
          x: Math.cos(splitAngle) * speed * 1.05,
          y: Math.sin(splitAngle) * speed * 1.05
        });

        World.add(this.world, cloneBody);

        this.activeBirdBodies.push({
          body: cloneBody,
          data: cloneData,
          trail: []
        });
      });

      this.spawnFeatherPuff(body.position.x, body.position.y, '#06B6D4', 16);
      this.addScorePopup(body.position.x, body.position.y - 30, '✨ TRIO SPLIT!', '#22D3EE');
    } else if (type === 'kaboom') {
      // Shockwave Bomb
      this.triggerShockwave(body.position.x, body.position.y, 220, 0.08);
      this.spawnFeatherPuff(body.position.x, body.position.y, '#8B5CF6', 30);
      this.screenShake = 16;
      this.addScorePopup(body.position.x, body.position.y - 30, '💥 KABOOM!', '#A855F7');

      // Remove bomb bird body after explosion
      World.remove(this.world, body);
      this.activeBirdBodies = this.activeBirdBodies.filter((b) => b.body !== body);
    }
  }

  public triggerShockwave(centerX: number, centerY: number, radius: number, power: number) {
    soundManager.playExplosion();
    this.screenShake = Math.max(this.screenShake, 14);

    // Apply blast impulse to all physics bodies
    const allBodies = Composite.allBodies(this.world);
    allBodies.forEach((b) => {
      if (b.isStatic) return;

      const dx = b.position.x - centerX;
      const dy = b.position.y - centerY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < radius && dist > 1) {
        const falloff = 1 - dist / radius;
        const forceMagnitude = power * falloff * b.mass;
        const forceVector = {
          x: (dx / dist) * forceMagnitude,
          y: (dy / dist) * forceMagnitude - forceMagnitude * 0.3 // slight upward blast
        };

        Body.applyForce(b, b.position, forceVector);

        // Damage bottles caught in blast radius
        for (const [id, bottleItem] of this.bottleBodies.entries()) {
          if (bottleItem.body === b && !bottleItem.isBroken) {
            this.damageBottle(id, 80 * falloff);
          }
        }

        // Damage obstacles in blast
        for (const [id, obsItem] of this.obstacleBodies.entries()) {
          if (obsItem.body === b && !obsItem.isBroken) {
            this.damageObstacle(id, 100 * falloff);
          }
        }
      }
    });

    // Spawn explosion particles
    this.spawnExplosionParticles(centerX, centerY);
  }

  // --- Collision Handlers ---

  private setupCollisionHandlers() {
    Matter.Events.on(this.engine, 'collisionStart', (event) => {
      // Crucial: Absolutely NO collision damage, shattering, or explosions before player launches a bird!
      if (this.birdsUsedCount === 0 || !this.isLevelActive) {
        return;
      }

      event.pairs.forEach((pair) => {
        const { bodyA, bodyB } = pair;
        const labelA = bodyA.label || '';
        const labelB = bodyB.label || '';

        // Calculate kinetic collision impact
        const relVelX = bodyA.velocity.x - bodyB.velocity.x;
        const relVelY = bodyA.velocity.y - bodyB.velocity.y;
        const impactSpeed = Math.sqrt(relVelX * relVelX + relVelY * relVelY);

        if (impactSpeed < 1.8) return; // Ignore slight resting/rolling contact

        const isBirdInvolved = labelA.startsWith('bird_') || labelB.startsWith('bird_');
        const impactEnergy = impactSpeed * Math.min(bodyA.mass, bodyB.mass) * (isBirdInvolved ? 3.5 : 1.5);

        // Check if either is a Bottle
        this.checkBottleCollision(bodyA, labelA, bodyB, labelB, impactEnergy, impactSpeed, isBirdInvolved);
        this.checkBottleCollision(bodyB, labelB, bodyA, labelA, impactEnergy, impactSpeed, isBirdInvolved);

        // Check if either is an Obstacle
        this.checkObstacleCollision(bodyA, labelA, bodyB, labelB, impactEnergy, impactSpeed, isBirdInvolved);
        this.checkObstacleCollision(bodyB, labelB, bodyA, labelA, impactEnergy, impactSpeed, isBirdInvolved);

        // Check TNT detonation
        this.checkTntCollision(bodyA, labelA, impactEnergy, isBirdInvolved);
        this.checkTntCollision(bodyB, labelB, impactEnergy, isBirdInvolved);

        // Bird hit sound & feather spark
        if (isBirdInvolved && impactSpeed > 4.0) {
          const birdBody = labelA.startsWith('bird_') ? bodyA : bodyB;
          soundManager.playBirdChirp();
          this.spawnFeatherPuff(birdBody.position.x, birdBody.position.y, '#FFFFFF', 4);
        }
      });
    });
  }

  private checkBottleCollision(
    body: Matter.Body,
    label: string,
    otherBody: Matter.Body,
    otherLabel: string,
    energy: number,
    speed: number,
    isBirdInvolved: boolean
  ) {
    if (this.birdsUsedCount === 0) return;

    if (label.startsWith('bottle_')) {
      const bottleId = label.replace('bottle_', '');
      const bottleItem = this.bottleBodies.get(bottleId);
      if (bottleItem && !bottleItem.isBroken) {
        if (isBirdInvolved) {
          // Direct bird collision delivers high damage and instant crack
          soundManager.playGlassHit(Math.min(2.5, speed / 3));
          const damage = Math.max(30, energy * 8.0);
          this.damageBottle(bottleId, damage);
        } else if (speed > 3.8 || energy > 6.5) {
          // Hit by heavy debris or high-speed tumble
          soundManager.playGlassHit(Math.min(2.0, speed / 4));
          const damage = (speed - 2.5) * 8.0 + energy * 3.5;
          this.damageBottle(bottleId, damage);
        }
      }
    }
  }

  private checkObstacleCollision(
    body: Matter.Body,
    label: string,
    otherBody: Matter.Body,
    otherLabel: string,
    energy: number,
    speed: number,
    isBirdInvolved: boolean
  ) {
    if (this.birdsUsedCount === 0) return;

    if (label.startsWith('obstacle_')) {
      const obsId = label.replace('obstacle_', '');
      const obsItem = this.obstacleBodies.get(obsId);
      if (obsItem && !obsItem.isBroken) {
        if (isBirdInvolved || speed > 4.5 || energy > 7.0) {
          const multiplier = isBirdInvolved ? 2.5 : 1.0;
          if (obsItem.def.material === 'wood') {
            soundManager.playWoodHit(false);
            this.damageObstacle(obsId, energy * 2.8 * multiplier);
          } else if (obsItem.def.material === 'stone') {
            soundManager.playStoneHit();
            soundManager.playStoneHit();
            this.damageObstacle(obsId, energy * 1.0 * multiplier);
          } else if (obsItem.def.material === 'ice') {
            soundManager.playGlassHit(1.5);
            this.damageObstacle(obsId, energy * 5.0 * multiplier);
          } else if (obsItem.def.material === 'metal') {
            soundManager.playStoneHit();
            if (!obsItem.def.isStatic) {
              this.damageObstacle(obsId, energy * 0.45 * multiplier);
            }
          } else if (obsItem.def.material === 'mushroom') {
            soundManager.playLaunch();
            this.spawnFeatherPuff(obsItem.body.position.x, obsItem.body.position.y - 10, '#F472B6', 10);
          }
        }
      }
    }
  }

  private checkTntCollision(body: Matter.Body, label: string, energy: number, isBirdInvolved: boolean) {
    if (this.birdsUsedCount === 0) return;

    if (label.startsWith('obstacle_')) {
      const obsId = label.replace('obstacle_', '');
      const obsItem = this.obstacleBodies.get(obsId);
      if (obsItem && !obsItem.isBroken && obsItem.def.material === 'tnt') {
        // Explodes only if hit by bird or very strong falling impact, NEVER from resting load
        if (isBirdInvolved || energy > 25.0 || obsItem.health <= 0) {
          obsItem.isBroken = true;
          World.remove(this.world, obsItem.body);
          this.triggerShockwave(obsItem.body.position.x, obsItem.body.position.y, 240, 0.09);
        }
      }
    }
  }

  public damageBottle(id: string, damage: number) {
    const item = this.bottleBodies.get(id);
    if (!item || item.isBroken) return;

    item.health -= damage;
    if (item.health <= 0) {
      this.shatterBottle(id, item);
    }
  }

  private shatterBottle(id: string, item: { body: Matter.Body; def: BottleDef; health: number; isBroken: boolean }) {
    item.isBroken = true;
    item.health = 0;
    this.bottlesBrokenCount++;

    const posX = item.body.position.x;
    const posY = item.body.position.y;

    // Remove physics body
    World.remove(this.world, item.body);

    // Play crisp glass shatter sound
    soundManager.playGlassBreak();
    this.screenShake = Math.max(this.screenShake, 5);

    // Calculate Combo score
    const now = Date.now();
    if (now - this.lastHitTime < 1800) {
      this.comboCount++;
    } else {
      this.comboCount = 1;
    }
    this.lastHitTime = now;

    let points = item.def.score;
    let popupText = `+${points}`;
    let popupColor = '#10B981'; // Green

    if (this.comboCount > 1) {
      const comboBonus = (this.comboCount - 1) * 50;
      points += comboBonus;
      popupText = `+${points} (COMBO x${this.comboCount}!)`;
      popupColor = '#F59E0B';
    }

    if (item.def.type === 'golden') {
      popupColor = '#FBBF24';
      popupText = `+${points} ⭐ GOLDEN!`;
    }

    this.score += points;
    if (this.onScoreUpdate) {
      this.onScoreUpdate(this.score);
    }

    this.addScorePopup(posX, posY - 20, popupText, popupColor);

    // Explosive bottle chain reaction
    if (item.def.type === 'explosive') {
      setTimeout(() => {
        this.triggerShockwave(posX, posY, 160, 0.05);
      }, 50);
    }

    // Spawn glass fragments
    this.spawnGlassFragments(posX, posY, item.def.type);

    // Check if all required bottles are cleared!
    if (this.bottlesBrokenCount >= this.totalBottlesCount && this.birdsUsedCount > 0) {
      this.handleLevelWin();
    }
  }

  private damageObstacle(id: string, damage: number) {
    const item = this.obstacleBodies.get(id);
    if (!item || item.isBroken || item.def.isStatic) return;

    item.health -= damage;
    if (item.health <= 0) {
      item.isBroken = true;
      World.remove(this.world, item.body);

      if (item.def.material === 'wood') {
        soundManager.playWoodHit(true);
        this.spawnWoodFragments(item.body.position.x, item.body.position.y, item.def.width, item.def.height);
      } else if (item.def.material === 'stone') {
        soundManager.playStoneHit();
        this.spawnStoneFragments(item.body.position.x, item.body.position.y);
      } else if (item.def.material === 'ice') {
        soundManager.playGlassBreak();
        this.spawnGlassFragments(item.body.position.x, item.body.position.y, 'ice');
      } else if (item.def.material === 'metal') {
        soundManager.playStoneHit();
        this.spawnStoneFragments(item.body.position.x, item.body.position.y);
      }

      this.score += 25;
      if (this.onScoreUpdate) this.onScoreUpdate(this.score);
    }
  }

  private handleLevelWin() {
    if (!this.isLevelActive || this.birdsUsedCount === 0 || this.bottlesBrokenCount < this.totalBottlesCount) {
      return;
    }
    this.isLevelActive = false;
    // Drop music into creeping horror suspense build while gliding back to the birds
    soundManager.stopMusic();
    soundManager.playHorrorSuspenseBuild();

    // Calculate stars:
    // 3 Stars: completed using parBirds or fewer
    // 2 Stars: completed with parBirds + 1
    // 1 Star: completed
    let stars = 1;
    if (this.currentLevel) {
      if (this.birdsUsedCount <= this.currentLevel.parBirds) {
        stars = 3;
      } else if (this.birdsUsedCount <= this.currentLevel.parBirds + 1) {
        stars = 2;
      }
    }

    // Remaining birds bonus: +500 pts per bird remaining!
    const birdsLeft = this.availableBirds.length + (this.currentBird ? 1 : 0);
    const birdBonus = birdsLeft * 500;
    this.score += birdBonus;

    // Glide camera back toward the waiting birds on the left before the ghost jumpscare
    setTimeout(() => {
      if (!this.isLevelActive) {
        this.camera.targetX = 0;
        this.camera.targetY = 0;
        this.camera.targetZoom = 1.0;
      }
    }, 220);

    if (this.endLevelTimeout !== null) {
      window.clearTimeout(this.endLevelTimeout);
    }
    this.endLevelTimeout = window.setTimeout(() => {
      this.endLevelTimeout = null;
      if (this.onLevelComplete) {
        this.onLevelComplete(this.score, stars);
      }
    }, 1180);
  }

  // --- Trajectory Predictor ---

  public calculateTrajectoryPoints(steps: number = 46): { x: number; y: number }[] {
    if (!this.slingshot.isDragging || !this.currentBird) return [];

    const points: { x: number; y: number }[] = [];
    const pullDx = this.slingshot.anchorX - this.slingshot.dragX;
    const pullDy = this.slingshot.anchorY - this.slingshot.dragY;
    const launchPower = 0.24;

    let x = this.slingshot.dragX;
    let y = this.slingshot.dragY;
    let vx = pullDx * launchPower;
    let vy = pullDy * launchPower;

    // Matter.js per-frame gravity acceleration:
    // delta = 1000/60 = 16.66667
    // accel = gravity.y * gravity.scale * (1000/60)^2
    const gravityScale = this.engine.gravity.scale || 0.001;
    const gravityY = this.engine.gravity.y * gravityScale * (1000 / 60) * (1000 / 60);
    const airFactor = 1 - 0.001;

    for (let i = 0; i < steps; i++) {
      points.push({ x, y });
      x += vx;
      y += vy;
      vx *= airFactor;
      vy = vy * airFactor + gravityY;

      // Stop if hitting ground or going far beyond play area
      if (y > 545 || x > 1250) {
        points.push({ x, y: Math.min(545, y) });
        break;
      }
    }

    return points;
  }

  // --- Update Loop (Tick) ---

  public update(deltaTime: number) {
    const clampedDelta = Math.min(Math.max(deltaTime, 0), 0.06);
    const fixedStep = 1 / 60;
    this.accumulator += clampedDelta;

    let subSteps = 0;
    const maxSubSteps = 4;

    while (this.accumulator >= fixedStep && subSteps < maxSubSteps) {
      this.accumulator -= fixedStep;
      subSteps++;

      if (!this.isLevelActive) {
        this.updateCamera();
        this.updateParticles(fixedStep);
        continue;
      }

      // Step physics engine at deterministic 60Hz timestep
      Engine.update(this.engine, 1000 / 60);

      // Update moving platforms
      this.updateMovingPlatforms();

      // Update active flying birds & camera tracking
      this.updateActiveBirds(fixedStep);

      // Update camera lerping
      this.updateCamera();

      // Update visual particles and popups
      this.updateParticles(fixedStep);

      // Screen shake decay
      if (this.screenShake > 0) {
        this.screenShake = Math.max(0, this.screenShake - 0.8);
      }
    }

    if (subSteps >= maxSubSteps) {
      this.accumulator = 0;
    }
  }

  private updateMovingPlatforms() {
    this.movingPlatformData.forEach((item) => {
      const { def } = item;
      item.progress += (0.015 * def.speed) * item.direction;

      if (item.progress >= 1.0) {
        item.progress = 1.0;
        item.direction = -1;
      } else if (item.progress <= 0) {
        item.progress = 0;
        item.direction = 1;
      }

      const targetX = def.startX + (def.endX - def.startX) * item.progress;
      const targetY = def.startY + (def.endY - def.startY) * item.progress;

      Body.setPosition(item.body, { x: targetX, y: targetY });
    });
  }

  private updateActiveBirds(deltaTime: number) {
    if (this.activeBirdBodies.length === 0) return;

    let hasMovingBird = false;
    let highestX = this.slingshot.anchorX;

    for (let i = this.activeBirdBodies.length - 1; i >= 0; i--) {
      const birdItem = this.activeBirdBodies[i];
      const { body } = birdItem;
      const speed = Body.getSpeed(body);

      // Record trail positions
      if (speed > 1.5) {
        hasMovingBird = true;
        highestX = Math.max(highestX, body.position.x);

        if (birdItem.trail.length === 0 || Vector.magnitude(Vector.sub(birdItem.trail[birdItem.trail.length - 1], body.position)) > 12) {
          birdItem.trail.push({ x: body.position.x, y: body.position.y });
          if (birdItem.trail.length > 25) {
            birdItem.trail.shift();
          }
        }
      }

      // Check if bird is off-screen or out of bounds
      if (body.position.x > 1800 || body.position.y > 650 || (speed < 0.25 && body.position.x > this.slingshot.anchorX + 100)) {
        // Slow or stopped bird
      }
    }

    // Dynamic Camera Tracking
    if (hasMovingBird) {
      // Smoothly follow the leading bird across 16:9 playfield
      const leadBird = this.activeBirdBodies[0];
      if (leadBird.body.position.x > 320) {
        this.camera.targetX = Math.max(0, Math.min(280, (leadBird.body.position.x - 480) * 0.65));
        this.camera.targetY = Math.max(-25, Math.min(60, (leadBird.body.position.y - 420) * 0.25));
      } else {
        this.camera.targetX = 0;
        this.camera.targetY = 0;
      }
      this.camera.targetZoom = 1.0;
    }

    // Turn End Timer logic
    if (this.isWaitingForTurnEnd && this.birdsUsedCount > 0 && this.isLevelActive) {
      const allBirdsSlow = this.activeBirdBodies.length === 0 || this.activeBirdBodies.every((b) => Body.getSpeed(b.body) < 0.8);

      if (allBirdsSlow) {
        this.turnEndTimer += deltaTime;
        if (this.turnEndTimer > 1.8) {
          // Clean up old bird bodies
          this.activeBirdBodies.forEach((b) => {
            World.remove(this.world, b.body);
          });
          this.activeBirdBodies = [];
          this.isWaitingForTurnEnd = false;

          // Check if won or check if next bird available
          if (this.bottlesBrokenCount >= this.totalBottlesCount) {
            this.handleLevelWin();
          } else if (this.availableBirds.length > 0) {
            this.prepareNextBird();
          } else {
            // Out of birds! Trigger suspense pan before ghost scare + fail modal
            this.isLevelActive = false;
            soundManager.stopMusic();
            soundManager.playHorrorSuspenseBuild();

            window.setTimeout(() => {
              if (!this.isLevelActive) {
                this.camera.targetX = 0;
                this.camera.targetY = 0;
                this.camera.targetZoom = 1.0;
              }
            }, 180);

            if (this.endLevelTimeout !== null) {
              window.clearTimeout(this.endLevelTimeout);
            }
            this.endLevelTimeout = window.setTimeout(() => {
              this.endLevelTimeout = null;
              if (this.onLevelFailed) {
                this.onLevelFailed();
              }
            }, 1180);
          }
        }
      } else {
        this.turnEndTimer = 0;
      }
    }
  }

  private updateCamera() {
    const lerp = 0.08;
    this.camera.x += (this.camera.targetX - this.camera.x) * lerp;
    this.camera.y += (this.camera.targetY - this.camera.y) * lerp;
    this.camera.zoom += (this.camera.targetZoom - this.camera.zoom) * lerp;
  }

  // --- Particle & Fragment Spawners ---

  private spawnGlassFragments(x: number, y: number, type: BottleType) {
    const colors: Record<BottleType, string[]> = {
      green: ['#34D399', '#10B981', '#6EE7B7', '#A7F3D0', '#FFFFFF'],
      potion: ['#C084FC', '#A855F7', '#E9D5FF', '#F472B6', '#FFFFFF'],
      explosive: ['#F87171', '#EF4444', '#FBBF24', '#FDE047', '#FFFFFF'],
      ice: ['#38BDF8', '#7DD3FC', '#BAE6FD', '#E0F2FE', '#FFFFFF'],
      golden: ['#FBBF24', '#F59E0B', '#FEF08A', '#FDE047', '#FFFFFF']
    };

    const palette = colors[type] || colors.green;
    const fragmentCount = 18;

    for (let i = 0; i < fragmentCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.5 + Math.random() * 8.0;
      const lifetime = 1.2 + Math.random() * 1.5;

      this.glassFragments.push({
        x: x + (Math.random() - 0.5) * 16,
        y: y + (Math.random() - 0.5) * 24,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.5,
        size: 3 + Math.random() * 7,
        angle: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.4,
        color: palette[Math.floor(Math.random() * palette.length)],
        alpha: 1.0,
        lifetime: 0,
        maxLifetime: lifetime
      });
    }

    // Glass shine sparkles
    for (let i = 0; i < 10; i++) {
      this.particles.push({
        x: x + (Math.random() - 0.5) * 25,
        y: y + (Math.random() - 0.5) * 35,
        vx: (Math.random() - 0.5) * 2,
        vy: -Math.random() * 3,
        size: 2 + Math.random() * 4,
        color: '#FFFFFF',
        alpha: 1.0,
        lifetime: 0,
        maxLifetime: 0.8,
        shape: 'spark'
      });
    }
  }

  private spawnWoodFragments(x: number, y: number, w: number, h: number) {
    const colors = ['#B45309', '#D97706', '#92400E', '#FDE68A'];
    for (let i = 0; i < 10; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.5 + Math.random() * 5.0;
      this.glassFragments.push({
        x: x + (Math.random() - 0.5) * w * 0.6,
        y: y + (Math.random() - 0.5) * h * 0.6,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        size: 4 + Math.random() * 8,
        angle: Math.random() * Math.PI,
        vRot: (Math.random() - 0.5) * 0.3,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1.0,
        lifetime: 0,
        maxLifetime: 1.2
      });
    }
  }

  private spawnStoneFragments(x: number, y: number) {
    const colors = ['#6B7280', '#9CA3AF', '#4B5563', '#D1D5DB'];
    for (let i = 0; i < 8; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.2 + Math.random() * 4.0;
      this.glassFragments.push({
        x: x + (Math.random() - 0.5) * 20,
        y: y + (Math.random() - 0.5) * 20,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.0,
        size: 4 + Math.random() * 6,
        angle: Math.random() * Math.PI,
        vRot: (Math.random() - 0.5) * 0.2,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1.0,
        lifetime: 0,
        maxLifetime: 1.0
      });
    }
  }

  private spawnFeatherPuff(x: number, y: number, color: string, count: number = 10) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.5 + Math.random() * 4.5;
      this.particles.push({
        x: x + (Math.random() - 0.5) * 10,
        y: y + (Math.random() - 0.5) * 10,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.0,
        size: 3 + Math.random() * 5,
        color,
        alpha: 0.9,
        lifetime: 0,
        maxLifetime: 0.9 + Math.random() * 0.5,
        shape: 'smoke'
      });
    }
  }

  private spawnExplosionParticles(x: number, y: number) {
    // Fire sparks
    for (let i = 0; i < 24; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 4.0 + Math.random() * 9.0;
      const colors = ['#EF4444', '#F59E0B', '#FDE047', '#FFFFFF'];
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.0,
        size: 4 + Math.random() * 8,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: 1.0,
        lifetime: 0,
        maxLifetime: 0.8 + Math.random() * 0.6,
        shape: 'spark'
      });
    }

    // Smoke clouds
    for (let i = 0; i < 14; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.0 + Math.random() * 3.5;
      this.particles.push({
        x: x + (Math.random() - 0.5) * 20,
        y: y + (Math.random() - 0.5) * 20,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.0,
        size: 14 + Math.random() * 22,
        color: '#4B5563',
        alpha: 0.6,
        lifetime: 0,
        maxLifetime: 1.4,
        shape: 'smoke'
      });
    }
  }

  public addScorePopup(x: number, y: number, text: string, color: string = '#10B981') {
    this.scorePopups.push({
      id: `popup_${Math.random()}`,
      x,
      y,
      text,
      color,
      alpha: 1.0,
      scale: 1.4,
      lifetime: 0
    });
  }

  private updateParticles(deltaTime: number) {
    // Update Glass Fragments
    for (let i = this.glassFragments.length - 1; i >= 0; i--) {
      const f = this.glassFragments[i];
      f.lifetime += deltaTime;
      f.x += f.vx;
      f.y += f.vy;
      f.vy += 0.28; // gravity on fragments
      f.angle += f.vRot;
      f.alpha = Math.max(0, 1 - f.lifetime / f.maxLifetime);

      if (f.y > 550) {
        f.y = 550;
        f.vy = -f.vy * 0.3;
        f.vx *= 0.7;
      }

      if (f.lifetime >= f.maxLifetime) {
        this.glassFragments.splice(i, 1);
      }
    }

    // Update Particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.lifetime += deltaTime;
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.98;
      p.vy *= 0.98;
      p.alpha = Math.max(0, 1 - p.lifetime / p.maxLifetime);

      if (p.lifetime >= p.maxLifetime) {
        this.particles.splice(i, 1);
      }
    }

    // Update Score Popups
    for (let i = this.scorePopups.length - 1; i >= 0; i--) {
      const s = this.scorePopups[i];
      s.lifetime += deltaTime;
      s.y -= 1.2;
      s.scale = Math.max(1.0, s.scale - deltaTime * 0.8);
      s.alpha = Math.max(0, 1 - s.lifetime / 1.3);

      if (s.lifetime >= 1.3) {
        this.scorePopups.splice(i, 1);
      }
    }
  }
}
