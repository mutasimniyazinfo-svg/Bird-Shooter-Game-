import { BiomeType, BirdData, BottleDef, BottleType, ObstacleDef } from '../types';
import { GamePhysicsEngine } from './physicsEngine';

export class GameRenderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  public virtualWidth: number = 1200;
  public virtualHeight: number = 675;
  public viewportScale: number = 1;
  public offsetX: number = 0;
  public offsetY: number = 0;
  private width: number = 1200;
  private height: number = 675;
  private dpr: number = 1;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    const context = canvas.getContext('2d', { alpha: false });
    if (!context) throw new Error('Cannot get 2D context');
    this.ctx = context;
    this.handleResize();
  }

  public handleResize() {
    const isCoarseMobile =
      typeof window !== 'undefined' &&
      (window.matchMedia('(pointer: coarse)').matches || /android|iphone|ipad|ipod/i.test(navigator.userAgent));
    const maxDpr = isCoarseMobile ? 1.5 : 2;
    this.dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    const rect = this.canvas.getBoundingClientRect();
    this.width = rect.width || 1200;
    this.height = rect.height || 675;

    this.canvas.width = Math.round(this.width * this.dpr);
    this.canvas.height = Math.round(this.height * this.dpr);

    this.viewportScale = Math.min(this.width / this.virtualWidth, this.height / this.virtualHeight);
    this.offsetX = (this.width - this.virtualWidth * this.viewportScale) / 2;
    this.offsetY = (this.height - this.virtualHeight * this.viewportScale) / 2;
  }

  public screenToWorld(screenX: number, screenY: number, camera: { x: number; y: number }): { x: number; y: number } {
    if (this.viewportScale <= 0) return { x: screenX, y: screenY };
    const virtualX = (screenX - this.offsetX) / this.viewportScale;
    const virtualY = (screenY - this.offsetY) / this.viewportScale;
    return {
      x: virtualX + camera.x,
      y: virtualY + camera.y
    };
  }

  public render(engine: GamePhysicsEngine) {
    const { ctx, width, height, dpr, virtualWidth, virtualHeight, viewportScale, offsetX, offsetY } = this;
    const biome = engine.currentLevel?.biome || 'field';

    ctx.save();
    ctx.scale(dpr, dpr);

    // 1. Draw outer letterboxing background
    ctx.fillStyle = '#060913';
    ctx.fillRect(0, 0, width, height);

    // 2. Position into 16:9 Viewport
    ctx.save();
    ctx.translate(offsetX, offsetY);
    ctx.scale(viewportScale, viewportScale);

    // Clip to 16:9 bounds
    ctx.beginPath();
    ctx.rect(0, 0, virtualWidth, virtualHeight);
    ctx.clip();

    // Apply Screen Shake inside viewport
    if (engine.screenShake > 0) {
      const sx = (Math.random() - 0.5) * engine.screenShake * 1.5;
      const sy = (Math.random() - 0.5) * engine.screenShake * 1.5;
      ctx.translate(sx, sy);
    }

    // 1. Draw Biome Background (Parallax Sky & Scenery)
    this.drawBackground(biome, engine.camera.x * 0.3);

    // 2. Apply World Camera Transform
    ctx.save();
    ctx.translate(-engine.camera.x, -engine.camera.y);

    // 3. Draw Parallax Midground Scenery (Hills, Trees, Buildings)
    this.drawMidground(biome, engine.camera.x * 0.6);

    // 4. Draw Ground Terrain
    this.drawGround(biome);

    // 5. Draw Slingshot Back Band & Left Fork
    this.drawSlingshotBack(engine);

    // 6. Draw Birds in Queue (Waiting line on ground)
    this.drawBirdQueue(engine);

    // 7. Draw Trajectory Line (If aiming and enabled)
    if (engine.settings.showTrajectory && engine.slingshot.isDragging) {
      this.drawTrajectory(engine);
    }

    // 8. Draw Moving Platforms
    this.drawMovingPlatforms(engine);

    // 9. Draw Obstacles (Wood, Stone, Ice, TNT)
    this.drawObstacles(engine);

    // 10. Draw Glass Bottles
    this.drawBottles(engine);

    // 11. Draw Active Flying Birds & Special Effects
    this.drawActiveBirds(engine);

    // 12. Draw Bird on Slingshot Pouch
    this.drawSlingshotBird(engine);

    // 13. Draw Slingshot Front Fork & Front Band
    this.drawSlingshotFront(engine);

    // 14. Draw Particles & Glass Fragments
    this.drawParticles(engine);

    // 15. Draw Floating Score Popups
    this.drawScorePopups(engine);

    // 16. Draw In-Flight Ability Hint (if applicable)
    this.drawAbilityPrompt(engine);

    ctx.restore(); // Restore Camera Transform

    // 17. 16:9 Inner Border Accent
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, virtualWidth - 2, virtualHeight - 2);

    ctx.restore(); // Restore 16:9 Viewport
    ctx.restore(); // Restore Base scale
  }

  // --- Background Rendering ---

  private drawBackground(biome: BiomeType, parallaxOffset: number) {
    const { ctx, virtualWidth: width, virtualHeight: height } = this;

    // Sky Gradient
    const sky = ctx.createLinearGradient(0, 0, 0, height);
    if (biome === 'field') {
      sky.addColorStop(0, '#60A5FA'); // Sky Blue
      sky.addColorStop(0.65, '#93C5FD');
      sky.addColorStop(1, '#FEF08A'); // Warm Horizon
    } else if (biome === 'forest') {
      sky.addColorStop(0, '#0F766E'); // Deep Teal
      sky.addColorStop(0.6, '#14B8A6');
      sky.addColorStop(1, '#A7F3D0');
    } else if (biome === 'desert') {
      sky.addColorStop(0, '#D97706'); // Sunset Amber
      sky.addColorStop(0.5, '#F59E0B');
      sky.addColorStop(1, '#FED7AA');
    } else if (biome === 'snow') {
      sky.addColorStop(0, '#1E3A8A'); // Crisp Arctic Blue
      sky.addColorStop(0.7, '#60A5FA');
      sky.addColorStop(1, '#E0F2FE');
    } else if (biome === 'city') {
      sky.addColorStop(0, '#312E81'); // Twilight Purple
      sky.addColorStop(0.6, '#6366F1');
      sky.addColorStop(1, '#F472B6');
    } else if (biome === 'space') {
      sky.addColorStop(0, '#09090B'); // Deep Space
      sky.addColorStop(0.5, '#1E1B4B');
      sky.addColorStop(1, '#4C1D95');
    }

    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, width, height);

    // Sun / Moon / Celestial body
    ctx.save();
    if (biome === 'space') {
      // Draw Stars and Nebula
      ctx.fillStyle = '#FFFFFF';
      for (let i = 0; i < 40; i++) {
        const sx = ((i * 73 + parallaxOffset * 0.1) % width + width) % width;
        const sy = (i * 37) % (height * 0.7);
        const sr = (i % 3 === 0) ? 2 : 1.2;
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fill();
      }
      // Glowing Saturn/Alien Planet
      ctx.fillStyle = '#C084FC';
      ctx.beginPath();
      ctx.arc(width * 0.8, 90, 36, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#F472B6';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(width * 0.8, 90, 56, 12, -0.3, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      // Cartoon Radiant Sun
      const sunX = width * 0.82;
      const sunY = 85;
      const sunGrad = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 55);
      sunGrad.addColorStop(0, '#FFFBEB');
      sunGrad.addColorStop(0.4, '#FDE047');
      sunGrad.addColorStop(1, 'rgba(253, 224, 71, 0)');
      ctx.fillStyle = sunGrad;
      ctx.beginPath();
      ctx.arc(sunX, sunY, 55, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#FEF08A';
      ctx.beginPath();
      ctx.arc(sunX, sunY, 26, 0, Math.PI * 2);
      ctx.fill();

      // Stylized Cartoon Clouds
      this.drawCartoonCloud((120 - parallaxOffset * 0.2) % (width + 300) - 100, 70, 0.9);
      this.drawCartoonCloud((480 - parallaxOffset * 0.25) % (width + 300) - 100, 110, 1.2);
      this.drawCartoonCloud((820 - parallaxOffset * 0.15) % (width + 300) - 100, 60, 0.75);
    }
    ctx.restore();
  }

  private drawCartoonCloud(x: number, y: number, scale: number) {
    const { ctx } = this;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';

    ctx.beginPath();
    ctx.arc(0, 0, 24, 0, Math.PI * 2);
    ctx.arc(22, -10, 28, 0, Math.PI * 2);
    ctx.arc(52, -6, 22, 0, Math.PI * 2);
    ctx.arc(68, 6, 18, 0, Math.PI * 2);
    ctx.arc(26, 12, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  private drawMidground(biome: BiomeType, offset: number) {
    const { ctx, height } = this;
    const groundY = 560;

    ctx.save();
    if (biome === 'field' || biome === 'forest') {
      // Rolling green hills
      ctx.fillStyle = biome === 'field' ? '#86EFAC' : '#059669';
      ctx.beginPath();
      ctx.moveTo(-200, groundY);
      for (let x = -200; x < 2200; x += 180) {
        const hillH = Math.sin((x + offset) * 0.004) * 60 + 50;
        ctx.quadraticCurveTo(x + 90, groundY - hillH, x + 180, groundY);
      }
      ctx.lineTo(2200, groundY);
      ctx.fill();

      // Stylized Cartoon Trees
      for (let x = -100; x < 2000; x += 220) {
        const tx = x;
        const ty = groundY - 20;
        // Trunk
        ctx.fillStyle = '#78350F';
        ctx.fillRect(tx - 6, ty - 40, 12, 40);
        // Foliage
        ctx.fillStyle = biome === 'field' ? '#22C55E' : '#047857';
        ctx.beginPath();
        ctx.arc(tx, ty - 55, 32, 0, Math.PI * 2);
        ctx.arc(tx - 18, ty - 42, 22, 0, Math.PI * 2);
        ctx.arc(tx + 18, ty - 42, 22, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (biome === 'desert') {
      // Sand Dunes & Pyramids
      ctx.fillStyle = '#FBBF24';
      ctx.beginPath();
      ctx.moveTo(-200, groundY);
      for (let x = -200; x < 2200; x += 240) {
        const duneH = Math.sin((x + offset) * 0.003) * 55 + 40;
        ctx.quadraticCurveTo(x + 120, groundY - duneH, x + 240, groundY);
      }
      ctx.lineTo(2200, groundY);
      ctx.fill();
    } else if (biome === 'snow') {
      // Snowy Mountain Peaks
      ctx.fillStyle = '#93C5FD';
      ctx.beginPath();
      ctx.moveTo(-200, groundY);
      for (let x = -200; x < 2200; x += 260) {
        ctx.lineTo(x + 130, groundY - 140);
        ctx.lineTo(x + 260, groundY);
      }
      ctx.fill();

      // Snow caps
      ctx.fillStyle = '#FFFFFF';
      for (let x = -200; x < 2200; x += 260) {
        ctx.beginPath();
        ctx.moveTo(x + 130, groundY - 140);
        ctx.lineTo(x + 160, groundY - 95);
        ctx.lineTo(x + 100, groundY - 95);
        ctx.closePath();
        ctx.fill();
      }
    } else if (biome === 'city') {
      // Stylized Skylines
      for (let x = -100; x < 2000; x += 110) {
        const bH = 140 + ((x * 17) % 180);
        ctx.fillStyle = '#4338CA';
        ctx.fillRect(x, groundY - bH, 85, bH);
        // Windows
        ctx.fillStyle = '#FDE047';
        for (let wy = groundY - bH + 20; wy < groundY - 30; wy += 35) {
          ctx.fillRect(x + 15, wy, 16, 18);
          ctx.fillRect(x + 50, wy, 16, 18);
        }
      }
    }
    ctx.restore();
  }

  private drawGround(biome: BiomeType) {
    const { ctx } = this;
    const groundY = 560;

    ctx.save();
    // Main ground body
    let topColor = '#4ADE80';
    let soilColor = '#713F12';

    if (biome === 'desert') {
      topColor = '#F59E0B';
      soilColor = '#B45309';
    } else if (biome === 'snow') {
      topColor = '#F0FDF4';
      soilColor = '#64748B';
    } else if (biome === 'city') {
      topColor = '#334155';
      soilColor = '#1E293B';
    } else if (biome === 'space') {
      topColor = '#6D28D9';
      soilColor = '#2E1065';
    }

    // Soil
    ctx.fillStyle = soilColor;
    ctx.fillRect(-300, groundY, 2600, 200);

    // Top lush edge with wavy scallops
    ctx.fillStyle = topColor;
    ctx.fillRect(-300, groundY - 10, 2600, 22);

    // Decorative grass tufts or sparkles
    ctx.fillStyle = topColor;
    for (let x = -200; x < 2200; x += 36) {
      ctx.beginPath();
      ctx.arc(x, groundY - 10, 6, 0, Math.PI);
      ctx.fill();
    }

    ctx.restore();
  }

  // --- Slingshot & Aiming Line ---

  private drawSlingshotBack(engine: GamePhysicsEngine) {
    const { ctx } = this;
    const { anchorX, anchorY, dragX, dragY, isDragging } = engine.slingshot;

    ctx.save();
    // Wooden base post
    ctx.fillStyle = '#78350F';
    ctx.strokeStyle = '#451A03';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';

    // Left fork branch
    ctx.beginPath();
    ctx.moveTo(anchorX, anchorY + 80);
    ctx.lineTo(anchorX, anchorY + 30);
    ctx.lineTo(anchorX - 22, anchorY - 20);
    ctx.stroke();

    // Back Elastic Band (rendered behind the bird)
    if (isDragging) {
      ctx.strokeStyle = '#B45309';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(anchorX - 22, anchorY - 20);
      ctx.lineTo(dragX, dragY);
      ctx.stroke();
    }

    ctx.restore();
  }

  private drawSlingshotBird(engine: GamePhysicsEngine) {
    const { ctx } = this;
    const { currentBird, slingshot } = engine;

    if (!currentBird) return;

    ctx.save();
    let birdX = slingshot.anchorX;
    let birdY = slingshot.anchorY;
    let aimAngle = 0;

    if (slingshot.isDragging) {
      birdX = slingshot.dragX;
      birdY = slingshot.dragY;
      const dx = slingshot.anchorX - slingshot.dragX;
      const dy = slingshot.anchorY - slingshot.dragY;
      aimAngle = Math.atan2(dy, dx);
    }

    ctx.translate(birdX, birdY);
    ctx.rotate(aimAngle);

    this.renderBirdGraphic(currentBird, slingshot.isDragging ? 'aiming' : 'idle', 0);

    ctx.restore();
  }

  private drawSlingshotFront(engine: GamePhysicsEngine) {
    const { ctx } = this;
    const { anchorX, anchorY, dragX, dragY, isDragging } = engine.slingshot;

    ctx.save();
    ctx.fillStyle = '#78350F';
    ctx.strokeStyle = '#451A03';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';

    // Right fork branch
    ctx.beginPath();
    ctx.moveTo(anchorX, anchorY + 30);
    ctx.lineTo(anchorX + 22, anchorY - 20);
    ctx.stroke();

    // Front Elastic Band
    if (isDragging) {
      ctx.strokeStyle = '#D97706';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(anchorX + 22, anchorY - 20);
      ctx.lineTo(dragX, dragY);
      ctx.stroke();

      // Leather pouch
      ctx.fillStyle = '#451A03';
      ctx.beginPath();
      ctx.arc(dragX, dragY, 14, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Relaxed resting band
      ctx.strokeStyle = '#D97706';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(anchorX - 22, anchorY - 20);
      ctx.quadraticCurveTo(anchorX, anchorY + 5, anchorX + 22, anchorY - 20);
      ctx.stroke();
    }

    ctx.restore();
  }

  private drawBirdQueue(engine: GamePhysicsEngine) {
    const { ctx } = this;
    const groundY = 560;

    engine.availableBirds.forEach((bird, idx) => {
      const qX = engine.slingshot.anchorX - 60 - idx * 42;
      const qY = groundY - bird.radius;

      ctx.save();
      ctx.translate(qX, qY);
      this.renderBirdGraphic(bird, 'idle', idx * 0.5);
      ctx.restore();
    });
  }

  private drawTrajectory(engine: GamePhysicsEngine) {
    const { ctx } = this;
    const points = engine.calculateTrajectoryPoints(48);

    if (points.length < 2) return;

    ctx.save();
    points.forEach((pt, idx) => {
      const progress = idx / points.length;
      const radius = Math.max(2.2, 5.5 * (1 - progress * 0.5));
      const alpha = Math.max(0.2, 0.95 - progress * 0.75);

      // Trajectory dot
      ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2);
      ctx.fill();

      // Golden core
      if (idx % 2 === 0) {
        ctx.fillStyle = `rgba(251, 191, 36, ${alpha})`;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, radius * 0.65, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    // Crosshair Target Reticle at predicted landing location
    const lastPt = points[points.length - 1];
    ctx.strokeStyle = '#EF4444';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(lastPt.x, lastPt.y, 8, 0, Math.PI * 2);
    ctx.stroke();

    // Crosshair ticks
    ctx.beginPath();
    ctx.moveTo(lastPt.x - 12, lastPt.y);
    ctx.lineTo(lastPt.x - 5, lastPt.y);
    ctx.moveTo(lastPt.x + 5, lastPt.y);
    ctx.lineTo(lastPt.x + 12, lastPt.y);
    ctx.moveTo(lastPt.x, lastPt.y - 12);
    ctx.lineTo(lastPt.x, lastPt.y - 5);
    ctx.moveTo(lastPt.x, lastPt.y + 5);
    ctx.lineTo(lastPt.x, lastPt.y + 12);
    ctx.stroke();

    ctx.restore();
  }

  // --- Obstacles, Moving Platforms, Bottles ---

  private drawMovingPlatforms(engine: GamePhysicsEngine) {
    const { ctx } = this;
    engine.movingPlatformData.forEach((item) => {
      const { body, def } = item;
      const { x, y } = body.position;

      ctx.save();
      ctx.translate(x, y);

      // Support rail lines
      ctx.fillStyle = '#0284C7';
      ctx.strokeStyle = '#0369A1';
      ctx.lineWidth = 3;

      // Platform body
      ctx.fillStyle = '#38BDF8';
      ctx.fillRect(-def.width / 2, -def.height / 2, def.width, def.height);
      ctx.strokeRect(-def.width / 2, -def.height / 2, def.width, def.height);

      // Cute directional arrows
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(0, 0, 4, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    });
  }

  private drawObstacles(engine: GamePhysicsEngine) {
    const { ctx } = this;

    for (const [id, item] of engine.obstacleBodies.entries()) {
      if (item.isBroken) continue;
      const { body, def, health } = item;
      const { x, y } = body.position;
      const angle = body.angle;
      const { width: w, height: h, material } = def;

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);

      if (material === 'wood') {
        // Wood Plank
        ctx.fillStyle = '#D97706';
        ctx.fillRect(-w / 2, -h / 2, w, h);
        ctx.strokeStyle = '#92400E';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(-w / 2, -h / 2, w, h);

        // Wood grains
        ctx.strokeStyle = '#B45309';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(-w / 2 + 4, -h / 2 + h * 0.3);
        ctx.lineTo(w / 2 - 4, -h / 2 + h * 0.3);
        ctx.moveTo(-w / 2 + 4, -h / 2 + h * 0.7);
        ctx.lineTo(w / 2 - 4, -h / 2 + h * 0.7);
        ctx.stroke();

        // Corner rivets
        ctx.fillStyle = '#78350F';
        [-w / 2 + 5, w / 2 - 5].forEach((rx) => {
          [-h / 2 + 5, h / 2 - 5].forEach((ry) => {
            ctx.beginPath();
            ctx.arc(rx, ry, 2, 0, Math.PI * 2);
            ctx.fill();
          });
        });
      } else if (material === 'stone') {
        // Stone Masonry
        ctx.fillStyle = '#9CA3AF';
        ctx.fillRect(-w / 2, -h / 2, w, h);
        ctx.strokeStyle = '#4B5563';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(-w / 2, -h / 2, w, h);

        // Stone texture specks
        ctx.fillStyle = '#6B7280';
        ctx.fillRect(-w / 4, -h / 4, 6, 6);
        ctx.fillRect(w / 4, h / 4, 8, 5);
      } else if (material === 'ice') {
        // Crystalline Ice Block
        ctx.fillStyle = 'rgba(186, 230, 253, 0.75)';
        ctx.fillRect(-w / 2, -h / 2, w, h);
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 2;
        ctx.strokeRect(-w / 2, -h / 2, w, h);

        // Ice specular reflection
        ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.beginPath();
        ctx.moveTo(-w / 2 + 4, -h / 2 + 4);
        ctx.lineTo(-w / 2 + w * 0.5, -h / 2 + 4);
        ctx.lineTo(-w / 2 + 4, -h / 2 + h * 0.5);
        ctx.closePath();
        ctx.fill();
      } else if (material === 'tnt') {
        // TNT Explosive Crate
        ctx.fillStyle = '#EF4444';
        ctx.fillRect(-w / 2, -h / 2, w, h);
        ctx.strokeStyle = '#991B1B';
        ctx.lineWidth = 3;
        ctx.strokeRect(-w / 2, -h / 2, w, h);

        // Danger bands
        ctx.fillStyle = '#FBBF24';
        ctx.fillRect(-w / 2, -h / 6, w, h / 3);

        // Bold "TNT" text
        ctx.fillStyle = '#000000';
        ctx.font = '800 13px Fredoka, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('TNT', 0, 0);
      } else if (material === 'metal') {
        // Reinforced Steel Armor Block
        const grad = ctx.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
        grad.addColorStop(0, def.isStatic ? '#475569' : '#64748B');
        grad.addColorStop(0.5, def.isStatic ? '#334155' : '#94A3B8');
        grad.addColorStop(1, '#1E293B');
        ctx.fillStyle = grad;
        ctx.fillRect(-w / 2, -h / 2, w, h);
        ctx.strokeStyle = def.isStatic ? '#0F172A' : '#334155';
        ctx.lineWidth = 2.5;
        ctx.strokeRect(-w / 2, -h / 2, w, h);

        // Metallic sheen stripe
        ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
        ctx.fillRect(-w / 2 + 3, -h / 2 + 3, Math.max(4, w - 6), Math.min(5, h * 0.25));

        // Corner steel rivets
        ctx.fillStyle = def.isStatic ? '#F59E0B' : '#CBD5E1';
        if (w >= 20 && h >= 14) {
          [-w / 2 + 5, w / 2 - 5].forEach((rx) => {
            [-h / 2 + 5, h / 2 - 5].forEach((ry) => {
              ctx.beginPath();
              ctx.arc(rx, ry, 2, 0, Math.PI * 2);
              ctx.fill();
            });
          });
        }
      } else if (material === 'mushroom') {
        // Bouncy Spring Pad (Mushroom Trampoline)
        ctx.fillStyle = '#DB2777';
        ctx.beginPath();
        ctx.roundRect(-w / 2, -h / 2, w, h, Math.min(12, h / 2));
        ctx.fill();
        ctx.strokeStyle = '#831843';
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // Top glowing bounce cushion
        ctx.fillStyle = '#F472B6';
        ctx.beginPath();
        ctx.roundRect(-w / 2 + 3, -h / 2 + 2, w - 6, h * 0.45, Math.min(8, h / 3));
        ctx.fill();

        // White spots & bounce chevron
        ctx.fillStyle = '#FDF2F8';
        ctx.beginPath();
        ctx.arc(-w * 0.25, 0, 2.5, 0, Math.PI * 2);
        ctx.arc(w * 0.25, 0, 2.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-5, 2);
        ctx.lineTo(0, -3);
        ctx.lineTo(5, 2);
        ctx.stroke();
      }

      // Damage Cracks Overlay
      if (health < 40) {
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.6)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-w * 0.3, -h * 0.2);
        ctx.lineTo(0, 0);
        ctx.lineTo(w * 0.3, h * 0.2);
        ctx.stroke();
      }

      ctx.restore();
    }
  }

  private drawBottles(engine: GamePhysicsEngine) {
    const { ctx } = this;

    for (const [id, item] of engine.bottleBodies.entries()) {
      if (item.isBroken) continue;
      const { body, def, health } = item;
      const { x, y } = body.position;
      const angle = body.angle;

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);

      this.renderGlassBottle(def.type, def.width, def.height, health / def.maxHealth);

      ctx.restore();
    }
  }

  private renderGlassBottle(type: BottleType, w: number, h: number, healthRatio: number) {
    const { ctx } = this;

    const colors: Record<BottleType, { liquid: string; glass: string; glow: string }> = {
      green: { liquid: '#10B981', glass: 'rgba(52, 211, 153, 0.45)', glow: '#6EE7B7' },
      potion: { liquid: '#A855F7', glass: 'rgba(192, 132, 252, 0.45)', glow: '#E9D5FF' },
      explosive: { liquid: '#EF4444', glass: 'rgba(248, 113, 113, 0.45)', glow: '#FDE047' },
      ice: { liquid: '#0284C7', glass: 'rgba(56, 189, 248, 0.45)', glow: '#BAE6FD' },
      golden: { liquid: '#F59E0B', glass: 'rgba(251, 191, 36, 0.55)', glow: '#FEF08A' }
    };

    const palette = colors[type] || colors.green;
    const neckW = w * 0.45;
    const neckH = h * 0.3;
    const bodyH = h - neckH;

    // 1. Cork top
    ctx.fillStyle = '#92400E';
    ctx.beginPath();
    ctx.roundRect(-neckW * 0.4, -h / 2 - 6, neckW * 0.8, 7, [2, 2, 0, 0]);
    ctx.fill();

    // 2. Translucent Glass Outline
    ctx.save();
    ctx.beginPath();
    // Top lip
    ctx.moveTo(-neckW / 2, -h / 2);
    ctx.lineTo(neckW / 2, -h / 2);
    // Neck
    ctx.lineTo(neckW / 2, -h / 2 + neckH);
    // Shoulder curve to body
    ctx.quadraticCurveTo(w / 2, -h / 2 + neckH + 4, w / 2, -h / 2 + neckH + 12);
    // Main bottle body
    ctx.lineTo(w / 2, h / 2 - 4);
    // Rounded base
    ctx.quadraticCurveTo(w / 2, h / 2, w / 2 - 4, h / 2);
    ctx.lineTo(-w / 2 + 4, h / 2);
    ctx.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - 4);
    // Left side back up
    ctx.lineTo(-w / 2, -h / 2 + neckH + 12);
    ctx.quadraticCurveTo(-w / 2, -h / 2 + neckH + 4, -neckW / 2, -h / 2 + neckH);
    ctx.closePath();

    // Fill glass backdrop
    ctx.fillStyle = palette.glass;
    ctx.fill();

    // 3. Liquid inside bottle
    const fillY = -h / 2 + neckH + 8;
    const fillH = h / 2 - fillY - 3;
    ctx.fillStyle = palette.liquid;
    ctx.beginPath();
    ctx.roundRect(-w / 2 + 3, fillY, w - 6, fillH, [4, 4, 3, 3]);
    ctx.fill();

    // Sparkling bubbles inside liquid
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(-w * 0.2, fillY + fillH * 0.5, 2, 0, Math.PI * 2);
    ctx.arc(w * 0.2, fillY + fillH * 0.7, 1.5, 0, Math.PI * 2);
    ctx.fill();

    // 4. Glass Border & Specular Highlights
    ctx.strokeStyle = palette.glow;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    // Glass White Curved Glare
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-w / 2 + 4, fillY + 4);
    ctx.lineTo(-w / 2 + 4, fillY + fillH - 6);
    ctx.stroke();

    // 5. Special Bottle Badge Icon
    if (type === 'potion') {
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '10px Fredoka, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('✨', 0, fillY + fillH * 0.5);
    } else if (type === 'explosive') {
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '11px Fredoka, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('💣', 0, fillY + fillH * 0.5);
    } else if (type === 'golden') {
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '12px Fredoka, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('⭐', 0, fillY + fillH * 0.5);
    }

    // 6. Crack lines on damaged bottle
    if (healthRatio < 0.7) {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-w * 0.3, fillY + 6);
      ctx.lineTo(w * 0.1, fillY + 16);
      ctx.lineTo(-w * 0.1, fillY + 28);
      ctx.stroke();
    }

    ctx.restore();
  }

  // --- Active Birds Rendering ---

  private drawActiveBirds(engine: GamePhysicsEngine) {
    const { ctx } = this;

    engine.activeBirdBodies.forEach((birdItem) => {
      const { body, data, trail } = birdItem;
      const { x, y } = body.position;
      const angle = body.angle;

      ctx.save();

      // Motion Trail
      if (trail.length > 1) {
        ctx.strokeStyle = `${data.color}88`;
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(trail[0].x, trail[0].y);
        for (let i = 1; i < trail.length; i++) {
          ctx.lineTo(trail[i].x, trail[i].y);
        }
        ctx.stroke();

        // White inner streak
        ctx.strokeStyle = '#FFFFFF88';
        ctx.lineWidth = 2.5;
        ctx.stroke();
      }

      ctx.translate(x, y);
      ctx.rotate(angle);

      const state = body.speed > 2.0 ? 'flying' : 'idle';
      this.renderBirdGraphic(data, state, 0);

      ctx.restore();
    });
  }

  // --- Cute Cartoon Bird Character Vector Renderer ---

  public renderBirdGraphic(bird: BirdData, state: 'idle' | 'aiming' | 'flying', animPhase: number = 0) {
    const { ctx } = this;
    const r = bird.radius;

    ctx.save();

    // 1. Bird Tail Feathers
    ctx.fillStyle = '#1E293B';
    ctx.beginPath();
    ctx.moveTo(-r * 0.8, -r * 0.2);
    ctx.lineTo(-r * 1.3, -r * 0.4);
    ctx.lineTo(-r * 1.1, 0);
    ctx.lineTo(-r * 1.4, r * 0.3);
    ctx.lineTo(-r * 0.8, r * 0.2);
    ctx.closePath();
    ctx.fill();

    // 2. Round Bird Body
    ctx.fillStyle = bird.color;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // 3. Belly Accent Patch
    ctx.fillStyle = bird.accentColor;
    ctx.beginPath();
    ctx.ellipse(r * 0.2, r * 0.35, r * 0.55, r * 0.45, -0.2, 0, Math.PI * 2);
    ctx.fill();

    // 4. Crest Feathers
    if (bird.type === 'pip') {
      // Red twin feather tuft
      ctx.fillStyle = bird.color;
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-r * 0.1, -r);
      ctx.quadraticCurveTo(-r * 0.3, -r * 1.4, -r * 0.6, -r * 1.3);
      ctx.quadraticCurveTo(-r * 0.3, -r * 1.0, 0, -r);
      ctx.fill();
      ctx.stroke();
    } else if (bird.type === 'dash') {
      // Yellow lightning comet spike
      ctx.fillStyle = '#F59E0B';
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-r * 0.3, -r * 0.8);
      ctx.lineTo(-r * 0.9, -r * 1.5);
      ctx.lineTo(-r * 0.4, -r * 1.1);
      ctx.lineTo(-r * 0.7, -r * 1.7);
      ctx.lineTo(r * 0.1, -r * 0.8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (bird.type === 'trio') {
      // Triple cute crest dots
      ctx.fillStyle = '#06B6D4';
      ctx.beginPath();
      ctx.arc(-r * 0.2, -r * 1.1, 4, 0, Math.PI * 2);
      ctx.arc(0, -r * 1.25, 4.5, 0, Math.PI * 2);
      ctx.arc(r * 0.2, -r * 1.1, 4, 0, Math.PI * 2);
      ctx.fill();
    } else if (bird.type === 'kaboom') {
      // Glowing Fuse & Wick
      ctx.strokeStyle = '#451A03';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, -r);
      ctx.quadraticCurveTo(-r * 0.4, -r * 1.3, -r * 0.2, -r * 1.5);
      ctx.stroke();
      // Sparking fuse tip
      ctx.fillStyle = '#FBBF24';
      ctx.beginPath();
      ctx.arc(-r * 0.2, -r * 1.5, 4, 0, Math.PI * 2);
      ctx.fill();
    }

    // 5. Big Expressive Cartoon Eyes
    const eyeOffsetX = r * 0.25;
    const eyeOffsetY = -r * 0.2;
    const eyeR = r * 0.32;

    // White Sclera
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(eyeOffsetX, eyeOffsetY, eyeR, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Black Pupil
    let pupilX = eyeOffsetX + eyeR * 0.35;
    let pupilY = eyeOffsetY;

    if (state === 'aiming') {
      pupilX = eyeOffsetX + eyeR * 0.5;
      pupilY = eyeOffsetY - eyeR * 0.2;
    }

    ctx.fillStyle = '#0F172A';
    ctx.beginPath();
    ctx.arc(pupilX, pupilY, eyeR * 0.45, 0, Math.PI * 2);
    ctx.fill();

    // White Eye Catchlight (Anime shine)
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(pupilX - 1.5, pupilY - 1.5, 2, 0, Math.PI * 2);
    ctx.fill();

    // Eyebrows (Determined / Angry expression)
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(eyeOffsetX - eyeR * 0.8, eyeOffsetY - eyeR * 0.9);
    ctx.lineTo(eyeOffsetX + eyeR * 0.9, eyeOffsetY - eyeR * 0.5);
    ctx.stroke();

    // 6. Cartoon Orange Beak
    ctx.fillStyle = '#F59E0B';
    ctx.strokeStyle = '#B45309';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(r * 0.5, -r * 0.05);
    ctx.lineTo(r * 1.25, r * 0.15);
    ctx.lineTo(r * 0.45, r * 0.4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Cheek Rosy Blush
    ctx.fillStyle = 'rgba(244, 63, 94, 0.4)';
    ctx.beginPath();
    ctx.arc(eyeOffsetX - eyeR * 0.3, eyeOffsetY + eyeR * 1.2, 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  // --- Particles & Score Popups ---

  private drawParticles(engine: GamePhysicsEngine) {
    const { ctx } = this;

    // Draw Glass Fragments
    engine.glassFragments.forEach((f) => {
      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.rotate(f.angle);
      ctx.globalAlpha = f.alpha;
      ctx.fillStyle = f.color;
      ctx.beginPath();
      ctx.moveTo(-f.size, -f.size * 0.5);
      ctx.lineTo(f.size, -f.size * 0.2);
      ctx.lineTo(f.size * 0.3, f.size);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    });

    // Draw Sparkles & Smoke Particles
    engine.particles.forEach((p) => {
      ctx.save();
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;

      if (p.shape === 'smoke') {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.shape === 'spark') {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.7, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });
  }

  private drawScorePopups(engine: GamePhysicsEngine) {
    const { ctx } = this;

    engine.scorePopups.forEach((s) => {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.scale(s.scale, s.scale);
      ctx.globalAlpha = s.alpha;

      ctx.font = '800 20px Fredoka, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      // Dark Comic Stroke
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 4;
      ctx.strokeText(s.text, 0, 0);

      // Vibrant Fill
      ctx.fillStyle = s.color;
      ctx.fillText(s.text, 0, 0);

      ctx.restore();
    });
  }

  private drawAbilityPrompt(engine: GamePhysicsEngine) {
    if (engine.activeBirdBodies.length === 0) return;
    const active = engine.activeBirdBodies[0];
    if (active.data.abilityUsed || active.body.speed < 1.5) return;
    if (active.data.type === 'pip') return; // Pip doesn't have tap ability

    const { ctx } = this;
    const { x, y } = active.body.position;

    ctx.save();
    ctx.translate(x, y - 45);

    // Floating cartoon prompt badge
    ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
    ctx.beginPath();
    ctx.roundRect(-70, -14, 140, 28, 14);
    ctx.fill();

    ctx.strokeStyle = active.data.color;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 12px Outfit, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`⚡ TAP: ${active.data.abilityName}`, 0, 0);

    ctx.restore();
  }
}
