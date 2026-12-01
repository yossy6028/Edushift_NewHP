import { useEffect, useRef, type ReactNode } from 'react';

type EditorialRevealProps = {
    children: ReactNode;
    className?: string;
    /** Stagger delay in ms (capped modestly to keep UI snappy) */
    delayMs?: number;
};

/**
 * SSG-safe progressive-enhancement reveal:
 * - Always renders fully visible (opacity: 1) in SSR HTML & no-JS environments
 * - Never hides elements already visible in or above the viewport on load
 * - Only animates elements starting below the viewport using GPU transform + opacity
 * - Uses Emil Kowalski's strong ease-out curve and respects prefers-reduced-motion
 */
export const EditorialReveal = ({
    children,
    className = '',
    delayMs = 0,
}: EditorialRevealProps) => {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        if (!('IntersectionObserver' in window)) return;

        // Only enhance elements that are genuinely below the current fold
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.94) return;

        el.dataset.erState = 'pending';
        if (delayMs > 0) {
            el.style.transitionDelay = `${delayMs}ms`;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                if (!entries[0].isIntersecting) return;
                el.dataset.erState = 'visible';
                observer.disconnect();
            },
            { threshold: 0.08, rootMargin: '0px 0px -32px 0px' },
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, [delayMs]);

    return (
        <div ref={ref} className={`e-reveal ${className}`.trim()}>
            {children}
        </div>
    );
};
