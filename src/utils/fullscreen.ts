export function isMobileDevice(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(pointer: coarse)').matches ||
    /android|iphone|ipad|ipod|mobile/i.test(navigator.userAgent)
  );
}

export function isPortraitViewport(): boolean {
  if (typeof window === 'undefined') return false;
  return window.innerHeight > window.innerWidth;
}

export function isFullscreenActive(): boolean {
  const doc = document as Document & {
    webkitFullscreenElement?: Element | null;
    mozFullScreenElement?: Element | null;
    msFullscreenElement?: Element | null;
  };
  return Boolean(
    document.fullscreenElement ||
      doc.webkitFullscreenElement ||
      doc.mozFullScreenElement ||
      doc.msFullscreenElement
  );
}

export async function tryOrientationLockOnly(): Promise<boolean> {
  try {
    const orientation = screen.orientation as ScreenOrientation & {
      lock?: (orientation: string) => Promise<void>;
    };
    if (orientation && typeof orientation.lock === 'function') {
      try {
        await orientation.lock('landscape');
        return true;
      } catch {
        try {
          await orientation.lock('landscape-primary');
          return true;
        } catch {
          return false;
        }
      }
    }

    const legacyScreen = screen as Screen & {
      lockOrientation?: (o: string | string[]) => boolean;
      mozLockOrientation?: (o: string | string[]) => boolean;
      msLockOrientation?: (o: string | string[]) => boolean;
    };
    const lockFn =
      legacyScreen.lockOrientation ||
      legacyScreen.mozLockOrientation ||
      legacyScreen.msLockOrientation;
    if (typeof lockFn === 'function') {
      return Boolean(lockFn.call(legacyScreen, ['landscape-primary', 'landscape-secondary']));
    }
    return false;
  } catch {
    return false;
  }
}

export async function enterLandscapeFullscreenDetailed(): Promise<{
  fullscreen: boolean;
  orientationLocked: boolean;
}> {
  let fullscreen = isFullscreenActive();

  try {
    const docEl = document.documentElement as HTMLElement & {
      webkitRequestFullscreen?: () => Promise<void> | void;
      mozRequestFullScreen?: () => Promise<void> | void;
      msRequestFullscreen?: () => Promise<void> | void;
    };

    if (!fullscreen) {
      if (docEl.requestFullscreen) {
        await docEl.requestFullscreen({ navigationUI: 'hide' }).catch(async () => {
          await docEl.requestFullscreen();
        });
      } else if (docEl.webkitRequestFullscreen) {
        await docEl.webkitRequestFullscreen();
      } else if (docEl.mozRequestFullScreen) {
        await docEl.mozRequestFullScreen();
      } else if (docEl.msRequestFullscreen) {
        await docEl.msRequestFullscreen();
      }
      fullscreen = isFullscreenActive();
    }
  } catch {
    fullscreen = isFullscreenActive();
  }

  const orientationLocked = await tryOrientationLockOnly();
  return { fullscreen, orientationLocked };
}

export async function enterLandscapeFullscreen(): Promise<boolean> {
  const { fullscreen, orientationLocked } = await enterLandscapeFullscreenDetailed();
  return fullscreen || orientationLocked;
}

export async function exitFullscreen(): Promise<void> {
  try {
    const doc = document as Document & {
      webkitExitFullscreen?: () => Promise<void> | void;
      mozCancelFullScreen?: () => Promise<void> | void;
      msExitFullscreen?: () => Promise<void> | void;
    };
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else if (doc.webkitExitFullscreen) {
      await doc.webkitExitFullscreen();
    } else if (doc.mozCancelFullScreen) {
      await doc.mozCancelFullScreen();
    } else if (doc.msExitFullscreen) {
      await doc.msExitFullscreen();
    }
    if (screen.orientation && typeof screen.orientation.unlock === 'function') {
      screen.orientation.unlock();
    }
  } catch {
    // Ignore errors
  }
}

export async function toggleLandscapeFullscreen(): Promise<boolean> {
  if (isFullscreenActive()) {
    await exitFullscreen();
    return false;
  }
  return enterLandscapeFullscreen();
}
