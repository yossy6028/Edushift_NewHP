import { Link } from 'react-router-dom';
import {
    ArrowRight,
    BookOpenCheck,
    Building2,
    CalendarCheck2,
    Check,
    CheckCircle2,
    Clock,
    FileText,
    GraduationCap,
    Layers,
    Mail,
    RefreshCw,
    ShieldCheck,
    Sparkles,
} from 'lucide-react';
import { HeaderScholarly } from '../components/scholarly/HeaderScholarly';
import { FooterScholarly } from '../components/scholarly/FooterScholarly';
import MetaTags, { SITE_BASE_URL } from '../components/MetaTags';
import { CONTACT_URLS, PARENT_FAQS, PRODUCT_URLS } from '../data/portalContent';
import { trackJukuCta, trackParentCta } from '../utils/gtag';
import autoTensakuImg from '../assets/auto-tensaku-screenshot.jpg';
import founderImg from '../assets/founder.webp';
import '../styles/scholarly.css';
import '../styles/portal.css';

const HOME_DESCRIPTION =
    '中学受験・高校受験の家庭学習を、AIで効率化するEduShift。塾宿題・定期テスト計画のA/B/C優先順位仕分け（無料・登録不要）、縦書きノート対応の国語記述AI添削『Taskal AI』（約30秒採点・初回6回無料）、語彙10問反復AIで家庭学習を最短ルートへ。学習塾向けHP制作・AI導入にも対応。';

