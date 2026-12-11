import React, { useEffect, useRef, useState, useCallback } from 'react';
import { GamePhysicsEngine } from './game/physicsEngine';
import { GameRenderer } from './game/renderer';
import { generateLevel } from './game/levelGenerator';
import { GameScreen, GameSettings, LevelConfig, LevelProgress } from './types';
import { soundManager } from './audio/soundManager';
import { MainMenu } from './components/MainMenu';
import { GameHUD } from './components/GameHUD';
import { LevelWinModal } from './components/LevelWinModal';
import { LevelFailModal } from './components/LevelFailModal';
import { LevelSelectModal } from './components/LevelSelectModal';
import { SettingsModal } from './components/SettingsModal';
import { PauseModal } from './components/PauseModal';
import { HowToPlayModal } from './components/HowToPlayModal';
import { OfflineIndicator } from './components/OfflineIndicator';
import { AdBanner } from './components/AdBanner';
import { GhostJumpscare, preloadHorrorGhostAssets } from './components/GhostJumpscare';
import { InterstitialAdModal } from './components/InterstitialAdModal';
import { FailMemeOverlay } from './components/FailMemeOverlay';
import {
  enterLandscapeFullscreen,
  enterLandscapeFullscreenDetailed,
  isFullscreenActive,
  isMobileDevice,
  isPortraitViewport,
  tryOrientationLockOnly
} from './utils/fullscreen';

