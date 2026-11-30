import { useEffect, useRef, type HTMLAttributes, type ReactNode } from 'react';

export type SpotlightCardProps = HTMLAttributes<HTMLDivElement> & {
    children: ReactNode;
    /** 'light' for warm alabaster/white cards, 'dark' for charcoal editorial surfaces */
    surface?: 'light' | 'dark';
    /** Spotlight radius in px */
    radius?: number;
};

/**
 * Lightweight, editorial-grade pointer-tracking spotlight card inspired by React Bits SpotlightCard
 * and Emil Kowalski's performance rules:
 * - Writes directly to DOM ref inside rAF (zero React re-renders per pointer frame)
 * - Smooth damped interpolation (no rigid instant snapping)
 * - Auto-stops rAF loop once settled
 * - Automatically disabled for coarse touch pointers and prefers-reduced-motion
 */
export const SpotlightCard = ({
    children,
    className = '',
    surface = 'light',
    radius = 280,
    ...rest
}: SpotlightCardProps) => {
    const rootRef = useRef<HTMLDivElement>(null);
    const glowRef = useRef<HTMLSpanElement>(null);
    const borderRef = useRef<HTMLSpanElement>(null);

    useEffect(() => {
        const root = rootRef.current;
        const glow = glowRef.current;
        const border = borderRef.current;
        if (!root || !glow || !border) return;
        if (!window.matchMedia('(pointer: fine)').matches) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const fillColor =
            surface === 'dark' ? 'rgba(255, 255, 255, 0.085)' : 'rgba(241, 90, 36, 0.07)';
        const borderColor =
            surface === 'dark' ? 'rgba(255, 255, 255, 0.24)' : 'rgba(241, 90, 36, 0.32)';

        let targetX = 0;
        let targetY = 0;
        let curX = 0;
        let curY = 0;
        let targetOpacity = 0;
        let curOpacity = 0;
        let rafId = 0;

        const render = () => {
            rafId = 0;
            curX += (targetX - curX) * 0.18;
            curY += (targetY - curY) * 0.18;
            curOpacity += (targetOpacity - curOpacity) * 0.16;

            glow.style.opacity = curOpacity.toFixed(3);
            glow.style.background = `radial-gradient(${radius}px circle at ${curX.toFixed(1)}px ${curY.toFixed(1)}px, ${fillColor}, transparent 72%)`;

            border.style.opacity = curOpacity.toFixed(3);
            border.style.background = `radial-gradient(${Math.round(radius * 0.85)}px circle at ${curX.toFixed(1)}px ${curY.toFixed(1)}px, ${borderColor}, transparent 70%)`;

            const moving =
                Math.abs(targetX - curX) > 0.4 ||
                Math.abs(targetY - curY) > 0.4 ||
                Math.abs(targetOpacity - curOpacity) > 0.008;

            if (moving) {
                rafId = window.requestAnimationFrame(render);
            }
        };

        const schedule = () => {
            if (!rafId) rafId = window.requestAnimationFrame(render);
        };

        const onEnter = (e: PointerEvent) => {
            if (e.pointerType !== 'mouse') return;
            const rect = root.getBoundingClientRect();
            targetX = curX = e.clientX - rect.left;
            targetY = curY = e.clientY - rect.top;
            targetOpacity = 1;
            schedule();
        };

        const onMove = (e: PointerEvent) => {
            if (e.pointerType !== 'mouse') return;
            const rect = root.getBoundingClientRect();
            targetX = e.clientX - rect.left;
            targetY = e.clientY - rect.top;
            targetOpacity = 1;
            schedule();
        };

        const onLeave = () => {
            targetOpacity = 0;
            schedule();
        };

        root.addEventListener('pointerenter', onEnter);
        root.addEventListener('pointermove', onMove, { passive: true });
        root.addEventListener('pointerleave', onLeave);

        return () => {
            root.removeEventListener('pointerenter', onEnter);
            root.removeEventListener('pointermove', onMove);
            root.removeEventListener('pointerleave', onLeave);
            if (rafId) window.cancelAnimationFrame(rafId);
        };
    }, [surface, radius]);

    return (
        <div ref={rootRef} className={`e-spotlight-card ${className}`} {...rest}>
            <span ref={glowRef} className="e-spotlight-glow" aria-hidden="true" />
            <span ref={borderRef} className="e-spotlight-border" aria-hidden="true" />
            <div className="relative z-[1] flex h-full flex-col justify-between">{children}</div>
        </div>
    );
};
