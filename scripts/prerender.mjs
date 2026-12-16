// ビルド後に全主要ルートを React SSR (renderToString) で静的プリレンダリング（SSG）する。
// Googlebot / OAI-SearchBot / GPTBot / ClaudeBot / PerplexityBot / SNS OGPクローラーなど
// JavaScriptを実行しないクローラーにも、見出し（H1〜H3）・本文・内部リンク・メタ情報・JSON-LDを
// そのまま初期HTMLで配信できるようにする。
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const BASE = 'https://edu-shift.com';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const DIST_SSR = join(ROOT, 'dist-ssr');

const GUIDES = JSON.parse(readFileSync(join(ROOT, 'src', 'data', 'guides.json'), 'utf8')).guides;

const breadcrumb = (items) => ({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'ホーム', item: `${BASE}/` },
        ...items.map((item, i) => ({
            '@type': 'ListItem',
            position: i + 2,
            name: item.name,
            ...(item.path ? { item: `${BASE}${item.path}` } : {}),
        })),
    ],
});

const servicePage = (slug, label, lead, extraJsonLd = []) => ({
    path: `/service/${slug}`,
    title: `${label} | EduShift`,
    description: lead,
    jsonLd: [
        breadcrumb([
            { name: '学習塾・教室の先生へ', path: '/for-juku' },
            { name: label, path: `/service/${slug}` },
        ]),
        {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            '@id': `${BASE}/service/${slug}#webpage`,
            url: `${BASE}/service/${slug}`,
            name: `${label} | EduShift`,
            description: lead,
            inLanguage: 'ja',
            isPartOf: { '@id': `${BASE}/#website` },
            about: { '@id': `${BASE}/service/${slug}#service` },
            publisher: { '@id': `${BASE}/#organization` },
        },
        ...extraJsonLd,
    ],
});

const SNS_VIDEO_LEAD =
    'SNS動画広告を、Instagram・Facebook・Threads・X向けの縦型リールと、YouTube連動の短い動画として、企画から書き出しまでサポートします。実画面の素材と、見やすいテロップ（極太ゴシック＋アクセントのマーカー線）を組み合わせた、EduShiftが自社でも使っている作り方です。まずは1本のスポットから、週1本・週2本の月額まで選べます。';

// メタディスクリプション用（本文のリード文 SNS_VIDEO_LEAD は181字で長すぎるため別に用意）
const SNS_VIDEO_META_DESC =
    'InstagramやX向けの縦型リールと、YouTube連動の短い動画を、企画から書き出しまでサポートします。実画面の素材と見やすいテロップを組み合わせた、EduShiftが自社でも使う作り方です。1本のスポットから、週1本・週2本の月額まで選べます。';
const SNS_VIDEO_FAQS = [
    ['撮影に来てもらえますか？', '標準プランはロケ撮影なし・素材支給です。実写が必要な場合は別見積です。'],
    ['素材は何を渡せばよいですか？', '紹介したい画面の録画または操作手順、ロゴ、伝えたい一文、参考URLがあれば十分です。不足分は無料相談で整理します。'],
    ['修正は何回までですか？', '各本2回まで料金に含みます。3回目以降は1回あたり¥2,000（税抜）です。大きな構成変更は追加見積になる場合があります。'],
    ['既存のホームページ保守プランと一緒に申し込めますか？', 'はい。本プランは保守（¥980／¥2,980／¥29,800）とは別枠です。併用できます。'],
    ['投稿や広告の出稿もお願いできますか？', '標準範囲は「制作と文案の納品」までです。投稿代行・広告運用は本プランの対象外です。'],
    ['効果（再生数や問い合わせ増）は保証されますか？', '数値や成果の保証はしていません。切り口の設計と、継続しやすい本数の選択をお手伝いします。'],
];

const CASE_TITLE = 'HP制作実績：AI経由流入約5.7倍・問い合わせ約2.8倍';
const CASE_DESC =
    'YS中学受験国語力研究室のHPリニューアル事例。デザイン刷新・モーション演出・AIEO対策により、AI経由の流入が約5.7倍（実装前77日間 21 → 実装後77日間 120）、HPフォーム問い合わせが約2.8倍（月平均3.2件 → 月平均9.0件）に。2026年7月23日時点の実測データを全公開しています。';

