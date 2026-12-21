import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const ARTICLES_DIR = path.join(ROOT, 'content', 'articles');
const PUBLIC_DIR = path.join(ROOT, 'public');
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

function xmlEscape(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function loadPublishedArticles() {
  if (!fs.existsSync(ARTICLES_DIR)) return [];
  const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith('.md'));
  const items = [];
  for (const file of files) {
    const raw = fs.readFileSync(path.join(ARTICLES_DIR, file), 'utf8');
    const { meta } = parseFrontmatter(raw);
    const status = (meta.status || 'published').toLowerCase();
    const publishDate = meta.publishDate || TODAY;
    if (status !== 'published') continue;
    if (publishDate > TODAY) continue;
    const slug = meta.slug || file.replace(/\.md$/, '');
    items.push({
      slug,
      publishDate,
      title_ar: meta.title_ar || slug,
      title_en: meta.title_en || slug,
      excerpt_ar: meta.excerpt_ar || '',
      excerpt_en: meta.excerpt_en || '',
      category: meta.category || 'enterprise-ai',
    });
  }
  items.sort((a, b) => b.publishDate.localeCompare(a.publishDate));
  return items;
}

const staticRoutes = [
  { path: '/', priority: '1.0', freq: 'weekly' },
  { path: '/biography/', priority: '0.9', freq: 'monthly' },
  { path: '/vision/', priority: '0.9', freq: 'monthly' },
  { path: '/initiatives/', priority: '0.9', freq: 'weekly' },
  { path: '/media/', priority: '0.8', freq: 'monthly' },
  { path: '/articles/', priority: '0.9', freq: 'weekly' },
  { path: '/press/', priority: '0.8', freq: 'monthly' },
];

const articles = loadPublishedArticles();

// 1. Generate sitemap.xml (canonical trailing-slash URLs to avoid 301 hops)
const urlEntries = [
  ...staticRoutes.map(
    (r) => `  <url>
    <loc>${SITE_URL}${r.path}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${r.freq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`,
  ),
  ...articles.map(
    (a) => `  <url>
    <loc>${SITE_URL}/articles/${xmlEscape(a.slug)}/</loc>
    <lastmod>${a.publishDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`,
  ),
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries.join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf8');

// 2. Generate rss.xml
const rssItems = articles
  .map(
    (a) => `    <item>
      <title>${xmlEscape(a.title_ar)}</title>
      <link>${SITE_URL}/articles/${xmlEscape(a.slug)}/</link>
      <guid isPermaLink="true">${SITE_URL}/articles/${xmlEscape(a.slug)}/</guid>
      <pubDate>${new Date(`${a.publishDate}T08:00:00Z`).toUTCString()}</pubDate>
      <description>${xmlEscape(a.excerpt_ar)}</description>
      <category>${xmlEscape(a.category)}</category>
    </item>`,
  )
  .join('\n');

const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>المهندس محمد شعبان إبراهيم العتماني | مقالات وأفكار</title>
    <link>${SITE_URL}/articles/</link>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
    <description>مقالات عملية في الذكاء الاصطناعي للمؤسسات، وهندسة الحلول، والتحول الرقمي، وتأهيل الشباب.</description>
    <language>ar</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${rssItems}
  </channel>
</rss>
`;
fs.writeFileSync(path.join(PUBLIC_DIR, 'rss.xml'), rssXml, 'utf8');

// 3. Generate llms.txt
const llmsTxt = `# Eng. Mohamed Shaban Ibrahim El-Atmani (moshaban.me)

> Official website of Eng. Mohamed Shaban Ibrahim El-Atmani: Mechatronics & Applied AI Engineer, Founder of Nisronix Systems (https://nisronix.com), Founder of Techno Egypt, Committee Member at Giza Syndicate of Engineers.

## Key Links
- Official Site: ${SITE_URL}/
- Biography & FAQ: ${SITE_URL}/biography/
- Vision & Core Files: ${SITE_URL}/vision/
- Initiatives & Engineering: ${SITE_URL}/initiatives/
- Media & Official Honors: ${SITE_URL}/media/
- Articles & Essays (${articles.length} published): ${SITE_URL}/articles/
- Press Kit & Contact: ${SITE_URL}/press/
- RSS Feed: ${SITE_URL}/rss.xml
- Sitemap: ${SITE_URL}/sitemap.xml
- Nisronix Systems: https://nisronix.com
- GitHub: https://github.com/m0shaban
- LinkedIn: https://www.linkedin.com/in/msalatmani

## Published Articles
${articles.map((a) => `- [${a.title_en}](${SITE_URL}/articles/${a.slug}/) (${a.publishDate}) — ${a.excerpt_en}`).join('\n')}
`;
fs.writeFileSync(path.join(PUBLIC_DIR, 'llms.txt'), llmsTxt, 'utf8');

console.log(`FEEDS_GENERATED: published_articles=${articles.length}, sitemap=public/sitemap.xml, rss=public/rss.xml`);
