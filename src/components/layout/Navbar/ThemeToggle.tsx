"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { Moon, Sun } from "lucide-react";

const THUMB_TRAVEL = 30; // px inside w-[66px] track (p-1 = 4px each side, thumb = 28px)

type ViewTransitionDoc = Document & {
  startViewTransition?: (callback: () => void) => {
    ready: Promise<void>;
    finished: Promise<void>;
  };
};

function subscribeTheme(onStoreChange: () => void) {
  const observer = new MutationObserver(onStoreChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerThemeSnapshot() {
  return false;
}

export default function ThemeToggle() {
  const isDark = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
  const shouldReduceMotion = useReducedMotion();
  const thumbX = useMotionValue(0);

  const trackRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef(0);
  const dragStartThumb = useRef(0);
  const dragging = useRef(false);
  const moved = useRef(false);
  const transitioning = useRef(false);

  useEffect(() => {
    thumbX.set(isDark ? THUMB_TRAVEL : 0);
  }, [isDark, thumbX]);

  function applyDomTheme(nextDark: boolean) {
    const root = document.documentElement;
    root.classList.add("theme-switching");
    flushSync(() => {
      root.classList.toggle("dark", nextDark);
    });
    // Ensure all styles settle cleanly in the snapshot
    void root.offsetHeight;
    try {
      localStorage.setItem("techmart-theme", nextDark ? "dark" : "light");
    } catch {
      // Ignore storage restrictions
    }
  }

  function animateThumb(nextDark: boolean) {
    const targetX = nextDark ? THUMB_TRAVEL : 0;
    if (shouldReduceMotion) {
      thumbX.set(targetX);
    } else {
      animate(thumbX, targetX, {
        type: "spring",
        stiffness: 650,
        damping: 36,
        mass: 0.6,
      });
    }
  }

  function commitTheme(nextDark: boolean) {
    if (transitioning.current) {
      animateThumb(isDark);
      return;
    }

    animateThumb(nextDark);
    if (nextDark === isDark) return;

    const doc = document as ViewTransitionDoc;
    const rect = trackRef.current?.getBoundingClientRect();

    // Instant fallback if View Transitions API is unavailable or reduced motion is preferred
    if (!doc.startViewTransition || shouldReduceMotion || !rect) {
      applyDomTheme(nextDark);
      requestAnimationFrame(() => {
        document.documentElement.classList.remove("theme-switching");
      });
      return;
    }

    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    transitioning.current = true;

    const transition = doc.startViewTransition(() => {
      applyDomTheme(nextDark);
    });

    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 380,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      })
      .catch(() => {
        // Silently ignore if aborted by another navigation
      });

    transition.finished.finally(() => {
      document.documentElement.classList.remove("theme-switching");
      transitioning.current = false;
    });
  }

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragging.current = true;
    moved.current = false;
    dragStartX.current = e.clientX;
    dragStartThumb.current = thumbX.get();
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (!dragging.current) return;
    const delta = e.clientX - dragStartX.current;
    if (Math.abs(delta) > 4) moved.current = true;
    const clamped = Math.max(
      0,
      Math.min(THUMB_TRAVEL, dragStartThumb.current + delta),
    );
    thumbX.set(clamped);
  }

  function handlePointerUp(e: React.PointerEvent<HTMLDivElement>) {
    if (!dragging.current) return;
    dragging.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if already released
    }

    if (!moved.current) {
      commitTheme(!isDark);
      return;
    }

    const shouldBeDark = thumbX.get() > THUMB_TRAVEL / 2;
    commitTheme(shouldBeDark);
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      commitTheme(!isDark);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      commitTheme(true);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      commitTheme(false);
    }
  }

  return (
    <div
      ref={trackRef}
      role="switch"
      tabIndex={0}
      aria-checked={isDark}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={
        isDark ? "Slide or click for light mode" : "Slide or click for dark mode"
      }
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
      className={`relative flex h-9 w-[66px] shrink-0 cursor-pointer touch-none items-center rounded-full border p-1 select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#577941] ${
        isDark
          ? "border-[#324a3c] bg-[#192420]"
          : "border-[#cfd8c6] bg-[#edf2e5]"
      }`}
    >
      {/* Guide icons */}
      <span
        aria-hidden="true"
        className="pointer-events-none flex w-full items-center justify-between px-1.5"
      >
        <Sun className={`size-3.5 ${isDark ? "text-[#718477]" : "opacity-0"}`} />
        <Moon
          className={`size-3.5 ${isDark ? "opacity-0" : "text-[#7b8972]"}`}
        />
      </span>

      {/* Sliding thumb (zero React re-renders during drag via MotionValue) */}
      <motion.span
        aria-hidden="true"
        style={{ x: thumbX }}
        className={`pointer-events-none absolute top-1 left-1 flex size-7 items-center justify-center rounded-full shadow-sm ${
          isDark ? "bg-[#d0ed98] text-[#14201b]" : "bg-[#1d2c26] text-[#d0ed98]"
        }`}
      >
        {isDark ? (
          <Moon className="size-3.5 fill-current" />
        ) : (
          <Sun className="size-3.5" strokeWidth={2.2} />
        )}
      </motion.span>
    </div>
  );
}
