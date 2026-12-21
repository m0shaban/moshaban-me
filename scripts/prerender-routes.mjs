import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST_DIR = path.join(ROOT, 'dist');
const ARTICLES_DIR = path.join(ROOT, 'content', 'articles');
const SITE_URL = (process.env.SITE_URL || 'https://moshaban.me').replace(/\/$/, '');
const TODAY = new Date().toISOString().slice(0, 10);

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { meta: {}, body: raw };
  const meta = {};
  for (const line of match[1].split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const idx = trimmed.indexOf(':');
    if (idx === -1) continue;
    const key = trimmed.slice(0, idx).trim();
    let val = trimmed.slice(idx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    meta[key] = val;
  }
  return { meta, body: match[2] };
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function customizeHtml(template, { title, description, url, type = 'website', image }) {
  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="description" content="${escapeHtml(description)}" />`,
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/>/,
    `<link rel="canonical" href="${escapeHtml(url)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:type" content="${escapeHtml(type)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:url" content="${escapeHtml(url)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
  );
  if (image) {
    html = html.replace(
      /<meta\s+property="og:image"\s+content="[\s\S]*?"\s*\/>/,
      `<meta property="og:image" content="${escapeHtml(image)}" />`,
    );
  }
  return html;
}

function writeRoute(routePath, html) {
  const clean = routePath.replace(/^\/+/, '').replace(/\/+$/, '');
  const targetDir = path.join(DIST_DIR, clean);
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
}

const template = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8');

// Write 404.html fallback for SPA routes
fs.writeFileSync(path.join(DIST_DIR, '404.html'), template, 'utf8');

const staticPages = [
  {
    route: 'biography',
    title: 'السيرة والمسيرة | المهندس محمد شعبان إبراهيم العتماني',
    description: 'السيرة المهنية والعمل العام والخبرات التنفيذية والتكريمات للمهندس محمد شعبان إبراهيم العتماني.',
  },
  {
    route: 'vision',
    title: 'الرؤية والملفات | المهندس محمد شعبان إبراهيم العتماني',
    description: 'محاور العمل في التحول الرقمي للمؤسسات، والذكاء الاصطناعي التطبيقي، وتأهيل الشباب لسوق التكنولوجيا.',
  },
  {
    route: 'initiatives',
    title: 'المبادرات والعمل الهندسي | المهندس محمد شعبان إبراهيم العتماني',
    description: 'مبادرة تكنو إيجيبت، شركة نسرونكس للأنظمة الذكية، وأعمال اللجنة الإلكترونية بنقابة المهندسين بالجيزة.',
  },
  {
    route: 'media',
    title: 'المركز الإعلامي والتكريمات | المهندس محمد شعبان إبراهيم العتماني',
    description: 'اللقاءات التلفزيونية والإذاعية، ومعرض الصور الموثقة، وشهادات ودروع التكريم الرسمية.',
  },
  {
    route: 'articles',
    title: 'مقالات وأفكار | المهندس محمد شعبان إبراهيم العتماني',
    description: 'مقالات عملية ثنائية اللغة في الذكاء الاصطناعي للمؤسسات، وهندسة الحلول، والتحول الرقمي، وتأهيل الكوادر.',
  },
  {
    route: 'press',
    title: 'التواصل والملف الصحفي | المهندس محمد شعبان إبراهيم العتماني',
    description: 'قنوات التواصل الرسمية، والنبذة التعريفية الجاهزة للنشر الصحفي ودعوات المؤتمرات والندوات.',
  },
];

for (const page of staticPages) {
  const html = customizeHtml(template, {
    title: page.title,
    description: page.description,
    url: `${SITE_URL}/${page.route}`,
  });
  writeRoute(page.route, html);
}

let articleCount = 0;
if (fs.existsSync(ARTICLES_DIR)) {
  const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith('.md'));
  for (const file of files) {
    const raw = fs.readFileSync(path.join(ARTICLES_DIR, file), 'utf8');
    const { meta } = parseFrontmatter(raw);
    const status = (meta.status || 'published').toLowerCase();
    const publishDate = meta.publishDate || TODAY;
    if (status !== 'published' || publishDate > TODAY) continue;
    const slug = meta.slug || file.replace(/\.md$/, '');
    const title = `${meta.title_ar || slug} | المهندس محمد شعبان إبراهيم العتماني`;
    const description = meta.excerpt_ar || meta.excerpt_en || '';
    const cover = meta.cover
      ? meta.cover.startsWith('http')
        ? meta.cover
        : `${SITE_URL}${meta.cover.startsWith('/') ? '' : '/'}${meta.cover}`
      : `${SITE_URL}/assets/gallery/ms_01.jpg`;

    const html = customizeHtml(template, {
      title,
      description,
      url: `${SITE_URL}/articles/${slug}`,
      type: 'article',
      image: cover,
    });
    writeRoute(`articles/${slug}`, html);
    articleCount += 1;
  }
}

console.log(`PRERENDER_DONE: static_routes=${staticPages.length}, articles=${articleCount}`);
