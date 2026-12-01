import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion, useScroll, useTransform } from 'motion/react';
import {
    ArrowDown,
    ArrowRight,
    ArrowUpRight,
    BookOpenCheck,
    Building2,
    CalendarCheck2,
    Check,
    ExternalLink,
    FileText,
    GraduationCap,
    Mail,
    MessageSquare,
    RefreshCw,
    RotateCcw,
    SlidersHorizontal,
    Star,
    Video,
} from 'lucide-react';
import { HeaderScholarly } from '../components/scholarly/HeaderScholarly';
import { FooterScholarly } from '../components/scholarly/FooterScholarly';
import { CountUp } from '../components/CountUp';
import { SpotlightCard } from '../components/motion/SpotlightCard';
import { EditorialReveal } from '../components/motion/EditorialReveal';
import { EditorialAccordion } from '../components/motion/EditorialAccordion';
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
import heroStudyImg from '../assets/editorial-hero-study.jpg';
import appsDeskImg from '../assets/editorial-apps-desk.jpg';
import lectureHomeImg from '../assets/editorial-lecture-home.jpg';
import classroomImg from '../assets/service-school-students.png';
import autoTensakuImg from '../assets/auto-tensaku-screenshot.jpg';
import founderImg from '../assets/founder.webp';
import '../styles/scholarly.css';
import '../styles/portal.css';
import '../styles/kinetic-home.css';

const HOME_DESCRIPTION =
    'AIで、学びを最適化するEduShift。3教科AI質問『EduShift AIチューター』・国語記述AI添削『Taskal AI』・宿題仕分けプランナーの学習支援アプリ、保護者・講師向けAI活用講座（ストアカ★5.0）、学習塾特化HP制作・DX支援の3軸で教育をアップデートします。';

// Emil Kowalski custom strong ease-out tuple for motion/react
const EASE_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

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
            '中学受験算数の方程式(x,y)完全禁止＆線分図SVG、高校受験の既習範囲ガード＆SVOC分解を搭載。段階ヒント⇄即全開解説を1タップ切替。',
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

