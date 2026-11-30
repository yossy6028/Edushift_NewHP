import { lazy, Suspense, useState, useSyncExternalStore } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import {
    ArrowDown,
    ArrowRight,
    ArrowUpRight,
    Award,
    BookOpenCheck,
    Building2,
    CalendarCheck2,
    CheckCircle2,
    ExternalLink,
    FileText,
    GraduationCap,
    Layers,
    Mail,
    MessageSquare,
    Quote,
    RefreshCw,
    ShieldCheck,
    SlidersHorizontal,
    Sparkles,
    Star,
    Video,
} from 'lucide-react';
import { HeaderScholarly } from '../components/scholarly/HeaderScholarly';
import { FooterScholarly } from '../components/scholarly/FooterScholarly';
import { CursorFX } from '../components/immersive/CursorFX';
import { CountUp } from '../components/CountUp';
import MetaTags, { SITE_BASE_URL } from '../components/MetaTags';
import {
    CONTACT_URLS,
    PARENT_FAQS,
    PRODUCT_URLS,
    STREET_ACADEMY_CODEX_SUPPLEMENT,
    STREET_ACADEMY_LECTURE_URL,
    STREET_ACADEMY_PRIMARY_LECTURE,
    STREET_ACADEMY_REVIEWS,
    STREET_ACADEMY_STATS,
    STREET_ACADEMY_TEACHER_URL,
} from '../data/portalContent';
import { trackJukuCta, trackParentCta, trackStreetAcademyCta } from '../utils/gtag';
import autoTensakuImg from '../assets/auto-tensaku-screenshot.jpg';
import founderImg from '../assets/founder.webp';
import '../styles/scholarly.css';
import '../styles/portal.css';
import '../styles/immersive.css';
import '../styles/kinetic-home.css';

const ParticleHero = lazy(() =>
    import('../components/immersive/ParticleHero').then((m) => ({ default: m.ParticleHero })),
);

const HERO_PARTICLE_PHRASES = [
    { text: 'OPTIMIZE' },
    { text: 'AI × STUDY' },
    { text: 'EduShift' },
];

const HOME_DESCRIPTION =
    'AIで、学びを最適化するEduShift。3教科AI質問『EduShift AIチューター』・国語記述AI添削『Taskal AI』・宿題仕分けプランナーの学習支援アプリ、保護者・講師向けAI活用講座（ストアカ★5.0）、学習塾特化HP制作・DX支援の3軸で教育をアップデートします。';

type AppTabId = 'tutor' | 'taskal' | 'planner';

const APP_TABS: {
    id: AppTabId;
    num: string;
    label: string;
    shortTag: string;
    priceTag: string;
    headlineLead: string;
    headlineTail: string;
    summary: string;
    chips: string[];
    ctaLabel: string;
    ctaUrl: string;
    gaId: string;
}[] = [
    {
        id: 'tutor',
        num: '01',
        label: 'AIチューター',
        shortTag: '算/数・英・国 3教科AI質問',
        priceTag: '初回5問無料・月額¥980〜',
        headlineLead: '手元のテキストを撮るだけ。',
        headlineTail: '受験ルール準拠の3教科AI家庭教師。',
        summary:
            '中学受験算数の方程式(x,y)完全禁止＆SVG図解、高校受験の既習範囲ガード＆SVOC分解を搭載。段階ヒント⇄即全開解説を1タップ切替。',
        chips: ['最大3枚スキャン', '方程式(x,y)禁止', '買切¥1,480〜あり'],
        ctaLabel: '3教科サンプル＆初回5問無料で試す',
        ctaUrl: PRODUCT_URLS.aiTutorHero,
        gaId: 'apps_stage_ai_tutor',
    },
    {
        id: 'taskal',
        num: '02',
        label: 'Taskal AI',
        shortTag: '国語記述・作文 30秒AI添削',
        priceTag: '初回6回無料・月額¥480〜',
        headlineLead: '縦書きノート写真から約30秒。',
        headlineTail: '部分点と満点書き直し例を即提示。',
        summary:
            '親が採点しにくい中学・高校入試の国語記述を「内容・表現・構成」の3軸で即時採点。減点理由までその夜のうちに復習できます。',
        chips: ['縦書き・PDF対応', '約30秒で3軸採点', '買切¥1,980〜あり'],
        ctaLabel: '1タップ採点見本＆無料体験へ',
        ctaUrl: PRODUCT_URLS.taskalGradingHero,
        gaId: 'apps_stage_taskal',
    },
    {
        id: 'planner',
        num: '03',
        label: '宿題仕分けプランナー',
        shortTag: '入試・定期テスト逆算スケジュール',
        priceTag: '完全無料・登録不要 ¥0',
        headlineLead: '膨大な塾宿題をA/B/C自動仕分け。',
        headlineTail: '崩れた日も1タップで再配分。',
        summary:
            '残り日数と学習時間から「絶対死守・余力・今週は封印」を30秒で整理。週2コマの予備枠で、計画倒れを構造から防ぎます。',
        chips: ['登録不要・完全無料', '週2コマ予備枠', '1タップ再配分'],
        ctaLabel: '無料で今週の宿題を仕分ける',
        ctaUrl: PRODUCT_URLS.studyPlannerHero,
        gaId: 'apps_stage_study_planner',
    },
];

const MARQUEE_ITEMS = [
    '01 · 学習支援AIアプリ',
    '方程式(x,y)禁止 SVG図解',
    '国語記述 30秒AI添削',
    '02 · AI活用オンライン講座',
    'ストアカ 開催12回・評価★5.0',
    '答えを先に見せないヒント設計',
    '03 · 学習塾HP制作＆DX支援',
    'AI経由流入 約5.7倍',
    '家庭学習AIパートナー 初期¥0',
];

const canRunWebGL = () => {
    if (typeof window === 'undefined') return false;
    try {
        return (
            !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
            !!document.createElement('canvas').getContext('webgl2')
        );
    } catch {
        return false;
    }
};

const subscribeEmpty = () => () => {};

let cachedWebGL: boolean | null = null;
const getClientWebGL = () => {
    if (cachedWebGL === null) {
        cachedWebGL = canRunWebGL();
    }
    return cachedWebGL;
};

