import { Link } from 'react-router-dom';
import {
    ArrowRight,
    Award,
    BookOpenCheck,
    Building2,
    CalendarCheck2,
    Camera,
    Check,
    CheckCircle2,
    Clock,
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
import MetaTags, { SITE_BASE_URL } from '../components/MetaTags';
import {
    CONTACT_URLS,
    PARENT_FAQS,
    PRODUCT_URLS,
    STREET_ACADEMY_COURSES,
    STREET_ACADEMY_REVIEWS,
    STREET_ACADEMY_STATS,
    STREET_ACADEMY_URLS,
} from '../data/portalContent';
import { trackJukuCta, trackParentCta, trackStreetAcademyCta } from '../utils/gtag';
import autoTensakuImg from '../assets/auto-tensaku-screenshot.jpg';
import founderImg from '../assets/founder.webp';
import '../styles/scholarly.css';
import '../styles/portal.css';

const HOME_DESCRIPTION =
    '中学受験・高校受験の家庭学習を、AIで効率化するEduShift。3教科AI質問システム『EduShift AIチューター』（算/数・英・国・初回5問無料）、国語記述AI添削『Taskal AI』（初回6回無料）、宿題仕分け＆逆算プランナー（完全無料）で家庭学習を最短ルートへ。学習塾向けHP制作・AI導入にも対応。';

const PARENT_COMPARISON_ROWS = [
    {
        item: '費用の目安',
        humanChat: '有人質問チャット 月1.68万円〜 ／ 計画コーチング 月1.5〜5万円',
        photoApp: '無料〜月額1,000円台（広告・機能制限あり）',
        correspondence: '月4,000〜7,000円（個人添削は1回1,000円〜）',
        edushift: '入会金0円／AIチューター初回5問無料（月額¥980〜・買い切り¥1,480〜）・Taskal初回6回無料・プランナー無料',
    },
    {
        item: '塾テキスト・過去問の持ち込み',
        humanChat: '対応（ただし返答待ちや面談予約が必要）',
        photoApp: '問題1枚のみ（冊子解説や自分のノートの読取に弱い）',
        correspondence: '不可（専用教材のみ・記録アプリは記録のみ）',
        edushift: '全対応（SAPIX・早稲アカ・学校ワーク・過去問を問題＋冊子解説＋自分のノート最大3枚スキャン）',
    },
    {
        item: '受験ルール遵守（方程式禁止・既習範囲）',
        humanChat: '講師により解説方針や学年レベルにバラつきあり',
        photoApp: '中学受験算数に方程式（x, y）を多用・未習範囲で解説',
        correspondence: '解説が画一的で、子のつまずき箇所に合わせにくい',
        edushift: '中受算数の方程式（x, y）完全禁止＆SVG図解／高受の学年別既習範囲ガード＆SVOC分解',
    },
    {
        item: '丸写し防止 ＆ 親子サポート',
        humanChat: '質問回数・時間帯に制限があり保護者が追いづらい',
        photoApp: '答えをそのまま即表示するため、丸写しになりやすい',
        correspondence: '質問対応なし（親が解説を読んで教える負担が残る）',
        edushift: '「生徒向け段階ヒント＋確認類題」⇄「保護者向け即全開解説」を1タップ切替',
    },
    {
        item: '計画の立て直し・国語記述採点',
        humanChat: '週1回面談／国語記述は別途個別指導が必要',
        photoApp: '計画管理なし・縦書き国語記述の部分点採点に非対応',
        correspondence: '記述返却まで数日〜1週間／記録アプリは優先度判断なし',
        edushift: '宿題A/B/C自動仕分け＆1タップ再配分＋縦書き国語記述を約30秒で3軸採点',
    },
];

export const HomePortal = () => {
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
        <div className="theme-scholarly bg-white text-[#111827] selection:bg-[#2DB3A0]/25 selection:text-[#0b1b3a]">
            <MetaTags
                description={HOME_DESCRIPTION}
                url="/"
                jsonLd={homeJsonLd}
            />

            <a href="#main-content" className="p-skip-link">
                本文へ移動
            </a>

            <HeaderScholarly mode="home" />

            <main id="main-content" className="p-main" tabIndex={-1}>
                {/* =========================================================
                    1. HERO (Above the Fold — EduShift Core Concept)
                   ========================================================= */}
                <section className="relative overflow-hidden border-b border-[#0b1b3a]/10 bg-[linear-gradient(180deg,#f2fbfa_0%,#ffffff_55%,#f8fafc_100%)] py-12 md:py-16 lg:py-20">
                    <div
                        className="pointer-events-none absolute -right-28 -top-28 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(45,179,160,0.16)_0%,rgba(21,101,192,0.06)_50%,transparent_72%)]"
                        aria-hidden="true"
                    />
                    <div className="s-container relative">
                        <div className="grid items-center gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-11">
                            {/* Left Copy */}
                            <div>
                                <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-2xl border border-[#00a4a8]/30 bg-white px-3.5 py-1.5 text-[11.5px] font-bold tracking-[0.02em] text-[#007a7e] shadow-sm sm:rounded-full sm:text-xs">
                                    <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#00a4a8]" aria-hidden="true" />
                                    <span>
                                        <span className="inline-block">中学受験（小4〜小6）・高校受験（中1〜中3）</span>
                                        <span className="mx-1.5 hidden text-[#00a4a8]/50 sm:inline">｜</span>
                                        <span className="inline-block">登録不要ですぐ使える</span>
                                    </span>
                                </div>

                                <h1 className="p-serif mt-5 text-[27px] font-bold leading-[1.38] tracking-[-0.02em] text-[#0b1b3a] sm:text-[36px] lg:text-[40px]">
                                    <span className="block">中学受験・高校受験の</span>
                                    <span className="mt-1 block lg:whitespace-nowrap">
                                        <span className="inline-block">家庭学習を、</span>
                                        <span className="inline-block border-b-[3px] border-[#00a4a8] pb-0.5 text-[#0d47a1]">
                                            AIで効率化する。
                                        </span>
                                    </span>
                                </h1>

                                <p className="mt-5 max-w-[590px] text-[15px] leading-[1.88] text-[#374151] sm:text-[15.5px]">
                                    手元の塾テキスト・過去問を撮るだけの3教科AI質問
                                    <strong className="text-[#0b1b3a]">『EduShift AIチューター』</strong>
                                    を中心に、国語記述30秒AI添削『Taskal AI』、宿題A/B/C仕分けプランナーまで。勉強以外の迷う時間と親子の負担をAIが引き受け、ご家庭の学習を最短ルートへ導きます。
                                </p>

                                <div className="mt-6 space-y-2.5">
                                    <a
                                        href={PRODUCT_URLS.aiTutorHero}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-btn-primary w-full text-center text-[13.5px] sm:w-auto sm:text-[15px]"
                                        onClick={() =>
                                            trackParentCta('hero_ai_tutor', PRODUCT_URLS.aiTutorHero)
                                        }
                                    >
                                        <span>
                                            <span className="inline-block">『EduShift AIチューター』</span>
                                            <span className="inline-block">3教科サンプル＆初回5問無料で試す</span>
                                        </span>
                                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                                    </a>
                                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                                        <a
                                            href={PRODUCT_URLS.studyPlannerHero}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="p-btn-secondary !px-4 !py-3 text-center !text-[13px]"
                                            onClick={() =>
                                                trackParentCta('hero_study_planner', PRODUCT_URLS.studyPlannerHero)
                                            }
                                        >
                                            <span>宿題仕分け＆逆算プランナー（無料）</span>
                                            <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                        </a>
                                        <a
                                            href={PRODUCT_URLS.taskalGradingHero}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="p-btn-secondary !px-4 !py-3 text-center !text-[13px]"
                                            onClick={() =>
                                                trackParentCta('hero_taskal_sample', PRODUCT_URLS.taskalGradingHero)
                                            }
                                        >
                                            <span>国語記述AI添削 Taskal AI</span>
                                            <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                        </a>
                                    </div>
                                </div>

                                <dl className="mt-6 grid grid-cols-2 gap-3 border-t border-[#0b1b3a]/10 pt-5 sm:grid-cols-4">
                                    {[
                                        ['入会金', '0円'],
                                        ['AIチューター', '初回5問無料'],
                                        ['プランナー', '登録不要・無料'],
                                        ['設計・監修', '元教員・受験講師'],
                                    ].map(([k, v]) => (
                                        <div key={k}>
                                            <dt className="text-[11px] font-semibold text-[#64748b]">{k}</dt>
                                            <dd className="mt-0.5 text-[14px] font-bold text-[#0b1b3a]">{v}</dd>
                                        </div>
                                    ))}
                                </dl>

                                {/* Social Proof Strip (Secondary to Home Learning AI Apps) */}
                                <div className="mt-4 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 rounded-2xl border border-[#0b1b3a]/12 bg-white/90 px-4 py-2.5 text-xs shadow-sm">
                                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[#0b1b3a]">
                                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 font-bold text-amber-800 ring-1 ring-amber-200/80">
                                            <Star
                                                className="h-3 w-3 fill-amber-500 text-amber-500"
                                                aria-hidden="true"
                                            />
                                            <span>評価 {STREET_ACADEMY_STATS.rating}</span>
                                        </span>
                                        <span className="font-semibold">
                                            ストアカAI学習講座 開催{STREET_ACADEMY_STATS.eventsHeld}・受講
                                            {STREET_ACADEMY_STATS.studentsCount}
                                        </span>
                                    </div>
                                    <a
                                        href="#courses"
                                        className="inline-flex shrink-0 items-center gap-1 font-bold text-[#007a7e] underline-offset-4 transition hover:text-[#0b1b3a] hover:underline"
                                    >
                                        <span>使い方を直接学ぶ</span>
                                        <ArrowRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                                    </a>
                                </div>
                            </div>

                            {/* Right Unified Platform Visual: EduShift Home Learning AI Suite */}
                            <div className="overflow-hidden rounded-3xl border border-[#0b1b3a]/14 bg-white shadow-[0_18px_46px_rgba(11,27,58,0.10)]">
                                {/* Suite Header */}
                                <div className="flex items-center justify-between gap-3 bg-[linear-gradient(135deg,#0b1b3a_0%,#122f5e_100%)] px-5 py-3.5 text-white">
                                    <div>
                                        <p className="text-[10px] font-bold tracking-[0.14em] text-[#80e6dc]">
                                            EDUSHIFT HOME LEARNING AI SUITE
                                        </p>
                                        <p className="p-serif mt-0.5 text-[14px] font-bold text-white">
                                            家庭学習を効率化する 3つの主力AI
                                        </p>
                                    </div>
                                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#80e6dc]/35 bg-white/10 px-2.5 py-1 text-[10.5px] font-bold text-[#80e6dc]">
                                        <span className="h-1.5 w-1.5 rounded-full bg-[#2db3a0]" aria-hidden="true" />
                                        即体験OK
                                    </span>
                                </div>

                                <div className="divide-y divide-[#0b1b3a]/10 p-4 sm:p-5">
                                    {/* Pillar 1 (New Flagship): EduShift AI Tutor */}
                                    <a
                                        href={PRODUCT_URLS.aiTutorHero}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group block rounded-2xl border border-[#00a4a8]/30 bg-[linear-gradient(180deg,#f2fbfa_0%,#ffffff_100%)] p-3.5 transition hover:border-[#00a4a8] hover:shadow-sm"
                                        onClick={() =>
                                            trackParentCta('hero_suite_ai_tutor', PRODUCT_URLS.aiTutorHero)
                                        }
                                    >
                                        <div className="flex items-center justify-between gap-2">
                                            <div className="flex items-center gap-2.5">
                                                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-[#008084] text-white">
                                                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                                                </span>
                                                <div>
                                                    <p className="text-[10px] font-bold tracking-[0.06em] text-[#008084]">
                                                        01 3教科AI質問（新主力）
                                                    </p>
                                                    <p className="text-[13px] font-bold text-[#0b1b3a] group-hover:text-[#0d47a1]">
                                                        EduShift AIチューター（算/数・英・国）
                                                    </p>
                                                </div>
                                            </div>
                                            <span className="shrink-0 rounded-full bg-[#0b1b3a] px-2.5 py-0.5 text-[10px] font-bold text-[#80e6dc]">
                                                初回5問無料
                                            </span>
                                        </div>

                                        <div className="mt-2.5 grid grid-cols-3 gap-1.5 text-center text-[10.5px]">
                                            <div className="rounded-lg border border-[#00a4a8]/25 bg-white px-1.5 py-1.5">
                                                <span className="block font-bold text-[#007a7e]">方程式(x,y)禁止</span>
                                                <span className="text-[9.5px] text-[#475569]">中受SVG図解</span>
                                            </div>
                                            <div className="rounded-lg border border-[#1565c0]/20 bg-white px-1.5 py-1.5">
                                                <span className="block font-bold text-[#1565c0]">既習範囲ガード</span>
                                                <span className="text-[9.5px] text-[#475569]">英語SVOC分解</span>
                                            </div>
                                            <div className="rounded-lg border border-[#0b1b3a]/15 bg-white px-1.5 py-1.5">
                                                <span className="block font-bold text-[#0b1b3a]">1タップ切替</span>
                                                <span className="text-[9.5px] text-[#475569]">ヒント⇄即解説</span>
                                            </div>
                                        </div>

                                        <p className="mt-2.5 flex items-center justify-between rounded-lg bg-[#eaf8f7] px-2.5 py-1.5 text-[10.5px] font-bold text-[#007a7e]">
                                            <span>手元の教材を最大3枚スキャン・登録不要サンプルを見る</span>
                                            <ArrowRight className="h-3.5 w-3.5 shrink-0 transition group-hover:translate-x-0.5" aria-hidden="true" />
                                        </p>
                                    </a>

                                    {/* Pillar 2: Taskal AI */}
                                    <a
                                        href={PRODUCT_URLS.taskalGradingHero}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group block py-3.5 transition hover:opacity-90"
                                        onClick={() =>
                                            trackParentCta('hero_suite_taskal', PRODUCT_URLS.taskalGradingHero)
                                        }
                                    >
                                        <div className="flex items-center justify-between gap-2">
                                            <div className="flex items-center gap-2.5">
                                                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-[#eef5fc] text-[#1565c0]">
                                                    <FileText className="h-4 w-4" aria-hidden="true" />
                                                </span>
                                                <div>
                                                    <p className="text-[10px] font-bold tracking-[0.06em] text-[#1565c0]">
                                                        02 丸付け・記述添削
                                                    </p>
                                                    <p className="text-[13px] font-bold text-[#0b1b3a] group-hover:text-[#0d47a1]">
                                                        国語記述AI添削『Taskal AI』
                                                    </p>
                                                </div>
                                            </div>
                                            <span className="shrink-0 rounded-full bg-[#eef5fc] px-2.5 py-0.5 text-[10px] font-bold text-[#0d47a1]">
                                                初回6回無料
                                            </span>
                                        </div>

                                        <div className="mt-2.5 grid grid-cols-[auto_1fr] items-center gap-2.5 rounded-xl border border-[#1565c0]/15 bg-[#f8fbff] px-3 py-2">
                                            <div className="rounded-lg bg-white px-2.5 py-1 text-center shadow-sm">
                                                <p className="text-[9px] font-bold text-[#64748b]">約30秒採点</p>
                                                <p className="text-lg font-extrabold leading-tight text-[#0d47a1]">
                                                    8<span className="text-[10px] font-semibold text-[#64748b]">/10</span>
                                                </p>
                                            </div>
                                            <div className="space-y-1 text-[10.5px]">
                                                <div className="flex flex-wrap gap-1">
                                                    <span className="rounded bg-[#eaf8f7] px-1.5 py-0.5 font-bold text-[#007a7e]">内容 4/5</span>
                                                    <span className="rounded bg-[#eef5fc] px-1.5 py-0.5 font-bold text-[#0d47a1]">表現 2/3</span>
                                                    <span className="rounded bg-slate-100 px-1.5 py-0.5 font-bold text-[#334155]">構成 2/2</span>
                                                </div>
                                                <p className="leading-4 text-[#374151]">
                                                    縦書きノート写真から減点理由と<strong className="text-[#007a7e]">満点書き直し例</strong>を即提示
                                                </p>
                                            </div>
                                        </div>
                                    </a>

                                    {/* Pillar 3: Study Planner */}
                                    <a
                                        href={PRODUCT_URLS.studyPlannerHero}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group block py-3.5 transition hover:opacity-90"
                                        onClick={() =>
                                            trackParentCta('hero_suite_study_planner', PRODUCT_URLS.studyPlannerHero)
                                        }
                                    >
                                        <div className="flex items-center justify-between gap-2">
                                            <div className="flex items-center gap-2.5">
                                                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-[#eaf8f7] text-[#008084]">
                                                    <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
                                                </span>
                                                <div>
                                                    <p className="text-[10px] font-bold tracking-[0.06em] text-[#008084]">
                                                        03 計画・宿題仕分け
                                                    </p>
                                                    <p className="text-[13px] font-bold text-[#0b1b3a] group-hover:text-[#0d47a1]">
                                                        宿題仕分け＆逆算プランナー
                                                    </p>
                                                </div>
                                            </div>
                                            <span className="shrink-0 rounded-full bg-[#eaf8f7] px-2.5 py-0.5 text-[10px] font-bold text-[#007a7e]">
                                                無料・登録不要
                                            </span>
                                        </div>

                                        <div className="mt-2.5 grid grid-cols-3 gap-1.5 text-center text-[10.5px]">
                                            <div className="rounded-lg border border-[#00a4a8]/25 bg-[#f2fbfa] px-1.5 py-1">
                                                <span className="font-bold text-[#007a7e]">A 絶対死守</span>
                                            </div>
                                            <div className="rounded-lg border border-[#1565c0]/20 bg-[#f4f8fd] px-1.5 py-1">
                                                <span className="font-bold text-[#1565c0]">B 余力</span>
                                            </div>
                                            <div className="rounded-lg border border-slate-200 bg-slate-50 px-1.5 py-1">
                                                <span className="font-bold text-slate-600">C 封印</span>
                                            </div>
                                        </div>
                                    </a>

                                    {/* Upcoming 4th compact bar */}
                                    <div className="pt-3">
                                        <div className="flex items-center justify-between gap-2 rounded-xl bg-[#f8fafc] px-3 py-2 text-[11px]">
                                            <span className="flex items-center gap-1.5 font-semibold text-[#334155]">
                                                <BookOpenCheck className="h-3.5 w-3.5 shrink-0 text-[#0b1b3a]" aria-hidden="true" />
                                                <span>ことば・熟語 10問反復AI</span>
                                            </span>
                                            <span className="shrink-0 rounded-full border border-[#0b1b3a]/15 bg-white px-2 py-0.5 text-[10px] font-bold text-[#0b1b3a]">
                                                順次公開
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* =========================================================
                    2. 家庭学習AIサポート 3つの主力ツール (#tools)
                   ========================================================= */}
                <section id="tools" className="p-section">
                    <div className="s-container">
                        <div className="max-w-3xl">
                            <p className="p-eyebrow">HOME STUDY AI TOOLS</p>
                            <h2 className="p-h2">家庭学習を止めない、3つの主力AIツール。</h2>
                            <p className="p-lead">
                                「分からない問題の質問（算/数・英・国）」「親が採点できない国語記述」「膨大な塾宿題・定期テストの優先順位」。受験生と保護者が最もつまずく3つの場面に特化して設計しました。
                            </p>
                        </div>

                        <div className="mt-10 space-y-8">
                            {/* Pillar 1 (New Flagship): EduShift AI Tutor */}
                            <article className="overflow-hidden rounded-3xl border-2 border-[#00a4a8]/45 bg-white shadow-[0_14px_40px_rgba(0,164,168,0.10)]">
                                <div className="grid items-stretch lg:grid-cols-[1.05fr_0.95fr]">
                                    <div className="flex flex-col justify-between p-7 sm:p-9">
                                        <div>
                                            <div className="flex flex-wrap items-center gap-2">
                                                <span className="rounded-full bg-[#008084] px-3 py-1 text-[11px] font-bold text-white">
                                                    01 · 新主力 · 初回5問無料
                                                </span>
                                                <span className="rounded-full bg-[#eaf8f7] px-3 py-1 text-[11px] font-bold text-[#007a7e]">
                                                    算数・数学／英語／国語 3教科対応
                                                </span>
                                                <span className="rounded-full border border-[#0b1b3a]/15 bg-[#f8fafc] px-3 py-1 text-[11px] font-bold text-[#0b1b3a]">
                                                    登録不要1タップサンプル見放題
                                                </span>
                                            </div>
                                            <h3 className="p-serif mt-4 text-2xl font-bold leading-snug text-[#0b1b3a] sm:text-[26px]">
                                                <span className="inline-block">3教科AI質問システム</span>
                                                <span className="inline-block">『EduShift AIチューター』</span>
                                            </h3>
                                            <p className="mt-3.5 text-[15px] leading-[1.85] text-[#374151]">
                                                手元の塾テキスト・学校ワーク・過去問を持ち込みOK（
                                                <strong className="text-[#0b1b3a]">問題＋冊子解説＋自分のノートを最大3枚スキャン</strong>
                                                ）。中学受験算数は方程式（x, y）を完全禁止したSVG図解、高校受験は学年別の既習範囲ガード＆SVOC分解で、つまずいた瞬間にその場で解決します。
                                            </p>
                                            <ul className="mt-5 space-y-2.5 text-sm text-[#1e293b]">
                                                {[
                                                    '問題＋冊子解説＋自分のノート（最大3枚）を撮影して、途中式のどこで間違えたかを特定',
                                                    '中学受験算数：方程式（x, y）完全禁止。線分図・面積図などのSVG図解で小学生の解き方を徹底',
                                                    '高校受験（中1〜中3）：学年別既習範囲ガード＆英語のSVOC文構造分解で未習表現を防止',
                                                    '丸写しを防ぐ「生徒向け段階ヒント＋確認類題」⇄「保護者向け即全開解説」を1タップ切替',
                                                ].map((point) => (
                                                    <li key={point} className="flex items-start gap-2.5">
                                                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00a4a8]" aria-hidden="true" />
                                                        <span>{point}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div className="mt-7 flex flex-wrap items-center gap-3">
                                            <a
                                                href={PRODUCT_URLS.aiTutorTools}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-btn-primary"
                                                onClick={() =>
                                                    trackParentCta('tools_ai_tutor', PRODUCT_URLS.aiTutorTools)
                                                }
                                            >
                                                <span>3教科サンプル＆初回5問無料で試す</span>
                                                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                                            </a>
                                            <a href="#pricing" className="p-btn-secondary !px-5 !py-3.5 !text-sm">
                                                <span>料金プランを見る</span>
                                            </a>
                                        </div>
                                    </div>

                                    {/* HTML/SVG High-craft AI Tutor Mockup */}
                                    <div className="flex flex-col justify-center border-t border-[#0b1b3a]/10 bg-[linear-gradient(145deg,#0b1b3a_0%,#12345e_60%,#0c4f5c_100%)] p-6 text-white sm:p-8 lg:border-l lg:border-t-0">
                                        <div className="rounded-2xl border border-white/15 bg-white/95 p-5 text-[#0b1b3a] shadow-2xl">
                                            <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-3">
                                                <div>
                                                    <p className="text-[10px] font-bold tracking-[0.12em] text-[#008084]">
                                                        EDUSHIFT AI TUTOR · 3教科スキャン対応
                                                    </p>
                                                    <p className="mt-0.5 text-sm font-bold text-[#0b1b3a]">
                                                        算数・数学 ／ 英語 ／ 国語
                                                    </p>
                                                </div>
                                                <span className="inline-flex items-center gap-1 rounded-md bg-[#0b1b3a] px-2 py-1 text-[10px] font-bold text-[#80e6dc]">
                                                    <Camera className="h-3 w-3" aria-hidden="true" />
                                                    最大3枚読取
                                                </span>
                                            </div>

                                            {/* 1-tap mode switch preview */}
                                            <div className="mt-3 grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1 text-[11px] font-bold">
                                                <div className="flex items-center justify-center gap-1 rounded-lg bg-[#0b1b3a] px-2 py-1.5 text-white shadow-sm">
                                                    <SlidersHorizontal className="h-3 w-3 text-[#80e6dc]" aria-hidden="true" />
                                                    <span>生徒：段階ヒント＋類題</span>
                                                </div>
                                                <div className="flex items-center justify-center rounded-lg px-2 py-1.5 text-[#475569]">
                                                    <span>保護者：即全開解説</span>
                                                </div>
                                            </div>

                                            {/* Math SVG Diagram Preview (No x, y equations) */}
                                            <div className="mt-3 rounded-xl border border-[#00a4a8]/30 bg-[#f2fbfa] p-3">
                                                <div className="flex items-center justify-between text-[10.5px]">
                                                    <span className="font-bold text-[#007a7e]">中学受験 算数 · 線分図SVG図解</span>
                                                    <span className="rounded bg-white px-1.5 py-0.5 font-bold text-[#0b1b3a]">
                                                        方程式(x,y)完全禁止
                                                    </span>
                                                </div>
                                                <svg
                                                    viewBox="0 0 280 56"
                                                    className="mt-2 h-auto w-full"
                                                    role="img"
                                                    aria-label="方程式を使わない線分図による和差算の図解イメージ"
                                                >
                                                    <text x="4" y="18" fontSize="10" fontWeight="700" fill="#0b1b3a">兄</text>
                                                    <rect x="24" y="9" width="142" height="12" rx="3" fill="#00a4a8" fillOpacity="0.22" stroke="#008084" strokeWidth="1.2" />
                                                    <rect x="166" y="9" width="66" height="12" rx="3" fill="#1565c0" fillOpacity="0.18" stroke="#1565c0" strokeWidth="1.2" strokeDasharray="3 2" />
                                                    <text x="199" y="18" textAnchor="middle" fontSize="9" fontWeight="700" fill="#0d47a1">差 6こ</text>

                                                    <text x="4" y="42" fontSize="10" fontWeight="700" fill="#0b1b3a">弟</text>
                                                    <rect x="24" y="33" width="142" height="12" rx="3" fill="#00a4a8" fillOpacity="0.22" stroke="#008084" strokeWidth="1.2" />
                                                    <text x="95" y="42" textAnchor="middle" fontSize="9" fontWeight="700" fill="#007a7e">同じ長さ（①）</text>

                                                    <path d="M240 12 L246 12 L246 42 L240 42" fill="none" stroke="#0b1b3a" strokeWidth="1.2" />
                                                    <text x="251" y="30" fontSize="9.5" fontWeight="700" fill="#0b1b3a">計24</text>
                                                </svg>
                                            </div>

                                            {/* High school / English & 3-photo tags */}
                                            <div className="mt-2.5 grid grid-cols-2 gap-2 text-[11px]">
                                                <div className="rounded-lg border border-slate-200 bg-white px-2.5 py-2">
                                                    <p className="font-bold text-[#1565c0]">高受 英語 · SVOC分解</p>
                                                    <p className="mt-0.5 text-[10.5px] text-[#475569]">学年別既習範囲ガードつき</p>
                                                </div>
                                                <div className="rounded-lg border border-slate-200 bg-white px-2.5 py-2">
                                                    <p className="font-bold text-[#0b1b3a]">手元教材を3枚スキャン</p>
                                                    <p className="mt-0.5 text-[10.5px] text-[#475569]">問題＋解説＋自分のノート</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </article>

                            {/* Pillar 2: Taskal AI */}
                            <article className="overflow-hidden rounded-3xl border border-[#0b1b3a]/12 bg-white shadow-[0_12px_36px_rgba(11,27,58,0.06)]">
                                <div className="grid items-stretch lg:grid-cols-[0.95fr_1.05fr]">
                                    <div className="flex flex-col justify-center border-b border-[#0b1b3a]/10 bg-[#f4f8fd] p-6 sm:p-8 lg:border-b-0 lg:border-r">
                                        <div className="overflow-hidden rounded-2xl border border-[#0b1b3a]/12 bg-white shadow-lg">
                                            <img
                                                src={autoTensakuImg}
                                                alt="国語記述AI添削 Taskal AI の採点・添削画面"
                                                loading="lazy"
                                                className="block h-auto w-full object-cover"
                                            />
                                        </div>
                                        <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
                                            <div className="rounded-xl border border-[#0b1b3a]/10 bg-white px-2 py-2.5">
                                                <p className="text-[10px] font-semibold text-[#64748b]">採点時間</p>
                                                <p className="mt-0.5 font-extrabold text-[#0b1b3a]">約30秒</p>
                                            </div>
                                            <div className="rounded-xl border border-[#0b1b3a]/10 bg-white px-2 py-2.5">
                                                <p className="text-[10px] font-semibold text-[#64748b]">対応形式</p>
                                                <p className="mt-0.5 font-extrabold text-[#0b1b3a]">縦書き・PDF</p>
                                            </div>
                                            <div className="rounded-xl border border-[#0b1b3a]/10 bg-white px-2 py-2.5">
                                                <p className="text-[10px] font-semibold text-[#64748b]">無料体験</p>
                                                <p className="mt-0.5 font-extrabold text-[#007a7e]">初回6回無料</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex flex-col justify-between p-7 sm:p-9">
                                        <div>
                                            <div className="flex flex-wrap items-center gap-2">
                                                <span className="rounded-full bg-[#1565c0] px-3 py-1 text-[11px] font-bold text-white">
                                                    02 · 1タップ採点見本・初回6回無料
                                                </span>
                                                <span className="rounded-full bg-[#eef5fc] px-3 py-1 text-[11px] font-bold text-[#0d47a1]">
                                                    買い切り・月額どちらも対応
                                                </span>
                                            </div>
                                            <h3 className="p-serif mt-4 text-2xl font-bold leading-snug text-[#0b1b3a] sm:text-[26px]">
                                                国語記述・作文AI添削『Taskal AI』
                                            </h3>
                                            <p className="mt-3.5 text-[15px] leading-[1.85] text-[#374151]">
                                                縦書きノートの写真（複数枚・PDF対応）をスマホで選ぶだけ。約30秒で
                                                <strong className="text-[#0b1b3a]"> 内容・表現・構成の3軸評価</strong>
                                                、具体的な減点理由、そのまま写して復習できる満点の書き直し例を提示します。
                                            </p>
                                            <ul className="mt-5 space-y-2.5 text-sm text-[#1e293b]">
                                                {[
                                                    '中学入試の記述問題・高校入試の記述＆条件作文に幅広く対応',
                                                    '塾テキスト・志望校過去問・市販問題集をそのまま持ち込み採点',
                                                    '保護者アカウントでの代理撮影・子どもと一緒の復習に最適',
                                                    'クレカ登録不要で初回6回無料。自動更新なしの買い切りパックも用意',
                                                ].map((point) => (
                                                    <li key={point} className="flex items-start gap-2.5">
                                                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1565c0]" aria-hidden="true" />
                                                        <span>{point}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div className="mt-7 flex flex-wrap items-center gap-3">
                                            <a
                                                href={PRODUCT_URLS.taskalGradingTools}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-btn-navy"
                                                onClick={() =>
                                                    trackParentCta('tools_taskal_sample', PRODUCT_URLS.taskalGradingTools)
                                                }
                                            >
                                                <span>1タップ採点見本を見る</span>
                                                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                                            </a>
                                            <a
                                                href={PRODUCT_URLS.taskalTop}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-btn-secondary"
                                                onClick={() =>
                                                    trackParentCta('tools_taskal_top', PRODUCT_URLS.taskalTop)
                                                }
                                            >
                                                <span>Taskal AI トップへ</span>
                                                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </article>

                            {/* Pillar 3: Study Planner */}
                            <article className="overflow-hidden rounded-3xl border border-[#0b1b3a]/12 bg-white shadow-[0_12px_36px_rgba(11,27,58,0.06)]">
                                <div className="grid items-stretch lg:grid-cols-[1.05fr_0.95fr]">
                                    <div className="flex flex-col justify-between p-7 sm:p-9">
                                        <div>
                                            <div className="flex flex-wrap items-center gap-2">
                                                <span className="rounded-full bg-[#008084] px-3 py-1 text-[11px] font-bold text-white">
                                                    03 · 完全無料・登録不要
                                                </span>
                                                <span className="rounded-full bg-[#eaf8f7] px-3 py-1 text-[11px] font-bold text-[#007a7e]">
                                                    中学受験・高校受験対応
                                                </span>
                                            </div>
                                            <h3 className="p-serif mt-4 text-2xl font-bold leading-snug text-[#0b1b3a] sm:text-[26px]">
                                                入試・定期テスト逆算 ＆ 宿題仕分けプランナー
                                            </h3>
                                            <p className="mt-3.5 text-[15px] leading-[1.85] text-[#374151]">
                                                SAPIX・早稲アカ等の塾宿題や、中学校の定期テスト5教科ワークを、残り日数と学習可能時間から
                                                <strong className="text-[#0b1b3a]"> A（絶対死守）/ B（余力）/ C（今週は封印）</strong>
                                                に自動仕分け。最初から週2コマの予備枠を確保し、崩れた日も「今日崩れた！」1タップで残り日程を再配分します。
                                            </p>
                                            <ul className="mt-5 space-y-2.5 text-sm text-[#1e293b]">
                                                {[
                                                    '「全部やろうとして水曜日に破綻する」を防ぐ3段階仕分け（A/B/C）',
                                                    '定期テスト14日前からの提出ワーク逆算＆週2コマの予備枠を標準確保',
                                                    '体調不良・部活延長でも「1タップ再配分」で計画を即座に立て直し',
                                                    '会員登録・メール入力なし。開いて30秒で週間表が完成',
                                                ].map((point) => (
                                                    <li key={point} className="flex items-start gap-2.5">
                                                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00a4a8]" aria-hidden="true" />
                                                        <span>{point}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div className="mt-7 flex flex-wrap items-center gap-3">
                                            <a
                                                href={PRODUCT_URLS.studyPlannerTools}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-btn-primary"
                                                onClick={() =>
                                                    trackParentCta('tools_study_planner', PRODUCT_URLS.studyPlannerTools)
                                                }
                                            >
                                                <span>無料で今週の宿題を仕分ける</span>
                                                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                                            </a>
                                        </div>
                                    </div>

                                    {/* HTML/CSS High-craft Planner Mockup */}
                                    <div className="flex flex-col justify-center border-t border-[#0b1b3a]/10 bg-[linear-gradient(145deg,#0b1b3a_0%,#13315c_100%)] p-6 text-white sm:p-8 lg:border-l lg:border-t-0">
                                        <div className="rounded-2xl border border-white/15 bg-white/95 p-5 text-[#0b1b3a] shadow-2xl">
                                            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                                                <div>
                                                    <p className="text-[10px] font-bold tracking-[0.12em] text-[#008084]">
                                                        WEEKLY STUDY PLAN · 14日逆算モード
                                                    </p>
                                                    <p className="mt-0.5 text-sm font-bold text-[#0b1b3a]">
                                                        今週の学習配分（予備枠 2コマ確保済み）
                                                    </p>
                                                </div>
                                                <span className="rounded-md bg-[#0b1b3a] px-2 py-1 text-[10px] font-bold text-[#80e6dc]">
                                                    30秒生成
                                                </span>
                                            </div>

                                            <div className="mt-3.5 grid grid-cols-3 gap-2 text-center text-[11px]">
                                                <div className="rounded-lg bg-[#eaf8f7] p-2">
                                                    <p className="font-bold text-[#007a7e]">A 絶対死守</p>
                                                    <p className="mt-0.5 text-lg font-extrabold text-[#0b1b3a]">4件</p>
                                                </div>
                                                <div className="rounded-lg bg-[#eef5fc] p-2">
                                                    <p className="font-bold text-[#1565c0]">B 余力</p>
                                                    <p className="mt-0.5 text-lg font-extrabold text-[#0b1b3a]">3件</p>
                                                </div>
                                                <div className="rounded-lg bg-slate-100 p-2">
                                                    <p className="font-bold text-slate-600">C 今週封印</p>
                                                    <p className="mt-0.5 text-lg font-extrabold text-slate-700">2件</p>
                                                </div>
                                            </div>

                                            <div className="mt-3.5 space-y-2 text-xs">
                                                <div className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2">
                                                    <span className="font-semibold text-[#0b1b3a]">火 · 数学ワーク p.24〜29</span>
                                                    <span className="rounded bg-[#008084]/15 px-2 py-0.5 text-[10px] font-bold text-[#007a7e]">
                                                        A 死守 · 40分
                                                    </span>
                                                </div>
                                                <div className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2">
                                                    <span className="font-semibold text-[#0b1b3a]">水 · 予備枠（遅れ調整・直し）</span>
                                                    <span className="rounded bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                                                        バッファ枠
                                                    </span>
                                                </div>
                                                <div className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2">
                                                    <span className="font-semibold text-[#0b1b3a]">木 · 英語ワーク＋国語記述1題</span>
                                                    <span className="rounded bg-[#1565c0]/15 px-2 py-0.5 text-[10px] font-bold text-[#0d47a1]">
                                                        A＋B · 45分
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="mt-4 flex items-center justify-between rounded-xl border border-[#00a4a8]/35 bg-[#f2fbfa] px-3.5 py-2.5 text-xs font-bold text-[#007a7e]">
                                                <span className="flex items-center gap-1.5">
                                                    <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                                                    今日崩れた！→ 残り日程へ1タップ再配分
                                                </span>
                                                <span aria-hidden="true">▸</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </article>

                            {/* Upcoming: Vocabulary 10-Question Repetition App */}
                            <article className="overflow-hidden rounded-3xl border border-[#0b1b3a]/12 bg-[#f8fafc] p-7 sm:p-9">
                                <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
                                    <div>
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="rounded-full bg-[#0b1b3a] px-3 py-1 text-[11px] font-bold text-white">
                                                順次公開 · 語彙・暗記サポート
                                            </span>
                                            <span className="rounded-full border border-[#00a4a8]/35 bg-white px-3 py-1 text-[11px] font-bold text-[#007a7e]">
                                                一部教室で先行運用中
                                            </span>
                                        </div>
                                        <h3 className="p-serif mt-4 text-2xl font-bold text-[#0b1b3a]">
                                            ことば・熟語 10問反復AI
                                        </h3>
                                        <p className="mt-3 text-[15px] leading-[1.85] text-[#374151]">
                                            小4〜高校受験レベルの頻出語彙・四字熟語・慣用句を1日10問、間違えた問題だけを自動反復するセルフ暗記ツール。現在一部教室で運用中で、順次一般公開予定です。
                                        </p>
                                    </div>

                                    <div className="rounded-2xl border border-[#0b1b3a]/10 bg-white p-5 shadow-sm">
                                        <div className="flex items-center justify-between text-xs">
                                            <span className="font-bold text-[#008084]">今日の10問ドリル · 問 4 / 10</span>
                                            <span className="rounded bg-amber-100 px-2 py-0.5 font-bold text-amber-800">
                                                誤答のみ自動再出題
                                            </span>
                                        </div>
                                        <p className="p-serif mt-3 text-base font-bold text-[#0b1b3a]">
                                            「腑に落ちない」の意味として正しいものは？
                                        </p>
                                        <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                                            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-[#475569]">
                                                A. 忘れてしまう
                                            </div>
                                            <div className="rounded-lg border border-[#00a4a8] bg-[#eaf8f7] px-3 py-2 font-bold text-[#007a7e]">
                                                B. 納得できない ✓
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </article>
                        </div>
                    </div>
                </section>

                {/* =========================================================
                    3. 中学受験 × 高校受験の活用シーン (#scenes)
                   ========================================================= */}
                <section id="scenes" className="p-section p-section--alt">
                    <div className="s-container">
                        <div className="max-w-3xl">
                            <p className="p-eyebrow">USE CASES · 中学受験 ＆ 高校受験</p>
                            <h2 className="p-h2">受験ステージ別の具体的な使い方。</h2>
                            <p className="p-lead">
                                塾宿題の量が多い中学受験と、定期テスト提出物・内申対策が重要な高校受験。それぞれの実務フローにそのまま組み込めます。
                            </p>
                        </div>

                        <div className="mt-10 grid gap-6 lg:grid-cols-2">
                            {/* Junior High Entrance Exam */}
                            <article className="flex flex-col rounded-3xl border border-[#0b1b3a]/12 bg-white p-7 shadow-sm sm:p-9">
                                <div className="flex items-center gap-3">
                                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#eaf8f7] text-[#008084]">
                                        <GraduationCap className="h-6 w-6" aria-hidden="true" />
                                    </span>
                                    <div>
                                        <p className="text-xs font-bold tracking-[0.08em] text-[#008084]">
                                            小学4年生〜小学6年生
                                        </p>
                                        <h3 className="p-serif text-xl font-bold text-[#0b1b3a] sm:text-2xl">
                                            中学受験での活用シーン
                                        </h3>
                                    </div>
                                </div>

                                <ul className="mt-6 flex-1 space-y-4">
                                    {[
                                        {
                                            title: '塾算数のつまずきを「方程式(x, y)禁止＋SVG図解」で即解消',
                                            body: '『EduShift AIチューター』に塾テキストの問題・冊子解説・自分のノートを撮影するだけ。小学生の解き方に徹底準拠し、保護者は「即全開解説」、子どもは「段階ヒント＋確認類題」で学べます。',
                                        },
                                        {
                                            title: '塾テキストの取捨選択（A/B/C仕分け）＆予備枠2コマ確保',
                                            body: 'SAPIX・早稲アカ・日能研・四谷大塚などの毎週の宿題を「絶対死守・余力・今週は封印」に整理。睡眠時間を削らずに得点源の問題と模試の解き直しへ集中できます。',
                                        },
                                        {
                                            title: '志望校過去問・記述問題の夜間即時採点',
                                            body: '解説を読んでも親が部分点を付けられない国語記述を、答案写真から約30秒で3軸採点。減点理由と満点書き直し例をその夜のうちに確認できます。',
                                        },
                                    ].map((item) => (
                                        <li
                                            key={item.title}
                                            className="rounded-2xl border border-[#0b1b3a]/8 bg-[#f8fafc] p-4"
                                        >
                                            <h4 className="p-serif text-[15px] font-bold text-[#0b1b3a]">
                                                {item.title}
                                            </h4>
                                            <p className="mt-1.5 text-sm leading-[1.75] text-[#374151]">{item.body}</p>
                                        </li>
                                    ))}
                                </ul>
                            </article>

                            {/* High School Entrance Exam */}
                            <article className="flex flex-col rounded-3xl border border-[#0b1b3a]/12 bg-white p-7 shadow-sm sm:p-9">
                                <div className="flex items-center gap-3">
                                    <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#eef5fc] text-[#1565c0]">
                                        <BookOpenCheck className="h-6 w-6" aria-hidden="true" />
                                    </span>
                                    <div>
                                        <p className="text-xs font-bold tracking-[0.08em] text-[#1565c0]">
                                            中学1年生〜中学3年生
                                        </p>
                                        <h3 className="p-serif text-xl font-bold text-[#0b1b3a] sm:text-2xl">
                                            高校受験・定期テストでの活用シーン
                                        </h3>
                                    </div>
                                </div>

                                <ul className="mt-6 flex-1 space-y-4">
                                    {[
                                        {
                                            title: '数学・英語・国語の「既習範囲ガード＆SVOC分解」で夜間の質問を完結',
                                            body: '『EduShift AIチューター』が学校ワークや過去問を最大3枚スキャン。中1〜中3の学年別既習範囲を守りながら、段階ヒント＋確認類題で丸写しを防ぎつつ自力解答へ導きます。',
                                        },
                                        {
                                            title: '定期テスト14日前からの提出ワーク逆算＆1タップ再配分',
                                            body: '5教科の学校ワークのページ数と提出締切から日割り配分を自動生成。部活や学校行事で崩れた日も1タップで残り日程を再計算し、テスト前夜の丸写しを防ぎます。',
                                        },
                                        {
                                            title: '実力テスト・公立／私立入試の記述＆条件作文対策',
                                            body: '公立高校入試の条件付き作文や40〜80字記述も、縦書き答案の写真から即採点。減点されやすい表現や条件漏れを具体的に修正できます。',
                                        },
                                    ].map((item) => (
                                        <li
                                            key={item.title}
                                            className="rounded-2xl border border-[#0b1b3a]/8 bg-[#f8fafc] p-4"
                                        >
                                            <h4 className="p-serif text-[15px] font-bold text-[#0b1b3a]">
                                                {item.title}
                                            </h4>
                                            <p className="mt-1.5 text-sm leading-[1.75] text-[#374151]">{item.body}</p>
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        </div>
                    </div>
                </section>

                {/* =========================================================
                    4. 従来サービスとの客観比較表
                   ========================================================= */}
                <section id="comparison" className="p-section">
                    <div className="s-container">
                        <div className="max-w-3xl">
                            <p className="p-eyebrow">OBJECTIVE COMPARISON</p>
                            <h2 className="p-h2">従来の質問サービス・写真アプリとの違い。</h2>
                            <p className="p-lead">
                                「有人質問チャットは月1.68万円〜と高額」「海外写真解答アプリは答えを即表示して丸写しになり、中学受験算数で方程式(x, y)を使ってしまう」「通信添削は返却を1週間待てない」——既存の課題を日本の受験ルールに準拠したAI設計で解消しています。
                            </p>
                        </div>

                        <div className="p-table-wrap">
                            <table className="p-compare-table">
                                <thead>
                                    <tr>
                                        <th scope="col">比較項目</th>
                                        <th scope="col">有人質問チャット・個別伴走</th>
                                        <th scope="col">答え丸写し海外写真アプリ・汎用AI</th>
                                        <th scope="col">通信添削・学習記録アプリ</th>
                                        <th scope="col" className="is-edushift">
                                            EduShift（家庭学習AIスイート）
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {PARENT_COMPARISON_ROWS.map((row) => (
                                        <tr key={row.item}>
                                            <th scope="row">{row.item}</th>
                                            <td>{row.humanChat}</td>
                                            <td>{row.photoApp}</td>
                                            <td>{row.correspondence}</td>
                                            <td className="is-edushift">{row.edushift}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="mt-3 text-xs leading-6 text-[#64748b]">
                            ※ 上記の他社価格帯は国内主要の有人質問チャット・オンライン伴走コーチング・写真解答アプリ・通信添削の公開価格帯をもとにした参考目安（税込）です。
                        </p>
                    </div>
                </section>

                {/* =========================================================
                    5. 明朗な料金プラン (#pricing)
                   ========================================================= */}
                <section id="pricing" className="p-section p-section--alt">
                    <div className="s-container">
                        <div className="max-w-3xl">
                            <p className="p-eyebrow">PRICING</p>
                            <h2 className="p-h2">入会金0円。必要な分だけ使える明朗な料金。</h2>
                            <p className="p-lead">
                                新主力『EduShift AIチューター』は登録不要の3教科サンプル見放題＋初回5問無料。『Taskal AI』は初回6回無料、宿題仕分けプランナーは完全無料です。どちらも自動更新なしの買い切りパックと月額プランから選べます。
                            </p>
                        </div>

                        {/* Featured Card 1: EduShift AI Tutor */}
                        <article className="mt-10 rounded-3xl border-2 border-[#00a4a8] bg-white p-7 shadow-[0_16px_40px_rgba(0,164,168,0.10)] sm:p-9">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="inline-block rounded-full bg-[#008084] px-3 py-1 text-xs font-bold text-white">
                                        新主力 · 3教科AI質問（算/数・英・国）
                                    </span>
                                    <span className="inline-block rounded-full bg-[#eaf8f7] px-3 py-1 text-xs font-bold text-[#007a7e]">
                                        登録不要1タップ3教科サンプル見放題
                                    </span>
                                </div>
                                <span className="inline-flex items-center gap-1 rounded-full bg-[#0b1b3a] px-3 py-1 text-xs font-bold text-[#80e6dc]">
                                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                                    初回5問無料（クレカ不要）
                                </span>
                            </div>

                            <div className="mt-5 grid gap-6 lg:grid-cols-[0.95fr_1fr_1.05fr] lg:items-stretch">
                                <div className="flex flex-col justify-between">
                                    <div>
                                        <h3 className="p-serif text-2xl font-bold text-[#0b1b3a]">
                                            EduShift AIチューター
                                        </h3>
                                        <p className="mt-3 text-sm leading-7 text-[#374151]">
                                            手元の塾テキスト・学校ワーク・過去問を最大3枚スキャン。中受算数の方程式禁止＆SVG図解、高受の既習範囲ガード＆SVOC分解、生徒向け段階ヒント⇄保護者向け即全開解説1タップ切替を搭載。
                                        </p>
                                    </div>
                                    <a
                                        href={PRODUCT_URLS.aiTutorPricing}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-btn-primary mt-6 w-full !px-5 text-center !text-[14px]"
                                        onClick={() =>
                                            trackParentCta('pricing_ai_tutor', PRODUCT_URLS.aiTutorPricing)
                                        }
                                    >
                                        <span>
                                            <span className="inline-block">3教科サンプル＆</span>
                                            <span className="inline-block">初回5問無料で試す</span>
                                        </span>
                                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                                    </a>
                                </div>

                                {/* Monthly Plans */}
                                <div className="rounded-2xl border border-[#0b1b3a]/12 bg-[#f8fafc] p-5">
                                    <p className="text-xs font-bold text-[#0b1b3a]">
                                        月額プラン（いつでも解約可能）
                                    </p>
                                    <dl className="mt-3.5 space-y-3.5">
                                        <div className="border-b border-slate-200 pb-3">
                                            <dt className="text-xs font-semibold text-[#374151]">
                                                月額ライト（月30問）
                                            </dt>
                                            <dd className="mt-0.5 text-2xl font-extrabold text-[#0b1b3a]">
                                                ¥980
                                                <span className="ml-1 text-xs font-medium text-[#64748b]">/月</span>
                                            </dd>
                                        </div>
                                        <div>
                                            <dt className="text-xs font-semibold text-[#0b1b3a]">
                                                月額スタンダード（月100問）
                                            </dt>
                                            <dd className="mt-0.5 text-2xl font-extrabold text-[#0d47a1]">
                                                ¥1,680
                                                <span className="ml-1 text-xs font-medium text-[#64748b]">/月</span>
                                            </dd>
                                        </div>
                                    </dl>
                                </div>

                                {/* One-time Packs */}
                                <div className="rounded-2xl border border-[#00a4a8]/35 bg-[#f2fbfa] p-5">
                                    <p className="text-xs font-bold text-[#007a7e]">
                                        買い切りプラン（自動更新なし）
                                    </p>
                                    <dl className="mt-3.5 space-y-3.5">
                                        <div className="border-b border-[#00a4a8]/15 pb-3">
                                            <dt className="text-xs font-semibold text-[#374151]">
                                                定期テスト・模試30問パック（90日有効）
                                            </dt>
                                            <dd className="mt-0.5 text-2xl font-extrabold text-[#0b1b3a]">
                                                ¥1,480
                                                <span className="ml-1.5 text-xs font-medium text-[#475569]">
                                                    1問あたり約¥49
                                                </span>
                                            </dd>
                                        </div>
                                        <div>
                                            <dt className="text-xs font-semibold text-[#374151]">
                                                入試直前3ヶ月集中パス
                                            </dt>
                                            <dd className="mt-0.5 text-2xl font-extrabold text-[#0b1b3a]">
                                                ¥3,980
                                                <span className="ml-1.5 text-xs font-medium text-[#475569]">
                                                    直前期の総仕上げに
                                                </span>
                                            </dd>
                                        </div>
                                    </dl>
                                </div>
                            </div>
                        </article>

                        <div className="mt-6 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
                            {/* Plan Card 2: Taskal AI */}
                            <article className="flex flex-col justify-between rounded-3xl border border-[#0b1b3a]/15 bg-white p-7 shadow-sm sm:p-8">
                                <div>
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <span className="inline-block rounded-full bg-[#eef5fc] px-3 py-1 text-xs font-bold text-[#0d47a1]">
                                            国語記述・作文AI添削
                                        </span>
                                        <span className="inline-flex items-center gap-1 rounded-full bg-[#0b1b3a] px-3 py-1 text-xs font-bold text-[#80e6dc]">
                                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                                            初回6回無料（クレカ登録不要）
                                        </span>
                                    </div>

                                    <h3 className="p-serif mt-4 text-2xl font-bold text-[#0b1b3a]">
                                        Taskal AI（タスカルAI）
                                    </h3>

                                    <div className="mt-5 grid gap-4 sm:grid-cols-2">
                                        {/* One-time Packs */}
                                        <div className="rounded-2xl border border-[#00a4a8]/30 bg-[#f2fbfa] p-5">
                                            <p className="text-xs font-bold text-[#007a7e]">
                                                買い切りプラン（自動更新なし）
                                            </p>
                                            <dl className="mt-3 space-y-3">
                                                <div className="border-b border-[#00a4a8]/15 pb-3">
                                                    <dt className="text-xs font-semibold text-[#374151]">
                                                        30回パック（180日間有効）
                                                    </dt>
                                                    <dd className="mt-0.5 text-2xl font-extrabold text-[#0b1b3a]">
                                                        ¥1,980
                                                        <span className="ml-1.5 text-xs font-medium text-[#475569]">
                                                            1回あたり約¥66
                                                        </span>
                                                    </dd>
                                                </div>
                                                <div>
                                                    <dt className="text-xs font-semibold text-[#374151]">
                                                        入試直前3ヶ月パス
                                                    </dt>
                                                    <dd className="mt-0.5 text-2xl font-extrabold text-[#0b1b3a]">
                                                        ¥3,980
                                                        <span className="ml-1.5 text-xs font-medium text-[#475569]">
                                                            直前期の過去問演習に
                                                        </span>
                                                    </dd>
                                                </div>
                                            </dl>
                                        </div>

                                        {/* Monthly Plans */}
                                        <div className="rounded-2xl border border-[#0b1b3a]/12 bg-[#f8fafc] p-5">
                                            <p className="text-xs font-bold text-[#0b1b3a]">
                                                月額プラン（いつでも解約可能）
                                            </p>
                                            <dl className="mt-3 space-y-2.5 text-sm">
                                                <div className="flex items-baseline justify-between border-b border-slate-200 pb-2">
                                                    <dt className="text-[#374151]">ライト（月10回）</dt>
                                                    <dd className="text-lg font-extrabold text-[#0b1b3a]">
                                                        ¥480<span className="text-xs font-normal text-[#64748b]">/月</span>
                                                    </dd>
                                                </div>
                                                <div className="flex items-baseline justify-between border-b border-slate-200 pb-2">
                                                    <dt className="font-semibold text-[#0b1b3a]">スタンダード（月30回）</dt>
                                                    <dd className="text-lg font-extrabold text-[#0d47a1]">
                                                        ¥980<span className="text-xs font-normal text-[#64748b]">/月</span>
                                                    </dd>
                                                </div>
                                                <div className="flex items-baseline justify-between">
                                                    <dt className="text-[#374151]">無制限（回数無制限）</dt>
                                                    <dd className="text-lg font-extrabold text-[#0b1b3a]">
                                                        ¥1,580<span className="text-xs font-normal text-[#64748b]">/月</span>
                                                    </dd>
                                                </div>
                                            </dl>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                                    <a
                                        href={PRODUCT_URLS.taskalGradingHero}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-btn-navy flex-1"
                                        onClick={() =>
                                            trackParentCta('pricing_taskal_sample', PRODUCT_URLS.taskalGradingHero)
                                        }
                                    >
                                        <span>1タップ採点見本を見る</span>
                                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                                    </a>
                                    <a
                                        href={PRODUCT_URLS.taskalTop}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-btn-secondary flex-1"
                                        onClick={() =>
                                            trackParentCta('pricing_taskal_top', PRODUCT_URLS.taskalTop)
                                        }
                                    >
                                        <span>初回6回無料で試す</span>
                                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                                    </a>
                                </div>
                            </article>

                            {/* Plan Card 3: Study Planner */}
                            <article className="flex flex-col justify-between rounded-3xl border border-[#00a4a8]/35 bg-white p-7 shadow-sm sm:p-8">
                                <div>
                                    <span className="inline-block rounded-full bg-[#eaf8f7] px-3 py-1 text-xs font-bold text-[#007a7e]">
                                        計画・宿題仕分け
                                    </span>
                                    <h3 className="p-serif mt-4 text-2xl font-bold text-[#0b1b3a]">
                                        宿題仕分け＆週間計画プランナー
                                    </h3>
                                    <div className="mt-5 flex items-baseline gap-2">
                                        <span className="text-4xl font-extrabold tracking-tight text-[#0b1b3a]">¥0</span>
                                        <span className="text-sm font-semibold text-[#007a7e]">完全無料・登録不要</span>
                                    </div>
                                    <p className="mt-3 text-sm leading-7 text-[#374151]">
                                        クレジットカード登録・アカウント作成は一切不要。スマホでもPCでもそのまま週間計画を作成できます。
                                    </p>
                                    <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-5 text-sm text-[#1e293b]">
                                        {[
                                            'A（死守）/ B（余力）/ C（封印）の自動仕分け',
                                            '定期テスト14日逆算・塾宿題の週間配分',
                                            '週2コマの予備枠確保＆1タップ再配分',
                                            '回数制限なしで利用可能',
                                        ].map((f) => (
                                            <li key={f} className="flex items-start gap-2.5">
                                                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00a4a8]" aria-hidden="true" />
                                                <span>{f}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <a
                                    href={PRODUCT_URLS.studyPlannerPricing}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-btn-primary mt-8 w-full"
                                    onClick={() =>
                                        trackParentCta('pricing_study_planner', PRODUCT_URLS.studyPlannerPricing)
                                    }
                                >
                                    <span>今すぐ無料で計画を作る</span>
                                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                                </a>
                            </article>
                        </div>
                    </div>
                </section>

                {/* =========================================================
                    6. ストアカ開催実績 ＆ 保護者・受験生向けオンラインAI活用講座 (#courses)
                   ========================================================= */}
                <section id="courses" className="p-section scroll-mt-24">
                    <div className="s-container">
                        <div className="max-w-3xl">
                            <p className="p-eyebrow">ONLINE COURSES · ストアカ開催実績</p>
                            <h2 className="p-h2">
                                <span className="inline-block">アプリだけでなく、使い方を直接学びたい</span>
                                <span className="inline-block">保護者・受験生の方へ。</span>
                            </h2>
                            <p className="p-lead">
                                家庭でAIをどう使わせれば丸写しにならず成績につながるか、60分で実践レクチャー。答えを先に見せないヒント設計、宿題仕分け・復習計画、弱点やり直し問題、個人情報・誤情報（ハルシネーション）対策まで、すぐ家庭で実践できる運用手順をお伝えします。
                            </p>
                        </div>

                        {/* Verified Street Academy Track Record & Real Reviews */}
                        <div className="mt-9 overflow-hidden rounded-3xl border border-[#0b1b3a]/12 bg-[linear-gradient(135deg,#0b1b3a_0%,#122f5e_62%,#0d4659_100%)] p-6 text-white shadow-[0_18px_42px_rgba(11,27,58,0.12)] sm:p-8">
                            <div className="grid gap-7 lg:grid-cols-[0.88fr_1.12fr] lg:items-center">
                                <div>
                                    <div className="inline-flex items-center gap-1.5 rounded-full border border-[#80e6dc]/35 bg-white/10 px-3 py-1 text-[11px] font-bold tracking-[0.06em] text-[#80e6dc]">
                                        <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                        <span>ストアカ公式開催実績（{STREET_ACADEMY_STATS.asOf}）</span>
                                    </div>
                                    <p className="p-serif mt-3.5 text-lg font-bold leading-snug text-white sm:text-xl">
                                        {STREET_ACADEMY_STATS.pageTitle}
                                    </p>
                                    <p className="mt-1.5 text-xs leading-6 text-white/75">
                                        講師：{STREET_ACADEMY_STATS.instructorName}（
                                        {STREET_ACADEMY_STATS.instructorCredentials}）
                                    </p>

                                    <dl className="mt-5 grid grid-cols-3 gap-2.5 sm:gap-3">
                                        <div className="rounded-2xl border border-white/15 bg-white/10 px-3 py-3 text-center">
                                            <dt className="text-[10.5px] font-semibold text-white/75">開催実績</dt>
                                            <dd className="mt-1 text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                                                {STREET_ACADEMY_STATS.eventsHeld}
                                            </dd>
                                        </div>
                                        <div className="rounded-2xl border border-white/15 bg-white/10 px-3 py-3 text-center">
                                            <dt className="text-[10.5px] font-semibold text-white/75">累計受講</dt>
                                            <dd className="mt-1 text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                                                {STREET_ACADEMY_STATS.studentsCount}
                                            </dd>
                                        </div>
                                        <div className="rounded-2xl border border-amber-300/35 bg-amber-400/15 px-3 py-3 text-center">
                                            <dt className="text-[10.5px] font-semibold text-amber-100">レビュー評価</dt>
                                            <dd className="mt-1 text-xl font-extrabold tracking-tight text-amber-300 sm:text-2xl">
                                                {STREET_ACADEMY_STATS.rating}
                                            </dd>
                                        </div>
                                    </dl>
                                </div>

                                <div className="space-y-3">
                                    <p className="text-[11px] font-bold tracking-[0.12em] text-[#80e6dc]">
                                        VERIFIED STUDENT REVIEWS · 受講者レビュー（ストアカ掲載）
                                    </p>
                                    {STREET_ACADEMY_REVIEWS.map((review) => (
                                        <blockquote
                                            key={review.quote}
                                            className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm"
                                        >
                                            <div className="flex items-start gap-2.5">
                                                <Quote
                                                    className="mt-0.5 h-4 w-4 shrink-0 text-[#80e6dc]"
                                                    aria-hidden="true"
                                                />
                                                <div>
                                                    <p className="text-[13.5px] font-semibold leading-relaxed text-white">
                                                        「{review.quote}」
                                                    </p>
                                                    <footer className="mt-1.5 flex items-center gap-2 text-[11px] text-white/75">
                                                        <span className="font-bold text-amber-300" aria-label="評価5点満点中5点">
                                                            ★★★★★
                                                        </span>
                                                        <span>{review.meta}</span>
                                                    </footer>
                                                </div>
                                            </div>
                                        </blockquote>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Two Published Street Academy Courses */}
                        <div className="mt-8 grid gap-6 lg:grid-cols-2">
                            {STREET_ACADEMY_COURSES.map((course, idx) => (
                                <article
                                    key={course.id}
                                    className="flex flex-col justify-between rounded-3xl border border-[#0b1b3a]/14 bg-white p-7 shadow-[0_12px_32px_rgba(11,27,58,0.06)] transition hover:border-[#00a4a8]/45 sm:p-8"
                                >
                                    <div>
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span
                                                className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                                                    idx === 0
                                                        ? 'bg-[#0b1b3a] text-white'
                                                        : 'bg-[#1565c0] text-white'
                                                }`}
                                            >
                                                {course.categoryBadge}
                                            </span>
                                            <span className="inline-flex items-center gap-1 rounded-full bg-[#eaf8f7] px-3 py-1 text-[11px] font-bold text-[#007a7e]">
                                                <Video className="h-3 w-3 shrink-0" aria-hidden="true" />
                                                {course.formatBadge}
                                            </span>
                                            <span
                                                className={`rounded-full px-3 py-1 text-[11px] font-bold ${
                                                    idx === 0
                                                        ? 'bg-amber-50 text-amber-800 ring-1 ring-amber-200'
                                                        : 'bg-[#eef5fc] text-[#0d47a1]'
                                                }`}
                                            >
                                                {course.highlightBadge}
                                            </span>
                                        </div>

                                        <h3 className="p-serif mt-4 text-xl font-bold leading-snug text-[#0b1b3a] sm:text-[22px]">
                                            {course.title}
                                        </h3>

                                        <p className="mt-3 text-sm leading-[1.85] text-[#374151]">
                                            {course.summary}
                                        </p>

                                        <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5 text-sm text-[#1e293b]">
                                            {course.points.map((point) => (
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
                                            href={course.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className={
                                                course.variant === 'primary-sub'
                                                    ? 'p-btn-navy w-full !text-[14px]'
                                                    : 'p-btn-secondary w-full !text-[14px]'
                                            }
                                            onClick={() => trackStreetAcademyCta(course.gaId, course.url)}
                                        >
                                            <span>{course.ctaLabel}</span>
                                            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                                        </a>
                                    </div>
                                </article>
                            ))}
                        </div>

                        {/* Street Academy Teacher Page Link Bar */}
                        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#0b1b3a]/12 bg-[#f8fafc] px-6 py-5 sm:flex-row sm:items-center">
                            <div>
                                <p className="text-xs font-bold tracking-[0.06em] text-[#007a7e]">
                                    STREET ACADEMY INSTRUCTOR PROFILE
                                </p>
                                <p className="p-serif mt-1 text-base font-bold text-[#0b1b3a]">
                                    ストアカ講師ページで全レビュー・最新の開催日程を確認する
                                </p>
                                <p className="mt-0.5 text-xs text-[#475569]">
                                    「{STREET_ACADEMY_STATS.pageTitle}」（外部サイト：ストアカへ移動します）
                                </p>
                            </div>
                            <a
                                href={STREET_ACADEMY_URLS.teacher}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#0b1b3a]/25 bg-white px-5 py-3 text-xs font-bold text-[#0b1b3a] shadow-sm transition hover:border-[#0b1b3a] hover:bg-[#0b1b3a] hover:text-white"
                                onClick={() =>
                                    trackStreetAcademyCta(
                                        'courses_section_teacher_profile',
                                        STREET_ACADEMY_URLS.teacher,
                                    )
                                }
                            >
                                <span>ストアカ講師ページを見る</span>
                                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                </section>

                {/* =========================================================
                    7. 開発・運営者紹介 (#about-edushift) ＆ 保護者向けFAQ (#faq)
                   ========================================================= */}
                <section id="about-edushift" className="p-section p-section--alt">
                    <div className="s-container">
                        <div className="grid items-start gap-8 lg:grid-cols-[1.05fr_0.95fr]">
                            {/* Founder & Credibility */}
                            <div className="rounded-3xl border border-[#0b1b3a]/12 bg-white p-7 shadow-sm sm:p-9">
                                <p className="p-eyebrow">DEVELOPER &amp; OPERATOR</p>
                                <h2 className="p-serif text-2xl font-bold leading-snug text-[#0b1b3a] sm:text-[28px]">
                                    現場の採点基準と計画基準を、<br />そのままAIに組み込みました。
                                </h2>

                                <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-start">
                                    <img
                                        src={founderImg}
                                        alt="EduShift 代表 吉井勝彦"
                                        loading="lazy"
                                        className="h-24 w-24 shrink-0 rounded-2xl border border-[#0b1b3a]/12 object-cover"
                                    />
                                    <div>
                                        <p className="text-xs font-bold tracking-[0.06em] text-[#008084]">
                                            EduShift 代表 ／ 元高校教員・プロ受験国語講師
                                        </p>
                                        <h3 className="p-serif mt-1 text-xl font-bold text-[#0b1b3a]">吉井 勝彦</h3>
                                        <p className="mt-2.5 text-sm leading-[1.85] text-[#374151]">
                                            大手進学塾で20年以上教室長・管理職を歴任し、独立後の中学受験オンライン指導は100名超（YS中学受験国語力研究室）。指導現場で培った「方程式を使わない指導設計」「入試記述の部分点基準」「宿題を削る判断基準」をAIツール（EduShift AIチューター・Taskal AI・宿題仕分けプランナー）として自社開発し、ストアカでのAI学習講座や全国の学習塾向けWeb・DX支援も継続運用しています。
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-6 grid gap-3 border-t border-slate-100 pt-5 sm:grid-cols-2">
                                    <div className="flex items-start gap-2.5 rounded-xl bg-[#f8fafc] p-3.5 text-xs leading-6 text-[#374151]">
                                        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#00a4a8]" aria-hidden="true" />
                                        <span>
                                            <strong className="block text-[#0b1b3a]">教育専門の自社開発</strong>
                                            外部丸投げではなく、現役の指導者が採点プロンプト・計画アルゴリズムを直接設計・改善。
                                        </span>
                                    </div>
                                    <div className="flex items-start gap-2.5 rounded-xl bg-[#f8fafc] p-3.5 text-xs leading-6 text-[#374151]">
                                        <Layers className="mt-0.5 h-4 w-4 shrink-0 text-[#1565c0]" aria-hidden="true" />
                                        <span>
                                            <strong className="block text-[#0b1b3a]">全国の学習塾向け支援も展開</strong>
                                            学習塾向けHP制作・業務アプリ開発も行う教育事業者が運営しているため安心。
                                        </span>
                                    </div>
                                    <a
                                        href={STREET_ACADEMY_URLS.teacher}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group flex items-start justify-between gap-3 rounded-xl border border-amber-200/80 bg-amber-50/70 p-3.5 text-xs leading-6 text-[#374151] transition hover:border-amber-300 hover:bg-amber-50 sm:col-span-2"
                                        onClick={() =>
                                            trackStreetAcademyCta(
                                                'founder_badge_streetacademy_teacher',
                                                STREET_ACADEMY_URLS.teacher,
                                            )
                                        }
                                    >
                                        <div className="flex items-start gap-2.5">
                                            <Star
                                                className="mt-0.5 h-4 w-4 shrink-0 fill-amber-500 text-amber-500"
                                                aria-hidden="true"
                                            />
                                            <span>
                                                <strong className="block text-[#0b1b3a]">
                                                    ストアカAI学習講座：開催{STREET_ACADEMY_STATS.eventsHeld}・受講
                                                    {STREET_ACADEMY_STATS.studentsCount}・評価
                                                    {STREET_ACADEMY_STATS.rating}
                                                </strong>
                                                {STREET_ACADEMY_STATS.asOf}の実測値。保護者・受験生向けオンライン講座の公開レビューを確認できます。
                                            </span>
                                        </div>
                                        <ExternalLink
                                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0b1b3a]/60 transition group-hover:text-[#0b1b3a]"
                                            aria-hidden="true"
                                        />
                                    </a>
                                </div>
                            </div>

                            {/* Company & Contact Anchor */}
                            <div id="contact" className="rounded-3xl border border-[#0b1b3a]/12 bg-white p-7 shadow-sm sm:p-9">
                                <p className="p-eyebrow">COMPANY &amp; CONTACT</p>
                                <h2 className="p-serif text-2xl font-bold text-[#0b1b3a]">運営情報・お問い合わせ</h2>

                                <dl className="mt-5 divide-y divide-[#0b1b3a]/10 text-sm">
                                    <div className="grid grid-cols-[100px_1fr] gap-3 py-3.5">
                                        <dt className="font-semibold text-[#64748b]">屋号</dt>
                                        <dd className="font-bold text-[#0b1b3a]">EduShift（エデュシフト）</dd>
                                    </div>
                                    <div className="grid grid-cols-[100px_1fr] gap-3 py-3.5">
                                        <dt className="font-semibold text-[#64748b]">代表者</dt>
                                        <dd className="text-[#1e293b]">吉井 勝彦</dd>
                                    </div>
                                    <div className="grid grid-cols-[100px_1fr] gap-3 py-3.5">
                                        <dt className="font-semibold text-[#64748b]">事業内容</dt>
                                        <dd className="leading-7 text-[#1e293b]">
                                            中学・高校受験向け家庭学習AIアプリの開発・運営／学習塾特化HP制作・保守運用／塾DXツール開発・家庭学習AIパートナー支援
                                        </dd>
                                    </div>
                                    <div className="grid grid-cols-[100px_1fr] gap-3 py-3.5">
                                        <dt className="font-semibold text-[#64748b]">所在地</dt>
                                        <dd className="leading-6 text-[#1e293b]">
                                            〒150-0021 東京都渋谷区恵比寿西2丁目4番8号 ウィンド恵比寿ビル8F
                                        </dd>
                                    </div>
                                    <div className="grid grid-cols-[100px_1fr] gap-3 py-3.5">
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
                                        サービスについてメールで問い合わせる
                                    </a>
                                    <Link
                                        to="/for-juku#contact"
                                        className="inline-flex items-center gap-2 rounded-xl bg-[#0b1b3a] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#1d3565]"
                                        onClick={() => trackJukuCta('company_juku_consult', '/for-juku#contact')}
                                    >
                                        <Building2 className="h-3.5 w-3.5 text-[#80e6dc]" aria-hidden="true" />
                                        学習塾の先生のご相談はこちら
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Parent FAQ */}
                        <div id="faq" className="mx-auto mt-16 max-w-4xl">
                            <div className="text-center">
                                <p className="p-eyebrow justify-center">FAQ</p>
                                <h2 className="p-h2">保護者の方からよくいただく質問</h2>
                            </div>

                            <div className="p-faq-list">
                                {PARENT_FAQS.map((faq, idx) => (
                                    <details key={faq.q} className="p-faq-item" open={idx === 0}>
                                        <summary>{faq.q}</summary>
                                        <p className="p-faq-answer">{faq.a}</p>
                                    </details>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* =========================================================
                    8. 学習塾・教室運営者様への案内バナー（ページ下部）
                   ========================================================= */}
                <section className="pb-20 pt-14">
                    <div className="s-container">
                        <div className="relative overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#0b1b3a_0%,#122d5a_60%,#0c4b59_100%)] p-8 text-white shadow-[0_22px_50px_rgba(11,27,58,0.18)] sm:p-11">
                            <div className="relative z-10 grid items-center gap-8 lg:grid-cols-[1.3fr_0.7fr]">
                                <div>
                                    <p className="inline-flex items-center gap-2 rounded-full border border-[#80e6dc]/35 bg-white/10 px-3 py-1 text-[11px] font-bold tracking-[0.12em] text-[#80e6dc]">
                                        <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                                        FOR JUKU &amp; EDUCATORS
                                    </p>
                                    <h2 className="p-serif mt-4 text-2xl font-bold leading-snug text-white sm:text-3xl">
                                        学習塾・個人塾・教室の先生へ
                                    </h2>
                                    <p className="mt-3 text-sm leading-[1.85] text-white/80 sm:text-[15px]">
                                        初期 <strong className="text-white">¥19,800〜</strong>・保守月額{' '}
                                        <strong className="text-white">¥980〜</strong>（「月々の更新もおまかせ」）の学習塾特化HP制作と、
                                        初期費用0円・管理画面設定0分でテスト前・自習室の3教科質問パンクを解消できる
                                        <strong className="text-[#80e6dc]">『家庭学習AIパートナー制度』</strong>
                                        をご用意しています。
                                    </p>
                                </div>

                                <div className="flex flex-col gap-3">
                                    <Link
                                        to="/for-juku"
                                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-4 text-sm font-bold text-[#0b1b3a] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#eaf8f7]"
                                        onClick={() => trackJukuCta('home_bottom_banner_for_juku', '/for-juku')}
                                    >
                                        <span>学習塾・教室向けメニューを見る</span>
                                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                                    </Link>
                                    <Link
                                        to="/service/hp-production"
                                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20"
                                        onClick={() =>
                                            trackJukuCta('home_bottom_banner_hp', '/service/hp-production')
                                        }
                                    >
                                        <span>学習塾特化HP制作の詳細を見る</span>
                                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <FooterScholarly mode="home" />
        </div>
    );
};