export const HomePortal = () => {
    const [activeApp, setActiveApp] = useState<AppTabId>('tutor');

    const { scrollY } = useScroll();
    const heroMediaY = useTransform(scrollY, [0, 760], [0, 84]);
    const heroTextY = useTransform(scrollY, [0, 620], [0, -24]);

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
        <MotionConfig reducedMotion="user">
            <div className="theme-scholarly e-home-root selection:bg-[#f15a24]/20 selection:text-[#161614]">
                <MetaTags description={HOME_DESCRIPTION} url="/" jsonLd={homeJsonLd} />

                <a href="#main-content" className="p-skip-link">
                    本文へ移動
                </a>

                <HeaderScholarly mode="home" />

                <main id="main-content" tabIndex={-1}>
                    {/* =========================================================
                        1. FULL-BLEED EDITORIAL HERO (SSG/LCP Instant Visible)
                       ========================================================= */}
                    <section className="e-hero">
                        <motion.div style={{ y: heroMediaY }} className="e-hero-media" aria-hidden="true">
                            <img
                                src={heroStudyImg}
                                alt=""
                                fetchPriority="high"
                                className="e-hero-img"
                            />
                            <div className="e-hero-vignette" />
                        </motion.div>

                        <motion.div style={{ y: heroTextY }} className="s-container relative z-10">
                            <div className="max-w-3xl">
                                <h1 className="e-display e-hero-enter text-[44px] leading-[1.06] text-white sm:text-[64px] lg:text-[78px]">
                                    <span className="inline-block">AIで、学びを</span>
                                    <span className="inline-block">最適化する。</span>
                                </h1>

                                <p className="e-hero-enter e-hero-enter--d1 mt-4 max-w-xl text-[15px] font-medium leading-[1.7] text-white/88 sm:text-[17px]">
                                    家庭学習AIアプリ、保護者・講師向け実践講座、学習塾支援。
                                    <br className="hidden sm:inline" />
                                    現場20年の知見を、迷いのない毎日の学びへ。
                                </p>

                                <div className="e-hero-enter e-hero-enter--d2 mt-7 flex flex-wrap items-center gap-3.5">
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
                                <div className="e-hero-enter e-hero-enter--d3 mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[12.5px] font-medium text-white/82">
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
                        </motion.div>
                    </section>

                    {/* =========================================================
                        2. EDITORIAL STATEMENT & 3-PILLAR NAVIGATION BAND
                       ========================================================= */}
                    <section id="pillars" className="py-20 sm:py-28 scroll-mt-24">
                        <div className="s-container">
                            <EditorialReveal className="mx-auto max-w-3xl text-center">
                                <div className="inline-flex flex-wrap items-center justify-center gap-2">
                                    <span className="inline-block -rotate-2 rounded-xl bg-[#161614] px-3.5 py-1.5 text-[11px] font-black tracking-[0.08em] text-white shadow-sm">
                                        DESIGNED FOR LEARNERS
                                    </span>
                                    <span className="inline-block rotate-2 rounded-xl bg-[#2b8ae2] px-3.5 py-1.5 text-[11.5px] font-extrabold text-white shadow-sm">
                                        家庭と教室のために
                                    </span>
                                </div>

                                <h2 className="e-display mt-7 text-[32px] leading-[1.15] text-[#161614] sm:text-[48px]">
                                    迷いを削ぎ、学びだけを残す。
                                </h2>

                                <p className="mx-auto mt-4 max-w-xl text-[15px] leading-[1.85] text-[#63615b]">
                                    EduShiftは「アプリ」「講座」「学習塾支援」の3つの領域で、受験生・保護者・指導者の負担を最小化します。
                                </p>

                                {/* 3 Spotlight Category Jump Cards */}
                                <div className="mt-10 grid gap-3 sm:grid-cols-3">
                                    {[
                                        {
                                            num: '01',
                                            title: 'アプリによる学習支援',
                                            sub: '3教科AI質問・記述添削・宿題仕分け',
                                            href: '#apps',
                                        },
                                        {
                                            num: '02',
                                            title: 'AIの活用講座',
                                            sub: '保護者・受験生・講師向け60分実践',
                                            href: '#courses',
                                        },
                                        {
                                            num: '03',
                                            title: '学習塾支援',
                                            sub: '塾特化HP制作・負担ゼロAI導入・DX',
                                            href: '#juku',
                                        },
                                    ].map((pillar) => (
                                        <SpotlightCard
                                            key={pillar.num}
                                            surface="light"
                                            radius={220}
                                            className="rounded-[22px] border border-[#161614]/8 bg-white shadow-sm hover:shadow-[0_16px_36px_-22px_rgba(22,22,20,0.18)]"
                                        >
                                            <a
                                                href={pillar.href}
                                                className="group flex h-full flex-col justify-between p-5 text-left"
                                            >
                                                <div className="flex items-center justify-between">
                                                    <span className="text-[11px] font-black tracking-[0.14em] text-[#f15a24]">
                                                        {pillar.num}
                                                    </span>
                                                    <ArrowRight
                                                        className="e-arrow-right h-4 w-4 text-[#9a9790] group-hover:text-[#161614]"
                                                        aria-hidden="true"
                                                    />
                                                </div>
                                                <div className="mt-4">
                                                    <p className="text-[16px] font-extrabold tracking-[-0.02em] text-[#161614]">
                                                        {pillar.title}
                                                    </p>
                                                    <p className="mt-1 text-xs leading-relaxed text-[#63615b]">
                                                        {pillar.sub}
                                                    </p>
                                                </div>
                                            </a>
                                        </SpotlightCard>
                                    ))}
                                </div>
                            </EditorialReveal>
                        </div>
                    </section>

                    {/* =========================================================
                        3. CATEGORY 01 — アプリによる学習支援 (#apps)
                       ========================================================= */}
                    <section id="apps" className="py-12 sm:py-20 scroll-mt-24">
                        <span id="tools" className="sr-only" aria-hidden="true" />
                        <span id="scenes" className="sr-only" aria-hidden="true" />
                        <span id="pricing" className="sr-only" aria-hidden="true" />

                        <div className="s-container">
                            <EditorialReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                                <div>
                                    <p className="text-xs font-black tracking-[0.14em] text-[#f15a24]">
                                        01 · LEARNING APPS
                                    </p>
                                    <h2 className="e-display mt-2 text-[32px] leading-[1.12] text-[#161614] sm:text-[44px]">
                                        アプリによる学習支援
                                    </h2>
                                    <p className="mt-2.5 text-[15px] text-[#63615b]">
                                        質問・記述添削・宿題仕分け。今すぐ試せる3つのAIアプリ。
                                    </p>
                                </div>

                                {/* Transitions.dev Sliding Tab Switcher (Emil Apple-style crisp spring) */}
                                <div
                                    role="tablist"
                                    aria-label="学習支援アプリの切り替え"
                                    className="inline-flex shrink-0 flex-wrap gap-1 rounded-full bg-[#ece8e0] p-1.5 sm:flex-nowrap"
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
                                                className={`relative whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold transition-[color,transform] duration-[180ms] active:scale-[0.97] sm:text-[13px] ${
                                                    active
                                                        ? 'text-[#161614]'
                                                        : 'text-[#63615b] hover:text-[#161614]'
                                                }`}
                                            >
                                                {active && (
                                                    <motion.span
                                                        layoutId="editorialAppTab"
                                                        transition={{
                                                            type: 'spring',
                                                            duration: 0.32,
                                                            bounce: 0.08,
                                                        }}
                                                        className="absolute inset-0 rounded-full bg-white shadow-sm"
                                                    />
                                                )}
                                                <span className="relative z-10 flex items-center gap-1.5">
                                                    <span className="text-[11px] font-black text-[#f15a24]">
                                                        {tab.num}
                                                    </span>
                                                    <span>{tab.label}</span>
                                                </span>
                                            </button>
                                        );
                                    })}
                                </div>
                            </EditorialReveal>

                            {/* Large Tactile Spotlight Showcase Card */}
                            <SpotlightCard
                                surface="light"
                                radius={360}
                                className="mt-8 rounded-[32px] border border-[#161614]/8 bg-white shadow-[0_20px_50px_-30px_rgba(22,22,20,0.14)]"
                            >
                                <AnimatePresence mode="wait" initial={false}>
                                    <motion.div
                                        key={currentApp.id}
                                        initial={{ opacity: 0, y: 8 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -6 }}
                                        transition={{ duration: 0.22, ease: EASE_OUT }}
                                        className="grid items-stretch lg:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)]"
                                    >
                                        {/* Left: Warm Editorial Visual Stage */}
                                        <div className="relative flex min-h-[340px] flex-col justify-center overflow-hidden bg-[#f1eee8] p-6 sm:p-10">
                                            {currentApp.id === 'tutor' && (
                                                <>
                                                    <img
                                                        src={appsDeskImg}
                                                        alt=""
                                                        aria-hidden="true"
                                                        loading="lazy"
                                                        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25"
                                                    />
                                                    <div className="relative z-10 rounded-[24px] border border-[#161614]/8 bg-white/95 p-5 shadow-[0_18px_40px_-18px_rgba(22,22,20,0.16)] backdrop-blur-md">
                                                        <div className="flex items-center justify-between border-b border-[#ece8e0] pb-3">
                                                            <div>
                                                                <p className="text-[10px] font-black tracking-[0.14em] text-[#f15a24]">
                                                                    3教科スキャン · 方程式(x,y)完全禁止
                                                                </p>
                                                                <p className="mt-0.5 text-sm font-extrabold text-[#161614]">
                                                                    算数・数学 ／ 英語 ／ 国語
                                                                </p>
                                                            </div>
                                                            <span className="rounded-full bg-[#161614] px-2.5 py-1 text-[10px] font-bold text-white">
                                                                最大3枚読取
                                                            </span>
                                                        </div>

                                                        <div className="mt-3 grid grid-cols-2 gap-1.5 rounded-full bg-[#f1eee8] p-1 text-[11px] font-bold">
                                                            <div className="flex items-center justify-center gap-1 rounded-full bg-[#161614] py-1.5 text-white">
                                                                <SlidersHorizontal className="h-3 w-3" />
                                                                <span>生徒：段階ヒント</span>
                                                            </div>
                                                            <div className="flex items-center justify-center rounded-full py-1.5 text-[#63615b]">
                                                                <span>保護者：即全開解説</span>
                                                            </div>
                                                        </div>

                                                        <div className="mt-3.5 rounded-2xl bg-[#faf8f4] p-4 ring-1 ring-[#161614]/6">
                                                            <p className="text-[10.5px] font-bold text-[#63615b]">
                                                                中学受験算数 · 線分図SVG自動生成
                                                            </p>
                                                            <svg
                                                                viewBox="0 0 280 58"
                                                                className="mt-2 h-auto w-full"
                                                                role="img"
                                                                aria-label="方程式を使わない線分図のアニメーション図解"
                                                            >
                                                                <text
                                                                    x="4"
                                                                    y="18"
                                                                    fontSize="10"
                                                                    fontWeight="800"
                                                                    fill="#161614"
                                                                >
                                                                    兄
                                                                </text>
                                                                <motion.rect
                                                                    x="24"
                                                                    y="9"
                                                                    height="12"
                                                                    rx="4"
                                                                    fill="#4d5d3b"
                                                                    fillOpacity="0.22"
                                                                    stroke="#4d5d3b"
                                                                    strokeWidth="1.3"
                                                                    initial={false}
                                                                    animate={{ width: 142 }}
                                                                    transition={{ duration: 0.45, ease: EASE_OUT }}
                                                                />
                                                                <motion.rect
                                                                    x="166"
                                                                    y="9"
                                                                    height="12"
                                                                    rx="4"
                                                                    fill="#f15a24"
                                                                    fillOpacity="0.2"
                                                                    stroke="#f15a24"
                                                                    strokeWidth="1.3"
                                                                    strokeDasharray="3 2"
                                                                    initial={false}
                                                                    animate={{ width: 66 }}
                                                                    transition={{
                                                                        duration: 0.4,
                                                                        delay: 0.14,
                                                                        ease: EASE_OUT,
                                                                    }}
                                                                />
                                                                <text
                                                                    x="199"
                                                                    y="18"
                                                                    textAnchor="middle"
                                                                    fontSize="9"
                                                                    fontWeight="700"
                                                                    fill="#c24112"
                                                                >
                                                                    差 6こ
                                                                </text>
                                                                <text
                                                                    x="4"
                                                                    y="44"
                                                                    fontSize="10"
                                                                    fontWeight="800"
                                                                    fill="#161614"
                                                                >
                                                                    弟
                                                                </text>
                                                                <motion.rect
                                                                    x="24"
                                                                    y="35"
                                                                    height="12"
                                                                    rx="4"
                                                                    fill="#4d5d3b"
                                                                    fillOpacity="0.22"
                                                                    stroke="#4d5d3b"
                                                                    strokeWidth="1.3"
                                                                    initial={false}
                                                                    animate={{ width: 142 }}
                                                                    transition={{
                                                                        duration: 0.45,
                                                                        delay: 0.08,
                                                                        ease: EASE_OUT,
                                                                    }}
                                                                />
                                                                <text
                                                                    x="95"
                                                                    y="44"
                                                                    textAnchor="middle"
                                                                    fontSize="9"
                                                                    fontWeight="700"
                                                                    fill="#3b482d"
                                                                >
                                                                    同じ長さ（①）
                                                                </text>
                                                                <path
                                                                    d="M240 12 L246 12 L246 44 L240 44"
                                                                    fill="none"
                                                                    stroke="#161614"
                                                                    strokeWidth="1.3"
                                                                />
                                                                <text
                                                                    x="251"
                                                                    y="31"
                                                                    fontSize="9.5"
                                                                    fontWeight="800"
                                                                    fill="#161614"
                                                                >
                                                                    計24
                                                                </text>
                                                            </svg>
                                                        </div>
                                                    </div>
                                                </>
                                            )}

                                            {currentApp.id === 'taskal' && (
                                                <div>
                                                    <div className="overflow-hidden rounded-[22px] border border-[#161614]/10 bg-white shadow-lg">
                                                        <img
                                                            src={autoTensakuImg}
                                                            alt="国語記述AI添削 Taskal AI の採点画面"
                                                            loading="lazy"
                                                            className="block h-auto w-full object-cover"
                                                        />
                                                    </div>
                                                    <div className="mt-4 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-sm ring-1 ring-[#161614]/6">
                                                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#161614] text-sm font-black text-white tabular-nums">
                                                            8/10
                                                        </span>
                                                        <div>
                                                            <p className="text-xs font-extrabold text-[#161614]">
                                                                約30秒で3軸採点＋満点書き直し例
                                                            </p>
                                                            <p className="text-[11px] text-[#63615b]">
                                                                内容 4/5 ・ 表現 2/3 ・ 構成 2/2
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            {currentApp.id === 'planner' && (
                                                <div className="rounded-[24px] border border-[#161614]/8 bg-white p-6 shadow-md">
                                                    <div className="flex items-center justify-between border-b border-[#ece8e0] pb-3">
                                                        <div>
                                                            <p className="text-[10px] font-black tracking-[0.14em] text-[#4d5d3b]">
                                                                WEEKLY AUTO-TRIAGE
                                                            </p>
                                                            <p className="mt-0.5 text-sm font-extrabold text-[#161614]">
                                                                宿題A/B/C仕分け ＆ 予備枠2コマ
                                                            </p>
                                                        </div>
                                                        <span className="rounded-full bg-[#4d5d3b] px-2.5 py-1 text-[10px] font-bold text-white">
                                                            30秒生成
                                                        </span>
                                                    </div>

                                                    <div className="mt-4 space-y-3.5 text-xs">
                                                        {[
                                                            {
                                                                label: 'A 絶対死守（得点源・基礎）',
                                                                pct: '55%',
                                                                color: 'bg-[#4d5d3b]',
                                                                delay: 0.05,
                                                            },
                                                            {
                                                                label: 'B 余力（応用・発展）',
                                                                pct: '30%',
                                                                color: 'bg-[#2b8ae2]',
                                                                delay: 0.12,
                                                            },
                                                            {
                                                                label: 'C 今週は封印（睡眠死守）',
                                                                pct: '15%',
                                                                color: 'bg-[#b7b3a9]',
                                                                delay: 0.18,
                                                            },
                                                        ].map((bar) => (
                                                            <div key={bar.label}>
                                                                <div className="flex justify-between font-bold text-[#161614]">
                                                                    <span>{bar.label}</span>
                                                                    <span className="tabular-nums">{bar.pct}</span>
                                                                </div>
                                                                <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-[#f1eee8]">
                                                                    <motion.div
                                                                        className={`h-full rounded-full ${bar.color}`}
                                                                        initial={{ scaleX: 0 }}
                                                                        animate={{ scaleX: 1 }}
                                                                        style={{
                                                                            width: bar.pct,
                                                                            transformOrigin: 'left center',
                                                                        }}
                                                                        transition={{
                                                                            duration: 0.45,
                                                                            delay: bar.delay,
                                                                            ease: EASE_OUT,
                                                                        }}
                                                                    />
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>

                                                    <div className="mt-5 flex items-center gap-2 rounded-xl bg-[#faf8f4] px-3.5 py-2.5 text-xs font-bold text-[#161614] ring-1 ring-[#161614]/8">
                                                        <RefreshCw
                                                            className="h-3.5 w-3.5 text-[#f15a24]"
                                                            aria-hidden="true"
                                                        />
                                                        <span>今日崩れた！→ 残り日程へ1タップ再配分</span>
                                                    </div>
                                                </div>
                                            )}
                                        </div>

                                        {/* Right: Clean Editorial Details & Single Pill CTA */}
                                        <div className="flex flex-col justify-between p-7 sm:p-11">
                                            <div>
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <span className="rounded-full bg-[#f1eee8] px-3 py-1 text-[11px] font-bold text-[#161614]">
                                                        {currentApp.shortTag}
                                                    </span>
                                                    <span className="rounded-full bg-[#161614] px-3 py-1 text-[11px] font-bold text-white">
                                                        {currentApp.priceTag}
                                                    </span>
                                                </div>

                                                <h3 className="e-display mt-5 text-[23px] leading-[1.24] text-[#161614] sm:text-[26px]">
                                                    <span className="inline-block">{currentApp.headlineLead}</span>
                                                    <span className="inline-block">{currentApp.headlineTail}</span>
                                                </h3>

                                                <p className="mt-4 text-[15px] leading-[1.8] text-[#63615b]">
                                                    {currentApp.summary}
                                                </p>

                                                <ul className="mt-6 flex flex-wrap gap-2">
                                                    {currentApp.chips.map((chip) => (
                                                        <li
                                                            key={chip}
                                                            className="inline-flex items-center gap-1.5 rounded-full bg-[#faf8f4] px-3.5 py-1.5 text-xs font-bold text-[#161614] ring-1 ring-[#161614]/8"
                                                        >
                                                            <Check
                                                                className="h-3.5 w-3.5 text-[#f15a24]"
                                                                aria-hidden="true"
                                                            />
                                                            <span>{chip}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>

                                            <div className="mt-8">
                                                <a
                                                    href={currentApp.ctaUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="e-btn-orange w-full sm:w-auto"
                                                    onClick={() =>
                                                        trackParentCta(currentApp.gaId, currentApp.ctaUrl)
                                                    }
                                                >
                                                    <span>{currentApp.ctaLabel}</span>
                                                    <ArrowUpRight
                                                        className="e-arrow-up-right h-4 w-4 shrink-0"
                                                        aria-hidden="true"
                                                    />
                                                </a>
                                            </div>
                                        </div>
                                    </motion.div>
                                </AnimatePresence>
                            </SpotlightCard>

                            {/* 4 Clean Direct-Launch Mini Cards */}
                            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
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
                                        className="group flex items-center justify-between gap-3 rounded-2xl border border-[#161614]/8 bg-white px-4 py-3.5 transition-[transform,border-color,box-shadow] duration-[180ms] hover:-translate-y-0.5 hover:border-[#161614]/20 hover:shadow-sm active:scale-[0.98]"
                                        onClick={() => trackParentCta(ga, url)}
                                    >
                                        <div className="flex items-center gap-3">
                                            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#f1eee8] text-[#161614]">
                                                <Icon className="h-4 w-4" aria-hidden="true" />
                                            </span>
                                            <div>
                                                <p className="text-xs font-extrabold text-[#161614]">{title}</p>
                                                <p className="text-[11px] text-[#63615b]">{sub}</p>
                                            </div>
                                        </div>
                                        <ArrowUpRight
                                            className="e-arrow-up-right h-4 w-4 shrink-0 text-[#9a9790] group-hover:text-[#f15a24]"
                                            aria-hidden="true"
                                        />
                                    </a>
                                ))}

                                <div className="flex items-center justify-between gap-3 rounded-2xl border border-dashed border-[#161614]/15 bg-[#faf8f4] px-4 py-3.5">
                                    <div className="flex items-center gap-3">
                                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[#ece8e0] text-[#63615b]">
                                            <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
                                        </span>
                                        <div>
                                            <p className="text-xs font-extrabold text-[#161614]">ことば・熟語 10問AI</p>
                                            <p className="text-[11px] text-[#63615b]">一部教室で先行運用中</p>
                                        </div>
                                    </div>
                                    <span className="rounded-full bg-[#ece8e0] px-2.5 py-0.5 text-[10px] font-bold text-[#63615b]">
                                        順次公開
                                    </span>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* =========================================================
                        4. CATEGORY 02 — AIの活用講座（保護者・講師向け）(#courses)
                           Mechanical Split-Flap Counter + Charcoal Spotlight Stage
                       ========================================================= */}
                    <section id="courses" className="py-16 sm:py-24 scroll-mt-24">
                        <div className="s-container">
                            <EditorialReveal className="mx-auto max-w-3xl text-center">
                                <p className="text-xs font-black tracking-[0.14em] text-[#f15a24]">
                                    02 · AI LECTURES · 保護者・講師向け
                                </p>
                                <h2 className="e-display mt-2 text-[32px] leading-[1.12] text-[#161614] sm:text-[46px]">
                                    AIの活用講座
                                </h2>
                                <p className="mt-3 text-[15px] text-[#63615b]">
                                    答えを丸写しさせない「AI学習の型」を、オンライン60分で直接実践。
                                </p>

                                {/* Verified Milestone Split-Flap Counters (SSG-Safe CountUp) */}
                                <dl className="mt-9 inline-flex flex-wrap items-center justify-center gap-5 sm:gap-9">
                                    <div className="text-center">
                                        <dd className="flex items-baseline justify-center gap-1.5">
                                            <span className="e-flap-tile">
                                                <CountUp value={20} duration={950} />
                                            </span>
                                            <span className="text-sm font-extrabold text-[#161614]">年</span>
                                        </dd>
                                        <dt className="mt-2 text-xs font-semibold text-[#63615b]">大手進学塾 現場歴</dt>
                                    </div>
                                    <div className="text-center">
                                        <dd className="flex items-baseline justify-center gap-1.5">
                                            <span className="e-flap-tile">
                                                <CountUp value={100} duration={1100} />
                                            </span>
                                            <span className="text-sm font-extrabold text-[#161614]">名超</span>
                                        </dd>
                                        <dt className="mt-2 text-xs font-semibold text-[#63615b]">中学受験個別指導</dt>
                                    </div>
                                    <div className="text-center">
                                        <dd className="flex items-baseline justify-center gap-1.5">
                                            <span className="e-flap-tile">
                                                <CountUp value={12} duration={900} />
                                            </span>
                                            <span className="text-sm font-extrabold text-[#161614]">回</span>
                                        </dd>
                                        <dt className="mt-2 text-xs font-semibold text-[#63615b]">
                                            ストアカ開催（13名）
                                        </dt>
                                    </div>
                                    <div className="text-center">
                                        <dd className="flex items-baseline justify-center gap-1.5">
                                            <span className="e-flap-tile text-[#ffb84d]">
                                                <CountUp value={5.0} decimals={1} duration={1000} />
                                            </span>
                                        </dd>
                                        <dt className="mt-2 text-xs font-semibold text-[#63615b]">
                                            レビュー評価（★5.0）
                                        </dt>
                                    </div>
                                </dl>
                                <p className="mt-3 text-[11px] text-[#8a877f]">
                                    ストアカ公式実績（{STREET_ACADEMY_STATS.asOf}）
                                </p>
                            </EditorialReveal>

                            {/* Pure Charcoal Spotlight Split Card (Main CTA unified to STREET_ACADEMY_LECTURE_URL) */}
                            <EditorialReveal delayMs={60}>
                                <SpotlightCard
                                    surface="dark"
                                    radius={420}
                                    className="mt-10 rounded-[36px] border border-white/10 bg-[#141413] text-white shadow-[0_30px_70px_-30px_rgba(20,20,18,0.45)]"
                                >
                                    <article className="grid items-stretch lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
                                        {/* Left: Warm Authentic Editorial Photo + Verified Reviews */}
                                        <div className="flex flex-col justify-between p-6 sm:p-9">
                                            <div className="overflow-hidden rounded-[24px]">
                                                <img
                                                    src={lectureHomeImg}
                                                    alt="親子でノートパソコンを見ながら学習する様子"
                                                    loading="lazy"
                                                    className="aspect-[4/3] w-full object-cover"
                                                />
                                            </div>

                                            <div className="mt-6 space-y-3">
                                                {STREET_ACADEMY_REVIEWS.map((review) => (
                                                    <blockquote
                                                        key={review.quote}
                                                        className="rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3.5"
                                                    >
                                                        <p className="text-[13px] font-semibold leading-relaxed text-white/95">
                                                            「{review.quote}」
                                                        </p>
                                                        <footer className="mt-1.5 flex items-center gap-2 text-[11px] text-white/55">
                                                            <span
                                                                className="font-bold text-[#ffb84d]"
                                                                aria-label="5点満点中5点"
                                                            >
                                                                ★★★★★
                                                            </span>
                                                            <span>{review.meta}</span>
                                                        </footer>
                                                    </blockquote>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Right: Focused Single-CTA Offer */}
                                        <div className="flex flex-col justify-between border-t border-white/10 p-7 sm:p-11 lg:border-l lg:border-t-0">
                                            <div>
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <span className="inline-flex items-center gap-1 rounded-full bg-white/12 px-3 py-1 text-[11px] font-bold text-white">
                                                        <Video className="h-3 w-3" aria-hidden="true" />
                                                        {STREET_ACADEMY_PRIMARY_LECTURE.formatBadge}
                                                    </span>
                                                    <span className="rounded-full bg-[#f15a24]/20 px-3 py-1 text-[11px] font-bold text-[#ff9369]">
                                                        {STREET_ACADEMY_PRIMARY_LECTURE.highlightBadge}
                                                    </span>
                                                </div>

                                                <h3 className="e-display mt-5 text-[26px] leading-[1.2] text-white sm:text-[32px]">
                                                    <span className="inline-block">
                                                        {STREET_ACADEMY_PRIMARY_LECTURE.headlineLead}
                                                    </span>
                                                    <span className="inline-block">
                                                        {STREET_ACADEMY_PRIMARY_LECTURE.headlineTail}
                                                    </span>
                                                </h3>

                                                <p className="mt-3 text-xs font-medium text-white/60">
                                                    ストアカ掲載講座名：{STREET_ACADEMY_PRIMARY_LECTURE.officialTitle}
                                                </p>

                                                <ul className="mt-6 space-y-3 border-t border-white/10 pt-6 text-sm leading-relaxed text-white/85">
                                                    {STREET_ACADEMY_PRIMARY_LECTURE.points.map((point) => (
                                                        <li key={point} className="flex items-start gap-2.5">
                                                            <Check
                                                                className="mt-1 h-4 w-4 shrink-0 text-[#f15a24]"
                                                                aria-hidden="true"
                                                            />
                                                            <span>{point}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>

                                            <div className="mt-8">
                                                <a
                                                    href={STREET_ACADEMY_LECTURE_URL}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="e-btn-orange w-full sm:w-auto sm:!px-8"
                                                    onClick={() =>
                                                        trackStreetAcademyCta(
                                                            STREET_ACADEMY_PRIMARY_LECTURE.gaId,
                                                            STREET_ACADEMY_LECTURE_URL,
                                                        )
                                                    }
                                                >
                                                    <span>{STREET_ACADEMY_PRIMARY_LECTURE.ctaLabel}</span>
                                                    <ExternalLink
                                                        className="e-arrow-up-right h-4 w-4 shrink-0"
                                                        aria-hidden="true"
                                                    />
                                                </a>

                                                <p className="mt-4 text-[11.5px] leading-6 text-white/50">
                                                    ※ レビュー一覧は
                                                    <a
                                                        href={STREET_ACADEMY_TEACHER_URL}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="mx-1 text-white/75 underline decoration-white/30 underline-offset-4 transition-colors duration-[180ms] hover:text-white"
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
                                                        className="mx-1 text-white/75 underline decoration-white/30 underline-offset-4 transition-colors duration-[180ms] hover:text-white"
                                                        onClick={() =>
                                                            trackStreetAcademyCta(
                                                                STREET_ACADEMY_CODEX_SUPPLEMENT.gaId,
                                                                STREET_ACADEMY_CODEX_SUPPLEMENT.url,
                                                            )
                                                        }
                                                    >
                                                        Codex活用講座（60分・¥3,000）
                                                    </a>
                                                    、講師向け個別研修は
                                                    <Link
                                                        to="/service/consulting"
                                                        className="mx-1 text-white/75 underline decoration-white/30 underline-offset-4 transition-colors duration-[180ms] hover:text-white"
                                                        onClick={() =>
                                                            trackJukuCta(
                                                                'courses_educator_consulting',
                                                                '/service/consulting',
                                                            )
                                                        }
                                                    >
                                                        スポットAI相談
                                                    </Link>
                                                    へ。
                                                </p>
                                            </div>
                                        </div>
                                    </article>
                                </SpotlightCard>
                            </EditorialReveal>
                        </div>
                    </section>

                    {/* =========================================================
                        5. CATEGORY 03 — 学習塾支援 (#juku)
                       ========================================================= */}
                    <section id="juku" className="py-16 sm:py-24 scroll-mt-24">
                        <div className="s-container">
                            <EditorialReveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                                <div>
                                    <p className="text-xs font-black tracking-[0.14em] text-[#f15a24]">
                                        03 · FOR JUKU &amp; EDUCATORS
                                    </p>
                                    <h2 className="e-display mt-2 text-[32px] leading-[1.12] text-[#161614] sm:text-[46px]">
                                        学習塾支援
                                    </h2>
                                    <p className="mt-2.5 text-[15px] text-[#63615b]">
                                        個人塾・小規模塾の集客と指導負担を、現実的なコストで一新。
                                    </p>
                                </div>

                                <Link
                                    to="/for-juku"
                                    className="group inline-flex items-center gap-1.5 text-sm font-bold text-[#161614] underline decoration-[#161614]/30 underline-offset-4 transition-colors duration-[180ms] hover:decoration-[#f15a24]"
                                    onClick={() => trackJukuCta('juku_section_all_link', '/for-juku')}
                                >
                                    <span>学習塾向けメニュー一覧へ</span>
                                    <ArrowRight className="e-arrow-right h-4 w-4" aria-hidden="true" />
                                </Link>
                            </EditorialReveal>

                            <div className="mt-10 grid gap-6 lg:grid-cols-12">
                                {/* Photo-Led Editorial Card 1: HP Production */}
                                <EditorialReveal className="lg:col-span-7">
                                    <SpotlightCard surface="light" radius={340} className="e-card h-full">
                                        <div className="aspect-[16/9] overflow-hidden bg-[#ece8e0]">
                                            <img
                                                src={classroomImg}
                                                alt="明るい自然光が入るモダンな学習塾の教室"
                                                loading="lazy"
                                                className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] hover:scale-[1.03]"
                                            />
                                        </div>
                                        <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
                                            <div>
                                                <span className="inline-block rounded-full bg-[#f1eee8] px-3 py-1 text-[11px] font-bold text-[#161614]">
                                                    学習塾特化HP制作・保守
                                                </span>
                                                <h3 className="e-display mt-3.5 text-[24px] leading-[1.2] text-[#161614] sm:text-[28px]">
                                                    初期 ¥19,800〜・月額 ¥980〜。
                                                </h3>
                                                <p className="mt-2.5 text-sm leading-7 text-[#63615b]">
                                                    契約縛りなし・更新代行＆自動監視込み。自社塾リニューアルではAI経由流入約5.7倍・問い合わせ約2.8倍を実測。
                                                </p>
                                            </div>
                                            <div className="mt-6 flex flex-wrap items-center gap-3">
                                                <Link
                                                    to="/service/hp-production"
                                                    className="e-btn-dark !py-3 !text-xs"
                                                    onClick={() =>
                                                        trackJukuCta(
                                                            'bento_hp_production',
                                                            '/service/hp-production',
                                                        )
                                                    }
                                                >
                                                    <span>HP制作の詳細を見る</span>
                                                    <ArrowRight
                                                        className="e-arrow-right h-3.5 w-3.5"
                                                        aria-hidden="true"
                                                    />
                                                </Link>
                                                <Link
                                                    to="/works/ys-kokugo"
                                                    className="text-xs font-bold text-[#63615b] underline underline-offset-4 transition-colors duration-[180ms] hover:text-[#161614]"
                                                >
                                                    実測事例を見る
                                                </Link>
                                            </div>
                                        </div>
                                    </SpotlightCard>
                                </EditorialReveal>

                                {/* Right Stack: Card 2 + Card 3 */}
                                <div className="grid gap-6 lg:col-span-5">
                                    <EditorialReveal delayMs={60}>
                                        <SpotlightCard
                                            surface="light"
                                            radius={260}
                                            className="e-card h-full !bg-[#f1eee8] p-7 sm:p-8"
                                        >
                                            <div>
                                                <span className="inline-block rounded-full bg-[#161614] px-3 py-1 text-[11px] font-bold text-white">
                                                    初期・固定費 ¥0 ／ 設定0分
                                                </span>
                                                <h3 className="e-display mt-4 text-[22px] leading-snug text-[#161614]">
                                                    家庭学習AIパートナー制度
                                                </h3>
                                                <p className="mt-2.5 text-sm leading-7 text-[#63615b]">
                                                    専用URLを配るだけで、テスト前・自習室の3教科質問パンクと記述添削を負担ゼロで導入。
                                                </p>
                                            </div>
                                            <Link
                                                to="/for-juku#ai-partner"
                                                className="mt-6 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#161614] transition-colors duration-[180ms] hover:text-[#f15a24]"
                                                onClick={() =>
                                                    trackJukuCta('bento_ai_partner', '/for-juku#ai-partner')
                                                }
                                            >
                                                <span>パートナー制度を見る</span>
                                                <ArrowRight
                                                    className="e-arrow-right h-3.5 w-3.5"
                                                    aria-hidden="true"
                                                />
                                            </Link>
                                        </SpotlightCard>
                                    </EditorialReveal>

                                    <EditorialReveal delayMs={120}>
                                        <SpotlightCard
                                            surface="light"
                                            radius={260}
                                            className="e-card h-full p-7 sm:p-8"
                                        >
                                            <div>
                                                <span className="inline-block rounded-full bg-[#f1eee8] px-3 py-1 text-[11px] font-bold text-[#161614]">
                                                    塾DX・動画・経営相談
                                                </span>
                                                <h3 className="e-display mt-4 text-[22px] leading-snug text-[#161614]">
                                                    専用アプリ・SNS動画・AI相談
                                                </h3>
                                                <p className="mt-2.5 text-sm leading-7 text-[#63615b]">
                                                    時間割自動生成・売上台帳・縦型リール制作・スポット相談（¥9,800〜）まで一貫対応。
                                                </p>
                                            </div>
                                            <div className="mt-6 flex flex-wrap gap-4 text-xs font-extrabold text-[#161614]">
                                                <Link
                                                    to="/service/dx-development"
                                                    className="inline-flex items-center gap-1 transition-colors duration-[180ms] hover:text-[#f15a24]"
                                                >
                                                    <span>塾DX</span>
                                                    <ArrowRight className="e-arrow-right h-3 w-3" aria-hidden="true" />
                                                </Link>
                                                <Link
                                                    to="/service/sns-video"
                                                    className="inline-flex items-center gap-1 transition-colors duration-[180ms] hover:text-[#f15a24]"
                                                >
                                                    <span>SNS動画</span>
                                                    <ArrowRight className="e-arrow-right h-3 w-3" aria-hidden="true" />
                                                </Link>
                                                <Link
                                                    to="/service/consulting"
                                                    className="inline-flex items-center gap-1 transition-colors duration-[180ms] hover:text-[#f15a24]"
                                                >
                                                    <span>スポット相談</span>
                                                    <ArrowRight className="e-arrow-right h-3 w-3" aria-hidden="true" />
                                                </Link>
                                            </div>
                                        </SpotlightCard>
                                    </EditorialReveal>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* =========================================================
                        6. THE FOUNDER & SMOOTH ACCORDION FAQ (#about-edushift / #faq)
                       ========================================================= */}
                    <section id="about-edushift" className="py-16 sm:py-24 scroll-mt-24">
                        <div className="s-container">
                            <div className="mx-auto max-w-4xl">
                                <EditorialReveal>
                                    <div className="rounded-[32px] border border-[#161614]/8 bg-white p-7 sm:p-11">
                                        <div className="grid items-center gap-8 md:grid-cols-[200px_minmax(0,1fr)]">
                                            <img
                                                src={founderImg}
                                                alt="EduShift 代表 吉井勝彦"
                                                loading="lazy"
                                                className="aspect-square w-36 rounded-[24px] object-cover md:w-full"
                                            />
                                            <div>
                                                <p className="text-[11px] font-black tracking-[0.14em] text-[#f15a24]">
                                                    THE FOUNDER
                                                </p>
                                                <h2 className="e-display mt-1.5 text-[26px] text-[#161614] sm:text-[32px]">
                                                    吉井 勝彦
                                                </h2>
                                                <p className="mt-1 text-xs font-bold text-[#63615b]">
                                                    EduShift 代表 ／ 元高校教員・プロ受験国語講師
                                                </p>
                                                <p className="mt-4 text-sm leading-[1.85] text-[#4a4843]">
                                                    大手進学塾で20年以上教室長・管理職を歴任し、独立後の中学受験オンライン指導は100名超。現場の指導設計・記述採点基準・学習計画基準を、そのままAIアプリと講座・塾支援へ落とし込んでいます。
                                                </p>

                                                {/* Non-linked Authority Proof Pill (CRO constraint preserved) */}
                                                <div className="mt-4 inline-flex flex-wrap items-center gap-2 rounded-2xl bg-[#faf8f4] px-4 py-2.5 text-xs font-bold text-[#161614] ring-1 ring-[#161614]/8">
                                                    <Star
                                                        className="h-3.5 w-3.5 shrink-0 fill-[#f15a24] text-[#f15a24]"
                                                        aria-hidden="true"
                                                    />
                                                    <span>
                                                        {STREET_ACADEMY_STATS.authoritySummary} ｜ ストアカAI学習講座 開催
                                                        {STREET_ACADEMY_STATS.eventsHeld}・受講
                                                        {STREET_ACADEMY_STATS.studentsCount}・評価
                                                        {STREET_ACADEMY_STATS.rating}
                                                    </span>
                                                </div>

                                                <div id="contact" className="mt-6 flex flex-wrap gap-3">
                                                    <a
                                                        href={CONTACT_URLS.parentSupport}
                                                        data-audience="parent"
                                                        className="inline-flex items-center gap-2 rounded-full border border-[#161614]/20 px-4 py-2 text-xs font-bold text-[#161614] transition-[border-color,transform] duration-[160ms] hover:border-[#161614] active:scale-[0.97]"
                                                    >
                                                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                                                        info@edu-shift.com
                                                    </a>
                                                    <Link
                                                        to="/for-juku#contact"
                                                        className="inline-flex items-center gap-2 rounded-full bg-[#161614] px-4 py-2 text-xs font-bold text-white transition-[background-color,transform] duration-[160ms] hover:bg-[#2c2c28] active:scale-[0.97]"
                                                        onClick={() =>
                                                            trackJukuCta('company_juku_consult', '/for-juku#contact')
                                                        }
                                                    >
                                                        <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                                                        学習塾の先生のご相談
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </EditorialReveal>

                                {/* Transitions.dev Smooth Grid-Rows Accordion FAQ */}
                                <div id="faq" className="mt-20 scroll-mt-24">
                                    <div className="text-center">
                                        <p className="text-xs font-black tracking-[0.14em] text-[#f15a24]">FAQS</p>
                                        <h2 className="e-display mt-2 text-[28px] text-[#161614] sm:text-[38px]">
                                            よくある質問
                                        </h2>
                                    </div>

                                    <EditorialAccordion items={PARENT_FAQS} />
                                </div>
                            </div>
                        </div>
                    </section>
                </main>

                <FooterScholarly mode="home" />
            </div>
        </MotionConfig>
    );
};
