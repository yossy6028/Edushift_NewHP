import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
    ArrowDown,
    ArrowRight,
    ArrowUpRight,
    GraduationCap,
    RotateCcw,
    Star,
} from 'lucide-react';
import { PRODUCT_URLS, STREET_ACADEMY_STATS } from '../data/portalContent';
import { trackJukuCta, trackParentCta } from '../utils/gtag';

type LayerSet = {
    id: string;
    label: string;
    sceneSrc: string;
    midSrc: string;
    nearSrc: string;
};

const LAYERS: LayerSet[] = [
    {
        id: 'scene-1',
        label: '最適化',
        sceneSrc: '/parallax/s1-scene.webp',
        midSrc: '/parallax/s1-mid.webp',
        nearSrc: '/parallax/s1-near.webp',
    },
    {
        id: 'scene-2',
        label: 'アプリ・講座',
        sceneSrc: '/parallax/s2-scene.webp',
        midSrc: '/parallax/s2-mid.webp',
        nearSrc: '/parallax/s2-near.webp',
    },
    {
        id: 'scene-3',
        label: '学習塾支援',
        sceneSrc: '/parallax/s3-scene.webp',
        midSrc: '/parallax/s3-mid.webp',
        nearSrc: '/parallax/s3-near.webp',
    },
];

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smoothstep = (edge0: number, edge1: number, x: number) => {
    const t = clamp01((x - edge0) / (edge1 - edge0));
    return t * t * (3 - 2 * t);
};

// Smooth cross-dissolve windows across 3 scenes along scroll progress p in [0, 1]
function getSceneWeights(p: number): [number, number, number] {
    const t12 = smoothstep(0.28, 0.39, p);
    const t23 = smoothstep(0.62, 0.73, p);
    return [1 - t12, t12 * (1 - t23), t23];
}