export const HomePortal = () => {
    const [activeApp, setActiveApp] = useState<AppTabId>('tutor');
    const enableParticles = useSyncExternalStore(subscribeEmpty, getClientWebGL, () => false);

    const { scrollY } = useScroll();
    const heroOrbY = useTransform(scrollY, [0, 700], [0, 120]);
    const heroContentOpacity = useTransform(scrollY, [0, 620], [1, 0.3]);

    const currentApp = APP_TABS.find((t) => t.id === activeApp) ?? APP_TABS[0];

    const homeJsonLd = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        '@id': `${SITE_BASE_URL}/#faq`,
        mainEntity: PARENT_FAQS.map((faq) => ({
            '@type': 'Question',
            name: faq.q,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.a,
            },
        })),
    };

    return (
        <div className="theme-scholarly bg-white text-[#111827] selection:bg-[#00d4c8]/25 selection:text-[#0b1b3a]">
            <MetaTags description={HOME_DESCRIPTION} url="/" jsonLd={homeJsonLd} />

            <CursorFX />

            <a href="#main-content" className="p-skip-link">
                本文へ移動
            </a>

            <HeaderScholarly mode="home" />

            <main id="main-content" className="k-main" tabIndex={-1}>
                {/* =========================================================
                    HERO — Full-bleed Kinetic Motion Stage
                   ========================================================= */}
                <section className="k-hero">
                    {/* Layer 1: Ambient Classroom Motion Video + Dark Scrim */}
                    <div className="k-hero-video-wrap" aria-hidden="true">
                        <video
                            className="k-hero-video"
                            src="/videos/edushift-hero-classroom.mp4"
                            autoPlay
                            muted
                            loop
                            playsInline
                            preload="metadata"
                        />
                        <div className="k-hero-scrim" />
                    </div>

                    {/* Layer 2: Breathing Aurora Orbs + Architectural Grid */}
                    <div className="k-aurora k-aurora--teal" aria-hidden="true" />
                    <div className="k-aurora k-aurora--blue" aria-hidden="true" />
                    <div className="k-hero-grid" aria-hidden="true" />

                    {/* Layer 3: Three.js 3D Particle Morph Canvas (client-only after hydration) */}
                    {enableParticles && (
                        <Suspense fallback={null}>
                            <ParticleHero phrases={HERO_PARTICLE_PHRASES} />
                        </Suspense>
                    )}

                    {/* Layer 4: Kinetic Orbital SVG Motion Graphic (Top-Right Ambient) */}
                    <motion.div
                        style={{ y: heroOrbY }}
                        className="pointer-events-none absolute -right-24 top-16 z-[1] hidden h-[520px] w-[520px] opacity-40 lg:block"
                        aria-hidden="true"
                    >
                        <svg viewBox="0 0 400 400" className="h-full w-full">
                            <defs>
                                <linearGradient id="k-ring-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor="#5ce8df" stopOpacity="0.8" />
                                    <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.2" />
                                    <stop offset="100%" stopColor="#5ce8df" stopOpacity="0.6" />
                                </linearGradient>
                            </defs>
                            <g className="k-orbit-spin">
                                <circle
                                    cx="200"
                                    cy="200"
                                    r="172"
                                    fill="none"
                                    stroke="url(#k-ring-grad)"
                                    strokeWidth="1"
                                    strokeDasharray="6 10"
                                />
                                <circle cx="372" cy="200" r="4" fill="#5ce8df" />
                                <circle cx="28" cy="200" r="3" fill="#38bdf8" />
                            </g>
                            <g className="k-orbit-spin-rev">
                                <circle
                                    cx="200"
                                    cy="200"
                                    r="122"
                                    fill="none"
                                    stroke="rgba(255,255,255,0.16)"
                                    strokeWidth="1"
                                    strokeDasharray="24 14"
                                />
                                <circle cx="200" cy="78" r="3.5" fill="#7df9f0" />
                            </g>
                            <circle
                                cx="200"
                                cy="200"
                                r="72"
                                fill="none"
                                stroke="rgba(92,232,223,0.22)"
                                strokeWidth="1"
                            />
                        </svg>
                    </motion.div>

                    {/* Layer 5: Foreground Editorial Copy & 3-Pillar Interactive Dock */}
                    <motion.div style={{ opacity: heroContentOpacity }} className="s-container relative z-10">
                        <div className="max-w-4xl">
                            <motion.div
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                                className="inline-flex items-center gap-2 rounded-full border border-[#5ce8df]/30 bg-white/[0.07] px-4 py-1.5 text-[11.5px] font-bold tracking-[0.16em] text-[#7df9f0] backdrop-blur-md"
                            >
                                <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#5ce8df]" aria-hidden="true" />
                                <span>EDUSHIFT · AI × EDUCATION STUDIO</span>
                            </motion.div>

                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                                className="p-serif mt-6 text-[42px] font-bold leading-[1.16] tracking-[-0.03em] text-white sm:text-[60px] lg:text-[78px]"
                            >
                                <span className="block">AIで、学びを</span>
                                <span className="k-gradient-text mt-1 inline-block">最適化する。</span>
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                                className="mt-6 max-w-2xl text-[15px] leading-[1.85] text-white/78 sm:text-[17px]"
                            >
                                家庭学習AIアプリ、保護者・講師向け実践講座、学習塾のWeb・DX支援。
                                <br className="hidden sm:inline" />
                                教育現場20年の知見を、迷いのない学習体験へ。
                            </motion.p>

                            {/* Hero Main Actions (App-First Flagship CTA + Scroll to 3 Pillars) */}
                            <motion.div
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.7, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
                                className="mt-8 flex flex-wrap items-center gap-3.5"
                            >
                                <a
                                    href={PRODUCT_URLS.aiTutorHero}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    data-magnetic
                                    className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[linear-gradient(120deg,#00d4c8_0%,#1f8ef1_100%)] px-7 py-4 text-sm font-bold text-white shadow-[0_14px_34px_rgba(0,212,200,0.34)] transition hover:-translate-y-0.5 hover:brightness-110 sm:text-[15px]"
                                    onClick={() =>
                                        trackParentCta('hero_ai_tutor', PRODUCT_URLS.aiTutorHero)
                                    }
                                >
                                    <span>AIチューターを無料で試す</span>
                                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                                </a>
                                <a
                                    href="#apps"
                                    className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/[0.08] px-6 py-4 text-sm font-semibold text-white backdrop-blur-md transition hover:border-[#5ce8df]/60 hover:bg-white/[0.14]"
                                >
                                    <span>3つの領域を見る</span>
                                    <ArrowDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                                </a>
                            </motion.div>
                        </div>

                        {/* Interactive 3-Category Glassmorphic Dock */}
                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
                            className="mt-12 grid gap-4 md:grid-cols-3"
                        >
                            {[
                                {
                                    num: '01',
                                    title: 'アプリによる学習支援',
                                    desc: '3教科AI質問・国語記述30秒添削・宿題仕分け',
                                    tag: '初回無料・登録不要あり',
                                    href: '#apps',
                                    Icon: Sparkles,
                                },
                                {
                                    num: '02',
                                    title: 'AIの活用講座',
                                    desc: '保護者・受験生・講師向け 60分オンライン実践',
                                    tag: 'ストアカ 開催12回・★5.0',
                                    href: '#courses',
                                    Icon: GraduationCap,
                                },
                                {
                                    num: '03',
                                    title: '学習塾支援',
                                    desc: '塾特化HP制作・負担ゼロAI導入・業務DX',
                                    tag: '初期¥19,800〜 / パートナー¥0',
                                    href: '#juku',
                                    Icon: Building2,
                                },
                            ].map(({ num, title, desc, tag, href, Icon }) => (
                                <a key={num} href={href} className="k-pillar-card group block p-5 sm:p-6">
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-[#7df9f0]">
                                            <Icon className="h-4 w-4" aria-hidden="true" />
                                            <span>PILLAR {num}</span>
                                        </span>
                                        <ArrowRight
                                            className="h-4 w-4 text-white/45 transition duration-300 group-hover:translate-x-1 group-hover:text-[#7df9f0]"
                                            aria-hidden="true"
                                        />
                                    </div>
                                    <h2 className="p-serif mt-3 text-lg font-bold text-white sm:text-xl">
                                        {title}
                                    </h2>
                                    <p className="mt-1.5 text-xs leading-relaxed text-white/70">{desc}</p>
                                    <span className="mt-3.5 inline-block rounded-full border border-white/15 bg-white/[0.07] px-2.5 py-1 text-[10.5px] font-semibold text-white/85">
                                        {tag}
                                    </span>
                                </a>
                            ))}
                        </motion.div>

                        {/* Bottom Bar: Non-Linked Authority Badge + Scroll Indicator */}
                        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                            <div className="inline-flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs text-white/80">
                                <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/35 bg-amber-400/15 px-2.5 py-0.5 font-bold text-amber-300">
                                    <Star className="h-3 w-3 fill-amber-300 text-amber-300" aria-hidden="true" />
                                    <span>評価 {STREET_ACADEMY_STATS.rating}</span>
                                </span>
                                <span className="font-medium">
                                    {STREET_ACADEMY_STATS.authoritySummary}
                                    <span className="mx-2 text-white/30" aria-hidden="true">
                                        ｜
                                    </span>
                                    ストアカAI学習講座 開催{STREET_ACADEMY_STATS.eventsHeld}・受講
                                    {STREET_ACADEMY_STATS.studentsCount}
                                </span>
                            </div>

                            <div className="hidden items-center gap-3 text-[10px] font-bold tracking-[0.22em] text-white/50 sm:flex" aria-hidden="true">
                                <span>SCROLL</span>
                                <span className="k-scroll-line" />
                            </div>
                        </div>
                    </motion.div>
                </section>

                {/* Subtle Kinetic Marquee Strip */}
                <div className="k-marquee" aria-hidden="true">
                    <div className="k-marquee-track">
                        {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
                            <span
                                key={`${item}-${i}`}
                                className="inline-flex items-center gap-3 text-xs font-semibold tracking-[0.12em] text-white/70"
                            >
                                <span className="h-1.5 w-1.5 rounded-full bg-[#00d4c8]" />
                                <span>{item}</span>
                            </span>
                        ))}
                    </div>
                </div>

                {/* =========================================================
                    PILLAR 01 — アプリによる学習支援 (#apps)
                   ========================================================= */}
                <section id="apps" className="relative overflow-hidden bg-white py-20 sm:py-28 scroll-mt-20">
                    {/* Backward-compatible anchor targets */}
                    <span id="tools" className="sr-only" aria-hidden="true" />
                    <span id="scenes" className="sr-only" aria-hidden="true" />
                    <span id="pricing" className="sr-only" aria-hidden="true" />

                    <div className="s-container">
                        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.25 }}
                                transition={{ duration: 0.6 }}
                                className="max-w-xl"
                            >
                                <p className="p-eyebrow">01 · LEARNING APPS</p>
                                <h2 className="p-h2">アプリによる学習支援</h2>
                                <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">
                                    中学受験・高校受験の「質問・記述採点・宿題計画」を、すぐ試せる3つのAIアプリで最適化。
                                </p>
                            </motion.div>

                            {/* Interactive Spring-Animated App Switcher */}
                            <div
                                role="tablist"
                                aria-label="学習支援アプリの切り替え"
                                className="inline-flex shrink-0 flex-wrap gap-1 rounded-2xl border border-[#0b1b3a]/10 bg-[#f1f5f9] p-1.5 sm:flex-nowrap"
                            >
                                {APP_TABS.map((tab) => {
                                    const active = tab.id === activeApp;
                                    return (
                                        <button
                                            key={tab.id}
                                            type="button"
                                            role="tab"
                                            aria-selected={active}
                                            onClick={() => setActiveApp(tab.id)}
                                            className={`relative whitespace-nowrap rounded-xl px-3.5 py-2.5 text-xs font-bold transition sm:text-[13px] ${
                                                active
                                                    ? 'text-white'
                                                    : 'text-[#334155] hover:text-[#0b1b3a]'
                                            }`}
                                        >
                                            {active && (
                                                <motion.span
                                                    layoutId="activeAppPill"
                                                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                                                    className="absolute inset-0 rounded-xl bg-[#0b1b3a] shadow-md"
                                                />
                                            )}
                                            <span className="relative z-10 flex items-center gap-1.5">
                                                <span className={active ? 'text-[#5ce8df]' : 'text-[#008084]'}>
                                                    {tab.num}
                                                </span>
                                                <span>{tab.label}</span>
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Interactive Animated Stage */}
                        <div className="mt-10 overflow-hidden rounded-[28px] border border-[#0b1b3a]/12 bg-[linear-gradient(145deg,#ffffff_0%,#f4faf9_100%)] shadow-[0_24px_60px_-24px_rgba(11,27,58,0.14)]">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={currentApp.id}
                                    initial={{ opacity: 0, y: 14 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                                    className="grid items-stretch lg:grid-cols-[1.02fr_0.98fr]"
                                >
                                    {/* Left: Interactive Motion Graphic Visual */}
                                    <div className="relative flex flex-col justify-center overflow-hidden bg-[linear-gradient(145deg,#07142e_0%,#0f2c59_58%,#0a4a57_100%)] p-7 text-white sm:p-10">
                                        {currentApp.id === 'tutor' && (
                                            <div className="rounded-2xl border border-white/15 bg-white/95 p-5 text-[#0b1b3a] shadow-2xl">
                                                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                                                    <div>
                                                        <p className="text-[10px] font-bold tracking-[0.14em] text-[#008084]">
                                                            LIVE MOTION PREVIEW · 3教科スキャン
                                                        </p>
                                                        <p className="mt-0.5 text-sm font-bold">
                                                            算数・数学 ／ 英語 ／ 国語
                                                        </p>
                                                    </div>
                                                    <span className="rounded-full bg-[#0b1b3a] px-2.5 py-1 text-[10px] font-bold text-[#7df9f0]">
                                                        方程式(x,y)禁止
                                                    </span>
                                                </div>

                                                <div className="mt-3 grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1 text-[11px] font-bold">
                                                    <div className="flex items-center justify-center gap-1 rounded-lg bg-[#0b1b3a] py-1.5 text-white">
                                                        <SlidersHorizontal className="h-3 w-3 text-[#7df9f0]" />
                                                        <span>生徒：段階ヒント</span>
                                                    </div>
                                                    <div className="flex items-center justify-center rounded-lg py-1.5 text-[#475569]">
                                                        <span>保護者：即全開解説</span>
                                                    </div>
                                                </div>

                                                {/* Animated SVG Line-Segment Diagram */}
                                                <div className="mt-3.5 rounded-xl border border-[#00a4a8]/30 bg-[#f2fbfa] p-3.5">
                                                    <p className="text-[10.5px] font-bold text-[#007a7e]">
                                                        中学受験算数 · 線分図SVG自動生成
                                                    </p>
                                                    <svg
                                                        viewBox="0 0 280 58"
                                                        className="mt-2 h-auto w-full"
                                                        role="img"
                                                        aria-label="方程式を使わない線分図のアニメーション図解"
                                                    >
                                                        <text x="4" y="18" fontSize="10" fontWeight="700" fill="#0b1b3a">
                                                            兄
                                                        </text>
                                                        <motion.rect
                                                            x="24"
                                                            y="9"
                                                            height="12"
                                                            rx="3"
                                                            fill="#00a4a8"
                                                            fillOpacity="0.25"
                                                            stroke="#008084"
                                                            strokeWidth="1.3"
                                                            initial={{ width: 0 }}
                                                            animate={{ width: 142 }}
                                                            transition={{ duration: 0.7, ease: 'easeOut' }}
                                                        />
                                                        <motion.rect
                                                            x="166"
                                                            y="9"
                                                            height="12"
                                                            rx="3"
                                                            fill="#1565c0"
                                                            fillOpacity="0.2"
                                                            stroke="#1565c0"
                                                            strokeWidth="1.3"
                                                            strokeDasharray="3 2"
                                                            initial={{ width: 0 }}
                                                            animate={{ width: 66 }}
                                                            transition={{ duration: 0.55, delay: 0.35, ease: 'easeOut' }}
                                                        />
                                                        <text
                                                            x="199"
                                                            y="18"
                                                            textAnchor="middle"
                                                            fontSize="9"
                                                            fontWeight="700"
                                                            fill="#0d47a1"
                                                        >
                                                            差 6こ
                                                        </text>
                                                        <text x="4" y="44" fontSize="10" fontWeight="700" fill="#0b1b3a">
                                                            弟
                                                        </text>
                                                        <motion.rect
                                                            x="24"
                                                            y="35"
                                                            height="12"
                                                            rx="3"
                                                            fill="#00a4a8"
                                                            fillOpacity="0.25"
                                                            stroke="#008084"
                                                            strokeWidth="1.3"
                                                            initial={{ width: 0 }}
                                                            animate={{ width: 142 }}
                                                            transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
                                                        />
                                                        <text
                                                            x="95"
                                                            y="44"
                                                            textAnchor="middle"
                                                            fontSize="9"
                                                            fontWeight="700"
                                                            fill="#007a7e"
                                                        >
                                                            同じ長さ（①）
                                                        </text>
                                                        <motion.path
                                                            d="M240 12 L246 12 L246 44 L240 44"
                                                            fill="none"
                                                            stroke="#0b1b3a"
                                                            strokeWidth="1.3"
                                                            initial={{ pathLength: 0 }}
                                                            animate={{ pathLength: 1 }}
                                                            transition={{ duration: 0.5, delay: 0.5 }}
                                                        />
                                                        <text x="251" y="31" fontSize="9.5" fontWeight="700" fill="#0b1b3a">
                                                            計24
                                                        </text>
                                                    </svg>
                                                </div>

                                                <div className="mt-3 flex flex-wrap gap-2 text-[10.5px] font-bold">
                                                    <span className="rounded-lg bg-[#eef5fc] px-2.5 py-1 text-[#1565c0]">
                                                        英語 SVOC分解
                                                    </span>
                                                    <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-[#334155]">
                                                        学年別既習範囲ガード
                                                    </span>
                                                </div>
                                            </div>
                                        )}

                                        {currentApp.id === 'taskal' && (
                                            <div className="relative">
                                                <div className="overflow-hidden rounded-2xl border border-white/20 bg-white shadow-2xl">
                                                    <img
                                                        src={autoTensakuImg}
                                                        alt="国語記述AI添削 Taskal AI の採点画面"
                                                        loading="lazy"
                                                        className="block h-auto w-full object-cover"
                                                    />
                                                </div>
                                                <motion.div
                                                    initial={{ opacity: 0, scale: 0.9, y: 12 }}
                                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                                    transition={{ duration: 0.45, delay: 0.15 }}
                                                    className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-md"
                                                >
                                                    <div className="flex items-center gap-3">
                                                        <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#00d4c8]/20 text-base font-extrabold text-[#7df9f0]">
                                                            8/10
                                                        </span>
                                                        <div>
                                                            <p className="text-xs font-bold text-white">
                                                                約30秒で3軸採点＋満点書き直し例
                                                            </p>
                                                            <p className="text-[11px] text-white/70">
                                                                内容 4/5 ・ 表現 2/3 ・ 構成 2/2
                                                            </p>
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            </div>
                                        )}

                                        {currentApp.id === 'planner' && (
                                            <div className="rounded-2xl border border-white/15 bg-white/95 p-5 text-[#0b1b3a] shadow-2xl">
                                                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                                                    <div>
                                                        <p className="text-[10px] font-bold tracking-[0.14em] text-[#008084]">
                                                            WEEKLY AUTO-TRIAGE
                                                        </p>
                                                        <p className="mt-0.5 text-sm font-bold">
                                                            宿題A/B/C仕分け ＆ 予備枠2コマ
                                                        </p>
                                                    </div>
                                                    <span className="rounded-full bg-[#008084] px-2.5 py-1 text-[10px] font-bold text-white">
                                                        30秒生成
                                                    </span>
                                                </div>

                                                <div className="mt-4 space-y-3 text-xs">
                                                    {[
                                                        {
                                                            label: 'A 絶対死守（得点源・基礎）',
                                                            pct: '55%',
                                                            color: 'bg-[#00a4a8]',
                                                            delay: 0.1,
                                                        },
                                                        {
                                                            label: 'B 余力（応用・発展）',
                                                            pct: '30%',
                                                            color: 'bg-[#1565c0]',
                                                            delay: 0.25,
                                                        },
                                                        {
                                                            label: 'C 今週は封印（睡眠死守）',
                                                            pct: '15%',
                                                            color: 'bg-slate-400',
                                                            delay: 0.4,
                                                        },
                                                    ].map((bar) => (
                                                        <div key={bar.label}>
                                                            <div className="flex justify-between font-bold text-[#1e293b]">
                                                                <span>{bar.label}</span>
                                                                <span>{bar.pct}</span>
                                                            </div>
                                                            <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-slate-100">
                                                                <motion.div
                                                                    className={`h-full rounded-full ${bar.color}`}
                                                                    initial={{ width: 0 }}
                                                                    animate={{ width: bar.pct }}
                                                                    transition={{
                                                                        duration: 0.7,
                                                                        delay: bar.delay,
                                                                        ease: [0.22, 1, 0.36, 1],
                                                                    }}
                                                                />
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>

                                                <div className="mt-5 flex items-center justify-between rounded-xl border border-[#00a4a8]/35 bg-[#eaf8f7] px-3.5 py-2.5 text-xs font-bold text-[#007a7e]">
                                                    <span className="flex items-center gap-1.5">
                                                        <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                                                        今日崩れた！→ 残り日程へ1タップ再配分
                                                    </span>
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {/* Right: Concise Value & Action */}
                                    <div className="flex flex-col justify-between p-7 sm:p-10">
                                        <div>
                                            <div className="flex flex-wrap items-center gap-2">
                                                <span className="rounded-full bg-[#eaf8f7] px-3 py-1 text-[11px] font-bold text-[#007a7e]">
                                                    {currentApp.shortTag}
                                                </span>
                                                <span className="rounded-full bg-[#0b1b3a] px-3 py-1 text-[11px] font-bold text-[#7df9f0]">
                                                    {currentApp.priceTag}
                                                </span>
                                            </div>

                                            <h3 className="p-serif mt-4 text-2xl font-bold leading-snug text-[#0b1b3a] sm:text-[26px]">
                                                <span className="inline-block">{currentApp.headlineLead}</span>
                                                <span className="inline-block">{currentApp.headlineTail}</span>
                                            </h3>

                                            <p className="mt-4 text-[15px] leading-[1.85] text-[#374151]">
                                                {currentApp.summary}
                                            </p>

                                            <div className="mt-6 flex flex-wrap gap-2">
                                                {currentApp.chips.map((chip) => (
                                                    <span
                                                        key={chip}
                                                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#0b1b3a]/10 bg-white px-3.5 py-2 text-xs font-bold text-[#0b1b3a] shadow-sm"
                                                    >
                                                        <CheckCircle2
                                                            className="h-3.5 w-3.5 text-[#00a4a8]"
                                                            aria-hidden="true"
                                                        />
                                                        <span>{chip}</span>
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="mt-8 flex flex-wrap items-center gap-3">
                                            <a
                                                href={currentApp.ctaUrl}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                data-magnetic
                                                className="p-btn-primary w-full sm:w-auto"
                                                onClick={() =>
                                                    trackParentCta(currentApp.gaId, currentApp.ctaUrl)
                                                }
                                            >
                                                <span>{currentApp.ctaLabel}</span>
                                                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                                            </a>
                                        </div>
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        {/* Quick 1-Tap Direct Launch Dock for All 3 Apps + Upcoming */}
                        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                            {[
                                {
                                    title: 'EduShift AIチューター',
                                    sub: '初回5問無料 / 月額¥980〜',
                                    url: PRODUCT_URLS.aiTutorTools,
                                    ga: 'dock_ai_tutor',
                                    Icon: MessageSquare,
                                },
                                {
                                    title: 'Taskal AI（国語記述）',
                                    sub: '初回6回無料 / 月額¥480〜',
                                    url: PRODUCT_URLS.taskalGradingTools,
                                    ga: 'dock_taskal',
                                    Icon: FileText,
                                },
                                {
                                    title: '宿題仕分けプランナー',
                                    sub: '完全無料・登録不要 ¥0',
                                    url: PRODUCT_URLS.studyPlannerTools,
                                    ga: 'dock_planner',
                                    Icon: CalendarCheck2,
                                },
                            ].map(({ title, sub, url, ga, Icon }) => (
                                <a
                                    key={title}
                                    href={url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group flex items-center justify-between gap-3 rounded-2xl border border-[#0b1b3a]/10 bg-[#f8fafc] px-4 py-3.5 transition hover:border-[#00a4a8]/50 hover:bg-white hover:shadow-md"
                                    onClick={() => trackParentCta(ga, url)}
                                >
                                    <div className="flex items-center gap-3">
                                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white text-[#008084] shadow-sm">
                                            <Icon className="h-4 w-4" aria-hidden="true" />
                                        </span>
                                        <div>
                                            <p className="text-xs font-bold text-[#0b1b3a]">{title}</p>
                                            <p className="text-[11px] text-[#64748b]">{sub}</p>
                                        </div>
                                    </div>
                                    <ArrowUpRight
                                        className="h-4 w-4 shrink-0 text-[#94a3b8] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#008084]"
                                        aria-hidden="true"
                                    />
                                </a>
                            ))}

                            <div className="flex items-center justify-between gap-3 rounded-2xl border border-dashed border-[#0b1b3a]/15 bg-white px-4 py-3.5">
                                <div className="flex items-center gap-3">
                                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#f1f5f9] text-[#475569]">
                                        <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
                                    </span>
                                    <div>
                                        <p className="text-xs font-bold text-[#0b1b3a]">ことば・熟語 10問AI</p>
                                        <p className="text-[11px] text-[#64748b]">一部教室で運用中</p>
                                    </div>
                                </div>
                                <span className="rounded-full bg-[#0b1b3a]/5 px-2.5 py-0.5 text-[10px] font-bold text-[#0b1b3a]">
                                    順次公開
                                </span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* =========================================================
                    PILLAR 02 — AIの活用講座（保護者・講師向け）(#courses)
                   ========================================================= */}
                <section
                    id="courses"
                    className="relative overflow-hidden bg-[#060f24] py-20 text-white sm:py-28 scroll-mt-20"
                >
                    <div
                        className="pointer-events-none absolute inset-0 opacity-45"
                        style={{
                            background:
                                'radial-gradient(circle at 12% 20%, rgba(0, 212, 200, 0.22), transparent 44%), radial-gradient(circle at 88% 78%, rgba(46, 168, 255, 0.22), transparent 48%)',
                        }}
                        aria-hidden="true"
                    />
                    <div className="k-hero-grid opacity-60" aria-hidden="true" />

                    <div className="s-container relative z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.6 }}
                            className="max-w-3xl"
                        >
                            <p className="inline-flex items-center gap-2.5 text-xs font-bold tracking-[0.16em] text-[#7df9f0]">
                                <span className="h-[2px] w-7 bg-[#00d4c8]" aria-hidden="true" />
                                <span>02 · AI LECTURES · 保護者・講師向け</span>
                            </p>
                            <h2 className="p-serif mt-3 text-[28px] font-bold leading-snug text-white sm:text-[40px]">
                                AIの活用講座（保護者・講師向け）
                            </h2>
                            <p className="mt-3 text-[15px] leading-relaxed text-white/75">
                                丸写しにさせない「答えを先に見せないヒント設計」と「逆算復習の型」を、オンライン60分で直接レクチャー。
                            </p>
                        </motion.div>

                        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-[0.88fr_1.12fr]">
                            {/* Left: Animated Kinetic Track Record & Real Reviews */}
                            <motion.div
                                initial={{ opacity: 0, x: -16 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.6 }}
                                className="flex flex-col justify-between rounded-[28px] border border-white/14 bg-white/[0.06] p-7 backdrop-blur-md sm:p-8"
                            >
                                <div>
                                    <div className="inline-flex items-center gap-1.5 rounded-full border border-[#7df9f0]/30 bg-white/10 px-3 py-1 text-[11px] font-bold text-[#7df9f0]">
                                        <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                        <span>ストアカ公式実績（{STREET_ACADEMY_STATS.asOf}）</span>
                                    </div>

                                    <p className="p-serif mt-4 text-base font-bold text-white sm:text-lg">
                                        {STREET_ACADEMY_STATS.pageTitle}
                                    </p>
                                    <p className="mt-1 text-xs leading-6 text-white/65">
                                        講師：{STREET_ACADEMY_STATS.instructorName}（
                                        {STREET_ACADEMY_STATS.authoritySummary}）
                                    </p>

                                    <dl className="mt-5 grid grid-cols-3 gap-3">
                                        <div className="rounded-2xl border border-white/12 bg-white/[0.06] p-3.5 text-center">
                                            <dt className="text-[10.5px] font-semibold text-white/65">開催</dt>
                                            <dd className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">
                                                <CountUp value={12} />
                                                <span className="ml-0.5 text-xs font-bold">回</span>
                                            </dd>
                                        </div>
                                        <div className="rounded-2xl border border-white/12 bg-white/[0.06] p-3.5 text-center">
                                            <dt className="text-[10.5px] font-semibold text-white/65">受講</dt>
                                            <dd className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">
                                                <CountUp value={13} />
                                                <span className="ml-0.5 text-xs font-bold">名</span>
                                            </dd>
                                        </div>
                                        <div className="rounded-2xl border border-amber-300/35 bg-amber-400/15 p-3.5 text-center">
                                            <dt className="text-[10.5px] font-semibold text-amber-100">評価</dt>
                                            <dd className="mt-1 text-2xl font-extrabold text-amber-300 sm:text-3xl">
                                                {STREET_ACADEMY_STATS.rating}
                                            </dd>
                                        </div>
                                    </dl>
                                </div>

                                <div className="mt-6 space-y-3 border-t border-white/12 pt-5">
                                    {STREET_ACADEMY_REVIEWS.map((review) => (
                                        <blockquote
                                            key={review.quote}
                                            className="rounded-2xl border border-white/12 bg-white/[0.06] p-4"
                                        >
                                            <div className="flex items-start gap-2.5">
                                                <Quote
                                                    className="mt-0.5 h-4 w-4 shrink-0 text-[#7df9f0]"
                                                    aria-hidden="true"
                                                />
                                                <div>
                                                    <p className="text-[13px] font-semibold leading-relaxed text-white">
                                                        「{review.quote}」
                                                    </p>
                                                    <footer className="mt-1 flex items-center gap-2 text-[11px] text-white/65">
                                                        <span className="font-bold text-amber-300" aria-label="5点満点中5点">
                                                            ★★★★★
                                                        </span>
                                                        <span>{review.meta}</span>
                                                    </footer>
                                                </div>
                                            </div>
                                        </blockquote>
                                    ))}
                                </div>
                            </motion.div>

                            {/* Right: Single Focused CTA Card (Main CTA unified to STREET_ACADEMY_LECTURE_URL) */}
                            <motion.article
                                initial={{ opacity: 0, x: 16 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.6 }}
                                className="flex flex-col justify-between rounded-[28px] border border-white/20 bg-white p-7 text-[#0b1b3a] shadow-[0_24px_60px_rgba(0,0,0,0.35)] sm:p-9"
                            >
                                <div>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="rounded-full bg-[#0b1b3a] px-3 py-1 text-[11px] font-bold text-white">
                                            {STREET_ACADEMY_PRIMARY_LECTURE.categoryBadge}
                                        </span>
                                        <span className="inline-flex items-center gap-1 rounded-full bg-[#eaf8f7] px-3 py-1 text-[11px] font-bold text-[#007a7e]">
                                            <Video className="h-3 w-3 shrink-0" aria-hidden="true" />
                                            {STREET_ACADEMY_PRIMARY_LECTURE.formatBadge}
                                        </span>
                                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-[11px] font-bold text-amber-800 ring-1 ring-amber-200">
                                            <Star
                                                className="h-3 w-3 fill-amber-500 text-amber-500"
                                                aria-hidden="true"
                                            />
                                            {STREET_ACADEMY_PRIMARY_LECTURE.highlightBadge}
                                        </span>
                                    </div>

                                    <h3 className="p-serif mt-4 text-2xl font-bold leading-snug text-[#0b1b3a] sm:text-[26px]">
                                        <span className="inline-block">
                                            {STREET_ACADEMY_PRIMARY_LECTURE.headlineLead}
                                        </span>
                                        <span className="inline-block">
                                            {STREET_ACADEMY_PRIMARY_LECTURE.headlineTail}
                                        </span>
                                    </h3>

                                    <p className="mt-2 inline-block rounded-lg bg-[#f8fafc] px-3 py-1.5 text-xs font-semibold text-[#475569] ring-1 ring-[#0b1b3a]/10">
                                        ストアカ掲載講座名：{STREET_ACADEMY_PRIMARY_LECTURE.officialTitle}
                                    </p>

                                    <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5 text-sm text-[#1e293b]">
                                        {STREET_ACADEMY_PRIMARY_LECTURE.points.map((point) => (
                                            <li key={point} className="flex items-start gap-2.5">
                                                <CheckCircle2
                                                    className="mt-0.5 h-4 w-4 shrink-0 text-[#00a4a8]"
                                                    aria-hidden="true"
                                                />
                                                <span>{point}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="mt-7">
                                    <a
                                        href={STREET_ACADEMY_LECTURE_URL}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        data-magnetic
                                        className="p-btn-navy w-full !text-[15px] sm:w-auto sm:!px-8"
                                        onClick={() =>
                                            trackStreetAcademyCta(
                                                STREET_ACADEMY_PRIMARY_LECTURE.gaId,
                                                STREET_ACADEMY_LECTURE_URL,
                                            )
                                        }
                                    >
                                        <span>{STREET_ACADEMY_PRIMARY_LECTURE.ctaLabel}</span>
                                        <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                                    </a>
                                    <p className="mt-3 text-[11.5px] leading-6 text-[#64748b]">
                                        ※ レビュー一覧は
                                        <a
                                            href={STREET_ACADEMY_TEACHER_URL}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="mx-1 font-semibold text-[#334155] underline decoration-[#94a3b8] underline-offset-4 hover:text-[#0b1b3a]"
                                            onClick={() =>
                                                trackStreetAcademyCta(
                                                    'staca_lecture_supplement_teacher_profile',
                                                    STREET_ACADEMY_TEACHER_URL,
                                                )
                                            }
                                        >
                                            ストアカ講師ページ
                                        </a>
                                        、家庭専用ツール自作の応用編は
                                        <a
                                            href={STREET_ACADEMY_CODEX_SUPPLEMENT.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="mx-1 font-semibold text-[#334155] underline decoration-[#94a3b8] underline-offset-4 hover:text-[#0b1b3a]"
                                            onClick={() =>
                                                trackStreetAcademyCta(
                                                    STREET_ACADEMY_CODEX_SUPPLEMENT.gaId,
                                                    STREET_ACADEMY_CODEX_SUPPLEMENT.url,
                                                )
                                            }
                                        >
                                            Codex活用講座（60分・¥3,000）
                                        </a>
                                        、塾講師向け個別研修は
                                        <Link
                                            to="/service/consulting"
                                            className="mx-1 font-semibold text-[#334155] underline decoration-[#94a3b8] underline-offset-4 hover:text-[#0b1b3a]"
                                            onClick={() =>
                                                trackJukuCta('courses_educator_consulting', '/service/consulting')
                                            }
                                        >
                                            スポットAI相談
                                        </Link>
                                        へ。
                                    </p>
                                </div>
                            </motion.article>
                        </div>
                    </div>
                </section>

                {/* =========================================================
                    PILLAR 03 — 学習塾支援 (#juku) — Asymmetric Motion Bento Grid
                   ========================================================= */}
                <section id="juku" className="bg-[#f6f9fc] py-20 sm:py-28 scroll-mt-20">
                    <div className="s-container">
                        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.25 }}
                                transition={{ duration: 0.6 }}
                                className="max-w-2xl"
                            >
                                <p className="p-eyebrow">03 · FOR JUKU &amp; EDUCATORS</p>
                                <h2 className="p-h2">学習塾支援</h2>
                                <p className="mt-3 text-[15px] leading-relaxed text-[#475569]">
                                    個人塾・小規模塾の集客と指導負担を、現実的なコストで一新します。
                                </p>
                            </motion.div>

                            <Link
                                to="/for-juku"
                                className="inline-flex items-center gap-2 text-sm font-bold text-[#0b1b3a] underline-offset-4 transition hover:text-[#008084] hover:underline"
                                onClick={() => trackJukuCta('juku_section_all_link', '/for-juku')}
                            >
                                <span>学習塾向けメニュー一覧へ</span>
                                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                            </Link>
                        </div>

                        <div className="mt-10 grid gap-6 lg:grid-cols-12">
                            {/* Bento Card A (Large Video-Backed): HP Production */}
                            <motion.article
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.2 }}
                                transition={{ duration: 0.6 }}
                                className="k-bento-card relative flex min-h-[340px] flex-col justify-between rounded-[28px] border border-[#0b1b3a]/12 bg-[#0b1b3a] p-7 text-white sm:p-9 lg:col-span-7"
                            >
                                <video
                                    src="/videos/edushift-ai-classroom.mp4"
                                    autoPlay
                                    muted
                                    loop
                                    playsInline
                                    preload="metadata"
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30"
                                />
                                <div
                                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(7,18,41,0.92)_0%,rgba(11,27,58,0.72)_58%,rgba(0,128,132,0.52)_100%)]"
                                    aria-hidden="true"
                                />

                                <div className="relative z-10">
                                    <span className="inline-block rounded-full border border-[#7df9f0]/35 bg-white/10 px-3 py-1 text-[11px] font-bold text-[#7df9f0]">
                                        学習塾特化HP制作・保守
                                    </span>
                                    <h3 className="p-serif mt-4 text-2xl font-bold leading-snug text-white sm:text-[28px]">
                                        初期 ¥19,800〜・保守月額 ¥980〜。
                                        <br />
                                        選ばれるモダン塾HPへ。
                                    </h3>
                                    <p className="mt-3 max-w-lg text-sm leading-7 text-white/80">
                                        契約縛りなし・更新代行＆自動監視込み。自社塾リニューアルではAI経由流入約5.7倍・問い合わせ約2.8倍を実測。
                                    </p>
                                </div>

                                <div className="relative z-10 mt-7 flex flex-wrap items-center gap-3">
                                    <Link
                                        to="/service/hp-production"
                                        className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-bold text-[#0b1b3a] shadow-lg transition hover:bg-[#eaf8f7]"
                                        onClick={() =>
                                            trackJukuCta('bento_hp_production', '/service/hp-production')
                                        }
                                    >
                                        <span>HP制作の詳細を見る</span>
                                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                                    </Link>
                                    <Link
                                        to="/works/ys-kokugo"
                                        className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-4 py-3 text-xs font-semibold text-white transition hover:bg-white/20"
                                    >
                                        <span>実測事例を見る</span>
                                    </Link>
                                </div>
                            </motion.article>

                            {/* Right Column Stack: Bento Card B + C */}
                            <div className="grid gap-6 lg:col-span-5">
                                {/* Bento Card B: Zero-Cost AI Partner */}
                                <motion.article
                                    initial={{ opacity: 0, y: 24 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{ duration: 0.6, delay: 0.08 }}
                                    className="k-bento-card flex flex-col justify-between rounded-[28px] border border-[#00a4a8]/30 bg-white p-7 shadow-sm"
                                >
                                    <div>
                                        <span className="inline-block rounded-full bg-[#eaf8f7] px-3 py-1 text-[11px] font-bold text-[#007a7e]">
                                            初期・固定費 ¥0 ／ 設定0分
                                        </span>
                                        <h3 className="p-serif mt-3.5 text-xl font-bold text-[#0b1b3a]">
                                            家庭学習AIパートナー制度
                                        </h3>
                                        <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                                            専用URLを配るだけで、テスト前・自習室の3教科質問パンクと記述添削を負担ゼロで導入。
                                        </p>
                                    </div>
                                    <Link
                                        to="/for-juku#ai-partner"
                                        className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#007a7e] transition hover:text-[#0b1b3a]"
                                        onClick={() =>
                                            trackJukuCta('bento_ai_partner', '/for-juku#ai-partner')
                                        }
                                    >
                                        <span>パートナー制度を見る</span>
                                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                                    </Link>
                                </motion.article>

                                {/* Bento Card C: DX / SNS Video / Consulting */}
                                <motion.article
                                    initial={{ opacity: 0, y: 24 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.2 }}
                                    transition={{ duration: 0.6, delay: 0.16 }}
                                    className="k-bento-card flex flex-col justify-between rounded-[28px] border border-[#0b1b3a]/12 bg-white p-7 shadow-sm"
                                >
                                    <div>
                                        <span className="inline-block rounded-full bg-[#eef5fc] px-3 py-1 text-[11px] font-bold text-[#0d47a1]">
                                            塾DX・動画・経営相談
                                        </span>
                                        <h3 className="p-serif mt-3.5 text-xl font-bold text-[#0b1b3a]">
                                            専用アプリ開発・SNS動画・AI相談
                                        </h3>
                                        <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                                            時間割自動生成・売上台帳・縦型リール制作・スポット相談（¥9,800〜）まで一貫対応。
                                        </p>
                                    </div>
                                    <div className="mt-5 flex flex-wrap gap-4 text-xs font-bold">
                                        <Link
                                            to="/service/dx-development"
                                            className="inline-flex items-center gap-1 text-[#0d47a1] hover:underline"
                                        >
                                            <span>塾DX</span>
                                            <ArrowRight className="h-3 w-3" aria-hidden="true" />
                                        </Link>
                                        <Link
                                            to="/service/sns-video"
                                            className="inline-flex items-center gap-1 text-[#0d47a1] hover:underline"
                                        >
                                            <span>SNS動画</span>
                                            <ArrowRight className="h-3 w-3" aria-hidden="true" />
                                        </Link>
                                        <Link
                                            to="/service/consulting"
                                            className="inline-flex items-center gap-1 text-[#0d47a1] hover:underline"
                                        >
                                            <span>スポット相談</span>
                                            <ArrowRight className="h-3 w-3" aria-hidden="true" />
                                        </Link>
                                    </div>
                                </motion.article>
                            </div>
                        </div>
                    </div>
                </section>

                {/* =========================================================
                    FOUNDER & COMPACT FAQ (#about-edushift / #faq)
                   ========================================================= */}
                <section id="about-edushift" className="bg-white py-20 sm:py-24 scroll-mt-20">
                    <div className="s-container">
                        <div className="grid items-start gap-8 lg:grid-cols-[1.08fr_0.92fr]">
                            {/* Founder Card */}
                            <div className="rounded-3xl border border-[#0b1b3a]/12 bg-[#f8fafc] p-7 sm:p-9">
                                <p className="p-eyebrow">DEVELOPER &amp; OPERATOR</p>
                                <div className="mt-2 flex flex-col gap-5 sm:flex-row sm:items-start">
                                    <img
                                        src={founderImg}
                                        alt="EduShift 代表 吉井勝彦"
                                        loading="lazy"
                                        className="h-20 w-20 shrink-0 rounded-2xl border border-[#0b1b3a]/12 object-cover"
                                    />
                                    <div>
                                        <p className="text-xs font-bold tracking-[0.06em] text-[#008084]">
                                            EduShift 代表 ／ 元高校教員・プロ受験国語講師
                                        </p>
                                        <h2 className="p-serif mt-1 text-2xl font-bold text-[#0b1b3a]">吉井 勝彦</h2>
                                        <p className="mt-2.5 text-sm leading-[1.85] text-[#374151]">
                                            大手進学塾で20年以上教室長・管理職を歴任し、独立後の中学受験オンライン指導は100名超。現場の指導設計・記述採点基準・学習計画基準をそのままAIアプリと講座・塾支援へ落とし込んでいます。
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                                    <div className="flex items-center gap-2.5 rounded-xl bg-white p-3.5 text-xs font-semibold text-[#0b1b3a] ring-1 ring-[#0b1b3a]/8">
                                        <ShieldCheck className="h-4 w-4 shrink-0 text-[#00a4a8]" aria-hidden="true" />
                                        <span>現役指導者による自社開発</span>
                                    </div>
                                    <div className="flex items-center gap-2.5 rounded-xl bg-white p-3.5 text-xs font-semibold text-[#0b1b3a] ring-1 ring-[#0b1b3a]/8">
                                        <Layers className="h-4 w-4 shrink-0 text-[#1565c0]" aria-hidden="true" />
                                        <span>全国の学習塾Web・DX支援</span>
                                    </div>
                                    {/* Non-linked Authority Badge */}
                                    <div className="flex items-start gap-2.5 rounded-xl border border-amber-200/80 bg-amber-50/75 p-3.5 text-xs leading-6 text-[#374151] sm:col-span-2">
                                        <Star
                                            className="mt-0.5 h-4 w-4 shrink-0 fill-amber-500 text-amber-500"
                                            aria-hidden="true"
                                        />
                                        <span>
                                            <strong className="block text-[#0b1b3a]">
                                                {STREET_ACADEMY_STATS.authoritySummary} ｜ ストアカAI学習講座 開催
                                                {STREET_ACADEMY_STATS.eventsHeld}・受講
                                                {STREET_ACADEMY_STATS.studentsCount}・評価
                                                {STREET_ACADEMY_STATS.rating}
                                            </strong>
                                            {STREET_ACADEMY_STATS.asOf}の実測値。
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Compact Contact Card */}
                            <div id="contact" className="rounded-3xl border border-[#0b1b3a]/12 bg-white p-7 shadow-sm sm:p-9">
                                <p className="p-eyebrow">CONTACT</p>
                                <h2 className="p-serif text-2xl font-bold text-[#0b1b3a]">運営情報・お問い合わせ</h2>
                                <dl className="mt-4 divide-y divide-[#0b1b3a]/10 text-sm">
                                    <div className="grid grid-cols-[84px_1fr] gap-3 py-3">
                                        <dt className="font-semibold text-[#64748b]">屋号</dt>
                                        <dd className="font-bold text-[#0b1b3a]">EduShift（エデュシフト）</dd>
                                    </div>
                                    <div className="grid grid-cols-[84px_1fr] gap-3 py-3">
                                        <dt className="font-semibold text-[#64748b]">所在地</dt>
                                        <dd className="text-[#1e293b]">
                                            〒150-0021 東京都渋谷区恵比寿西2-4-8 ウィンド恵比寿ビル8F
                                        </dd>
                                    </div>
                                    <div className="grid grid-cols-[84px_1fr] gap-3 py-3">
                                        <dt className="font-semibold text-[#64748b]">メール</dt>
                                        <dd className="text-[#1e293b]">info@edu-shift.com</dd>
                                    </div>
                                </dl>

                                <div className="mt-5 flex flex-wrap gap-3">
                                    <a
                                        href={CONTACT_URLS.parentSupport}
                                        data-audience="parent"
                                        className="inline-flex items-center gap-2 rounded-xl border border-[#0b1b3a]/20 bg-white px-4 py-2.5 text-xs font-bold text-[#0b1b3a] transition hover:border-[#0b1b3a]"
                                    >
                                        <Mail className="h-3.5 w-3.5 text-[#008084]" aria-hidden="true" />
                                        メールで問い合わせる
                                    </a>
                                    <Link
                                        to="/for-juku#contact"
                                        className="inline-flex items-center gap-2 rounded-xl bg-[#0b1b3a] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#1d3565]"
                                        onClick={() => trackJukuCta('company_juku_consult', '/for-juku#contact')}
                                    >
                                        <Building2 className="h-3.5 w-3.5 text-[#7df9f0]" aria-hidden="true" />
                                        学習塾の先生のご相談
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Compact FAQ Accordion */}
                        <div id="faq" className="mx-auto mt-16 max-w-4xl scroll-mt-24">
                            <div className="text-center">
                                <p className="p-eyebrow justify-center">FAQ</p>
                                <h2 className="p-h2">よくある質問</h2>
                            </div>
                            <div className="p-faq-list">
                                {PARENT_FAQS.map((faq) => (
                                    <details key={faq.q} className="p-faq-item">
                                        <summary>{faq.q}</summary>
                                        <p className="p-faq-answer">{faq.a}</p>
                                    </details>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <FooterScholarly mode="home" />
        </div>
    );
};
