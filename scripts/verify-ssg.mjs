// ビルド出力（dist/）に対するSSG検証テスト。
// sitemap.xml に列挙された全ルートが静的HTMLとして出力され、
// <h1>・本文テキスト・内部リンク・固有<title>・canonical・有効なJSON-LDを持つことを検証する。
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const SITEMAP_PATH = join(ROOT, 'public', 'sitemap.xml');

const sitemapXml = readFileSync(SITEMAP_PATH, 'utf8');
const locs = [...sitemapXml.matchAll(/<loc>(https:\/\/edu-shift\.com([^<]*))<\/loc>/g)].map((m) => ({
    fullUrl: m[1],
    path: m[2] || '/',
}));

if (locs.length === 0) {
    console.error('FAIL: public/sitemap.xml からURLを抽出できませんでした');
    process.exit(1);
}

const errors = [];
const titles = new Map();

const FORBIDDEN_FOUNDER_BIO_RE = /元高校教員|高校教員|元教員/;

for (const { fullUrl, path } of locs) {
    const filePath =
        path === '/' ? join(DIST, 'index.html') : join(DIST, ...path.split('/').filter(Boolean), 'index.html');

    if (!existsSync(filePath)) {
        errors.push(`[${path}] 静的HTMLが存在しません: ${filePath}`);
        continue;
    }

    const html = readFileSync(filePath, 'utf8');

    // 1. <title>
    const titleMatch = html.match(/<title>([^<]+)<\/title>/);
    if (!titleMatch) {
        errors.push(`[${path}] <title> が見つかりません`);
    } else {
        const title = titleMatch[1].trim();
        if (titles.has(title)) {
            errors.push(`[${path}] <title> が ${titles.get(title)} と重複しています: ${title}`);
        } else {
            titles.set(title, path);
        }
    }

    // 2. canonical & meta description
    const expectedCanonical = `<link rel="canonical" href="${fullUrl}" />`;
    if (!html.includes(expectedCanonical)) {
        errors.push(`[${path}] canonical が一致しません (期待: ${fullUrl})`);
    }
    if (!/<meta name="description" content="[^"]{20,}"/.test(html)) {
        errors.push(`[${path}] meta description が短すぎるか存在しません`);
    }

    // 3. #root の中身（空SPAになっていないか）
    const rootStart = html.indexOf('<div id="root"');
    const bodyEnd = html.indexOf('</body>', rootStart);
    const rootHtml = rootStart !== -1 && bodyEnd !== -1 ? html.slice(rootStart, bodyEnd) : '';

    if (rootHtml.length < 400) {
        errors.push(`[${path}] #root のHTMLが短すぎます (${rootHtml.length} chars)`);
    }
    if (!/<h1[\s>]/i.test(rootHtml)) {
        errors.push(`[${path}] #root 内に <h1> が含まれていません`);
    }
    if (!/<a\s[^>]*href="\//i.test(rootHtml)) {
        errors.push(`[${path}] #root 内に内部リンク (<a href="/...">) が含まれていません`);
    }

    // 3b. SSR HTML内のローカルアセット画像参照が dist/ に実在することを確認
    const assetMatches = [...rootHtml.matchAll(/src="(\/assets\/[^"]+)"/g)];
    for (const m of assetMatches) {
        const assetFile = join(DIST, m[1].replace(/^\//, ''));
        if (!existsSync(assetFile)) {
            errors.push(`[${path}] 参照アセットが存在しません: ${m[1]}`);
        }
    }

    // 4. JSON-LD 構文検証
    const ldBlocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
    if (ldBlocks.length === 0) {
        errors.push(`[${path}] JSON-LD が存在しません`);
    }
    for (const block of ldBlocks) {
        try {
            JSON.parse(block[1]);
        } catch (err) {
            errors.push(`[${path}] JSON-LD パースエラー: ${err.message}`);
        }
    }

    // 5. オーナー方針チェック（陳腐な声かけ変換コピー・事実誤認プロフィール混入禁止）
    if (/NG声かけ|OK声かけ/.test(rootHtml)) {
        errors.push(`[${path}] 禁止コピー（NG/OK声かけ）が検出されました`);
    }
    if (FORBIDDEN_FOUNDER_BIO_RE.test(html)) {
        errors.push(`[${path}] 事実誤認の代表プロフィール表記（元高校教員・元教員）が検出されました`);
    }
}

// llms.txt にも誤記プロフィールが残っていないことを検証
const llmsPath = join(DIST, 'llms.txt');
if (existsSync(llmsPath)) {
    const llmsText = readFileSync(llmsPath, 'utf8');
    if (FORBIDDEN_FOUNDER_BIO_RE.test(llmsText)) {
        errors.push('[llms.txt] 事実誤認の代表プロフィール表記（元高校教員・元教員）が検出されました');
    }
}

// 主要ルートの存在確認
for (const requiredPath of ['/', '/for-juku', '/service/hp-production']) {
    if (!locs.some((l) => l.path === requiredPath)) {
        errors.push(`sitemap.xml に必須ルート ${requiredPath} が含まれていません`);
    }
}

if (errors.length > 0) {
    console.error(`FAIL: SSG検証で ${errors.length} 件のエラーが検出されました:`);
    for (const e of errors) console.error('  -', e);
    process.exit(1);
}

console.log(`PASS: 全 ${locs.length} ルートのSSG出力（H1・本文・内部リンク・固有title・canonical・JSON-LD）を検証しました。`);
