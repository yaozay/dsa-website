import { useCallback, useEffect, useState, type RefObject } from "react";

type DocFS = Document & {
  webkitExitFullscreen?: () => Promise<void> | void;
  msExitFullscreen?: () => Promise<void> | void;
  mozCancelFullScreen?: () => Promise<void> | void;
  webkitFullscreenElement?: Element | null;
  msFullscreenElement?: Element | null;
  mozFullScreenElement?: Element | null;
};

type ElemFS = HTMLElement & {
  webkitRequestFullscreen?: () => Promise<void> | void;
  msRequestFullscreen?: () => Promise<void> | void;
  mozRequestFullScreen?: () => Promise<void> | void;
};

export default function useFullScreen(
  elementRef?: RefObject<ElemFS>
) {
  const [isFullScreen, setIsFullScreen] = useState(false);

  // keep state in sync with real fullscreen (Esc, OS gesture, etc.)
  useEffect(() => {
    if (typeof document === "undefined") return;
    const doc = document as DocFS;

    const update = () => {
      const active =
        !!doc.fullscreenElement ||
        !!doc.webkitFullscreenElement ||
        !!doc.msFullscreenElement ||
        !!doc.mozFullScreenElement;
      setIsFullScreen(active);
    };

    document.addEventListener("fullscreenchange", update);
    document.addEventListener("webkitfullscreenchange", update as any);
    document.addEventListener("msfullscreenchange", update as any);
    document.addEventListener("mozfullscreenchange", update as any);

    update();
    return () => {
      document.removeEventListener("fullscreenchange", update);
      document.removeEventListener("webkitfullscreenchange", update as any);
      document.removeEventListener("msfullscreenchange", update as any);
      document.removeEventListener("mozfullscreenchange", update as any);
    };
  }, []);

  const target = () =>
    typeof document === "undefined"
      ? null
      : elementRef?.current ?? (document.documentElement as ElemFS);

  const enterFullScreen = useCallback(async () => {
    const el = target();
    if (!el) return;
    if (el.requestFullscreen) await el.requestFullscreen();
    else if ((el as any).webkitRequestFullscreen) await (el as any).webkitRequestFullscreen();
    else if ((el as any).msRequestFullscreen) await (el as any).msRequestFullscreen();
    else if ((el as any).mozRequestFullScreen) await (el as any).mozRequestFullScreen();
  }, [elementRef]);

  const exitFullScreen = useCallback(async () => {
    if (typeof document === "undefined") return;
    const doc = document as DocFS;
    if (doc.exitFullscreen) await doc.exitFullscreen();
    else if (doc.webkitExitFullscreen) await doc.webkitExitFullscreen();
    else if (doc.msExitFullscreen) await doc.msExitFullscreen();
    else if (doc.mozCancelFullScreen) await doc.mozCancelFullScreen();
  }, []);

  const toggleFullScreen = useCallback(async () => {
    return isFullScreen ? exitFullScreen() : enterFullScreen();
  }, [isFullScreen, enterFullScreen, exitFullScreen]);

  return { isFullScreen, enterFullScreen, exitFullScreen, toggleFullScreen };
}