const FOR_JUKU_TITLE = '学習塾・教室の先生へ｜塾特化HP制作（初期¥19,800〜）・負担ゼロ家庭学習AI導入 | EduShift';
const FOR_JUKU_DESC =
    '個人塾・小規模塾の先生向け。初期¥19,800〜・月額¥980〜（「月々の更新もおまかせ」）の学習塾特化HP制作と、初期費用0円・管理画面設定0分でテスト前・自習室の3教科質問パンクを解消できる『家庭学習AIパートナー制度』。塾DX・SNS動画・スポット相談もワンストップ対応。';

const guideRoutes = () => [
    {
        path: '/guide',
        title: '塾経営ガイド｜集客・HP・DX・AI活用の実践知 | EduShift',
        description:
            '小規模塾・個人塾の塾長向けに、集客、ホームページ、生徒管理、DX、AI活用の実践的なノウハウを無料で公開しています。塾専門のコンサルティングとツール開発を行うEduShiftが執筆し、費用の目安や改善の順番など、判断の材料を記事ごとにまとめています。',
        jsonLd: [
            breadcrumb([
                { name: '学習塾・教室の先生へ', path: '/for-juku' },
                { name: '塾経営ガイド', path: '/guide' },
            ]),
            {
                '@context': 'https://schema.org',
                '@type': 'CollectionPage',
                '@id': `${BASE}/guide#collection`,
                url: `${BASE}/guide`,
                name: '塾経営ガイド | EduShift',
                inLanguage: 'ja',
                isPartOf: { '@id': `${BASE}/#website` },
                hasPart: GUIDES.map((g) => ({
                    '@type': 'Article',
                    headline: g.title,
                    url: `${BASE}/guide/${g.slug}`,
                    datePublished: g.datePublished,
                    dateModified: g.dateModified,
                })),
            },
        ],
    },
    ...GUIDES.map((g) => ({
        path: `/guide/${g.slug}`,
        title: `${g.metaTitle} | EduShift`,
        description: g.description,
        jsonLd: [
            breadcrumb([
                { name: '学習塾・教室の先生へ', path: '/for-juku' },
                { name: '塾経営ガイド', path: '/guide' },
                { name: g.title, path: `/guide/${g.slug}` },
            ]),
            {
                '@context': 'https://schema.org',
                '@type': 'Article',
                '@id': `${BASE}/guide/${g.slug}#article`,
                headline: g.title,
                description: g.description,
                datePublished: g.datePublished,
                dateModified: g.dateModified,
                inLanguage: 'ja',
                mainEntityOfPage: `${BASE}/guide/${g.slug}`,
                author: { '@type': 'Person', name: '吉井勝彦', url: `${BASE}/#founder` },
                publisher: { '@id': `${BASE}/#organization` },
            },
            {
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: g.faq.map((f) => ({
                    '@type': 'Question',
                    name: f.q,
                    acceptedAnswer: { '@type': 'Answer', text: f.a },
                })),
            },
        ],
    })),
];

