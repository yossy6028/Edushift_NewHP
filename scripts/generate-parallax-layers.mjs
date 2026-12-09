#!/usr/bin/env node
/**
 * EduShift 3-Layer Parallax Asset Generator (Gemini Nano Banana 3)
 *
 * Uses the official @google/genai SDK (`gemini-nano-banana-3`, v1beta) with native
 * 4-channel RGBA transparency (`background: "transparent"`) to regenerate all 3 scenes
 * (9 layers total: z-scene, z-mid, z-near) into `public/parallax/`.
 *
 * Usage:
 *   export GEMINI_API_KEY="your-key"
 *   node scripts/generate-parallax-layers.mjs
 *
 * Optional flags:
 *   --scene 1|2|3     Regenerate a single scene only
 *   --size 4K|2K      Output generation size (default: 4K)
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = path.join(ROOT, 'public', 'parallax');
const WORK_DIR = path.join(ROOT, '.parallax-work');
const MODEL = process.env.GEMINI_IMAGE_MODEL || 'gemini-nano-banana-3';

const STYLE_ANCHOR =
  'cinematic night photograph in a refined contemporary Japanese study and private tutoring studio, ' +
  'warm amber brass lamp light balancing deep indigo-navy shadows and subtle EduShift teal reflections (#2DB3A0), ' +
  'rich dark walnut wood and glass textures, natural 35mm depth, crisp realistic lighting';

export const SCENES = [
  {
    id: 's1',
    title: '教える時間を、取り戻す。',
    scenePrompt:
      `Full-frame edge-to-edge 16:9 ${STYLE_ANCHOR}. A wide architectural view looking into a serene evening ` +
      'classroom-study with tall dark floor-to-ceiling windows on the right background overlooking soft distant city bokeh ' +
      'and subtle teal-navy twilight, and a warm glowing brass floor lamp in the far right midground. Keep the upper-center ' +
      'and upper-left 55% of the frame generously tall, calm, dark charcoal-indigo plaster wall free of clutter so giant ' +
      'white typography reads cleanly, and keep the lower foreground floor and outer borders uncluttered.',
    midPrompt:
      'Matching the exact camera elevation angle, directional warm amber light from the right, and dark walnut palette ' +
      'of the reference image: an eye-level close-up dark walnut teacher desk resting along the bottom edge (strictly within ' +
      'the lower 38% height, bleeding off the bottom edge), with an open cream hardcover notebook, fountain pen, and dark-bound ' +
      'reference books on the right. Upper 62% completely empty and transparent. No white rim light, RGBA PNG.',
    nearPrompt:
      'Matching the exact lighting and color temperature of the reference image: close-up foreground dark walnut bookshelf ' +
      'pillar with dark green indoor plant leaves anchored strictly along the left 18% border and a dark wooden window reveal ' +
      'along the right 14% border, bleeding completely off outer edges and leaving the central 68% completely empty and transparent. ' +
      'No white rim light, RGBA PNG.',
  },
  {
    id: 's2',
    title: '選ばれる理由を、仕組みにする。',
    scenePrompt:
      `Full-frame edge-to-edge 16:9 ${STYLE_ANCHOR}. Left 52% features a tall, calm dark slate-indigo plaster wall ` +
      'free of bright lamps or clutter for crisp white headline and body copy. Right 48% shows a glass-walled modern study ' +
      'room with subtle vertical EduShift teal (#2DB3A0) indirect cove light along dark walnut bookshelves and a warm distant ' +
      'pendant light. Keep lower foreground and outer edges calm for separate midground and near-lens layers.',
    midPrompt:
      'Matching the exact camera elevation, subtle teal right glow, and warm desk light of the reference image: a close-up ' +
      'dark walnut studio desk corner anchored along the lower-right (bottom 38% height, right 56% width, bleeding off bottom ' +
      'and right edges) with a sleek space-black laptop angled gently, dark ceramic pen cup, and neat navy folders. Upper 60% ' +
      'and left 42% completely empty and transparent. No white rim light, RGBA PNG.',
    nearPrompt:
      'Matching the exact lighting of the reference image: a close-up dark black-aluminum and walnut vertical glass-partition ' +
      'pillar anchored along the extreme left 14% edge, plus a matte charcoal-and-brass architectural pendant shade in the ' +
      'upper-right corner (right 18%, top 26%), bleeding cleanly off outer borders. Central 74% completely empty and transparent. ' +
      'No white rim light, RGBA PNG.',
  },
  {
    id: 's3',
    title: '教えることに、もう一度集中する。',
    scenePrompt:
      'Full-frame edge-to-edge 16:9 cinematic blue-hour pre-dawn photograph inside a serene modern Japanese private study ' +
      'and classroom overlooking a wide panoramic window. Outside stretches a calm pre-dawn sky transitioning from deep ' +
      'midnight indigo at the top to luminous EduShift teal (#2DB3A0) and soft warm amber-gold near the low horizon. Right ' +
      'wall holds a clean dark-framed whiteboard. Upper and center-left 55% stays deep and calm for high-contrast white copy.',
    midPrompt:
      'Matching the exact blue-hour lighting and camera elevation of the reference image: an eye-level close-up dark walnut ' +
      'study table along the bottom 34% edge (bleeding off the bottom border), holding a matte charcoal ceramic mug and closed ' +
      'leather planner with brass pen on the left-third and a sleek matte tablet lying flat on the right-third. Upper 66% ' +
      'completely empty and transparent. No white rim light, RGBA PNG.',
    nearPrompt:
      'Matching the exact pre-dawn lighting of the reference image: symmetrical dark vertical walnut architectural doorway ' +
      'louvers anchored strictly along the left 15% and right 15% borders with subtle dark eucalyptus leaves at the bottom-right ' +
      'edge, bleeding off outer edges. Central 70% completely empty and transparent. No white rim light, RGBA PNG.',
  },
];

async function generateLayer(ai, { prompt, refPath, background, imageSize }) {
  const input = [];
  if (refPath) {
    const data = (await fs.readFile(refPath)).toString('base64');
    input.push({ type: 'image', mime_type: 'image/png', data });
  }
  input.push({ type: 'text', text: prompt });

  const interaction = await ai.interactions.create(
    {
      model: MODEL,
      input,
      generation_config: { thinking_level: 'medium' },
      response_format: {
        type: 'image',
        background,
        mime_type: 'image/png',
        aspect_ratio: '16:9',
        image_size: imageSize,
      },
    },
    { timeout_ms: 300_000, retries: { strategy: 'none' } }
  );

  if (interaction?.output_image?.data) {
    return Buffer.from(interaction.output_image.data, 'base64');
  }
  for (const step of interaction?.steps || []) {
    if (step?.type !== 'model_output') continue;
    for (const block of step.content || []) {
      if (block?.type === 'image' && block?.data) {
        return Buffer.from(block.data, 'base64');
      }
    }
  }
  throw new Error('No image returned from Nano Banana 3 interaction');
}

async function main() {
  if (!process.env.GEMINI_API_KEY && !process.env.GOOGLE_API_KEY) {
    console.error('Error: Set GEMINI_API_KEY (or GOOGLE_API_KEY) before running this script.');
    process.exit(1);
  }
  const { GoogleGenAI } = await import('@google/genai');
  const { default: sharp } = await import('sharp');

  const sceneFilterIdx = process.argv.indexOf('--scene');
  const sceneFilter = sceneFilterIdx > -1 ? `s${process.argv[sceneFilterIdx + 1]}` : null;
  const sizeIdx = process.argv.indexOf('--size');
  const imageSize = sizeIdx > -1 ? process.argv[sizeIdx + 1] : '4K';

  const ai = new GoogleGenAI({ apiVersion: 'v1beta' });
  await fs.mkdir(OUT_DIR, { recursive: true });
  await fs.mkdir(WORK_DIR, { recursive: true });

  for (const scene of SCENES) {
    if (sceneFilter && scene.id !== sceneFilter) continue;
    console.log(`\n=== Generating ${scene.id}: ${scene.title} (${MODEL}, ${imageSize}) ===`);

    const sceneRaw = path.join(WORK_DIR, `${scene.id}_scene_raw.png`);
    const sceneBuf = await generateLayer(ai, {
      prompt: scene.scenePrompt,
      background: 'opaque',
      imageSize,
    });
    await fs.writeFile(sceneRaw, sceneBuf);
    await sharp(sceneBuf)
      .resize(2560, 1440, { fit: 'cover' })
      .webp({ quality: 88, effort: 5 })
      .toFile(path.join(OUT_DIR, `${scene.id}-scene.webp`));
    console.log(`  ✓ ${scene.id}-scene.webp`);

    for (const [suffix, prompt] of [
      ['mid', scene.midPrompt],
      ['near', scene.nearPrompt],
    ]) {
      const buf = await generateLayer(ai, {
        prompt,
        refPath: sceneRaw,
        background: 'transparent',
        imageSize,
      });
      await sharp(buf)
        .resize(2560, 1440, { fit: 'fill' })
        .webp({ quality: 88, alphaQuality: 95, effort: 5 })
        .toFile(path.join(OUT_DIR, `${scene.id}-${suffix}.webp`));
      console.log(`  ✓ ${scene.id}-${suffix}.webp (native RGBA)`);
    }
  }
  console.log('\nDone! All layers saved to public/parallax/.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
