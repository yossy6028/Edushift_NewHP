import { useEffect, useRef, useState } from 'react';

type CountUpProps = {
    /** Final value, e.g. 29800 or 5.0 */
    value: number;
    /** Rendered before the number, e.g. "¥" */
    prefix?: string;
    /** Rendered after the number, e.g. "回" */
    suffix?: string;
    /** Decimal places to preserve, e.g. 1 for 5.0 */
    decimals?: number;
    /** Duration in ms */
    duration?: number;
    className?: string;
};

const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

const prefersStatic = () =>
    typeof window === 'undefined' ||
    !('IntersectionObserver' in window) ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * SSG-safe count-up number reveal (inspired by React Bits CountUp):
 * - Always renders the true final value in SSR HTML (SEO & zero flash of "0")
 * - On client scroll into view, smoothly animates 0 -> value with tabular-nums
 * - Respects prefers-reduced-motion
 */
export const CountUp = ({
    value,
    prefix = '',
    suffix = '',
    decimals = 0,
    duration = 1100,
    className,
}: CountUpProps) => {
    const ref = useRef<HTMLSpanElement>(null);
    // Start with the real final value so SSR HTML and first paint always show real numbers
    const [display, setDisplay] = useState<number>(value);
    const started = useRef(false);

    useEffect(() => {
        const el = ref.current;
        if (!el || prefersStatic()) return;

        let rafId = 0;
        const observer = new IntersectionObserver(
            (entries) => {
                if (!entries[0].isIntersecting || started.current) return;
                started.current = true;
                observer.disconnect();

                const t0 = performance.now();
                const tick = (now: number) => {
                    const p = Math.min(1, (now - t0) / duration);
                    const eased = easeOutExpo(p);
                    const current = value * eased;
                    setDisplay(p >= 1 ? value : current);
                    if (p < 1) {
                        rafId = window.requestAnimationFrame(tick);
                    }
                };
                rafId = window.requestAnimationFrame(tick);
            },
            { threshold: 0.35 },
        );
        observer.observe(el);
        return () => {
            observer.disconnect();
            if (rafId) window.cancelAnimationFrame(rafId);
        };
    }, [value, duration]);

    const formatted =
        decimals > 0
            ? display.toFixed(decimals)
            : Math.round(display).toLocaleString('ja-JP');

    return (
        <span ref={ref} className={`tabular-nums ${className ?? ''}`.trim()}>
            {prefix}
            {formatted}
            {suffix}
        </span>
    );
};