const ROUTES = [
    {
        path: '/',
        isRoot: true,
        title: 'EduShift | AIで、学びを最適化する',
        description:
            'AIで、学びを最適化するEduShift。3教科AI質問『EduShift AIチューター』・国語記述AI添削『Taskal AI』・宿題仕分けプランナーの学習支援アプリ、保護者・講師向けAI活用講座（ストアカ★5.0）、学習塾特化HP制作・DX支援の3軸で教育をアップデートします。',
        keepRootFaq: true,
    },
    {
        path: '/for-juku',
        title: FOR_JUKU_TITLE,
        description: FOR_JUKU_DESC,
        jsonLd: [
            breadcrumb([{ name: '学習塾・教室の先生へ', path: '/for-juku' }]),
            {
                '@context': 'https://schema.org',
                '@type': 'WebPage',
                '@id': `${BASE}/for-juku#webpage`,
                url: `${BASE}/for-juku`,
                name: FOR_JUKU_TITLE,
                description: FOR_JUKU_DESC,
                inLanguage: 'ja',
                isPartOf: { '@id': `${BASE}/#website` },
                publisher: { '@id': `${BASE}/#organization` },
            },
        ],
    },
    servicePage(
        'consulting',
        'コンサルティング',
        '塾経営の立て直し、講師の独立、AI活用まで、EduShiftが月¥14,800から伴走するコンサルティングです。まずは単発¥9,800のスポット相談から始められます。小規模塾・個人塾の塾長や独立をめざす先生と一緒に課題を整理し、集客・収益改善・業務効率化の打ち手を形にします。',
    ),
    servicePage(
        'dx-development',
        '塾DX・ツール開発',
        'バックオフィスアプリ、教材制作、指導サポートツールまで、あなたの塾専用の道具を作ります。国語記述の自動添削SaaS『Taskal AI』を自社開発するEduShiftが、小規模塾・個人塾の事務や指導の手間を減らすツールを、塾の運営に合わせて設計・開発します。',
    ),
    servicePage(
        'hp-production',
        'HP制作・保守運用',
        '学習塾・教室に特化したホームページ制作と保守運用です。初期19,800円〜、月々980円〜で、「立派なHP」より「今日から選ばれるHP」をめざします。保護者が知りたい料金や授業内容を整理して伝え、公開後の月々の更新もおまかせいただけます。',
    ),
    servicePage('sns-video', 'SNS動画広告制作サポート', SNS_VIDEO_META_DESC, [
        {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: SNS_VIDEO_FAQS.map(([name, text]) => ({
                '@type': 'Question',
                name,
                acceptedAnswer: { '@type': 'Answer', text },
            })),
        },
    ]),
    {
        path: '/works/ys-kokugo',
        title: `${CASE_TITLE} | EduShift`,
        description: CASE_DESC,
        image: `${BASE}/ogp-works-ys.png`,
        jsonLd: [
            breadcrumb([
                { name: '学習塾・教室の先生へ', path: '/for-juku' },
                { name: 'HP制作・運用', path: '/service/hp-production' },
                { name: '制作実績：YS中学受験国語力研究室', path: '/works/ys-kokugo' },
            ]),
            {
                '@context': 'https://schema.org',
                '@type': 'Article',
                '@id': `${BASE}/works/ys-kokugo#article`,
                headline: `${CASE_TITLE} — YS中学受験国語力研究室のHPリニューアル事例`,
                description: CASE_DESC,
                url: `${BASE}/works/ys-kokugo`,
                image: `${BASE}/ogp-works-ys.png`,
                inLanguage: 'ja',
                datePublished: '2026-07-12',
                dateModified: '2026-07-23',
                author: { '@id': `${BASE}/#founder` },
                publisher: { '@id': `${BASE}/#organization` },
                isPartOf: { '@id': `${BASE}/#website` },
                about: [
                    { '@type': 'Thing', name: 'AIEO（AI Engine Optimization）' },
                    { '@type': 'Thing', name: '学習塾のホームページ制作' },
                ],
            },
        ],
    },
    {
        path: '/business-law',
        title: '特定商取引法に基づく表記 | EduShift',
        description:
            'EduShift（代表：吉井勝彦）の特定商取引法に基づく表記です。事業者の情報、各サービスの料金、支払い方法と支払い時期、サービスの提供時期、キャンセルや返金の条件など、お申し込みの前にご確認いただきたい事項をまとめて記載しています。',
        jsonLd: [breadcrumb([{ name: '特定商取引法に基づく表記', path: '/business-law' }])],
    },
    {
        path: '/privacypolicy',
        title: 'プライバシーポリシー | EduShift',
        description:
            'EduShift（代表：吉井勝彦）のプライバシーポリシーです。お問い合わせやサービスのご利用にあたって取得する個人情報の利用目的、第三者提供の考え方、安全管理措置、お問い合わせ窓口などを定めています。ご利用の前に内容をご確認ください。',
        jsonLd: [breadcrumb([{ name: 'プライバシーポリシー', path: '/privacypolicy' }])],
    },
    ...guideRoutes(),
];

const escAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const setAttrContent = (html, pattern, value) => {
    if (!pattern.test(html)) throw new Error(`パターン不一致: ${pattern}`);
    return html.replace(pattern, `$1${escAttr(value)}$2`);
};

