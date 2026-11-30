import React, { useEffect, useRef, useState } from 'react';
import { isFinePointer, prefersReducedMotion } from '../utils/animations';

type CursorMode = 'default' | 'link' | 'view' | 'drag';

export const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!isFinePointer() || prefersReducedMotion()) {
      return;
    }

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    let mouseX = -100;
    let mouseY = -100;
    let curX = -100;
    let curY = -100;
    let rafId = 0;

    const lerp = (start: number, end: number, factor: number) => start + (end - start) * factor;

    const tick = () => {
      curX = lerp(curX, mouseX, 0.18);
      curY = lerp(curY, mouseY, 0.18);
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorEl = target.closest('[data-cursor]') as HTMLElement | null;
      if (cursorEl) {
        const val = cursorEl.getAttribute('data-cursor') as CursorMode;
        setMode(val || 'default');
        return;
      }

      if (target.closest('a, button, input, select, textarea, [role="button"]')) {
        setMode('link');
        return;
      }

      setMode('default');
    };

    const onMouseLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    return () => {
      cancelAnimationFrame(rafId);
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, []);

  if (!enabled) return null;

  const isExpanded = mode === 'view' || mode === 'drag';
  const isLink = mode === 'link';

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-[90] flex items-center justify-center rounded-full transition-[width,height,background-color,border-color,opacity] duration-200 ease-out ${
        visible ? 'opacity-100' : 'opacity-0'
      } ${
        isExpanded
          ? 'w-20 h-20 bg-[#171714]/90 border border-[#A78B67] text-[#F8F5EF]'
          : isLink
          ? 'w-9 h-9 bg-[#A78B67]/20 border border-[#A78B67]'
          : 'w-3.5 h-3.5 bg-[#A78B67]/90 border border-[#A78B67]'
      }`}
    >
      {isExpanded && (
        <span className="text-[10px] font-medium tracking-[0.22em] uppercase">
          {mode === 'drag' ? 'DRAG' : 'VIEW'}
        </span>
      )}
    </div>
  );
};
