import { Link } from 'react-router-dom';
import {
    ArrowRight,
    BookOpen,
    CheckCircle2,
    Globe2,
    Link2,
    Mail,
    MessageSquareText,
    Sparkles,
    Video,
    Workflow,
} from 'lucide-react';
import { HeaderScholarly } from '../components/scholarly/HeaderScholarly';
import { FooterScholarly } from '../components/scholarly/FooterScholarly';
import MetaTags, { SITE_BASE_URL, breadcrumbJsonLd } from '../components/MetaTags';
import {
    CONTACT_URLS,
    HP_COMPETITOR_COMPARISON,
    PRODUCT_URLS,
} from '../data/portalContent';
import { YS_AI_LEAD_METRIC, YS_LEAD_METRIC } from '../data/caseStudies';
import { trackJukuCta } from '../utils/gtag';
import '../styles/scholarly.css';
import '../styles/portal.css';

const FOR_JUKU_TITLE = '学習塾・教室の先生へ｜塾特化HP制作（初期¥19,800〜）・負担ゼロ家庭学習AI導入';
const FOR_JUKU_DESC =
    '個人塾・小規模塾の先生向け。初期¥19,800〜・月額¥980〜（「月々の更新もおまかせ」）の学習塾特化HP制作と、初期費用0円・管理画面設定0分でテスト前・自習室の3教科質問パンクを解消できる『家庭学習AIパートナー制度』。塾DX・SNS動画・スポット相談もワンストップ対応。';

