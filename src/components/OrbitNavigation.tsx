import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, RotateCcw, RotateCw, Volume2, VolumeX, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { NAV_STATIONS } from '../data/navigation';
import { getResponsiveSunSize } from '../data/solarOrbits';
import { NavStation, SectionId } from '../types/portfolio';
import { resolveAssetUrl } from '../utils/assetUrl';
import { acquireBodyScrollLock, getFocusableElements } from '../utils/dialog';
import { orbitAudio } from '../utils/orbitAudio';

interface OrbitNavigationProps {
  activeSection: SectionId | null;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onNavigate: (station: NavStation) => void;
}

type InternalTriggerKind = 'sun' | 'sun-label' | 'docked';

const STEP_DEG = 360 / NAV_STATIONS.length; // 60 degrees per station

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function normalizeDeltaDeg(delta: number): number {
  let d = delta;
  while (d > 180) d -= 360;
  while (d < -180) d += 360;
  return d;
}

function getAlignedIndex(rotationDeg: number): number {
  const normalized = (((-rotationDeg) % 360) + 360) % 360;
  return Math.round(normalized / STEP_DEG) % NAV_STATIONS.length;
}

function getTargetRotationForIndex(currentRotation: number, targetIndex: number): number {
  const desiredMod = (((-targetIndex * STEP_DEG) % 360) + 360) % 360;
  const currentMod = ((currentRotation % 360) + 360) % 360;
  const delta = normalizeDeltaDeg(desiredMod - currentMod);
  return currentRotation + delta;
}

/**
 * Reusable luminous Sun Sphere rendered with real NASA SDO solar surface texture
 * + layered golden corona and automatic CSS radial gradient fallback.
 */
const SolarCoreVisual: React.FC<{
  size: number;
  sunImgError: boolean;
  onSunImgError: () => void;
  isOpen: boolean;
  isDark: boolean;
}> = ({ size, sunImgError, onSunImgError, isOpen, isDark }) => {
  return (
    <span
      className="relative flex items-center justify-center rounded-full"
      style={{ width: size, height: size }}
    >
      {/* Outer solar atmosphere halo */}
      <span
        aria-hidden="true"
        className="animate-solar-pulse pointer-events-none absolute -inset-8 rounded-full"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(248, 214, 134, 0.4) 0%, rgba(245, 193, 92, 0.18) 44%, rgba(245, 193, 92, 0.04) 68%, transparent 80%)'
            : 'radial-gradient(circle, rgba(245, 193, 92, 0.44) 0%, rgba(201, 151, 75, 0.18) 46%, transparent 78%)',
        }}
      />

      {/* Delicate solid concentric solar corona ring (matches Master Reference Sun Core detail) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[6px] rounded-full border transition-opacity duration-300"
        style={{
          borderColor: isDark ? 'rgba(245, 193, 92, 0.48)' : 'rgba(201, 151, 75, 0.45)',
          opacity: isOpen ? 0.85 : 0.65,
        }}
      />

      {/* Precision thin dashed coronal ring */}
      <span
        aria-hidden="true"
        className={`animate-orbit-spin pointer-events-none absolute -inset-3.5 rounded-full border border-dashed transition-opacity duration-300 ${
          isOpen ? 'border-[var(--solar-line)] opacity-75' : 'border-[var(--solar-line)] opacity-45'
        }`}
      />

      {/* Luminous photosphere core */}
      <span
        className="relative block h-full w-full overflow-hidden rounded-full transition-shadow duration-300"
        style={{
          background:
            'radial-gradient(circle at 42% 38%, #fffef7 0%, #fff3c6 36%, #f8cb6a 68%, #eb9924 94%, #cc6d0a 100%)',
          boxShadow: isDark
            ? '0 0 42px rgba(248, 216, 138, 0.72), 0 0 92px rgba(245, 193, 92, 0.4), inset 0 0 24px rgba(255, 252, 235, 0.9)'
            : '0 0 36px rgba(242, 186, 78, 0.58), 0 0 82px rgba(201, 151, 75, 0.3), inset 0 0 20px rgba(255, 250, 230, 0.85)',
        }}
      >
        {/* Real NASA SDO AIA 171 solar granulation blended subtly inside the incandescent sphere */}
        {!sunImgError && (
          <img
            src={resolveAssetUrl('/assets/sun.jpg')}
            alt=""
            loading="eager"
            decoding="async"
            onError={onSunImgError}
            className="animate-solar-surface pointer-events-none h-full w-full object-cover opacity-55 mix-blend-multiply"
          />
        )}

        {/* Incandescent central white-gold bloom matching the reference Sun */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{
            background:
              'radial-gradient(circle at 46% 44%, rgba(255, 254, 245, 0.92) 0%, rgba(255, 244, 204, 0.72) 48%, rgba(255, 194, 92, 0.28) 78%, rgba(217, 107, 8, 0.34) 100%)',
          }}
        />
      </span>
    </span>
  );
};