const PARENT_COMPARISON_ROWS = [
    {
        item: '費用の目安',
        coaching: '入会金 2〜4.4万円 ＋ 月額 1.5〜5万円〜',
        correspondence: '月額 4,000〜7,000円（個人添削は1回1,000円〜）',
        logApp: '無料〜（基本記録機能）',
        edushift: '入会金 0円／プランナー無料・Taskal 初回6回無料（買い切り¥1,980〜・月額¥480〜）',
    },
    {
        item: '使い始めの手軽さ',
        coaching: '面談予約・審査・契約手続きが必要',
        correspondence: '入会手続き・教材到着を待つ必要あり',
        logApp: 'アカウント登録・毎日の手入力が必要',
        edushift: '登録不要で今すぐ体験・約30秒で結果出力',
    },
    {
        item: '塾テキスト・過去問の持ち込み',
        coaching: '対応（ただし面談時のみ調整）',
        correspondence: '不可（専用教材のみ対応）',
        logApp: '教材名の記録のみ（優先度判断なし）',
        edushift: '全対応（SAPIX・早稲アカ・学校ワーク・志望校過去問すべてOK）',
    },
    {
        item: '優先順位・計画の立て直し',
        coaching: '週1回などの面談で相談',
        correspondence: '計画管理機能なし',
        logApp: '勉強時間の記録のみ。「何を捨てるか」は出ない',
        edushift: 'A（死守）/ B（余力）/ C（封印）自動仕分け＋予備枠2コマ＋1タップ再配分',
    },
    {
        item: '国語記述の採点スピード',
        coaching: '原則対象外（別途国語個別が必要）',
        correspondence: '郵送・返却まで数日〜1週間',
        logApp: '採点機能なし',
        edushift: '縦書きノート写真から約30秒で3軸採点・減点理由・満点書き直し例を提示',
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
                                    膨大な塾宿題・定期テスト計画の「優先順位づけ」から、親が迷う国語記述の「採点・解き直し」、日々の「語彙反復」まで。勉強以外の迷う時間と親子の負担をAIが引き受け、ご家庭の学習を最短ルートへ導きます。
                                </p>

                                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                                    <a
                                        href={PRODUCT_URLS.studyPlannerHero}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-btn-primary text-center text-[13.5px] sm:text-[15px]"
                                        onClick={() =>
                                            trackParentCta('hero_study_planner', PRODUCT_URLS.studyPlannerHero)
                                        }
                                    >
                                        <span>
                                            <span className="inline-block">無料で「今週の宿題仕分け＆計画」を</span>
                                            <span className="inline-block">作る（30秒）</span>
                                        </span>
                                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                                    </a>
                                    <a
                                        href={PRODUCT_URLS.taskalGradingHero}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-btn-secondary text-center text-[13.5px] sm:text-[15px]"
                                        onClick={() =>
                                            trackParentCta('hero_taskal_sample', PRODUCT_URLS.taskalGradingHero)
                                        }
                                    >
                                        <span>
                                            <span className="inline-block">国語記述AI添削</span>
                                            <span className="inline-block">「1タップ採点見本」を見る</span>
                                        </span>
                                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                                    </a>
                                </div>

                                <dl className="mt-7 grid grid-cols-2 gap-3 border-t border-[#0b1b3a]/10 pt-5 sm:grid-cols-4">
                                    {[
                                        ['入会金', '0円'],
                                        ['プランナー', '登録不要・無料'],
                                        ['採点・計画生成', '約30秒'],
                                        ['設計・監修', '元教員・受験講師'],
                                    ].map(([k, v]) => (
                                        <div key={k}>
                                            <dt className="text-[11px] font-semibold text-[#64748b]">{k}</dt>
                                            <dd className="mt-0.5 text-[14px] font-bold text-[#0b1b3a]">{v}</dd>
                                        </div>
                                    ))}
                                </dl>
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
                                            家庭学習を効率化する 3つのAI基盤
                                        </p>
                                    </div>
                                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#80e6dc]/35 bg-white/10 px-2.5 py-1 text-[10.5px] font-bold text-[#80e6dc]">
                                        <span className="h-1.5 w-1.5 rounded-full bg-[#2db3a0]" aria-hidden="true" />
                                        即体験OK
                                    </span>
                                </div>

                                <div className="divide-y divide-[#0b1b3a]/10 p-4 sm:p-5">
                                    {/* Pillar 1: Planning Efficiency */}
                                    <div className="pb-4">
                                        <div className="flex items-center justify-between gap-2">
                                            <div className="flex items-center gap-2.5">
                                                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-[#eaf8f7] text-[#008084]">
                                                    <CalendarCheck2 className="h-4 w-4" aria-hidden="true" />
                                                </span>
                                                <div>
                                                    <p className="text-[10.5px] font-bold tracking-[0.06em] text-[#008084]">
                                                        01 計画の効率化
                                                    </p>
                                                    <p className="text-[13px] font-bold text-[#0b1b3a]">
                                                        宿題仕分け＆逆算プランナー
                                                    </p>
                                                </div>
                                            </div>
                                            <span className="shrink-0 rounded-full bg-[#eaf8f7] px-2.5 py-0.5 text-[10.5px] font-bold text-[#007a7e]">
                                                無料・登録不要
                                            </span>
                                        </div>

                                        <div className="mt-3 grid grid-cols-3 gap-1.5 text-center text-[11px]">
                                            <div className="rounded-lg border border-[#00a4a8]/30 bg-[#f2fbfa] px-2 py-1.5">
                                                <span className="block font-bold text-[#007a7e]">A 絶対死守</span>
                                                <span className="text-[10px] text-[#374151]">基本・計算</span>
                                            </div>
                                            <div className="rounded-lg border border-[#1565c0]/20 bg-[#f4f8fd] px-2 py-1.5">
                                                <span className="block font-bold text-[#1565c0]">B 余力</span>
                                                <span className="text-[10px] text-[#374151]">復習単元</span>
                                            </div>
                                            <div className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1.5">
                                                <span className="block font-bold text-slate-600">C 封印</span>
                                                <span className="text-[10px] text-[#475569]">発展を後回し</span>
                                            </div>
                                        </div>

                                        <p className="mt-2.5 flex items-center gap-1.5 rounded-lg bg-[#f8fafc] px-3 py-1.5 text-[11px] font-semibold text-[#0b1b3a]">
                                            <RefreshCw className="h-3.5 w-3.5 shrink-0 text-[#008084]" aria-hidden="true" />
                                            <span>30秒自動仕分け ＋ 予備枠2コマ ＋ 1タップ再配分</span>
                                        </p>
                                    </div>

                                    {/* Pillar 2: Grading Efficiency */}
                                    <div className="py-4">
                                        <div className="flex items-center justify-between gap-2">
                                            <div className="flex items-center gap-2.5">
                                                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-[#eef5fc] text-[#1565c0]">
                                                    <FileText className="h-4 w-4" aria-hidden="true" />
                                                </span>
                                                <div>
                                                    <p className="text-[10.5px] font-bold tracking-[0.06em] text-[#1565c0]">
                                                        02 丸付け・記述の効率化
                                                    </p>
                                                    <p className="text-[13px] font-bold text-[#0b1b3a]">
                                                        国語記述AI添削『Taskal AI』
                                                    </p>
                                                </div>
                                            </div>
                                            <span className="shrink-0 rounded-full bg-[#eef5fc] px-2.5 py-0.5 text-[10.5px] font-bold text-[#0d47a1]">
                                                初回6回無料
                                            </span>
                                        </div>

                                        <div className="mt-3 grid grid-cols-[auto_1fr] items-center gap-3 rounded-xl border border-[#1565c0]/15 bg-[#f8fbff] px-3 py-2.5">
                                            <div className="rounded-lg bg-white px-3 py-1.5 text-center shadow-sm">
                                                <p className="text-[9.5px] font-bold text-[#64748b]">約30秒採点</p>
                                                <p className="text-xl font-extrabold leading-tight text-[#0d47a1]">
                                                    8<span className="text-[11px] font-semibold text-[#64748b]">/10</span>
                                                </p>
                                            </div>
                                            <div className="space-y-1 text-[11px]">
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
                                    </div>

                                    {/* Pillar 3: Vocabulary Memorization Efficiency (Compact 3rd Tier) */}
                                    <div className="pt-3.5">
                                        <div className="flex items-center justify-between gap-2 rounded-xl border border-[#0b1b3a]/10 bg-[#f8fafc] px-3.5 py-2.5">
                                            <div className="flex items-center gap-2.5">
                                                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-[#0b1b3a] text-[#80e6dc]">
                                                    <BookOpenCheck className="h-3.5 w-3.5" aria-hidden="true" />
                                                </span>
                                                <div>
                                                    <p className="text-[11.5px] font-bold text-[#0b1b3a]">
                                                        03 暗記の効率化：ことば・熟語 10問反復AI
                                                    </p>
                                                    <p className="text-[10.5px] text-[#475569]">
                                                        間違えた語彙だけ隙間5分で自動反復
                                                    </p>
                                                </div>
                                            </div>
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
                    2. 家庭学習AIサポート 3つの柱 (#tools)
                   ========================================================= */}
                <section id="tools" className="p-section">
                    <div className="s-container">
                        <div className="max-w-3xl">
                            <p className="p-eyebrow">HOME STUDY AI TOOLS</p>
                            <h2 className="p-h2">家庭学習を止めない、3つのAIツール。</h2>
                            <p className="p-lead">
                                「何を優先して何を減らすか」「記述のどこで減点されたか」「語彙を毎日どう反復するか」。受験生と保護者が最も時間を奪われる3つの場面に絞って設計しました。
                            </p>
                        </div>

                        <div className="mt-10 space-y-8">
                            {/* Pillar 1: Study Planner */}
                            <article className="overflow-hidden rounded-3xl border border-[#0b1b3a]/12 bg-white shadow-[0_12px_36px_rgba(11,27,58,0.06)]">
                                <div className="grid items-stretch lg:grid-cols-[1.05fr_0.95fr]">
                                    <div className="flex flex-col justify-between p-7 sm:p-9">
                                        <div>
                                            <div className="flex flex-wrap items-center gap-2">
                                                <span className="rounded-full bg-[#008084] px-3 py-1 text-[11px] font-bold text-white">
                                                    01 · 完全無料・登録不要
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

                            {/* Pillar 3: Vocabulary 10-Question Repetition App */}
                            <article className="overflow-hidden rounded-3xl border border-[#0b1b3a]/12 bg-[#f8fafc] p-7 sm:p-9">
                                <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
                                    <div>
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="rounded-full bg-[#0b1b3a] px-3 py-1 text-[11px] font-bold text-white">
                                                03 · 近日一般公開
                                            </span>
                                            <span className="rounded-full border border-[#00a4a8]/35 bg-white px-3 py-1 text-[11px] font-bold text-[#007a7e]">
                                                順次一般公開予定
                                            </span>
                                        </div>
                                        <h3 className="p-serif mt-4 text-2xl font-bold text-[#0b1b3a]">
                                            ことば・熟語 10問反復アプリ
                                        </h3>
                                        <p className="mt-3 text-[15px] leading-[1.85] text-[#374151]">
                                            小4〜高校受験レベルの頻出語彙・四字熟語・慣用句を1日10問、間違えた問題だけを自動反復するセルフ暗記ツール。現在一部教室で運用中で、一般公開に向けて準備を進めています。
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
                                            title: '塾テキストの取捨選択（A/B/C仕分け）',
                                            body: 'SAPIX・早稲アカ・日能研・四谷大塚などの毎週の宿題を「絶対死守・余力・今週は封印」に整理。睡眠時間を削らずに得点源の問題へ集中できます。',
                                        },
                                        {
                                            title: '組分け・合不合模試の解き直し枠を先に確保',
                                            body: '毎週2コマの予備枠を自動配置するため、テスト後の解き直しや遅れた単元の回収が後回しになりません。',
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
                                            title: '定期テスト14日前からの提出ワーク逆算（内申対策）',
                                            body: '5教科の学校ワークのページ数と提出締切から日割り配分を自動生成。テスト前夜の丸写しを防ぎ、2周目の演習時間を確保します。',
                                        },
                                        {
                                            title: '部活や学校行事で崩れた日の1タップ再配分',
                                            body: '「今日は疲れて進まなかった」日も、1タップで残り日数と予備枠を再計算。計画倒れのままテスト当日を迎えるのを防ぎます。',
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
                            <h2 className="p-h2">従来の家庭学習サービスとの違い。</h2>
                            <p className="p-lead">
                                「計画だけのために月2〜5万円は払えない」「記述添削の返却を1週間も待てない」「記録アプリは入力が続かない」——既存の課題を実務設計とAIで解消しています。
                            </p>
                        </div>

                        <div className="p-table-wrap">
                            <table className="p-compare-table">
                                <thead>
                                    <tr>
                                        <th scope="col">比較項目</th>
                                        <th scope="col">オンライン計画コーチング</th>
                                        <th scope="col">通信添削・個人添削</th>
                                        <th scope="col">学習時間記録アプリ</th>
                                        <th scope="col" className="is-edushift">
                                            EduShift（AI学習支援）
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {PARENT_COMPARISON_ROWS.map((row) => (
                                        <tr key={row.item}>
                                            <th scope="row">{row.item}</th>
                                            <td>{row.coaching}</td>
                                            <td>{row.correspondence}</td>
                                            <td>{row.logApp}</td>
                                            <td className="is-edushift">{row.edushift}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <p className="mt-3 text-xs leading-6 text-[#64748b]">
                            ※ 上記の他社価格帯は国内主要オンライン伴走コーチング・通信添削・学習管理アプリの公開価格帯をもとにした参考目安（税込）です。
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
                                宿題仕分け＆週間計画プランナーは完全無料。国語記述AI添削『Taskal AI』は、自動更新なしの買い切りパックと月額プランの両方から選べます。
                            </p>
                        </div>

                        <div className="mt-10 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
                            {/* Plan Card 1: Study Planner */}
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
                        </div>
                    </div>
                </section>

                {/* =========================================================
                    6. 開発・運営者紹介 (#about-edushift) ＆ 保護者向けFAQ (#faq)
                   ========================================================= */}
                <section id="about-edushift" className="p-section">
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
                                            10年以上の教育現場経験と、中学・高校受験の個別国語指導（YS中学受験国語力研究室）で培った「宿題を削る判断基準」と「入試記述の部分点基準」をAIツールとして自社開発。全国の学習塾へのWeb・DX支援も手がける教育専門事業として、継続運用しています。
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
                                </div>
                            </div>

                            {/* Company & Contact Anchor */}
                            <div id="contact" className="rounded-3xl border border-[#0b1b3a]/12 bg-[#f8fafc] p-7 sm:p-9">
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
                    7. 学習塾・教室運営者様への案内バナー（ページ下部）
                   ========================================================= */}
                <section className="pb-20 pt-4">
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
                                        初期費用0円・管理画面設定0分で自塾の保護者に案内できる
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