export const ForJukuPage = () => {
    const jsonLd = [
        breadcrumbJsonLd([{ name: '学習塾・教室の先生へ', path: '/for-juku' }]),
        {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            '@id': `${SITE_BASE_URL}/for-juku#webpage`,
            url: `${SITE_BASE_URL}/for-juku`,
            name: `${FOR_JUKU_TITLE} | EduShift`,
            description: FOR_JUKU_DESC,
            inLanguage: 'ja',
            isPartOf: { '@id': `${SITE_BASE_URL}/#website` },
            publisher: { '@id': `${SITE_BASE_URL}/#organization` },
        },
        {
            '@context': 'https://schema.org',
            '@type': 'Service',
            '@id': `${SITE_BASE_URL}/for-juku#ai-partner-service`,
            name: '家庭学習AIパートナー制度（学習塾向け）',
            url: `${SITE_BASE_URL}/for-juku#ai-partner`,
            description:
                '初期費用0円・管理画面の設定0分。自塾専用の案内URL（https://edushift-ai-tutor.vercel.app/?partner=塾コード 等）を保護者に共有するだけで、テスト前・自習室の3教科質問パンク解消、宿題仕分け・定期テスト逆算、国語記述30秒AI添削を導入できる学習塾向けパートナー制度。',
            provider: { '@id': `${SITE_BASE_URL}/#organization` },
            areaServed: { '@type': 'Country', name: '日本' },
            offers: {
                '@type': 'Offer',
                name: '家庭学習AIパートナー導入（初期費用・固定費）',
                price: '0',
                priceCurrency: 'JPY',
            },
        },
    ];

    return (
        <div className="theme-scholarly bg-white text-[#111827] selection:bg-[#2DB3A0]/25 selection:text-[#0b1b3a]">
            <MetaTags
                title={FOR_JUKU_TITLE}
                description={FOR_JUKU_DESC}
                url="/for-juku"
                jsonLd={jsonLd}
            />

            <a href="#main-content" className="p-skip-link">
                本文へ移動
            </a>

            <HeaderScholarly mode="subpage" />

            <main id="main-content" className="p-main p-main--with-subnav" tabIndex={-1}>
                {/* =========================================================
                    1. HERO (Juku B2B Hub)
                   ========================================================= */}
                <section className="relative overflow-hidden border-b border-[#0b1b3a]/10 bg-[linear-gradient(180deg,#f2f6fc_0%,#ffffff_70%)] py-14 md:py-20">
                    <div className="s-container">
                        <nav className="mb-6 flex items-center gap-2 text-xs text-[#64748b]" aria-label="パンくずリスト">
                            <Link to="/" className="hover:text-[#0b1b3a] hover:underline">
                                ホーム（保護者・受験生向け）
                            </Link>
                            <span aria-hidden="true">/</span>
                            <span className="font-semibold text-[#0b1b3a]">学習塾・教室の先生へ</span>
                        </nav>

                        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
                            <div>
                                <p className="inline-flex items-center gap-2 rounded-full border border-[#0b1b3a]/20 bg-white px-3.5 py-1.5 text-xs font-bold tracking-[0.06em] text-[#0b1b3a] shadow-sm">
                                    <Sparkles className="h-3.5 w-3.5 text-[#00a4a8]" aria-hidden="true" />
                                    FOR JUKU &amp; EDUCATORS · 個人塾・小規模塾の先生へ
                                </p>

                                <h1 className="p-serif mt-5 text-[26px] font-bold leading-[1.42] tracking-[-0.015em] text-[#0b1b3a] sm:text-[34px] lg:text-[40px]">
                                    <span className="inline-block">先生の負担を増やさずに、</span>
                                    <br />
                                    <span className="inline-block border-b-[3px] border-[#00a4a8] pb-0.5 text-[#0d47a1]">
                                        「集客できるHP」
                                    </span>
                                    <span className="inline-block">と</span>
                                    <br className="sm:hidden" />
                                    <span className="inline-block border-b-[3px] border-[#00a4a8] pb-0.5 text-[#0d47a1]">
                                        「手厚い家庭学習AI」
                                    </span>
                                    <span className="inline-block">を自塾に。</span>
                                </h1>

                                <p className="mt-5 max-w-[620px] text-[15px] leading-[1.88] text-[#374151] sm:text-[16px]">
                                    打ち合わせばかりの経営コンサルや、設定が複雑なICT教材は必要ありません。初期¥19,800〜・月額¥980〜の学習塾特化HP制作と、管理負担ゼロ・固定費ゼロの家庭学習AI連携で、忙しい先生が授業だけに集中できる仕組みを提供します。
                                </p>

                                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                                    <a
                                        href={CONTACT_URLS.jukuGeneral}
                                        data-audience="juku"
                                        className="p-btn-navy"
                                        onClick={() =>
                                            trackJukuCta('for_juku_hero_consult', CONTACT_URLS.jukuGeneral)
                                        }
                                    >
                                        <span>30分の無料相談を予約する</span>
                                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                                    </a>
                                    <Link
                                        to="/service/hp-production"
                                        className="p-btn-secondary"
                                        onClick={() =>
                                            trackJukuCta('for_juku_hero_hp', '/service/hp-production')
                                        }
                                    >
                                        <span>塾特化HP制作の詳細を見る</span>
                                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                                    </Link>
                                </div>
                            </div>

                            {/* Quick 2-Pillar Summary Box */}
                            <div className="space-y-4">
                                <a
                                    href="#hp-production"
                                    className="group block rounded-2xl border border-[#0b1b3a]/14 bg-white p-6 shadow-[0_12px_32px_rgba(11,27,58,0.06)] transition hover:-translate-y-0.5 hover:border-[#00a4a8]"
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="rounded-full bg-[#eaf8f7] px-2.5 py-1 text-[11px] font-bold text-[#007a7e]">
                                            主力メニュー 01
                                        </span>
                                        <ArrowRight className="h-4 w-4 text-[#008084] transition group-hover:translate-x-1" aria-hidden="true" />
                                    </div>
                                    <h2 className="p-serif mt-3 text-xl font-bold text-[#0b1b3a]">
                                        学習塾特化HP制作・リニューアル
                                    </h2>
                                    <p className="mt-2 text-sm leading-7 text-[#374151]">
                                        初期 <strong className="text-[#0b1b3a]">¥19,800〜</strong>（Standard ¥39,800）／保守月額{' '}
                                        <strong className="text-[#0b1b3a]">¥980〜</strong>（更新代行・脆弱性チェック込み）
                                    </p>
                                </a>

                                <a
                                    href="#ai-partner"
                                    className="group block rounded-2xl border border-[#0b1b3a]/14 bg-[#0b1b3a] p-6 text-white shadow-[0_12px_32px_rgba(11,27,58,0.14)] transition hover:-translate-y-0.5"
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-bold text-[#80e6dc]">
                                            主力メニュー 02
                                        </span>
                                        <ArrowRight className="h-4 w-4 text-[#80e6dc] transition group-hover:translate-x-1" aria-hidden="true" />
                                    </div>
                                    <h2 className="p-serif mt-3 text-xl font-bold text-white">
                                        家庭学習AIパートナー制度
                                    </h2>
                                    <p className="mt-2 text-sm leading-7 text-white/80">
                                        <strong className="text-[#80e6dc]">初期費用0円・管理画面の設定0分。</strong>
                                        塾専用の案内URLを配るだけで、テスト前・自習室の3教科AI質問（算/数・英・国）や宿題仕分け・国語記述AI添削を導入。
                                    </p>
                                </a>
                            </div>
                        </div>
                    </div>
                </section>

                {/* =========================================================
                    2. 主力①：学習塾特化HP制作・リニューアル (#hp-production)
                   ========================================================= */}
                <section id="hp-production" className="p-section">
                    <div className="s-container">
                        <div className="max-w-3xl">
                            <p className="p-eyebrow">MAIN MENU 01 · WEB PRODUCTION</p>
                            <h2 className="p-h2">
                                専門他社の1/5以下。初期¥19,800〜・保守月額¥980〜で、月々の更新までおまかせ。
                            </h2>
                            <p className="p-lead">
                                「Crayon・ペライチ・Wixの自作HPのままスマホで見づらい」「専門サブスク他社（初期13〜15万円＋月額約1万円）は固定費が重い」「季節講習や合格実績の更新に手が回らない」——そんな個人塾・中小塾のために設計しました。
                            </p>
                        </div>

                        {/* 3 Production Plans + Maintenance highlight */}
                        <div className="mt-10 grid gap-5 md:grid-cols-3">
                            {[
                                {
                                    name: 'Light プラン',
                                    price: '¥19,800',
                                    unit: '税抜・初期費用',
                                    desc: 'LP（1枚構成）・スマホ最適化・お問い合わせフォーム設置。まず最短1週間で「選ばれる玄関」を整えます。',
                                    recommended: false,
                                },
                                {
                                    name: 'Standard プラン',
                                    price: '¥39,800',
                                    unit: '税抜・初期費用',
                                    desc: 'TOP＋下層3ページ・ブログ／お知らせ機能・Googleマップ連携。Crayon等からの乗り換えに最も選ばれる構成。',
                                    recommended: true,
                                },
                                {
                                    name: 'Premium プラン',
                                    price: '¥98,000',
                                    unit: '税抜・初期費用',
                                    desc: 'TOP＋下層5〜7ページ・戦略的ライティング支援・MEO連携・内部SEO初期設定まで一貫設計。',
                                    recommended: false,
                                },
                            ].map((plan) => (
                                <article
                                    key={plan.name}
                                    className={`relative flex flex-col justify-between rounded-2xl border p-6 ${
                                        plan.recommended
                                            ? 'border-2 border-[#00a4a8] bg-[#f4fbfa] shadow-[0_14px_34px_rgba(0,164,168,0.12)]'
                                            : 'border-[#0b1b3a]/12 bg-white'
                                    }`}
                                >
                                    <div>
                                        {plan.recommended && (
                                            <span className="mb-3 inline-block rounded-full bg-[#008084] px-3 py-1 text-[11px] font-bold text-white">
                                                一番人気 · 乗り換え推奨
                                            </span>
                                        )}
                                        <h3 className="p-serif text-xl font-bold text-[#0b1b3a]">{plan.name}</h3>
                                        <p className="mt-3 flex items-baseline gap-2">
                                            <span className="text-3xl font-extrabold text-[#0b1b3a]">{plan.price}</span>
                                            <span className="text-xs font-semibold text-[#64748b]">{plan.unit}</span>
                                        </p>
                                        <p className="mt-3 text-sm leading-7 text-[#374151]">{plan.desc}</p>
                                    </div>
                                </article>
                            ))}
                        </div>

                        {/* Maintenance & Case Study Proof Strip */}
                        <div className="mt-6 grid gap-5 lg:grid-cols-2">
                            <div className="rounded-2xl border border-[#0b1b3a]/12 bg-[#f8fafc] p-6">
                                <p className="text-xs font-bold tracking-[0.08em] text-[#008084]">
                                    MAINTENANCE · 保守運用（月額 ¥980〜）
                                </p>
                                <h3 className="p-serif mt-2 text-lg font-bold text-[#0b1b3a]">
                                    「月々の更新もおまかせ」＋稼働監視・脆弱性チェックつき
                                </h3>
                                <p className="mt-2 text-sm leading-7 text-[#374151]">
                                    ライト月額 ¥980（月1回更新代行・自動バックアップ・脆弱性チェック）／ベーシック月額 ¥2,980（月4回更新代行・チャット相談）／アドバンス月額 ¥29,800（AI記事構成・MEO・月次定例会）。契約期間の縛りや解約時のサイト消滅はありません。
                                </p>
                            </div>

                            <div className="flex flex-col justify-between rounded-2xl border border-[#0b1b3a]/15 bg-[#0b1b3a] p-6 text-white">
                                <div>
                                    <p className="text-xs font-bold tracking-[0.08em] text-[#80e6dc]">
                                        FIRST-HAND PROOF · 代表自身の塾での実測データ
                                    </p>
                                    <h3 className="p-serif mt-2 text-lg font-bold text-white">
                                        AI経由流入 {YS_AI_LEAD_METRIC.multiplier}・問い合わせ {YS_LEAD_METRIC.multiplier}
                                    </h3>
                                    <p className="mt-2 text-sm leading-7 text-white/80">
                                        YS中学受験国語力研究室のリニューアル前後で、ChatGPT等のAI経由流入が{YS_AI_LEAD_METRIC.before}→{YS_AI_LEAD_METRIC.after}セッション、フォーム問い合わせが{YS_LEAD_METRIC.before}→{YS_LEAD_METRIC.after}へ増加。
                                    </p>
                                </div>
                                <Link
                                    to="/works/ys-kokugo"
                                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#80e6dc] hover:underline"
                                >
                                    実測データとBefore/Afterを詳しく見る
                                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                </Link>
                            </div>
                        </div>

                        {/* Compact Competitor Comparison Table */}
                        <div className="p-table-wrap">
                            <table className="p-compare-table">
                                <thead>
                                    <tr>
                                        <th scope="col">比較項目</th>
                                        <th scope="col">塾専門サブスク他社</th>
                                        <th scope="col">一般Web制作会社</th>
                                        <th scope="col">自作ツール（Crayon・Wix等）</th>
                                        <th scope="col" className="is-edushift">
                                            EduShift（学習塾特化）
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {HP_COMPETITOR_COMPARISON.slice(0, 4).map((row) => (
                                        <tr key={row.label}>
                                            <th scope="row">{row.label}</th>
                                            <td>{row.jukuSub}</td>
                                            <td>{row.agency}</td>
                                            <td>{row.diy}</td>
                                            <td className="is-edushift">{row.edushift}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="mt-7 flex flex-wrap gap-3">
                            <Link
                                to="/service/hp-production"
                                className="p-btn-primary"
                                onClick={() => trackJukuCta('for_juku_hp_detail', '/service/hp-production')}
                            >
                                <span>HP制作の詳細・動くサンプル・全比較表を見る</span>
                                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                            </Link>
                            <a
                                href={CONTACT_URLS.jukuHp}
                                data-audience="juku"
                                className="p-btn-secondary"
                                onClick={() => trackJukuCta('for_juku_hp_consult', CONTACT_URLS.jukuHp)}
                            >
                                <span>HPリニューアル・乗り換えを無料相談</span>
                                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                            </a>
                        </div>
                    </div>
                </section>

                {/* =========================================================
                    3. 主力②：家庭学習AIパートナー制度 (#ai-partner)
                   ========================================================= */}
                <section id="ai-partner" className="p-section p-section--alt">
                    <div className="s-container">
                        <div className="max-w-3xl">
                            <p className="p-eyebrow">MAIN MENU 02 · ZERO-LOAD AI PARTNER</p>
                            <h2 className="p-h2">
                                先生の作業ゼロ・固定費ゼロ。『家庭学習AIパートナー制度』
                            </h2>
                            <p className="p-lead">
                                初期費用0円・管理画面の設定0分。自塾専用の案内URL（
                                <code className="rounded bg-white px-1.5 py-0.5 text-[13px] font-semibold text-[#0b1b3a]">
                                    https://edushift-ai-tutor.vercel.app/?partner=塾コード
                                </code>
                                ）を保護者に共有するだけで、個人塾・小規模塾の
                                <strong className="text-[#0b1b3a]">「テスト前・自習室の質問対応パンク（算数・数学／英語／国語）」</strong>
                                から宿題仕分け・国語記述30秒AI添削までを先生の管理負担ゼロで解消できます。
                            </p>
                        </div>

                        <div className="mt-10 grid gap-6 lg:grid-cols-3">
                            {[
                                {
                                    step: 'STEP 01',
                                    title: '塾専用の案内URLを発行（初期費0円）',
                                    body: '複雑なID発行や生徒アカウント登録は不要。貴塾名が表示される専用URL（例: https://edushift-ai-tutor.vercel.app/?partner=塾コード）を発行します。',
                                },
                                {
                                    step: 'STEP 02',
                                    title: '自習室POP・LINE・面談資料で案内するだけ',
                                    body: '管理画面への日々の入力作業は0分。テスト前や自習室、保護者連絡LINEでURLを案内するだけで、生徒・保護者がスマホからすぐ使い始められます。',
                                },
                                {
                                    step: 'STEP 03',
                                    title: 'テスト前・自習室の3教科質問パンクを解消',
                                    body: '数学・英語・国語の質問待ち行列をAIチューターが一次対応（段階ヒント＋確認類題で丸写し防止・中学受験算数の方程式禁止・既習範囲ガード付き）。先生は本質指導に集中できます。',
                                },
                            ].map((s) => (
                                <article
                                    key={s.step}
                                    className="rounded-2xl border border-[#0b1b3a]/12 bg-white p-6 shadow-sm"
                                >
                                    <span className="inline-block rounded-full bg-[#eaf8f7] px-3 py-1 text-[11px] font-bold text-[#007a7e]">
                                        {s.step}
                                    </span>
                                    <h3 className="p-serif mt-3.5 text-lg font-bold text-[#0b1b3a]">{s.title}</h3>
                                    <p className="mt-2.5 text-sm leading-[1.8] text-[#374151]">{s.body}</p>
                                </article>
                            ))}
                        </div>

                        {/* Partner URL Preview + Live Demo Links */}
                        <div className="mt-8 rounded-3xl border border-[#00a4a8]/30 bg-white p-7 shadow-sm sm:p-9">
                            <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
                                <div>
                                    <p className="flex items-center gap-2 text-xs font-bold tracking-[0.08em] text-[#008084]">
                                        <Link2 className="h-4 w-4" aria-hidden="true" />
                                        LIVE DEMO · 今すぐ動作を確認できます
                                    </p>
                                    <h3 className="p-serif mt-2 text-2xl font-bold text-[#0b1b3a]">
                                        テスト前・自習室の質問対応パンクを、案内URLだけで解消。
                                    </h3>
                                    <p className="mt-3 text-sm leading-[1.85] text-[#374151]">
                                        塾専用のパートナーURL（
                                        <code className="break-all rounded bg-slate-100 px-1.5 py-0.5 text-xs font-semibold text-[#0b1b3a]">
                                            https://edushift-ai-tutor.vercel.app/?partner=塾コード
                                        </code>
                                        ）を案内するだけで、生徒が手元の塾テキスト・学校ワークを持ち込んで3教科AI質問（算数・数学／英語／国語）を利用できます。宿題仕分けプランナーや国語記述AI添削『Taskal AI』の実演画面もあわせてご確認いただけます。
                                    </p>
                                    <ul className="mt-4 space-y-2 text-sm text-[#1e293b]">
                                        {[
                                            'テスト前・自習室の「数学・英語・国語の質問待ちパンク」を先生負担ゼロで解消',
                                            '中学受験算数の方程式禁止・高校受験の既習範囲ガード・段階ヒントで塾の指導方針を壊さない',
                                            '既存ICT教材のような高額ID課金・管理画面トレーニングは一切不要',
                                            '国語記述フォロー（Taskal AI）＋宿題仕分けプランナーで退塾要因を予防',
                                        ].map((item) => (
                                            <li key={item} className="flex items-start gap-2">
                                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#00a4a8]" aria-hidden="true" />
                                                <span>{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="flex flex-col gap-3 rounded-2xl border border-[#0b1b3a]/10 bg-[#f8fafc] p-5">
                                    <a
                                        href={PRODUCT_URLS.aiTutorPartnerDemo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-btn-primary w-full text-center"
                                        onClick={() =>
                                            trackJukuCta(
                                                'for_juku_partner_ai_tutor_demo',
                                                PRODUCT_URLS.aiTutorPartnerDemo,
                                            )
                                        }
                                    >
                                        <span>AIチューター（3教科）塾デモを見る</span>
                                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                                    </a>
                                    <a
                                        href={PRODUCT_URLS.studyPlannerPartnerDemo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-btn-secondary w-full text-center"
                                        onClick={() =>
                                            trackJukuCta(
                                                'for_juku_partner_planner_demo',
                                                PRODUCT_URLS.studyPlannerPartnerDemo,
                                            )
                                        }
                                    >
                                        <span>宿題仕分けプランナー塾デモを見る</span>
                                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                                    </a>
                                    <a
                                        href={PRODUCT_URLS.taskalPartnerDemo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-btn-secondary w-full text-center"
                                        onClick={() =>
                                            trackJukuCta(
                                                'for_juku_partner_taskal_demo',
                                                PRODUCT_URLS.taskalPartnerDemo,
                                            )
                                        }
                                    >
                                        <span>国語記述AI添削の採点見本を見る</span>
                                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                                    </a>
                                    <a
                                        href={CONTACT_URLS.jukuPartner}
                                        data-audience="juku"
                                        className="p-btn-navy w-full text-center"
                                        onClick={() =>
                                            trackJukuCta(
                                                'for_juku_partner_consult',
                                                CONTACT_URLS.jukuPartner,
                                            )
                                        }
                                    >
                                        <span>パートナー導入を無料で相談する</span>
                                        <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* =========================================================
                    4. その他 学習塾向けメニュー (#other-services)
                   ========================================================= */}
                <section id="other-services" className="p-section">
                    <div className="s-container">
                        <div className="max-w-3xl">
                            <p className="p-eyebrow">OTHER SOLUTIONS FOR JUKU</p>
                            <h2 className="p-h2">
                                <span className="inline-block">必要な部分だけ選べる、</span>
                                <span className="inline-block">学習塾向け支援メニュー。</span>
                            </h2>
                            <p className="p-lead">
                                HP制作・家庭学習AI連携のほかにも、塾の繰り返し業務を減らす専用ミニアプリ開発、SNSショート動画支援、スポット相談、無料の塾経営コラムをご用意しています。
                            </p>
                        </div>

                        <div className="mt-10 grid gap-5 md:grid-cols-2">
                            {[
                                {
                                    Icon: Workflow,
                                    badge: 'ミニ ¥19,800〜',
                                    title: '塾専用ミニアプリ・業務効率化開発',
                                    desc: '塾時間割メーカー、売上ダッシュボード、振替パズル、体験予約ウィジェットなど、塾の「いちばん面倒な事務」を専用道具に。実働デモ多数公開中。',
                                    to: '/service/dx-development',
                                    cta: '開発実績・料金を見る',
                                },
                                {
                                    Icon: Video,
                                    badge: 'スポット ¥9,800／本〜',
                                    title: 'SNSショート動画広告制作サポート',
                                    desc: 'ロケ撮影なし・素材支給。Instagram・YouTubeショート・X向けの縦型動画と投稿文をセットで制作します。',
                                    to: '/service/sns-video',
                                    cta: '動画サンプル・料金を見る',
                                },
                                {
                                    Icon: MessageSquareText,
                                    badge: '単発 ¥9,800／回〜',
                                    title: 'スポット経営・独立・AI活用相談',
                                    desc: '必要なときだけ使える単発スポット相談（¥9,800/回）から、月単位で解約可能な伴走支援まで。押し売りのない実務相談です。',
                                    to: '/service/consulting',
                                    cta: '相談メニューを見る',
                                },
                                {
                                    Icon: BookOpen,
                                    badge: '無料公開 · 10記事',
                                    title: '塾集客・運営ガイド（コラム一覧）',
                                    desc: 'ホームページ費用相場、チラシが効かない理由、生徒管理ツール選び、塾のAI活用の始め方など、小規模塾の実践知を無料公開しています。',
                                    to: '/guide',
                                    cta: 'ガイド記事一覧を読む',
                                },
                            ].map(({ Icon, badge, title, desc, to, cta }) => (
                                <Link
                                    key={to}
                                    to={to}
                                    className="group flex flex-col justify-between rounded-2xl border border-[#0b1b3a]/12 bg-white p-7 shadow-sm transition hover:-translate-y-0.5 hover:border-[#00a4a8] hover:shadow-md"
                                    onClick={() => trackJukuCta(`for_juku_other_${to}`, to)}
                                >
                                    <div>
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#f2fbfa] text-[#008084]">
                                                <Icon className="h-5 w-5" aria-hidden="true" />
                                            </span>
                                            <span className="rounded-full bg-[#f3f6fb] px-3 py-1 text-xs font-bold text-[#0b1b3a]">
                                                {badge}
                                            </span>
                                        </div>
                                        <h3 className="p-serif mt-4 text-xl font-bold text-[#0b1b3a]">{title}</h3>
                                        <p className="mt-2.5 text-sm leading-[1.8] text-[#374151]">{desc}</p>
                                    </div>
                                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#008084] group-hover:text-[#0d47a1]">
                                        {cta}
                                        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>

                {/* =========================================================
                    5. 無料相談・お問い合わせ (#contact)
                   ========================================================= */}
                <section id="contact" className="pb-20 pt-2">
                    <div className="s-container">
                        <div className="rounded-3xl bg-[linear-gradient(135deg,#0b1b3a_0%,#143366_60%,#0c4b59_100%)] p-8 text-white shadow-[0_22px_50px_rgba(11,27,58,0.18)] sm:p-12">
                            <div className="mx-auto max-w-3xl text-center">
                                <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-bold tracking-[0.12em] text-[#80e6dc]">
                                    <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
                                    FREE CONSULTATION · 全国オンライン対応
                                </p>
                                <h2 className="p-serif mt-4 text-2xl font-bold leading-snug text-white sm:text-4xl">
                                    まずは30分、無料でご相談ください。
                                </h2>
                                <p className="mt-4 text-sm leading-[1.9] text-white/80 sm:text-[15.5px]">
                                    HP制作のお見積もり、Crayon等からの乗り換え診断、家庭学習AIパートナー制度のご説明まで、30分のオンライン相談で率直にお答えします。相談後のしつこい営業連絡は一切行いません。
                                </p>
                                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                                    <a
                                        href={CONTACT_URLS.jukuGeneral}
                                        data-audience="juku"
                                        className="inline-flex min-w-[240px] items-center justify-center gap-2 rounded-xl bg-white px-7 py-4 text-sm font-bold text-[#0b1b3a] shadow-lg transition hover:-translate-y-0.5 hover:bg-[#eaf8f7]"
                                        onClick={() =>
                                            trackJukuCta('for_juku_bottom_consult', CONTACT_URLS.jukuGeneral)
                                        }
                                    >
                                        <Mail className="h-4 w-4 text-[#008084]" aria-hidden="true" />
                                        <span>メールで無料相談を申し込む</span>
                                    </a>
                                    <Link
                                        to="/"
                                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-4 text-sm font-semibold text-white transition hover:bg-white/20"
                                    >
                                        <span>保護者・受験生向けトップを見る</span>
                                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                                    </Link>
                                </div>
                                <p className="mt-4 text-xs text-white/60">
                                    送信先：info@edu-shift.com（原則1営業日以内に代表・吉井よりご返信いたします）
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <FooterScholarly mode="subpage" />
        </div>
    );
};