const STORAGE_KEY_PROGRESS = 'bird_shooter_progress_v1';
const STORAGE_KEY_SETTINGS = 'bird_shooter_settings_v1';

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<GamePhysicsEngine | null>(null);
  const rendererRef = useRef<GameRenderer | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());

  // Screen State
  const [screen, setScreen] = useState<GameScreen>('menu');
  const [showHowTo, setShowHowTo] = useState<boolean>(false);
  const [isMobilePortrait, setIsMobilePortrait] = useState<boolean>(
    () => isMobileDevice() && isPortraitViewport()
  );
  const [triedAutoLandscape, setTriedAutoLandscape] = useState<boolean>(false);
  const [rotateHintDismissed, setRotateHintDismissed] = useState<boolean>(false);
  const userExitedFullscreenRef = useRef<boolean>(false);
  const [ghostOrigin, setGhostOrigin] = useState<{ dx: number; dy: number }>({ dx: -240, dy: 140 });
  const ghostNextScreenRef = useRef<'level_win' | 'level_fail'>('level_win');
  const levelFailCountsRef = useRef<Record<number, number>>({});
  const pendingFailMemeRef = useRef<boolean>(false);
  const [showFailMeme, setShowFailMeme] = useState<boolean>(false);
  const playsSinceAdRef = useRef<number>(0);
  const [showInterstitialAd, setShowInterstitialAd] = useState<boolean>(false);
  const pendingAfterAdActionRef = useRef<(() => void) | null>(null);

  // Level & Progress State
  const [currentLevelNum, setCurrentLevelNum] = useState<number>(1);
  const [currentLevelConfig, setCurrentLevelConfig] = useState<LevelConfig | null>(null);
  const [highestUnlockedLevel, setHighestUnlockedLevel] = useState<number>(1);
  const [progressList, setProgressList] = useState<LevelProgress[]>([]);
  const [totalScore, setTotalScore] = useState<number>(0);
  const [levelScore, setLevelScore] = useState<number>(0);
  const [highScore, setHighScore] = useState<number>(0);

  // In-Game Live Stats (synced with physics engine)
  const [bottlesBroken, setBottlesBroken] = useState<number>(0);
  const [totalBottles, setTotalBottles] = useState<number>(0);
  const [birdsUsed, setBirdsUsed] = useState<number>(0);
  const [winStars, setWinStars] = useState<number>(1);
  const [isNewHighScore, setIsNewHighScore] = useState<boolean>(false);

  // Settings State
  const [settings, setSettings] = useState<GameSettings>({
    soundEnabled: true,
    musicEnabled: true,
    soundVolume: 0.8,
    musicVolume: 0.4,
    showTrajectory: true,
    vibration: true
  });

  // 1. Load Stored Data
  useEffect(() => {
    try {
      const savedProgress = localStorage.getItem(STORAGE_KEY_PROGRESS);
      if (savedProgress) {
        const parsed = JSON.parse(savedProgress) as {
          highestUnlockedLevel: number;
          progressList: LevelProgress[];
          highScore: number;
        };
        if (parsed.highestUnlockedLevel) setHighestUnlockedLevel(parsed.highestUnlockedLevel);
        if (parsed.progressList) setProgressList(parsed.progressList);
        if (parsed.highScore) setHighScore(parsed.highScore);
      }

      const savedSettings = localStorage.getItem(STORAGE_KEY_SETTINGS);
      if (savedSettings) {
        const parsed = JSON.parse(savedSettings) as GameSettings;
        setSettings(parsed);
        soundManager.updateSettings(parsed);
      }
    } catch {
      // Ignore storage errors
    }

    preloadHorrorGhostAssets();
  }, []);

  // 1b. Auto-Landscape Mode on Link Open & First Interaction (Mobile)
  useEffect(() => {
    if (!isMobileDevice()) return;

    const updateOrientationState = () => {
      const portrait = isPortraitViewport();
      setIsMobilePortrait(portrait);
      if (!portrait) {
        setRotateHintDismissed(false);
        userExitedFullscreenRef.current = false;
      }
    };

    updateOrientationState();
    // Try immediate orientation lock on page open (works in installed PWA / permissive webviews)
    void tryOrientationLockOnly();

    let isLocking = false;
    const handleFirstGesture = (e: Event) => {
      if (!isPortraitViewport() || userExitedFullscreenRef.current || isLocking) return;

      const target = e.target as HTMLElement | null;
      if (target && target.closest('[data-no-auto-landscape="true"]')) {
        if (isFullscreenActive()) {
          userExitedFullscreenRef.current = true;
        }
        return;
      }

      if (isFullscreenActive()) return;

      isLocking = true;
      void enterLandscapeFullscreenDetailed().then(({ orientationLocked }) => {
        isLocking = false;
        setTriedAutoLandscape(true);
        if (!orientationLocked) {
          updateOrientationState();
        }
      });
    };

    window.addEventListener('resize', updateOrientationState);
    window.addEventListener('orientationchange', updateOrientationState);
    window.addEventListener('click', handleFirstGesture, true);

    return () => {
      window.removeEventListener('resize', updateOrientationState);
      window.removeEventListener('orientationchange', updateOrientationState);
      window.removeEventListener('click', handleFirstGesture, true);
    };
  }, []);

  // Refs to avoid stale closures in engine callbacks
  const currentLevelNumRef = useRef<number>(currentLevelNum);
  currentLevelNumRef.current = currentLevelNum;
  const highScoreRef = useRef<number>(highScore);
  highScoreRef.current = highScore;
  const highestUnlockedLevelRef = useRef<number>(highestUnlockedLevel);
  highestUnlockedLevelRef.current = highestUnlockedLevel;
  const progressListRef = useRef<LevelProgress[]>(progressList);
  progressListRef.current = progressList;
  const settingsRef = useRef<GameSettings>(settings);
  settingsRef.current = settings;
  const screenRef = useRef<GameScreen>(screen);
  screenRef.current = screen;
  const lastHudStatsRef = useRef<{ broken: number; total: number; birds: number }>({
    broken: -1,
    total: -1,
    birds: -1
  });

  // Save Progress Helper
  const saveProgress = useCallback((newProgressList: LevelProgress[], newHighest: number, newHighScoreVal: number) => {
    try {
      localStorage.setItem(
        STORAGE_KEY_PROGRESS,
        JSON.stringify({
          highestUnlockedLevel: newHighest,
          progressList: newProgressList,
          highScore: newHighScoreVal
        })
      );
    } catch {
      // Ignore
    }
  }, []);

  // Save Settings Helper
  const saveSettings = useCallback((newSettings: GameSettings) => {
    try {
      localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(newSettings));
    } catch {
      // Ignore
    }
  }, []);

  // Run action, showing 5-second interstitial ad after every 3 plays (win, fail, or restart)
  const runWithInterstitialCheck = useCallback((action: () => void) => {
    if (playsSinceAdRef.current >= 3 && navigator.onLine) {
      playsSinceAdRef.current = 0;
      setShowFailMeme(false);
      soundManager.stopMusic();
      pendingAfterAdActionRef.current = action;
      setShowInterstitialAd(true);
    } else {
      action();
    }
  }, []);

  // 2. Start or Load a Level
  const startLevel = useCallback((levelNum: number) => {
    setCurrentLevelNum(levelNum);
    currentLevelNumRef.current = levelNum;

    const config = generateLevel(levelNum);
    setCurrentLevelConfig(config);
    setLevelScore(0);
    setBottlesBroken(0);
    setTotalBottles(config.bottles.length);
    setBirdsUsed(0);
    setIsNewHighScore(false);

    if (engineRef.current) {
      engineRef.current.loadLevel(config, settingsRef.current);
    }

    setScreen('playing');

    if (isMobileDevice()) {
      userExitedFullscreenRef.current = false;
      void enterLandscapeFullscreen();
    }

    if (settingsRef.current.musicEnabled) {
      soundManager.startMusic();
    }
  }, []);

  // 3. Initialize Game Engine and Renderer ONCE on Mount
  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const engine = new GamePhysicsEngine();
    const renderer = new GameRenderer(canvas);

    engineRef.current = engine;
    rendererRef.current = renderer;

    // Callbacks from physics engine
    engine.onScoreUpdate = (newScore) => {
      setLevelScore(newScore);
    };

    engine.onLevelComplete = (finalScore, earnedStars) => {
      if (screenRef.current !== 'playing') return;

      setWinStars(earnedStars);
      setLevelScore(finalScore);

      const lvlNum = currentLevelNumRef.current;
      const currentHigh = highScoreRef.current;
      const highest = highestUnlockedLevelRef.current;
      const prevProgress = progressListRef.current;

      // Check High Score
      const isNew = finalScore > currentHigh;
      if (isNew) {
        setIsNewHighScore(true);
        setHighScore(finalScore);
      } else {
        setIsNewHighScore(false);
      }

      // Update progress
      const existingIdx = prevProgress.findIndex((p) => p.levelNumber === lvlNum);
      let updated: LevelProgress[];
      if (existingIdx >= 0) {
        updated = [...prevProgress];
        updated[existingIdx] = {
          levelNumber: lvlNum,
          stars: Math.max(updated[existingIdx].stars, earnedStars),
          highScore: Math.max(updated[existingIdx].highScore, finalScore),
          completed: true
        };
      } else {
        updated = [
          ...prevProgress,
          {
            levelNumber: lvlNum,
            stars: earnedStars,
            highScore: finalScore,
            completed: true
          }
        ];
      }

      const nextHighest = Math.max(highest, lvlNum + 1);
      setHighestUnlockedLevel(nextHighest);
      setProgressList(updated);
      saveProgress(updated, nextHighest, Math.max(currentHigh, finalScore));

      // Compute exact screen offset of the bird waiting area so the ghost bursts out from the birds
      let dx = -window.innerWidth * 0.34;
      let dy = window.innerHeight * 0.22;
      if (canvasRef.current && rendererRef.current && engineRef.current) {
        const rect = canvasRef.current.getBoundingClientRect();
        const birdWorldX = engineRef.current.slingshot.anchorX - 50;
        const birdWorldY = 515;
        const screenX =
          rect.left +
          rendererRef.current.offsetX +
          (birdWorldX - engineRef.current.camera.x) * rendererRef.current.viewportScale;
        const screenY =
          rect.top +
          rendererRef.current.offsetY +
          (birdWorldY - engineRef.current.camera.y) * rendererRef.current.viewportScale;

        dx = Math.max(-window.innerWidth * 0.45, Math.min(window.innerWidth * 0.45, screenX - window.innerWidth / 2));
        dy = Math.max(-window.innerHeight * 0.45, Math.min(window.innerHeight * 0.45, screenY - window.innerHeight / 2));
      }
      playsSinceAdRef.current += 1;
      levelFailCountsRef.current[lvlNum] = 0;
      pendingFailMemeRef.current = false;
      ghostNextScreenRef.current = 'level_win';
      setGhostOrigin({ dx, dy });
      setScreen('ghost_scare');
    };

    engine.onLevelFailed = () => {
      if (screenRef.current !== 'playing') return;
      const lvlNum = currentLevelNumRef.current;
      const nextFailCount = (levelFailCountsRef.current[lvlNum] || 0) + 1;
      levelFailCountsRef.current[lvlNum] = nextFailCount;
      pendingFailMemeRef.current = nextFailCount > 0 && nextFailCount % 3 === 0;

      let dx = -window.innerWidth * 0.34;
      let dy = window.innerHeight * 0.22;
      if (canvasRef.current && rendererRef.current && engineRef.current) {
        const rect = canvasRef.current.getBoundingClientRect();
        const birdWorldX = engineRef.current.slingshot.anchorX - 50;
        const birdWorldY = 515;
        const screenX =
          rect.left +
          rendererRef.current.offsetX +
          (birdWorldX - engineRef.current.camera.x) * rendererRef.current.viewportScale;
        const screenY =
          rect.top +
          rendererRef.current.offsetY +
          (birdWorldY - engineRef.current.camera.y) * rendererRef.current.viewportScale;

        dx = Math.max(-window.innerWidth * 0.45, Math.min(window.innerWidth * 0.45, screenX - window.innerWidth / 2));
        dy = Math.max(-window.innerHeight * 0.45, Math.min(window.innerHeight * 0.45, screenY - window.innerHeight / 2));
      }
      playsSinceAdRef.current += 1;
      ghostNextScreenRef.current = 'level_fail';
      setGhostOrigin({ dx, dy });
      setScreen('ghost_scare');
    };

    // Resize Handler with ResizeObserver
    const resizeObserver = new ResizeObserver(() => {
      if (rendererRef.current) {
        rendererRef.current.handleResize();
      }
    });
    resizeObserver.observe(canvas);

    const handleWindowResize = () => {
      if (rendererRef.current) {
        rendererRef.current.handleResize();
      }
    };
    window.addEventListener('resize', handleWindowResize);
    renderer.handleResize();

    // Start Animation Loop
    lastTimeRef.current = performance.now();
    const loop = (time: number) => {
      const deltaSec = Math.min((time - lastTimeRef.current) / 1000, 0.1);
      lastTimeRef.current = time;

      const activeScreen = screenRef.current;
      const shouldRenderCanvas =
        activeScreen === 'playing' ||
        activeScreen === 'paused' ||
        activeScreen === 'level_win' ||
        activeScreen === 'level_fail';

      if (engineRef.current && rendererRef.current && shouldRenderCanvas) {
        if (activeScreen !== 'paused') {
          engineRef.current.update(deltaSec);
        }
        rendererRef.current.render(engineRef.current);

        // Sync live HUD state only when values actually change
        const broken = engineRef.current.bottlesBrokenCount;
        const total = engineRef.current.totalBottlesCount;
        const birds = engineRef.current.birdsUsedCount;
        const prev = lastHudStatsRef.current;
        if (broken !== prev.broken) {
          prev.broken = broken;
          setBottlesBroken(broken);
        }
        if (total !== prev.total) {
          prev.total = total;
          setTotalBottles(total);
        }
        if (birds !== prev.birds) {
          prev.birds = birds;
          setBirdsUsed(birds);
        }
      }

      animationFrameRef.current = requestAnimationFrame(loop);
    };

    animationFrameRef.current = requestAnimationFrame(loop);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', handleWindowResize);
      if (animationFrameRef.current !== null) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [saveProgress]);

  // 4. Touch & Pointer Coordinates Conversion Helper
  const getCanvasWorldCoords = useCallback((e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    const engine = engineRef.current;
    const renderer = rendererRef.current;
    if (!canvas || !engine || !renderer) return { x: 0, y: 0 };

    const rect = canvas.getBoundingClientRect();
    const screenX = e.clientX - rect.left;
    const screenY = e.clientY - rect.top;

    return renderer.screenToWorld(screenX, screenY, engine.camera);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (screen !== 'playing') return;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    const { x, y } = getCanvasWorldCoords(e);
    if (engineRef.current) {
      engineRef.current.handleTouchStart(x, y);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (screen !== 'playing') return;
    const { x, y } = getCanvasWorldCoords(e);
    if (engineRef.current) {
      engineRef.current.handleTouchMove(x, y);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (screen !== 'playing') return;
    try {
      (e.target as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // Ignore
    }
    if (engineRef.current) {
      engineRef.current.handleTouchEnd();
    }
  };

  // Update Settings Handler
  const handleUpdateSettings = (newSettingsPart: Partial<GameSettings>) => {
    const updated = { ...settings, ...newSettingsPart };
    setSettings(updated);
    saveSettings(updated);
    soundManager.updateSettings(updated);
    if (engineRef.current) {
      engineRef.current.settings = updated;
    }
  };

  const handleResetData = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY_PROGRESS);
    } catch {
      // Ignore storage errors
    }
    playsSinceAdRef.current = 0;
    levelFailCountsRef.current = {};
    pendingFailMemeRef.current = false;
    setShowFailMeme(false);
    setHighestUnlockedLevel(1);
    setProgressList([]);
    setHighScore(0);
    setTotalScore(0);
    setLevelScore(0);
    setCurrentLevelNum(1);
    startLevel(1);
  }, [startLevel]);

  const totalStarsCount = progressList.reduce((sum, p) => sum + p.stars, 0);

  return (
    <div className="relative w-screen h-dvh overflow-hidden bg-slate-950 select-none flex flex-col">
      <AdBanner />
      {/* Responsive Full-Viewport Game Stage (GameRenderer scales 16:9 canvas inside) */}
      <div className="relative w-full flex-1 min-h-0 overflow-hidden bg-slate-900 flex items-center justify-center">
        {/* Main Physics & Rendering Canvas */}
        <canvas
          id="game-canvas"
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="w-full h-full cursor-crosshair touch-none block"
        />

        {/* Screen: Main Menu (16:9 HD) */}
        {screen === 'menu' && (
          <MainMenu
            currentLevel={highestUnlockedLevel}
            highScore={highScore}
            totalStars={totalStarsCount}
            progressList={progressList}
            settings={settings}
            onPlay={() => startLevel(highestUnlockedLevel)}
            onResetGame={handleResetData}
            onOpenLevelSelect={() => setScreen('level_select')}
            onOpenSettings={() => setScreen('settings')}
            onOpenHowToPlay={() => setShowHowTo(true)}
            onToggleSound={() => handleUpdateSettings({ soundEnabled: !settings.soundEnabled })}
          />
        )}

        {/* Screen: In-Game HUD Overlay */}
        {screen === 'playing' && (
          <GameHUD
            levelConfig={currentLevelConfig}
            score={levelScore}
            highScore={highScore}
            bottlesBroken={bottlesBroken}
            totalBottles={totalBottles}
            currentBird={engineRef.current?.currentBird || null}
            availableBirds={engineRef.current?.availableBirds || []}
            settings={settings}
              onPause={() => setScreen('paused')}
              onRestart={() => {
                if (engineRef.current && engineRef.current.isLevelActive && engineRef.current.birdsUsedCount > 0) {
                  playsSinceAdRef.current += 1;
                }
                runWithInterstitialCheck(() => startLevel(currentLevelNum));
              }}
              onHome={() => {
                if (engineRef.current && engineRef.current.isLevelActive && engineRef.current.birdsUsedCount > 0) {
                  playsSinceAdRef.current += 1;
                }
                soundManager.stopMusic();
                runWithInterstitialCheck(() => setScreen('menu'));
              }}
            onToggleTrajectory={() => handleUpdateSettings({ showTrajectory: !settings.showTrajectory })}
            onToggleSound={() => handleUpdateSettings({ soundEnabled: !settings.soundEnabled })}
            onResetCamera={() => {
              if (engineRef.current) {
                engineRef.current.camera.targetX = 0;
                engineRef.current.camera.targetY = 0;
                engineRef.current.camera.targetZoom = 1.0;
              }
            }}
          />
        )}

        {/* Screen: Ghost Jumpscare Surprise (After Level Win or Fail) */}
        {screen === 'ghost_scare' && (
          <GhostJumpscare
            key={`ghost-lvl-${currentLevelNum}`}
            levelNumber={currentLevelNum}
            originDx={ghostOrigin.dx}
            originDy={ghostOrigin.dy}
            vibrationEnabled={settings.vibration}
            onComplete={() => {
              const nextScreen = ghostNextScreenRef.current;
              setScreen(nextScreen);
              if (nextScreen === 'level_fail' && pendingFailMemeRef.current) {
                pendingFailMemeRef.current = false;
                setShowFailMeme(true);
              }
            }}
          />
        )}

        {/* Screen: Level Complete Modal */}
        {screen === 'level_win' && (
          <LevelWinModal
            levelNumber={currentLevelNum}
            score={levelScore}
            stars={winStars}
            bottlesBroken={bottlesBroken}
            birdsUsed={birdsUsed}
            isNewHighScore={isNewHighScore}
            onNextLevel={() => runWithInterstitialCheck(() => startLevel(currentLevelNum + 1))}
            onReplay={() => runWithInterstitialCheck(() => startLevel(currentLevelNum))}
            onLevelSelect={() => runWithInterstitialCheck(() => setScreen('level_select'))}
          />
        )}

        {/* 5-Second Interstitial Ad Break (Every 3 Plays Regardless of Win/Fail) */}
        {showInterstitialAd && (
          <InterstitialAdModal
            onContinue={() => {
              setShowInterstitialAd(false);
              const action = pendingAfterAdActionRef.current;
              pendingAfterAdActionRef.current = null;
              if (action) {
                action();
              }
            }}
          />
        )}

        {/* Screen: Level Failed Modal */}
        {screen === 'level_fail' && (
          <LevelFailModal
            levelNumber={currentLevelNum}
            bottlesRemaining={Math.max(0, totalBottles - bottlesBroken)}
            totalBottles={totalBottles}
            suppressDefeatSound={showFailMeme}
            onRetry={() => runWithInterstitialCheck(() => startLevel(currentLevelNum))}
            onLevelSelect={() => {
              setShowFailMeme(false);
              runWithInterstitialCheck(() => setScreen('level_select'));
            }}
          />
        )}

        {/* Small Floating Meme Video Overlay (Triggers after failing a level 3 times) */}
        {showFailMeme && (screen === 'level_fail' || screen === 'playing') && !showInterstitialAd && (
          <FailMemeOverlay
            soundEnabled={settings.soundEnabled}
            soundVolume={settings.soundVolume}
            onClose={() => setShowFailMeme(false)}
          />
        )}

        {/* Screen: Level Select Modal */}
        {screen === 'level_select' && (
          <LevelSelectModal
            currentLevel={currentLevelNum}
            highestUnlockedLevel={highestUnlockedLevel}
            progressList={progressList}
            onSelectLevel={(lvl) => startLevel(lvl)}
            onClose={() => setScreen('menu')}
          />
        )}

        {/* Screen: Settings Modal */}
        {screen === 'settings' && (
          <SettingsModal
            settings={settings}
            onUpdateSettings={handleUpdateSettings}
            onResetData={handleResetData}
            onClose={() => setScreen('menu')}
          />
        )}

        {/* Screen: Pause Modal */}
        {screen === 'paused' && (
          <PauseModal
            levelNumber={currentLevelNum}
            settings={settings}
            onResume={() => setScreen('playing')}
            onRestart={() => {
              if (engineRef.current && engineRef.current.isLevelActive && engineRef.current.birdsUsedCount > 0) {
                playsSinceAdRef.current += 1;
              }
              runWithInterstitialCheck(() => startLevel(currentLevelNum));
            }}
            onLevelSelect={() => {
              if (engineRef.current && engineRef.current.isLevelActive && engineRef.current.birdsUsedCount > 0) {
                playsSinceAdRef.current += 1;
              }
              runWithInterstitialCheck(() => setScreen('level_select'));
            }}
            onHome={() => {
              if (engineRef.current && engineRef.current.isLevelActive && engineRef.current.birdsUsedCount > 0) {
                playsSinceAdRef.current += 1;
              }
              soundManager.stopMusic();
              runWithInterstitialCheck(() => setScreen('menu'));
            }}
            onToggleSound={() => handleUpdateSettings({ soundEnabled: !settings.soundEnabled })}
          />
        )}

        {/* Screen: How To Play Tutorial Modal */}
        {showHowTo && (
          <HowToPlayModal onClose={() => setShowHowTo(false)} />
        )}

        {/* Mobile Auto-Landscape Prompt Banner (shown only on mobile portrait) */}
        {isMobilePortrait && !rotateHintDismissed && (
          <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-sm pointer-events-auto">
            <div className="flex items-center justify-between gap-2 bg-slate-900/95 border-2 border-amber-400/70 text-white px-3.5 py-2 rounded-2xl shadow-2xl">
              <button
                type="button"
                onClick={() => {
                  userExitedFullscreenRef.current = false;
                  void enterLandscapeFullscreenDetailed().then(() => {
                    setTriedAutoLandscape(true);
                  });
                }}
                className="flex items-center gap-2 text-left flex-1 cursor-pointer"
              >
                <span className="text-xl animate-bounce">📱</span>
                <div className="leading-tight">
                  <p className="font-cartoon text-xs font-extrabold text-amber-300">
                    {triedAutoLandscape
                      ? 'ROTATE PHONE SIDEWAYS'
                      : 'TAP FOR LANDSCAPE MODE'}
                  </p>
                  <p className="text-[10px] text-slate-300 font-medium">
                    {triedAutoLandscape
                      ? 'Turn phone horizontally for full widescreen game'
                      : 'Tap anywhere to auto-rotate into fullscreen landscape'}
                  </p>
                </div>
              </button>
              <button
                type="button"
                data-no-auto-landscape="true"
                onClick={(e) => {
                  e.stopPropagation();
                  setRotateHintDismissed(true);
                }}
                aria-label="Dismiss rotate prompt"
                className="px-2 py-1 text-xs font-bold text-slate-400 hover:text-white bg-slate-800 rounded-xl cursor-pointer"
              >
                ✕
              </button>
            </div>
          </div>
        )}
      </div>
      <OfflineIndicator />
    </div>
  );
}