const ssrEntry = join(DIST_SSR, 'entry-server.js');
if (!existsSync(ssrEntry)) {
    throw new Error(`SSRバンドルが見つかりません: ${ssrEntry}`);
}

const { render } = await import(pathToFileURL(ssrEntry).href);
const template = readFileSync(join(DIST, 'index.html'), 'utf8');

if (!template.includes('<div id="root"></div>')) {
    throw new Error('dist/index.html に <div id="root"></div> が見つかりません');
}
if (!/"FAQPage"/.test(template)) {
    throw new Error('dist/index.html に FAQPage schema が見つかりません');
}

for (const route of ROUTES) {
    const url = route.isRoot ? `${BASE}/` : `${BASE}${route.path}`;
    const appHtml = render(route.path);

    if (!appHtml || !/<h1[\s>]/i.test(appHtml)) {
        throw new Error(`SSR結果に <h1> が含まれていません: ${route.path}`);
    }

    let html = template;
    html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${route.title.replace(/</g, '&lt;')}</title>`);
    html = setAttrContent(html, /(<meta name="description" content=")[^"]*(")/, route.description);
    html = setAttrContent(html, /(<link rel="canonical" href=")[^"]*(")/, url);
    html = setAttrContent(html, /(<link rel="alternate" hreflang="ja" href=")[^"]*(")/, url);
    html = setAttrContent(html, /(<link rel="alternate" hreflang="x-default" href=")[^"]*(")/, url);

    for (const ns of ['og', 'twitter']) {
        html = setAttrContent(html, new RegExp(`(<meta property="${ns}:title" content=")[^"]*(")`), route.title);
        html = setAttrContent(html, new RegExp(`(<meta property="${ns}:description" content=")[^"]*(")`), route.description);
        html = setAttrContent(html, new RegExp(`(<meta property="${ns}:url" content=")[^"]*(")`), url);
        if (route.image) {
            html = setAttrContent(html, new RegExp(`(<meta property="${ns}:image" content=")[^"]*(")`), route.image);
        }
    }

    if (!route.keepRootFaq) {
        // トップページ専用のFAQPage schemaはサブページでは可視内容と不一致になるため除去
        html = html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g, (block) =>
            block.includes('"FAQPage"') ? '' : block,
        );
    }

    if (!route.isRoot) {
        // アプリ（SoftwareApplication）と講座（Course）はトップページで紹介しているもの。
        // 全ページに載せると、Googleのリッチリザルト検証で必須項目（評価・レビュー、講座の料金区分など）の
        // 不足が全ページ分のエラーになるため、サブページではこの2種類だけを除く（Service 等は残す）。
        html = html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (block, json) => {
            if (!json.includes('"SoftwareApplication"') && !json.includes('"Course"')) return block;
            const data = JSON.parse(json);
            if (!Array.isArray(data['@graph'])) return block;
            data['@graph'] = data['@graph'].filter((node) => !['SoftwareApplication', 'Course'].includes(node['@type']));
            return `<script type="application/ld+json">\n${JSON.stringify(data, null, 2)}\n</script>`;
        });
    }
    if (route.jsonLd) {
        const script = `<script type="application/ld+json" data-page-jsonld="static">${JSON.stringify(route.jsonLd)}</script>\n</head>`;
        html = html.replace('</head>', script);
    }

    html = html.replace(
        '<div id="root"></div>',
        `<div id="root" data-ssr-path="${route.path}">${appHtml}</div>`,
    );

    if (route.isRoot) {
        writeFileSync(join(DIST, 'index.html'), html);
    } else {
        const outDir = join(DIST, ...route.path.split('/').filter(Boolean));
        mkdirSync(outDir, { recursive: true });
        writeFileSync(join(outDir, 'index.html'), html);
    }
    console.log(`prerendered (SSG): ${route.path} (${appHtml.length} bytes)`);
}

// 一時的なSSRビルド出力をクリーンアップ
rmSync(DIST_SSR, { recursive: true, force: true });
console.log(`SSG prerender complete: ${ROUTES.length} routes generated.`);