export const OrbitNavigation: React.FC<OrbitNavigationProps> = ({
  activeSection,
  isOpen,
  onOpenChange,
  onNavigate,
}) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const currentStationIndex = useMemo(() => {
    if (!activeSection) return 0;
    return Math.max(0, NAV_STATIONS.findIndex((s) => s.id === activeSection));
  }, [activeSection]);

  const [rotation, setRotation] = useState<number>(-currentStationIndex * STEP_DEG);
  const [isDragging, setIsDragging] = useState(false);
  const [sunImgError, setSunImgError] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => orbitAudio.isEnabled());
  const [viewport, setViewport] = useState(() => ({
    width: typeof window !== 'undefined' ? window.innerWidth : 1280,
    height: typeof window !== 'undefined' ? window.innerHeight : 800,
  }));

  // Focus & trigger refs
  const sunTriggerRef = useRef<HTMLButtonElement | null>(null);
  const sunLabelTriggerRef = useRef<HTMLButtonElement | null>(null);
  const dockedTriggerRef = useRef<HTMLButtonElement | null>(null);
  const primaryOpenButtonRef = useRef<HTMLButtonElement | null>(null);
  const returnFocusRef = useRef<{
    element: HTMLElement | null;
    internalTrigger: InternalTriggerKind | null;
  } | null>(null);
  const wasOpenRef = useRef<boolean>(false);

  // Physics refs (60fps smooth drag, inertia, magnetic 60° snap, on-demand rAF)
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const wheelRef = useRef<HTMLDivElement | null>(null);
  const isOpenRef = useRef<boolean>(isOpen);
  const rafIdRef = useRef<number | null>(null);
  const rotationRef = useRef<number>(-currentStationIndex * STEP_DEG);
  const velocityRef = useRef<number>(0);
  const targetRotationRef = useRef<number | null>(null);
  const isDraggingRef = useRef<boolean>(false);
  const lastPointerAngleRef = useRef<number>(0);
  const pointerStartPosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const dragTravelPxRef = useRef<number>(0);
  const dragTravelDegRef = useRef<number>(0);
  const suppressClickRef = useRef<boolean>(false);
  const pendingNavTimeoutRef = useRef<number | null>(null);

  // Audio synchronization refs (strictly 1 click per 60° station crossing; zero per-frame audio)
  const lastDetentStepRef = useRef<number>(-currentStationIndex);
  const motionOriginRef = useRef<'free' | 'stepped' | 'commit'>('free');
  const pendingSnapSoundRef = useRef<boolean>(false);
  const prevAudioOpenRef = useRef<boolean>(isOpen);
  const suppressCloseSoundRef = useRef<boolean>(false);

  const toggleSound = useCallback(() => {
    const next = !soundEnabled;
    orbitAudio.setEnabled(next);
    setSoundEnabled(next);
    if (next) {
      orbitAudio.unlock();
      orbitAudio.play('tick');
    }
  }, [soundEnabled]);

  // Clean up Web Audio resources on component unmount
  useEffect(() => {
    return () => {
      orbitAudio.dispose();
    };
  }, []);

  // Subtle open / close activation cue (never fires on initial mount; skipped when closed by station selection)
  useEffect(() => {
    if (prevAudioOpenRef.current === isOpen) return;
    prevAudioOpenRef.current = isOpen;
    if (isOpen) {
      suppressCloseSoundRef.current = false;
      orbitAudio.unlock();
      orbitAudio.play('open');
    } else if (suppressCloseSoundRef.current) {
      suppressCloseSoundRef.current = false;
    } else {
      orbitAudio.play('close');
    }
  }, [isOpen]);

  useEffect(() => {
    isOpenRef.current = isOpen;
  }, [isOpen]);

  useEffect(() => {
    const onResize = () => {
      setViewport({ width: window.innerWidth, height: window.innerHeight });
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const stopPhysicsLoop = useCallback(() => {
    if (rafIdRef.current !== null) {
      window.cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
  }, []);

  // On-demand rAF loop: animates inertia and magnetic 60° snap, stops completely at rest
  const startPhysicsLoop = useCallback(() => {
    if (!isOpenRef.current || rafIdRef.current !== null) return;

    const tick = () => {
      if (!isOpenRef.current || isDraggingRef.current) {
        rafIdRef.current = null;
        return;
      }

      let needsNextFrame = false;

      if (targetRotationRef.current !== null) {
        const diff = targetRotationRef.current - rotationRef.current;
        if (Math.abs(diff) < 0.08) {
          rotationRef.current = targetRotationRef.current;
          targetRotationRef.current = null;
        } else {
          rotationRef.current += diff * 0.14;
          needsNextFrame = true;
        }
        setRotation(rotationRef.current);
      } else if (Math.abs(velocityRef.current) > 0.06) {
        rotationRef.current += velocityRef.current;
        velocityRef.current *= 0.91;
        setRotation(rotationRef.current);

        // Emit exactly one mechanical tick only when inertia crosses a 60° station boundary
        const step = Math.round(rotationRef.current / STEP_DEG);
        if (step !== lastDetentStepRef.current) {
          lastDetentStepRef.current = step;
          orbitAudio.play('tick');
        }
        needsNextFrame = true;
      } else {
        // Magnetic snap with light spring resistance to nearest 60-degree detent
        const snapped = Math.round(rotationRef.current / STEP_DEG) * STEP_DEG;
        const diff = snapped - rotationRef.current;
        if (Math.abs(diff) > 0.08) {
          rotationRef.current += diff * 0.16;
          setRotation(rotationRef.current);
          const step = Math.round(rotationRef.current / STEP_DEG);
          if (step !== lastDetentStepRef.current) {
            lastDetentStepRef.current = step;
            orbitAudio.play('tick');
          }
          // Trigger crisp detent lock right as the ring visually seats into the 60° notch (<= 0.9°)
          if (
            Math.abs(snapped - rotationRef.current) <= 0.9 &&
            motionOriginRef.current === 'free' &&
            pendingSnapSoundRef.current
          ) {
            pendingSnapSoundRef.current = false;
            orbitAudio.play('snap');
          }
          needsNextFrame = true;
        } else {
          if (Math.abs(diff) > 0.001) {
            rotationRef.current = snapped;
            setRotation(snapped);
          }
          lastDetentStepRef.current = Math.round(snapped / STEP_DEG);
          if (motionOriginRef.current === 'free' && pendingSnapSoundRef.current) {
            pendingSnapSoundRef.current = false;
            orbitAudio.play('snap');
          }
        }
      }

      if (needsNextFrame) {
        rafIdRef.current = window.requestAnimationFrame(tick);
      } else {
        rafIdRef.current = null;
      }
    };

    rafIdRef.current = window.requestAnimationFrame(tick);
  }, []);

  // Sync wheel rotation to active page on open; stop rAF & timers on close
  useEffect(() => {
    if (isOpen) {
      const aligned = -currentStationIndex * STEP_DEG;
      rotationRef.current = aligned;
      velocityRef.current = 0;
      targetRotationRef.current = null;
      lastDetentStepRef.current = -currentStationIndex;
      motionOriginRef.current = 'free';
      pendingSnapSoundRef.current = false;
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setRotation(aligned);
    } else {
      stopPhysicsLoop();
    }
    return () => {
      stopPhysicsLoop();
      if (pendingNavTimeoutRef.current) {
        window.clearTimeout(pendingNavTimeoutRef.current);
        pendingNavTimeoutRef.current = null;
      }
    };
  }, [isOpen, currentStationIndex, stopPhysicsLoop]);

  const highlightedIndex = getAlignedIndex(rotation);
  const highlightedStation = NAV_STATIONS[highlightedIndex];

  const stepRotation = useCallback(
    (direction: 1 | -1) => {
      velocityRef.current = 0;
      const base =
        targetRotationRef.current !== null
          ? targetRotationRef.current
          : Math.round(rotationRef.current / STEP_DEG) * STEP_DEG;
      const nextTarget = base + direction * STEP_DEG;

      // Sync detent immediately so smooth glide produces exactly 1 click (never double-fires on arrival)
      motionOriginRef.current = 'stepped';
      pendingSnapSoundRef.current = false;
      lastDetentStepRef.current = Math.round(nextTarget / STEP_DEG);
      orbitAudio.unlock();
      orbitAudio.play('tick');

      if (prefersReducedMotion()) {
        stopPhysicsLoop();
        targetRotationRef.current = null;
        rotationRef.current = nextTarget;
        setRotation(nextTarget);
        return;
      }

      targetRotationRef.current = nextTarget;
      startPhysicsLoop();
    },
    [startPhysicsLoop, stopPhysicsLoop]
  );

  const commitNavigation = useCallback(
    (station: NavStation, index: number) => {
      velocityRef.current = 0;
      const target = getTargetRotationForIndex(rotationRef.current, index);

      motionOriginRef.current = 'commit';
      pendingSnapSoundRef.current = false;
      lastDetentStepRef.current = Math.round(target / STEP_DEG);
      suppressCloseSoundRef.current = true;
      orbitAudio.unlock();
      orbitAudio.play('select');

      if (pendingNavTimeoutRef.current) {
        window.clearTimeout(pendingNavTimeoutRef.current);
        pendingNavTimeoutRef.current = null;
      }

      if (prefersReducedMotion()) {
        stopPhysicsLoop();
        targetRotationRef.current = null;
        rotationRef.current = target;
        setRotation(target);
        onNavigate(station);
        onOpenChange(false);
        return;
      }

      targetRotationRef.current = target;
      startPhysicsLoop();

      pendingNavTimeoutRef.current = window.setTimeout(() => {
        onNavigate(station);
        onOpenChange(false);
        pendingNavTimeoutRef.current = null;
      }, 210);
    },
    [onNavigate, onOpenChange, startPhysicsLoop, stopPhysicsLoop]
  );

  // Global keyboard shortcuts ('O', Esc, Arrows, Enter, 1-6)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if (isTyping) return;

      if (!isOpen) {
        if (document.querySelector('[role="dialog"][aria-modal="true"]')) {
          return;
        }
        if ((e.key === 'o' || e.key === 'O') && !e.metaKey && !e.ctrlKey && !e.altKey) {
          e.preventDefault();
          orbitAudio.unlock();
          onOpenChange(true);
        }
        return;
      }

      if (e.key === 'Escape') {
        e.preventDefault();
        onOpenChange(false);
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        stepRotation(-1);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        stepRotation(1);
      } else if (e.key === 'Enter') {
        const focusedInteractive = target?.closest('button, a, [role="button"]');
        if (!focusedInteractive) {
          e.preventDefault();
          commitNavigation(highlightedStation, highlightedIndex);
        }
      } else if (e.key >= '1' && e.key <= '6') {
        const idx = Number(e.key) - 1;
        if (NAV_STATIONS[idx]) {
          e.preventDefault();
          commitNavigation(NAV_STATIONS[idx], idx);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onOpenChange, stepRotation, commitNavigation, highlightedStation, highlightedIndex]);

  // Reference-counted body scroll lock
  useEffect(() => {
    if (!isOpen) return;
    return acquireBodyScrollLock();
  }, [isOpen]);

  // Focus trap, initial focus (GO TO station CTA so Arrow + Enter works seamlessly), & focus restoration
  useEffect(() => {
    if (isOpen) {
      if (!wasOpenRef.current) {
        const active = document.activeElement as HTMLElement | null;
        const internalAttr = active?.getAttribute('data-orbit-trigger') as InternalTriggerKind | null;
        returnFocusRef.current = {
          element: active,
          internalTrigger: internalAttr,
        };
      }
      wasOpenRef.current = true;

      let focusRaf = window.requestAnimationFrame(() => {
        focusRaf = window.requestAnimationFrame(() => {
          if (primaryOpenButtonRef.current) {
            primaryOpenButtonRef.current.focus({ preventScroll: true });
          } else if (overlayRef.current) {
            const focusable = getFocusableElements(overlayRef.current);
            if (focusable.length > 0) {
              focusable[0].focus({ preventScroll: true });
            }
          }
        });
      });

      const handleFocusTrap = (e: KeyboardEvent) => {
        if (e.key !== 'Tab' || !overlayRef.current) return;
        const focusable = getFocusableElements(overlayRef.current);
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (!active || !overlayRef.current.contains(active)) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
          return;
        }

        if (e.shiftKey) {
          if (active === first) {
            e.preventDefault();
            last.focus();
          }
        } else if (active === last) {
          e.preventDefault();
          first.focus();
        }
      };

      window.addEventListener('keydown', handleFocusTrap);

      return () => {
        window.cancelAnimationFrame(focusRaf);
        window.removeEventListener('keydown', handleFocusTrap);
      };
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      const saved = returnFocusRef.current;
      returnFocusRef.current = null;

      let restoreRaf = window.requestAnimationFrame(() => {
        restoreRaf = window.requestAnimationFrame(() => {
          if (saved?.internalTrigger === 'sun-label' && sunLabelTriggerRef.current?.isConnected) {
            sunLabelTriggerRef.current.focus({ preventScroll: true });
            return;
          }
          if (saved?.internalTrigger === 'sun' && sunTriggerRef.current?.isConnected) {
            sunTriggerRef.current.focus({ preventScroll: true });
            return;
          }
          if (saved?.internalTrigger === 'docked' && dockedTriggerRef.current?.isConnected) {
            dockedTriggerRef.current.focus({ preventScroll: true });
            return;
          }
          if (saved?.element && saved.element !== document.body && saved.element.isConnected) {
            saved.element.focus({ preventScroll: true });
            return;
          }
          const fallbackTrigger = sunTriggerRef.current ?? dockedTriggerRef.current;
          if (fallbackTrigger?.isConnected) {
            fallbackTrigger.focus({ preventScroll: true });
          }
        });
      });

      return () => {
        window.cancelAnimationFrame(restoreRaf);
      };
    }
  }, [isOpen]);

  // Pointer angle relative to center of wheel
  const getPointerAngleDeg = (clientX: number, clientY: number): number => {
    const rect = wheelRef.current?.getBoundingClientRect();
    if (!rect) return 0;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    return (Math.atan2(clientY - cy, clientX - cx) * 180) / Math.PI;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('[data-orbit-hub-action="true"]')) {
      return;
    }

    stopPhysicsLoop();
    isDraggingRef.current = true;
    motionOriginRef.current = 'free';
    targetRotationRef.current = null;
    velocityRef.current = 0;
    dragTravelPxRef.current = 0;
    dragTravelDegRef.current = 0;
    suppressClickRef.current = false;
    pointerStartPosRef.current = { x: e.clientX, y: e.clientY };
    lastPointerAngleRef.current = getPointerAngleDeg(e.clientX, e.clientY);
    orbitAudio.unlock();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;

    const dx = e.clientX - pointerStartPosRef.current.x;
    const dy = e.clientY - pointerStartPosRef.current.y;
    const dist = Math.hypot(dx, dy);
    if (dist > dragTravelPxRef.current) {
      dragTravelPxRef.current = dist;
    }

    if (dragTravelPxRef.current < 6) return;

    if (!isDragging) {
      setIsDragging(true);
    }

    try {
      if (!e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.setPointerCapture(e.pointerId);
      }
    } catch {
      // Fallback if capture unavailable
    }

    const currentAngle = getPointerAngleDeg(e.clientX, e.clientY);
    const delta = normalizeDeltaDeg(currentAngle - lastPointerAngleRef.current);
    lastPointerAngleRef.current = currentAngle;

    dragTravelDegRef.current += Math.abs(delta);
    rotationRef.current += delta;
    velocityRef.current = velocityRef.current * 0.55 + delta * 0.45;
    setRotation(rotationRef.current);

    // Emit single mechanical tick strictly when dragging/swiping crosses a 60° station boundary
    const step = Math.round(rotationRef.current / STEP_DEG);
    if (step !== lastDetentStepRef.current) {
      lastDetentStepRef.current = step;
      orbitAudio.play('tick');
    }

    if (dragTravelPxRef.current > 8 || dragTravelDegRef.current > 3.5) {
      suppressClickRef.current = true;
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);

    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore release errors
    }

    // Arm single snap lock sound only if ring meaningfully displaced from a detent
    const nearestDetent = Math.round(rotationRef.current / STEP_DEG) * STEP_DEG;
    const distFromDetent = Math.abs(nearestDetent - rotationRef.current);
    pendingSnapSoundRef.current =
      dragTravelDegRef.current > 3.5 && (distFromDetent > 2.5 || Math.abs(velocityRef.current) > 0.4);

    velocityRef.current = Math.max(-14, Math.min(14, velocityRef.current));
    startPhysicsLoop();

    window.setTimeout(() => {
      suppressClickRef.current = false;
    }, 60);
  };

  // Native non-passive wheel listener for smooth stepped/momentum rotation
  useEffect(() => {
    if (!isOpen) return;
    const node = overlayRef.current;
    if (!node) return;

    const onNativeWheel = (e: WheelEvent) => {
      e.preventDefault();
      orbitAudio.unlock();
      motionOriginRef.current = 'free';
      pendingSnapSoundRef.current = true;
      targetRotationRef.current = null;
      const primaryDelta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      const impulse = Math.max(-11, Math.min(11, -primaryDelta * 0.085));
      velocityRef.current = velocityRef.current * 0.4 + impulse;
      startPhysicsLoop();
    };

    node.addEventListener('wheel', onNativeWheel, { passive: false });
    return () => node.removeEventListener('wheel', onNativeWheel);
  }, [isOpen, startPhysicsLoop]);

  // Responsive solar wheel & Sun geometry
  const isCompact = viewport.width < 520;
  const isShort = viewport.height < 700;
  const wheelSize = isCompact
    ? Math.min(viewport.width - 28, viewport.height - 230, 328)
    : isShort
      ? 392
      : viewport.width < 768
        ? 410
        : 492;
  const orbitRadius = Math.round(wheelSize * 0.39);
  const isDesktop = viewport.width >= 1024;
  const sunHomeSize = getResponsiveSunSize(viewport.width, viewport.height);
  const sunOpenSize = Math.round(wheelSize * 0.3);

  const displayAngle = (((Math.round(-rotation) % 360) + 360) % 360)
    .toString()
    .padStart(3, '0');

  const isHome = activeSection === 'home';
  const currentStation = activeSection ? NAV_STATIONS[currentStationIndex] : null;

  const ticks = useMemo(() => {
    return Array.from({ length: 72 }, (_, idx) => {
      const deg = idx * 5;
      const isMajor = deg % 60 === 0;
      const isMid = deg % 30 === 0 && !isMajor;
      return { deg, isMajor, isMid };
    });
  }, []);

  return (
    <>
      {/* COLLAPSED CONTROL:
          - On HOME: Luminous Sun anchored dead-center with reference-inspired leader-line callout.
          - On interior / 404 routes: Compact Solar Dial docked cleanly at bottom-center. */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            key={isHome ? 'solar-trigger-home' : 'solar-trigger-docked'}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            style={
              isHome && !isDesktop
                ? {
                    left: 'var(--solar-stage-cx, 50%)',
                    top: 'var(--solar-stage-cy, 66vh)',
                  }
                : undefined
            }
            className={
              isHome
                ? isDesktop
                  ? 'fixed left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2'
                  : 'fixed z-20 -translate-x-1/2 -translate-y-1/2'
                : 'fixed bottom-6 left-1/2 z-40 -translate-x-1/2'
            }
          >
            {isHome ? (
              <div className="relative flex flex-col items-center">
                {/* Delicate vertical solar zenith hairline cue on Desktop (matches Master Reference) */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 left-1/2 hidden h-9 w-px -translate-x-1/2 lg:block"
                  style={{
                    background: isDark
                      ? 'linear-gradient(to top, rgba(245, 193, 92, 0.55), transparent)'
                      : 'linear-gradient(to top, rgba(164, 124, 68, 0.55), transparent)',
                  }}
                />
                {/* Interactive Luminous Central Sun */}
                <motion.button
                  ref={sunTriggerRef}
                  type="button"
                  onClick={() => {
                    orbitAudio.unlock();
                    onOpenChange(true);
                  }}
                  whileHover={{ scale: 1.045 }}
                  whileTap={{ scale: 0.97 }}
                  aria-label="Klik Matahari untuk membuka Navigasi Radial 6 stasiun ORBIT"
                  title="Klik Matahari untuk membuka Orbit"
                  aria-expanded={false}
                  data-orbit-trigger="sun"
                  data-testid="orbit-center-trigger"
                  className="group relative flex cursor-pointer items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--bg-primary)]"
                >
                  <SolarCoreVisual
                    size={sunHomeSize}
                    sunImgError={sunImgError}
                    onSunImgError={() => setSunImgError(true)}
                    isOpen={false}
                    isDark={isDark}
                  />
                </motion.button>

                {/* Reference-Inspired Solar Telemetry Callout Placard (Tablet md..lg + Desktop xl+) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2 left-[84%] hidden items-start md:flex lg:hidden xl:-top-3 xl:left-[88%] xl:flex"
                >
                  <svg viewBox="0 0 46 34" className="mt-2 h-7 w-9 shrink-0 overflow-visible xl:h-8 xl:w-11">
                    <circle cx="4" cy="28" r="2.5" fill="var(--solar-bright)" />
                    <polyline
                      points="4,28 20,10 46,10"
                      fill="none"
                      stroke="var(--border-strong)"
                      strokeWidth="1"
                    />
                  </svg>
                  <div className="cosmic-glass w-40 border border-[var(--border-subtle)] px-2.5 py-2 text-left shadow-[var(--shadow-subtle)] xl:w-48 xl:px-3">
                    <p className="font-mono-tech text-[9.5px] font-medium tracking-[0.18em] text-[var(--solar-gold)] uppercase xl:text-[10px] xl:tracking-[0.2em]">
                      MATAHARI · PUSAT ORBIT
                    </p>
                    <p className="mt-1 text-[10.5px] leading-snug text-[var(--text-secondary)] xl:text-[11px]">
                      Klik Matahari untuk membuka &amp; memutar 6 stasiun.
                    </p>
                  </div>
                </div>

                {/* Tactile label cue beneath Sun (Desktop lg+ preserved; on Mobile/Tablet relocated cleanly outside orbits) */}
                <button
                  ref={sunLabelTriggerRef}
                  type="button"
                  data-orbit-trigger="sun-label"
                  aria-label="Masuk Orbit — Buka Navigasi Radial 6 stasiun"
                  onClick={() => {
                    orbitAudio.unlock();
                    onOpenChange(true);
                  }}
                  className="cosmic-glass font-mono-tech mt-5 hidden cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-[var(--border-subtle)] px-3.5 py-1.5 text-[10px] tracking-[0.22em] text-[var(--text-secondary)] uppercase transition-colors hover:border-[var(--solar-gold)] hover:text-[var(--solar-gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] lg:flex"
                >
                  <span
                    aria-hidden="true"
                    className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--solar-gold)]"
                  />
                  <span>MASUK ORBIT</span>
                  <span className="text-[var(--text-muted)]">· 01—06</span>
                </button>
              </div>
            ) : (
              <motion.button
                ref={dockedTriggerRef}
                type="button"
                onClick={() => {
                  orbitAudio.unlock();
                  onOpenChange(true);
                }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                aria-label="Buka Orbit — Navigasi Radial"
                title="Buka Orbit (O)"
                aria-expanded={false}
                data-orbit-trigger="docked"
                data-testid="orbit-docked-trigger"
                className="cosmic-glass theme-transition group flex cursor-pointer items-center gap-3.5 rounded-full border border-[var(--border-strong)] px-4 py-2.5 shadow-[var(--shadow-subtle)] transition-colors hover:border-[var(--solar-gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
              >
                <span className="relative flex h-7 w-7 items-center justify-center rounded-full border border-[var(--solar-line)]">
                  <span
                    className="h-3.5 w-3.5 rounded-full transition-transform duration-300 group-hover:scale-110"
                    style={{
                      background:
                        'radial-gradient(circle at 40% 40%, #fffef5 0%, #ffe6a3 45%, #ffb84d 100%)',
                      boxShadow: '0 0 12px rgba(255, 184, 77, 0.7)',
                    }}
                  />
                  <span
                    aria-hidden="true"
                    className="animate-orbit-spin absolute inset-[-3px] rounded-full border border-dashed border-[var(--solar-line)]"
                  />
                </span>
                <span className="flex items-center gap-2 text-left">
                  <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[var(--solar-gold)]">
                    {currentStation ? currentStation.index : '404'}
                  </span>
                  <span className="font-display whitespace-nowrap text-xs font-medium tracking-[0.16em] text-[var(--text-primary)] uppercase">
                    {currentStation ? currentStation.label : 'DI LUAR ORBIT'}
                  </span>
                  <span className="font-mono-tech hidden whitespace-nowrap text-[10px] tracking-[0.16em] text-[var(--text-muted)] sm:inline">
                    / NAVIGASI ORBIT
                  </span>
                </span>
              </motion.button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* EXPANDED SOLAR RADIAL NAVIGATION WHEEL (Sun stays fixed at center!) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={overlayRef}
            key="orbit-radial-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Navigasi Radial Orbit"
            data-testid="orbit-radial-dialog"
            className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[var(--bg-overlay)] backdrop-blur-md select-none"
          >
            {/* Backdrop click catcher (excluded from Tab order) */}
            <button
              type="button"
              tabIndex={-1}
              aria-label="Tutup Orbit"
              onClick={() => onOpenChange(false)}
              className="absolute inset-0 h-full w-full cursor-default"
            />

            {/* Top telemetry bar inside radial overlay */}
            <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-5 sm:px-9 sm:py-7">
              <div className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-[var(--solar-gold)]" />
                <span className="font-mono-tech text-[11px] tracking-[0.22em] text-[var(--text-secondary)] uppercase">
                  NAVIGASI ORBIT · {displayAngle}° · {highlightedStation.coordinates}
                </span>
              </div>

              <div className="pointer-events-auto flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleSound}
                  aria-pressed={soundEnabled}
                  aria-label={
                    soundEnabled
                      ? 'Suara Aktif — Nonaktifkan efek suara Navigasi Orbit'
                      : 'Suara Nonaktif — Aktifkan efek suara Navigasi Orbit'
                  }
                  title={
                    soundEnabled
                      ? 'Suara Aktif (klik untuk nonaktifkan)'
                      : 'Suara Nonaktif (klik untuk aktifkan)'
                  }
                  data-testid="orbit-sound-toggle"
                  data-sound-enabled={soundEnabled ? 'true' : 'false'}
                  className={`cosmic-glass theme-transition flex cursor-pointer items-center gap-2 rounded-full border px-3 py-2 text-xs transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] ${
                    soundEnabled
                      ? 'border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[var(--solar-gold)] hover:text-[var(--solar-gold)]'
                      : 'border-[var(--border-subtle)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-secondary)]'
                  }`}
                >
                  {soundEnabled ? (
                    <Volume2 aria-hidden="true" className="h-3.5 w-3.5 text-[var(--solar-gold)]" />
                  ) : (
                    <VolumeX aria-hidden="true" className="h-3.5 w-3.5" />
                  )}
                  <span className="font-mono-tech hidden whitespace-nowrap text-[10px] tracking-[0.16em] uppercase sm:inline">
                    {soundEnabled ? 'SUARA AKTIF' : 'SUARA NONAKTIF'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  aria-label="Tutup Orbit"
                  title="Tutup Orbit (Esc)"
                  data-testid="orbit-close-button"
                  className="cosmic-glass theme-transition flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border-strong)] px-3.5 py-2 text-xs text-[var(--text-primary)] transition-colors hover:border-[var(--solar-gold)] hover:text-[var(--solar-gold)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)]"
                >
                  <span className="font-mono-tech hidden whitespace-nowrap text-[10px] tracking-[0.18em] uppercase sm:inline">
                    TUTUP ORBIT
                  </span>
                  <X aria-hidden="true" className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* CENTRAL SOLAR RADIAL WHEEL STAGE */}
            <motion.div
              initial={{ scale: 0.78, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.84, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              className="relative z-10 flex items-center justify-center"
            >
              {/* Fixed 12-o'clock Active Station Vernier Indicator */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-8 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-1"
              >
                <span className="font-mono-tech text-[10px] tracking-[0.26em] text-[var(--solar-gold)] uppercase">
                  TERPILIH
                </span>
                <span className="h-3.5 w-[1.5px] bg-[var(--solar-gold)]" />
              </div>

              {/* Interactive Draggable Orbital Ring Surface */}
              <div
                ref={wheelRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                data-testid="orbit-wheel-surface"
                style={{
                  width: wheelSize,
                  height: wheelSize,
                  touchAction: 'none',
                }}
                className={`relative flex items-center justify-center rounded-full ${
                  isDragging ? 'cursor-grabbing' : 'cursor-grab'
                }`}
              >
                {/* Rotating Architectural Orbital Dial SVG */}
                <svg
                  viewBox="0 0 500 500"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
                >
                  <circle
                    cx="250"
                    cy="250"
                    r="238"
                    fill="var(--bg-elevated)"
                    fillOpacity={isDark ? '0.62' : '0.72'}
                    stroke="var(--border-strong)"
                    strokeWidth="1"
                  />
                  <circle
                    cx="250"
                    cy="250"
                    r="195"
                    fill="none"
                    stroke="var(--ring-track)"
                    strokeWidth="1"
                  />
                  <circle
                    cx="250"
                    cy="250"
                    r="118"
                    fill="none"
                    stroke="var(--ring-inner)"
                    strokeWidth="1"
                    strokeDasharray="2 6"
                  />
                  {/* Solar Gold active arc at 12 o'clock */}
                  <path
                    d="M 214 14 A 238 238 0 0 1 286 14"
                    fill="none"
                    stroke="var(--solar-gold)"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />

                  {/* Rotating 72 Vernier Ticks & 6 Orbital Spokes */}
                  <g transform={`rotate(${rotation} 250 250)`}>
                    {ticks.map(({ deg, isMajor, isMid }) => {
                      const rad = ((deg - 90) * Math.PI) / 180;
                      const outer = 236;
                      const inner = isMajor ? 221 : isMid ? 227 : 231;
                      const x1 = 250 + Math.cos(rad) * inner;
                      const y1 = 250 + Math.sin(rad) * inner;
                      const x2 = 250 + Math.cos(rad) * outer;
                      const y2 = 250 + Math.sin(rad) * outer;
                      return (
                        <line
                          key={deg}
                          x1={x1}
                          y1={y1}
                          x2={x2}
                          y2={y2}
                          stroke={isMajor ? 'var(--text-secondary)' : 'var(--border-subtle)'}
                          strokeWidth={isMajor ? 1.25 : 0.85}
                        />
                      );
                    })}

                    {NAV_STATIONS.map((station, i) => {
                      const rad = ((i * STEP_DEG - 90) * Math.PI) / 180;
                      const isAligned = i === highlightedIndex;
                      const x1 = 250 + Math.cos(rad) * 84;
                      const y1 = 250 + Math.sin(rad) * 84;
                      const x2 = 250 + Math.cos(rad) * 164;
                      const y2 = 250 + Math.sin(rad) * 164;
                      return (
                        <line
                          key={station.id}
                          x1={x1}
                          y1={y1}
                          x2={x2}
                          y2={y2}
                          stroke={isAligned ? 'var(--solar-gold)' : 'var(--border-subtle)'}
                          strokeOpacity={isAligned ? 0.9 : 0.65}
                          strokeWidth={isAligned ? 1.5 : 0.85}
                        />
                      );
                    })}
                  </g>
                </svg>

                {/* SIX ORBITING MENU PANELS (staggered radial reveal, upright at all angles) */}
                {NAV_STATIONS.map((station, index) => {
                  const angleDeg = index * STEP_DEG + rotation - 90;
                  const angleRad = (angleDeg * Math.PI) / 180;
                  const x = Math.cos(angleRad) * orbitRadius;
                  const y = Math.sin(angleRad) * orbitRadius;
                  const isHighlighted = index === highlightedIndex;
                  const isCurrentRoute = station.id === activeSection;

                  return (
                    <div
                      key={station.id}
                      style={{
                        transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                      }}
                      className="absolute left-1/2 top-1/2 z-20"
                    >
                      <motion.button
                        type="button"
                        initial={{ opacity: 0, scale: 0.72 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.72 }}
                        transition={{
                          duration: 0.28,
                          delay: index * 0.035,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        data-testid={`orbit-node-${station.id}`}
                        aria-label={`${station.index} ${station.label} — ${station.subtitle}`}
                        aria-current={isCurrentRoute ? 'page' : undefined}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (suppressClickRef.current) return;
                          commitNavigation(station, index);
                        }}
                        className={`cosmic-glass group relative flex h-[44px] min-w-[112px] cursor-pointer items-center justify-center whitespace-nowrap rounded-full border px-3 transition-[background-color,border-color,color,box-shadow] duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] sm:h-[48px] sm:min-w-[144px] sm:px-4 ${
                          isHighlighted
                            ? 'border-[var(--solar-gold)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[0_0_28px_rgba(255,184,77,0.3)]'
                            : 'border-[var(--border-strong)] text-[var(--text-secondary)] hover:border-[var(--solar-line)] hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <span className="flex items-center gap-1.5 sm:gap-2">
                          <span
                            className={`font-mono-tech text-[9.5px] tracking-[0.12em] sm:text-[10px] sm:tracking-[0.14em] ${
                              isHighlighted ? 'text-[var(--solar-gold)]' : 'text-[var(--text-muted)]'
                            }`}
                          >
                            {station.index}
                          </span>
                          <span className="font-display text-[10px] font-medium tracking-[0.09em] uppercase sm:text-[11px] sm:tracking-[0.13em]">
                            {station.label}
                          </span>
                        </span>
                        {isCurrentRoute && (
                          <span
                            aria-hidden="true"
                            className="absolute -bottom-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[var(--solar-gold)]"
                          />
                        )}
                      </motion.button>
                    </div>
                  );
                })}

                {/* FIXED CENTRAL SUN — Does NOT rotate; clicking the Sun closes the radial menu */}
                <button
                  type="button"
                  data-orbit-hub-action="true"
                  data-testid="orbit-sun-close"
                  aria-label="Klik Matahari untuk menutup Orbit"
                  title="Tutup Orbit"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (suppressClickRef.current) return;
                    onOpenChange(false);
                  }}
                  className="group relative z-20 flex cursor-pointer items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--bg-primary)]"
                >
                  <SolarCoreVisual
                    size={sunOpenSize}
                    sunImgError={sunImgError}
                    onSunImgError={() => setSunImgError(true)}
                    isOpen={true}
                    isDark={isDark}
                  />
                  <span
                    className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center rounded-full px-2.5 text-center"
                    style={{ textShadow: '0 1px 10px rgba(255,248,225,0.65)' }}
                  >
                    <span className="font-mono-tech text-[9.5px] font-semibold tracking-[0.18em] text-[#070914] uppercase sm:text-[10px]">
                      {highlightedStation.index} / 06
                    </span>
                    <span className="font-display mt-0.5 text-[10.5px] leading-[1.15] font-bold tracking-[0.1em] text-[#070914] uppercase sm:text-[12.5px] sm:tracking-[0.12em]">
                      {highlightedStation.label}
                    </span>
                    <span className="font-mono-tech mt-1 text-[8.5px] font-medium tracking-[0.18em] text-[#070914]/80 uppercase sm:text-[9px]">
                      TUTUP
                    </span>
                  </span>
                </button>
              </div>
            </motion.div>

            {/* Bottom tactile controls + aligned station detail */}
            <div className="pointer-events-auto relative z-20 mt-8 flex flex-col items-center gap-3 px-4 sm:mt-10">
              <p className="font-editorial text-lg italic text-[var(--text-secondary)]">
                {highlightedStation.subtitle}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-2 sm:flex-nowrap sm:gap-2.5">
                <button
                  type="button"
                  onClick={() => stepRotation(1)}
                  aria-label="Putar orbit ke stasiun sebelumnya"
                  data-testid="orbit-rotate-prev"
                  className="cosmic-glass theme-transition flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--border-strong)] px-3.5 py-2 text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--solar-gold)] hover:text-[var(--text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] sm:px-4"
                >
                  <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
                  <span className="font-mono-tech text-[10px] tracking-[0.14em] uppercase">SEBELUMNYA</span>
                </button>

                <button
                  ref={primaryOpenButtonRef}
                  type="button"
                  data-testid="orbit-hub-enter"
                  onClick={() => commitNavigation(highlightedStation, highlightedIndex)}
                  className="theme-transition flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border border-[var(--solar-bright)] bg-[var(--solar-bright)] px-4 py-2 text-[11px] font-semibold text-[var(--on-solar)] shadow-[0_0_24px_rgba(255,184,77,0.28)] transition-opacity hover:opacity-92 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] sm:px-5"
                >
                  <span className="font-mono-tech text-[10px] tracking-[0.15em] uppercase">
                    {highlightedStation.id === activeSection
                      ? `TETAP DI ${highlightedStation.label}`
                      : `BUKA ${highlightedStation.label}`}
                  </span>
                  <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={() => stepRotation(-1)}
                  aria-label="Putar orbit ke stasiun berikutnya"
                  data-testid="orbit-rotate-next"
                  className="cosmic-glass theme-transition flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--border-strong)] px-3.5 py-2 text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--solar-gold)] hover:text-[var(--text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--solar-gold)] sm:px-4"
                >
                  <span className="font-mono-tech text-[10px] tracking-[0.14em] uppercase">BERIKUTNYA</span>
                  <RotateCw aria-hidden="true" className="h-3.5 w-3.5" />
                </button>
              </div>

              <p className="font-mono-tech text-center text-[10px] tracking-[0.18em] text-[var(--text-muted)] uppercase">
                GESER CINCIN · GULIR RODA · TOMBOL PANAH · KLIK MATAHARI UNTUK MENUTUP
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