export const ParallaxHeroStage = () => {
    const trackRef = useRef<HTMLElement>(null);
    const stageRef = useRef<HTMLDivElement>(null);

    // Direct DOM refs for 60fps GPU-only transforms (zero React re-renders on scroll)
    const sceneWrapRefs = useRef<(HTMLDivElement | null)[]>([null, null, null]);
    const bgRefs = useRef<(HTMLImageElement | null)[]>([null, null, null]);
    const midRefs = useRef<(HTMLImageElement | null)[]>([null, null, null]);
    const nearRefs = useRef<(HTMLImageElement | null)[]>([null, null, null]);
    const sandwichRef = useRef<HTMLDivElement | null>(null);
    const copyRefs = useRef<(HTMLDivElement | null)[]>([null, null, null]);
    const progressBarRef = useRef<HTMLDivElement | null>(null);

    const [activeScene, setActiveScene] = useState(0);
    const [reducedMotion, setReducedMotion] = useState(false);

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const forceReduced = params.get('reducedMotion') === '1';
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        const update = () => setReducedMotion(forceReduced || mq.matches);
        update();
        mq.addEventListener('change', update);
        return () => mq.removeEventListener('change', update);
    }, []);

    // Warm-decode all 9 WebP layers after hydration so scroll reveals have zero blank frames
    useEffect(() => {
        const urls = LAYERS.flatMap((l) => [l.sceneSrc, l.midSrc, l.nearSrc]);
        const imgs = urls.map((src) => {
            const img = new Image();
            img.src = src;
            img.decode?.().catch(() => {});
            return img;
        });
        return () => {
            imgs.length = 0;
        };
    }, []);

    // Scroll + fine-pointer 3-layer independent parallax engine
    useEffect(() => {
        const track = trackRef.current;
        const stage = stageRef.current;
        if (!track || !stage) return;

        const params = new URLSearchParams(window.location.search);
        const qaParam = params.get('p');
        const isScreenshot = params.get('screenshot') === '1';
        const hasQaP = qaParam !== null && !Number.isNaN(Number(qaParam));
        const forcedP = hasQaP ? clamp01(Number(qaParam)) : null;

        if (reducedMotion) {
            if (isScreenshot) {
                document.fonts?.ready.then(() => {
                    requestAnimationFrame(() =>
                        requestAnimationFrame(() => {
                            document.body.id = 'screenshot-ready';
                        }),
                    );
                });
            }
            return;
        }

        const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
        let targetPx = 0;
        let targetPy = 0;
        let currentPx = 0;
        let currentPy = 0;
        let currentP = forcedP ?? 0;
        let targetP = forcedP ?? 0;
        let lastActive = -1;
        let rafId = 0;

        const computeScrollP = () => {
            if (forcedP !== null) return forcedP;
            const rect = track.getBoundingClientRect();
            const vh = window.innerHeight || 1;
            const maxScroll = Math.max(1, track.offsetHeight - vh);
            return clamp01(-rect.top / maxScroll);
        };

        const updatePinning = () => {
            if (forcedP !== null) {
                stage.style.position = 'fixed';
                stage.style.top = '0';
                stage.style.bottom = 'auto';
                return;
            }
            const rect = track.getBoundingClientRect();
            const vh = window.innerHeight || 1;
            if (rect.top > 0) {
                stage.style.position = 'absolute';
                stage.style.top = '0';
                stage.style.bottom = 'auto';
            } else if (rect.bottom < vh) {
                stage.style.position = 'absolute';
                stage.style.top = 'auto';
                stage.style.bottom = '0';
            } else {
                stage.style.position = 'fixed';
                stage.style.top = '0';
                stage.style.bottom = 'auto';
            }
        };

        const applyFrame = (p: number, px: number, py: number) => {
            updatePinning();
            const weights = getSceneWeights(p);
            const active =
                weights[0] >= weights[1] && weights[0] >= weights[2]
                    ? 0
                    : weights[1] >= weights[2]
                      ? 1
                      : 2;
            if (active !== lastActive) {
                lastActive = active;
                setActiveScene(active);
            }

            if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleY(${Math.max(0.06, p).toFixed(4)})`;
            }

            const localT: [number, number, number] = [
                clamp01(p / 0.39),
                clamp01((p - 0.28) / 0.45),
                clamp01((p - 0.62) / 0.38),
            ];

            for (let i = 0; i < 3; i++) {
                const w = weights[i];
                const wrap = sceneWrapRefs.current[i];
                const bg = bgRefs.current[i];
                const mid = midRefs.current[i];
                const near = nearRefs.current[i];
                const copy = copyRefs.current[i];
                const t = localT[i];

                if (wrap) {
                    if (w < 0.004) {
                        wrap.style.visibility = 'hidden';
                        wrap.style.opacity = '0';
                    } else {
                        wrap.style.visibility = 'visible';
                        wrap.style.opacity = w.toFixed(4);
                    }
                }

                if (w >= 0.004) {
                    // Layer 1: z-scene (Background — slow, grounded)
                    if (bg) {
                        const bgScale = 1.07 + t * 0.08;
                        const bgX = -px * 12 + (i === 1 ? (t - 0.5) * -14 : 0);
                        const bgY = (t - 0.5) * -18 - py * 6;
                        bg.style.transform = `translate3d(${bgX.toFixed(2)}px, ${bgY.toFixed(2)}px, 0) scale(${bgScale.toFixed(4)})`;
                    }

                    // Layer 2: z-mid (Midground — 1.9x scroll speed, distinct pointer depth)
                    if (mid) {
                        if (i === 1) {
                            // Scene 2 right-bottom desk anchored cleanly off lower-right border
                            const midScale = 1.25 + t * 0.14;
                            const midX = 26 + (0.5 - t) * 24 + px * 22;
                            const midY = 52 - t * 20 + py * 10;
                            mid.style.transform = `translate3d(${midX.toFixed(2)}px, ${midY.toFixed(2)}px, 0) scale(${midScale.toFixed(4)})`;
                        } else {
                            // Scene 1 & Scene 3 bottom-anchored study desks
                            const midScale = 1.07 + t * 0.14;
                            const midX = px * 20;
                            const midY = 30 - t * 40 + py * 10;
                            mid.style.transform = `translate3d(${midX.toFixed(2)}px, ${midY.toFixed(2)}px, 0) scale(${midScale.toFixed(4)})`;
                        }
                    }

                    // Layer 3: z-near (Near-lens foreground — 3.0x speed, strong opposing pointer + subtle exit bokeh)
                    if (near) {
                        const nearScale = 1.05 + t * 0.28;
                        const nearX = px * 42;
                        const nearY = (0.45 - t) * 52 + py * 18;
                        near.style.transform = `translate3d(${nearX.toFixed(2)}px, ${nearY.toFixed(2)}px, 0) scale(${nearScale.toFixed(4)})`;

                        const exitBlur = t > 0.72 ? ((t - 0.72) / 0.28) * 3.2 : 0;
                        near.style.filter = exitBlur > 0.08 ? `blur(${exitBlur.toFixed(2)}px)` : 'none';
                    }
                } else {
                    if (near) near.style.filter = 'none';
                }

                // Scene 1 monumental Z-sandwiched EduShift watermark sits BETWEEN z-scene and z-mid/z-near
                if (i === 0 && sandwichRef.current) {
                    if (w < 0.004) {
                        sandwichRef.current.style.visibility = 'hidden';
                        sandwichRef.current.style.opacity = '0';
                    } else {
                        sandwichRef.current.style.visibility = 'visible';
                        const swOpacity = w * (1 - smoothstep(0.55, 0.95, t));
                        sandwichRef.current.style.opacity = swOpacity.toFixed(4);
                        const swX = px * 5;
                        const swY = -t * 58 + py * 3;
                        const swScale = 1.0 + t * 0.06;
                        sandwichRef.current.style.transform = `translate3d(${swX.toFixed(2)}px, ${swY.toFixed(2)}px, 0) scale(${swScale.toFixed(4)})`;
                    }
                }

                // Readable copy beats (interactive foreground layer)
                if (copy) {
                    const enterOp = i === 0 ? 1 : smoothstep(0.06, 0.28, t);
                    const exitOp = i === 2 ? 1 : 1 - smoothstep(0.68, 0.94, t);
                    const copyOp = Math.min(w, enterOp * exitOp);
                    if (copyOp < 0.02) {
                        copy.style.visibility = 'hidden';
                        copy.style.opacity = '0';
                        copy.style.pointerEvents = 'none';
                    } else {
                        copy.style.visibility = 'visible';
                        copy.style.opacity = copyOp.toFixed(4);
                        copy.style.pointerEvents = copyOp > 0.55 ? 'auto' : 'none';
                        const driftY = (0.35 - t) * 26;
                        copy.style.transform = `translate3d(0, ${driftY.toFixed(2)}px, 0)`;
                    }
                }
            }
        };

        const tick = () => {
            targetP = computeScrollP();
            if (isScreenshot || forcedP !== null) {
                currentP = targetP;
                currentPx = targetPx;
                currentPy = targetPy;
            } else {
                currentP += (targetP - currentP) * 0.16;
                currentPx += (targetPx - currentPx) * 0.09;
                currentPy += (targetPy - currentPy) * 0.09;
                if (Math.abs(targetP - currentP) < 0.0002) currentP = targetP;
            }
            applyFrame(currentP, currentPx, currentPy);

            if (!isScreenshot && forcedP === null) {
                rafId = requestAnimationFrame(tick);
            }
        };

        const onPointerMove = (e: PointerEvent) => {
            if (isCoarsePointer || e.pointerType !== 'mouse') return;
            const nx = (e.clientX / (window.innerWidth || 1)) * 2 - 1;
            const ny = (e.clientY / (window.innerHeight || 1)) * 2 - 1;
            targetPx = Math.max(-1, Math.min(1, nx));
            targetPy = Math.max(-1, Math.min(1, ny));
        };

        const onPointerLeave = () => {
            targetPx = 0;
            targetPy = 0;
        };

        const onScrollOrResize = () => {
            targetP = computeScrollP();
            if (isScreenshot || forcedP !== null) {
                applyFrame(targetP, targetPx, targetPy);
            }
        };

        window.addEventListener('pointermove', onPointerMove, { passive: true });
        document.addEventListener('pointerleave', onPointerLeave, { passive: true });
        window.addEventListener('scroll', onScrollOrResize, { passive: true });
        window.addEventListener('resize', onScrollOrResize, { passive: true });

        tick();

        if (isScreenshot) {
            const waitImages = Array.from(stage.querySelectorAll('img')).map((img) =>
                img.complete && img.naturalWidth > 0
                    ? Promise.resolve()
                    : new Promise<void>((res) => {
                          img.addEventListener('load', () => res(), { once: true });
                          img.addEventListener('error', () => res(), { once: true });
                          window.setTimeout(res, 4000);
                      }),
            );
            Promise.all([...waitImages, document.fonts?.ready ?? Promise.resolve()]).then(() => {
                applyFrame(computeScrollP(), 0, 0);
                requestAnimationFrame(() =>
                    requestAnimationFrame(() => {
                        document.body.id = 'screenshot-ready';
                    }),
                );
            });
        }

        return () => {
            cancelAnimationFrame(rafId);
            window.removeEventListener('pointermove', onPointerMove);
            document.removeEventListener('pointerleave', onPointerLeave);
            window.removeEventListener('scroll', onScrollOrResize);
            window.removeEventListener('resize', onScrollOrResize);
        };
    }, [reducedMotion]);

    const jumpToProgress = (targetProgress: number) => {
        const track = trackRef.current;
        if (!track) return;
        const maxScroll = Math.max(1, track.offsetHeight - window.innerHeight);
        const top = track.getBoundingClientRect().top + window.scrollY + maxScroll * targetProgress;
        window.scrollTo({ top, behavior: 'smooth' });
    };

    // Accessible reduced-motion fallback (static 3-layer composed hero)
    if (reducedMotion) {
        return (
            <section className="relative isolate flex min-h-[92svh] flex-col justify-center overflow-hidden bg-[#05070c] px-5 pb-20 pt-32 sm:px-6">
                <div className="pointer-events-none absolute inset-0 -z-20">
                    <img src="/parallax/s1-scene.webp" alt="" className="h-full w-full object-cover" aria-hidden="true" />
                    <img src="/parallax/s1-mid.webp" alt="" className="absolute inset-0 h-full w-full object-cover" aria-hidden="true" />
                    <img src="/parallax/s1-near.webp" alt="" className="absolute inset-0 h-full w-full object-cover" aria-hidden="true" />
                </div>
                <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(6,10,18,.68),rgba(6,10,18,.52)_55%,rgba(5,7,12,.9))]" />
                <div className="s-container relative z-10">
                    <div className="mx-auto max-w-3xl text-center">
                        <h1 className="e-display text-[44px] leading-[1.08] text-white sm:text-[64px] lg:text-[76px]">
                            <span className="inline-block">AIで、学びを</span>
                            <span className="inline-block">最適化する。</span>
                        </h1>
                        <p className="mx-auto mt-5 max-w-xl text-[15px] font-medium leading-[1.75] text-[#EDF2F7] sm:text-[17px]">
                            家庭学習AIアプリ、保護者・講師向け実践講座、学習塾支援。
                            <br className="hidden sm:inline" />
                            現場20年の知見を、迷いのない毎日の学びへ。
                        </p>
                        <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
                            <a
                                href={PRODUCT_URLS.aiTutorHero}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="e-btn-orange"
                                onClick={() => trackParentCta('hero_ai_tutor', PRODUCT_URLS.aiTutorHero)}
                            >
                                <span>AIチューターを無料で試す</span>
                                <ArrowUpRight className="e-arrow-up-right h-4 w-4 shrink-0" aria-hidden="true" />
                            </a>
                            <a href="#pillars" className="e-btn-ghost">
                                <span>3つの領域を見る</span>
                                <ArrowDown className="e-arrow-down h-4 w-4 shrink-0" aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section
            id="hero-parallax"
            ref={trackRef}
            aria-label="EduShift 3層パララックス・ヒーロー"
            className="relative bg-[#05070c]"
            style={{ height: '350vh' }}
        >
            <style>{`
                .nb3-stage {
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    height: 100vh;
                    height: 100svh;
                    overflow: hidden;
                    background: #05070c;
                    z-index: 10;
                }
                .nb3-canvas {
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    width: max(100vw, calc(100svh * 16 / 9));
                    height: max(100svh, calc(100vw * 9 / 16));
                    transform: translate(-50%, -50%);
                    pointer-events: none;
                }
                .nb3-scene-wrap {
                    position: absolute;
                    inset: 0;
                    will-change: opacity;
                }
                .nb3-layer {
                    position: absolute;
                    inset: 0;
                    width: 100%;
                    height: 100%;
                    object-fit: fill;
                    user-select: none;
                    -webkit-user-drag: none;
                    will-change: transform;
                }
                .nb3-layer-bg { z-index: 10; transform-origin: 50% 45%; }
                .nb3-sandwich {
                    position: absolute;
                    inset: 0;
                    z-index: 18;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding-bottom: 10vh;
                    pointer-events: none;
                    will-change: transform, opacity;
                }
                .nb3-wordmark {
                    font-family: "Playfair Display", "Shippori Mincho", serif;
                    font-weight: 700;
                    line-height: 1;
                }
                .nb3-wordmark em {
                    font-style: italic;
                    font-weight: 500;
                }
                .nb3-layer-mid { z-index: 25; transform-origin: 50% 100%; }
                .nb3-layer-mid-br { z-index: 25; transform-origin: 100% 100%; }
                .nb3-layer-near { z-index: 35; transform-origin: 50% 50%; }
                .nb3-copy-layer {
                    position: absolute;
                    inset: 0;
                    z-index: 45;
                    color: #f8fafc;
                    will-change: transform, opacity;
                }
                .nb3-soft-veil {
                    position: relative;
                }
                .nb3-soft-veil::before {
                    content: "";
                    position: absolute;
                    inset: -26% -16%;
                    z-index: -1;
                    pointer-events: none;
                    background: radial-gradient(closest-side, rgba(6, 10, 19, 0.72) 0%, rgba(6, 10, 19, 0.42) 55%, transparent 100%);
                }
                .nb3-bottom-fade {
                    position: absolute;
                    inset: auto 0 0 0;
                    height: 14vh;
                    z-index: 40;
                    pointer-events: none;
                    background: linear-gradient(to bottom, transparent, rgba(5, 7, 12, 0.7));
                }
            `}</style>

            <div ref={stageRef} className="nb3-stage">
                {/* Shared 16:9 cover stage locking z-scene, z-mid, z-near in one optical frame */}
                <div className="nb3-canvas" aria-hidden="true">
                    {LAYERS.map((layer, index) => (
                        <div
                            key={layer.id}
                            ref={(el) => {
                                sceneWrapRefs.current[index] = el;
                            }}
                            className="nb3-scene-wrap"
                            style={{
                                opacity: index === 0 ? 1 : 0,
                                visibility: index === 0 ? 'visible' : 'hidden',
                            }}
                        >
                            {/* Layer 1: Background (z-scene) */}
                            <img
                                ref={(el) => {
                                    bgRefs.current[index] = el;
                                }}
                                src={layer.sceneSrc}
                                alt=""
                                width={2560}
                                height={1440}
                                loading="eager"
                                fetchPriority={index === 0 ? 'high' : 'auto'}
                                className="nb3-layer nb3-layer-bg"
                            />

                            {/* Scene 1 Monumental Z-Sandwiched Brand Wordmark (BEHIND midground desk & near-lens frame) */}
                            {index === 0 && (
                                <div ref={sandwichRef} className="nb3-sandwich">
                                    <span
                                        className="nb3-wordmark select-none whitespace-nowrap text-center tracking-[-0.03em]"
                                        style={{
                                            fontSize: 'clamp(4.8rem, min(16.5vw, 25dvh), 16.5rem)',
                                            color: 'rgba(244, 248, 252, 0.13)',
                                            transform: 'translateY(22%)',
                                        }}
                                    >
                                        Edu<em style={{ color: 'rgba(85, 216, 202, 0.22)' }}>Shift</em>
                                    </span>
                                </div>
                            )}

                            {/* Layer 2: Midground RGBA (z-mid) */}
                            <img
                                ref={(el) => {
                                    midRefs.current[index] = el;
                                }}
                                src={layer.midSrc}
                                alt=""
                                width={2560}
                                height={1440}
                                loading="eager"
                                fetchPriority={index === 0 ? 'high' : 'auto'}
                                className={`nb3-layer ${index === 1 ? 'nb3-layer-mid-br' : 'nb3-layer-mid'}`}
                            />

                            {/* Layer 3: Near-Lens Foreground RGBA (z-near) */}
                            <img
                                ref={(el) => {
                                    nearRefs.current[index] = el;
                                }}
                                src={layer.nearSrc}
                                alt=""
                                width={2560}
                                height={1440}
                                loading="eager"
                                fetchPriority={index === 0 ? 'high' : 'auto'}
                                className="nb3-layer nb3-layer-near"
                            />
                        </div>
                    ))}
                </div>

                <div className="nb3-bottom-fade" aria-hidden="true" />

                {/* ── Scene 1 Copy Beat (Opening Cover — Upper Calm Wall Pocket, SSG Instant Visible) ── */}
                <div
                    ref={(el) => {
                        copyRefs.current[0] = el;
                    }}
                    className="nb3-copy-layer flex items-start justify-center px-5 pt-[clamp(6.2rem,14.5dvh,9.2rem)] sm:px-10"
                >
                    <div className="nb3-soft-veil mx-auto flex w-full max-w-4xl flex-col items-center text-center">
                        <h1
                            className="e-display text-balance leading-[1.08] text-[#F8FAFC]"
                            style={{ fontSize: 'clamp(2.45rem, min(5.8vw, 8.8dvh), 4.8rem)' }}
                        >
                            <span className="inline-block">AIで、学びを</span>
                            <span className="inline-block">最適化する。</span>
                        </h1>

                        <p
                            className="mx-auto mt-4 max-w-xl font-medium leading-[1.7] text-[#EDF2F7]"
                            style={{ fontSize: 'clamp(0.9rem, min(1.25vw, 2dvh), 1.06rem)' }}
                        >
                            家庭学習AIアプリ、保護者・講師向け実践講座、学習塾支援。
                            <br className="hidden sm:inline" />
                            現場20年の知見を、迷いのない毎日の学びへ。
                        </p>

                        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                            <a
                                href={PRODUCT_URLS.aiTutorHero}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="e-btn-orange"
                                onClick={() =>
                                    trackParentCta('hero_ai_tutor', PRODUCT_URLS.aiTutorHero)
                                }
                            >
                                <span>AIチューターを無料で試す</span>
                                <ArrowUpRight
                                    className="e-arrow-up-right h-4 w-4 shrink-0"
                                    aria-hidden="true"
                                />
                            </a>

                            <a href="#pillars" className="e-btn-ghost">
                                <span>3つの領域を見る</span>
                                <ArrowDown
                                    className="e-arrow-down h-4 w-4 shrink-0"
                                    aria-hidden="true"
                                />
                            </a>
                        </div>

                        {/* Non-linked Authority Micro-Row (CRO: zero competing links in hero) */}
                        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-[11.5px] font-medium text-[#E2E8F0] sm:text-[12.5px]">
                            <span className="inline-flex items-center gap-1.5">
                                <RotateCcw className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                                <span>入会金0円・登録不要サンプルあり</span>
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <Star
                                    className="h-3.5 w-3.5 fill-amber-300 text-amber-300"
                                    aria-hidden="true"
                                />
                                <span>
                                    ストアカ評価 {STREET_ACADEMY_STATS.rating}（開催
                                    {STREET_ACADEMY_STATS.eventsHeld}・受講
                                    {STREET_ACADEMY_STATS.studentsCount}）
                                </span>
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <GraduationCap className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
                                <span>{STREET_ACADEMY_STATS.authoritySummary}</span>
                            </span>
                        </div>
                    </div>
                </div>

                {/* ── Scene 2 Copy Beat (Left Slate Wall Pocket — Apps & Courses) ── */}
                <div
                    ref={(el) => {
                        copyRefs.current[1] = el;
                    }}
                    className="nb3-copy-layer flex items-center px-6 sm:px-12 lg:px-20"
                    style={{ opacity: 0, visibility: 'hidden', pointerEvents: 'none' }}
                >
                    <div className="mx-auto w-full max-w-7xl">
                        <div className="nb3-soft-veil max-w-2xl pl-3 sm:pl-10 lg:pl-14">
                            <h2
                                className="e-display leading-[1.16] text-[#F8FAFC]"
                                style={{ fontSize: 'clamp(1.85rem, min(3.7vw, 6.2dvh), 3.15rem)' }}
                            >
                                家庭の学びを、<br />迷いのない仕組みに。
                            </h2>
                            <p
                                className="mt-4 max-w-xl font-medium leading-[1.75] text-[#EDF2F7]"
                                style={{ fontSize: 'clamp(0.9rem, min(1.22vw, 1.95dvh), 1.03rem)' }}
                            >
                                3教科AIチューター、国語記述30秒添削「Taskal AI」、そしてストアカ★5.0の実践講座。今日から使える仕組みを、家庭と指導の現場へ届けます。
                            </p>
                            <div className="mt-7 flex flex-wrap items-center gap-3">
                                <a href="#apps" className="e-btn-orange">
                                    <span>学習支援アプリを見る</span>
                                    <ArrowRight className="e-arrow-right h-4 w-4 shrink-0" aria-hidden="true" />
                                </a>
                                <a href="#courses" className="e-btn-ghost">
                                    <span>AI活用講座を見る</span>
                                    <ArrowDown className="e-arrow-down h-4 w-4 shrink-0" aria-hidden="true" />
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── Scene 3 Copy Beat (Pre-Dawn Window Pocket — Juku Support & Bridge to Portal) ── */}
                <div
                    ref={(el) => {
                        copyRefs.current[2] = el;
                    }}
                    className="nb3-copy-layer flex items-start justify-center px-6 pt-[clamp(6.2rem,14.5dvh,9.5rem)] sm:px-10"
                    style={{ opacity: 0, visibility: 'hidden', pointerEvents: 'none' }}
                >
                    <div className="nb3-soft-veil mx-auto flex w-full max-w-3xl flex-col items-center text-center">
                        <h2
                            className="e-display text-balance leading-[1.12] text-[#F8FAFC]"
                            style={{ fontSize: 'clamp(2.05rem, min(4.6vw, 7.2dvh), 3.9rem)' }}
                        >
                            教えることに、<br />もう一度集中する。
                        </h2>
                        <p
                            className="mx-auto mt-4 max-w-xl font-medium leading-[1.75] text-[#EDF2F7]"
                            style={{ fontSize: 'clamp(0.9rem, min(1.22vw, 1.95dvh), 1.04rem)' }}
                        >
                            小規模塾・独立する先生のHP制作、負担ゼロのAI導入、専用DXツール開発まで。現場を知るパートナーがひとつの窓口で伴走します。
                        </p>
                        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                            <Link
                                to="/for-juku"
                                className="e-btn-orange"
                                onClick={() => trackJukuCta('parallax_for_juku', '/for-juku')}
                            >
                                <span>学習塾支援を見る</span>
                                <ArrowRight className="e-arrow-right h-4 w-4 shrink-0" aria-hidden="true" />
                            </Link>
                            <a href="#pillars" className="e-btn-ghost">
                                <span>3つの領域・詳細へ</span>
                                <ArrowDown className="e-arrow-down h-4 w-4 shrink-0" aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Minimal Right-Edge Chapter Rail */}
                <nav
                    aria-label="ストーリーシーン切り替え"
                    className="absolute right-4 top-1/2 z-50 hidden -translate-y-1/2 flex-col items-end gap-3 md:flex lg:right-6"
                >
                    <div className="relative flex flex-col items-end gap-3.5 pr-3">
                        <span
                            className="pointer-events-none absolute bottom-1 right-0 top-1 w-px bg-white/25"
                            aria-hidden="true"
                        >
                            <span
                                ref={progressBarRef}
                                className="block h-full w-full origin-top bg-[#f15a24]"
                                style={{ transform: 'scaleY(0.06)' }}
                            />
                        </span>
                        {[
                            { label: '最適化', p: 0.0 },
                            { label: 'アプリ・講座', p: 0.5 },
                            { label: '学習塾支援', p: 0.92 },
                        ].map((item, idx) => {
                            const isCurrent = activeScene === idx;
                            return (
                                <button
                                    key={item.label}
                                    type="button"
                                    onClick={() => jumpToProgress(item.p)}
                                    aria-current={isCurrent ? 'step' : undefined}
                                    className={`group flex items-center gap-2 rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-[0.1em] transition ${
                                        isCurrent
                                            ? 'bg-[#141413]/80 text-white ring-1 ring-[#f15a24]/60 backdrop-blur-md'
                                            : 'text-white/65 hover:text-white'
                                    }`}
                                >
                                    <span>{item.label}</span>
                                    <span
                                        className={`h-1.5 w-1.5 rounded-full transition ${
                                            isCurrent ? 'scale-125 bg-[#f15a24]' : 'bg-white/45 group-hover:bg-white'
                                        }`}
                                    />
                                </button>
                            );
                        })}
                        <a
                            href="#pillars"
                            className="mt-1 flex items-center gap-1.5 rounded-full border border-white/20 bg-[#141413]/75 px-2.5 py-1 text-[11px] font-semibold text-white/80 backdrop-blur-md transition hover:border-white/50 hover:text-white"
                        >
                            <span>詳細へ</span>
                            <ArrowDown className="h-3 w-3" aria-hidden="true" />
                        </a>
                    </div>
                </nav>
            </div>
        </section>
    );
};
