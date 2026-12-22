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

const DEFAULT_CATEGORY_COVER = {
  'enterprise-ai': '/assets/articles/cover-sovereign-ai.jpg',
  fde: '/assets/articles/cover-fde-engineering.jpg',
  policy: '/assets/articles/cover-tech-policy.jpg',
  youth: '/assets/articles/cover-youth-education.jpg',
  engineering: '/assets/articles/cover-opensource-docs.jpg',
  perspectives: '/assets/articles/cover-arab-cps-integration.svg',
};

const DIAGRAM_LABELS = {
  'sovereign-offline-stack': 'معمارية الذكاء الاصطناعي المؤسسي الأوفلاين (Zero Cloud Egress)',
  'fde-vs-traditional': 'مقارنة نموذج مهندس الحلول الميداني (FDE) بالتطوير التقليدي',
  'arabic-voice-whatsapp-flow': 'خط تشغيل وكيل الصوت وواتساب بالعربية مع التحقق من الـ CRM',
  'no-api-erp-bridge': 'جسر أتمتة الأنظمة القديمة (Legacy ERP) بدون API',
  'arabic-pdf-pipeline': 'معالجة ملفات PDF العربية وفك تشفير رموز /afii قبل البحث الهجين',
  'university-to-industry-bridge': 'جسر الانتقال العملي من الجامعة لسوق التكنولوجيا الحديث',
  'mcp-rbac-guard': 'بروتوكول MCP مع بوابة الصلاحيات (RBAC) ومنع حقن الأوامر',
  'local-vs-cloud-tco': 'مقارنة التكلفة التراكمية بين السحابة والتشغيل المحلي (36 شهراً)',
};

function markdownToHtml(md) {
  const lines = String(md || '').split(/\r?\n/);
  const out = [];
  let inList = false;
  let tableBuf = [];

  const flushTable = () => {
    if (tableBuf.length >= 2) {
      const splitRow = (l) => l.replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim());
      const headers = splitRow(tableBuf[0]);
      const isSep = /^\|?(\s*:?-{2,}:?\s*\|)+\s*:?-{2,}:?\s*\|?$/.test(tableBuf[1]);
      const rows = tableBuf.slice(isSep ? 2 : 1).map(splitRow);
      out.push(
        `<table><thead><tr>${headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead><tbody>${rows
          .map((r) => `<tr>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`)
          .join('')}</tbody></table>`,
      );
    }
    tableBuf = [];
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      if (inList) {
        out.push('</ul>');
        inList = false;
      }
      flushTable();
      continue;
    }
    const diagMatch = line.match(/^\[diagram:([a-z0-9-]+)\]$/i);
    if (diagMatch) {
      if (inList) {
        out.push('</ul>');
        inList = false;
      }
      flushTable();
      const cap = DIAGRAM_LABELS[diagMatch[1].toLowerCase()] || diagMatch[1];
      out.push(`<figure><figcaption>${escapeHtml(cap)}</figcaption></figure>`);
      continue;
    }
    if (line.startsWith('|') && line.endsWith('|')) {
      if (inList) {
        out.push('</ul>');
        inList = false;
      }
      tableBuf.push(line);
      continue;
    }
    flushTable();
    if (line.startsWith('### ')) {
      if (inList) {
        out.push('</ul>');
        inList = false;
      }
      out.push(`<h3>${escapeHtml(line.slice(4).trim())}</h3>`);
    } else if (line.startsWith('## ')) {
      if (inList) {
        out.push('</ul>');
        inList = false;
      }
      out.push(`<h2>${escapeHtml(line.slice(3).trim())}</h2>`);
    } else if (line.startsWith('> ')) {
      if (inList) {
        out.push('</ul>');
        inList = false;
      }
      out.push(`<blockquote>${escapeHtml(line.slice(2).trim())}</blockquote>`);
    } else if (line.startsWith('- ') || line.startsWith('* ')) {
      if (!inList) {
        out.push('<ul>');
        inList = true;
      }
      out.push(`<li>${escapeHtml(line.slice(2).trim())}</li>`);
    } else {
      if (inList) {
        out.push('</ul>');
        inList = false;
      }
      out.push(`<p>${escapeHtml(line)}</p>`);
    }
  }
  if (inList) out.push('</ul>');
  flushTable();
  return out.join('\n');
}

const PERSON_SCHEMA = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: 'المهندس محمد شعبان إبراهيم العتماني',
  alternateName: [
    'Eng. Mohamed Shaban Ibrahim El-Atmani',
    'Mohamed Shaban El-Atmani',
    'محمد شعبان العتماني',
  ],
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/assets/gallery/ms_01.jpg`,
  jobTitle: 'Mechatronics & Applied AI Engineer, Founder of Nisronix Systems',
  description:
    'مهندس ميكاترونكس وحلول ذكاء اصطناعي تطبيقي، مؤسس شركة نسرونكس للبرمجيات والأنظمة الذكية، ومؤسس مبادرة تكنو إيجيبت، وعضو لجنة بنقابة المهندسين بالجيزة.',
  email: 'mailto:m.shaban@nisronix.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: '6th of October City',
    addressRegion: 'Giza',
    addressCountry: 'EG',
  },
  nationality: 'Egyptian',
  alumniOf: {
    '@type': 'EducationalOrganization',
    name: 'B.Sc. in Mechatronics Engineering',
  },
  worksFor: {
    '@id': `${SITE_URL}/#nisronix`,
  },
  founder: [
    { '@id': `${SITE_URL}/#nisronix` },
    { '@id': `${SITE_URL}/#techno-egypt` },
  ],
  memberOf: {
    '@type': 'Organization',
    name: 'Giza Syndicate of Engineers',
  },
  knowsAbout: [
    'Enterprise AI',
    'Forward Deployed Engineering',
    'Mechatronics Engineering',
    'Offline-First AI Infrastructure',
    'Arabic Natural Language Processing',
    'Digital Transformation',
    'ERP Automation',
    'Data Sovereignty',
  ],
  sameAs: [
    'https://nisronix.com',
    'https://github.com/m0shaban',
    'https://github.com/nisronix',
    'https://www.linkedin.com/in/msalatmani',
    'https://youtube.com/@msalatmani',
    'https://pypi.org/user/msalatmani/',
    'https://www.npmjs.com/~moshaban',
    'https://x.com/mshabanai',
    'https://www.facebook.com/MSAlAtmaniOfficial',
    'https://facebook.com/msalatmani',
    'https://www.facebook.com/technoegypt0/',
  ],
};

const WEBSITE_SCHEMA = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: 'المهندس محمد شعبان إبراهيم العتماني | moshaban.me',
  alternateName: 'Eng. Mohamed Shaban Ibrahim El-Atmani Official Site',
  inLanguage: ['ar', 'en'],
  publisher: { '@id': `${SITE_URL}/#person` },
};

const NISRONIX_SCHEMA = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#nisronix`,
  name: 'Nisronix Systems',
  alternateName: 'نسرونكس للبرمجيات وحلول الذكاء الاصطناعي',
  url: 'https://nisronix.com',
  logo: `${SITE_URL}/assets/brand/nisronix-eagle-dark.svg`,
  founder: { '@id': `${SITE_URL}/#person` },
  areaServed: ['EG', 'SA', 'AE', 'MENA'],
  sameAs: ['https://github.com/nisronix'],
};

const TECHNO_EGYPT_SCHEMA = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#techno-egypt`,
  name: 'Techno Egypt Initiative',
  alternateName: 'مبادرة تكنو إيجيبت',
  url: 'https://www.facebook.com/technoegypt0/',
  founder: { '@id': `${SITE_URL}/#person` },
  areaServed: 'EG',
};

const FAQ_DATA = [
  {
    q: 'من هو المهندس محمد شعبان إبراهيم العتماني؟',
    a: 'مهندس ميكاترونكس وحلول ذكاء اصطناعي تطبيقي من مصر، مؤسس شركة «نسرونكس» (Nisronix) للبرمجيات المخصصة والأنظمة الذكية، ومؤسس مبادرة «تكنو إيجيبت» لتأهيل الشباب، وعضو لجنة بنقابة المهندسين بالجيزة، وله مساهمات مفتوحة المصدر وحضور إعلامي ومؤسسي في ملفات التحول الرقمي.',
  },
  {
    q: 'ما هي مجالات عمل شركة نسرونكس (Nisronix Systems)؟',
    a: 'تقدم شركة نسرونكس هندسة برمجيات مخصصة وحلول ذكاء اصطناعي للمؤسسات في مصر والخليج، وتشمل وكلاء الصوت وواتساب باللغة العربية، وأتمتة أنظمة الـ ERP والعمليات بدون API، والمنصات المؤسسية المعزولة أوفلاين بالكامل، وأدوات التحليل الرقمي الآمن.',
  },
  {
    q: 'ما هي مبادرة تكنو إيجيبت (Techno Egypt)؟',
    a: 'مبادرة شبابية أسسها المهندس محمد شعبان العتماني لربط طلاب الجامعات والخريجين بمتطلبات سوق التكنولوجيا الحديث في البرمجة والذكاء الاصطناعي والأمن السيبراني وريادة الأعمال، عبر ورش وفعاليات تطبيقية بالشراكة مع IEEE وخبراء من أكثر من 20 جامعة مصرية.',
  },
  {
    q: 'كيف يمكن التواصل للدعوات الإعلامية أو المؤتمرات أو مشاريع الشركات؟',
    a: 'يمكن التواصل مباشرة عبر صفحة المكتب الإعلامي على moshaban.me/press، أو عبر البريد الرسمي m.shaban@nisronix.com لطلبات اللقاءات التلفزيونية والندوات، أو زيارة nisronix.com للاستشارات ومشاريع البرمجيات والذكاء الاصطناعي للشركات.',
  },
];

const FAQ_SCHEMA = {
  '@type': 'FAQPage',
  mainEntity: FAQ_DATA.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.a,
    },
  })),
};

function makeBreadcrumb(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: it.name,
      item: it.url,
    })),
  };
}

function makeNavShell(mainHtml) {
  return `<div class="shell">
  <header class="header"><div class="header__inner">
    <a href="/" class="identity-mark"><span class="identity-mark__signature">محمد شعبان العتماني</span></a>
    <nav class="nav" aria-label="Main navigation">
      <a href="/">الرئيسية</a>
      <a href="/biography/">السيرة والمسيرة</a>
      <a href="/vision/">الرؤية والملفات</a>
      <a href="/initiatives/">المبادرات والأعمال</a>
      <a href="/media/">المركز الإعلامي</a>
      <a href="/articles/">المقالات</a>
      <a href="/press/">المكتب الإعلامي</a>
    </nav>
  </div></header>
  <main class="main">${mainHtml}</main>
  <footer class="footer"><div class="footer__inner">
    <span>الموقع الرسمي للمهندس محمد شعبان إبراهيم العتماني · moshaban.me</span>
    <div class="footer__links">
      <a href="https://nisronix.com">nisronix.com</a>
      <a href="https://www.linkedin.com/in/msalatmani">LinkedIn</a>
      <a href="https://github.com/m0shaban">GitHub</a>
      <a href="/rss.xml">RSS</a>
      <a href="/llms.txt">llms.txt</a>
    </div>
  </div></footer>
</div>`;
}

function customizeHtml(template, { title, description, url, type = 'website', image, publishedTime, graph, bodyHtml }) {
  let html = template;
  const safeTitle = escapeHtml(title);
  const safeDesc = escapeHtml(description);
  const safeUrl = escapeHtml(url);
  const safeImg = escapeHtml(image || `${SITE_URL}/assets/gallery/ms_01.jpg`);

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="description" content="${safeDesc}" />`,
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[\s\S]*?"\s*\/>/,
    `<link rel="canonical" href="${safeUrl}" />`,
  );
  html = html.replace(
    /<link\s+rel="alternate"\s+hreflang="ar"\s+href="[\s\S]*?"\s*\/>/,
    `<link rel="alternate" hreflang="ar" href="${safeUrl}" />`,
  );
  html = html.replace(
    /<link\s+rel="alternate"\s+hreflang="en"\s+href="[\s\S]*?"\s*\/>/,
    `<link rel="alternate" hreflang="en" href="${safeUrl}" />`,
  );
  html = html.replace(
    /<link\s+rel="alternate"\s+hreflang="x-default"\s+href="[\s\S]*?"\s*\/>/,
    `<link rel="alternate" hreflang="x-default" href="${safeUrl}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:type"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:type" content="${escapeHtml(type)}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:url" content="${safeUrl}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:title" content="${safeTitle}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:description" content="${safeDesc}" />`,
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[\s\S]*?"\s*\/>/,
    `<meta property="og:image" content="${safeImg}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:title" content="${safeTitle}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:description" content="${safeDesc}" />`,
  );
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[\s\S]*?"\s*\/>/,
    `<meta name="twitter:image" content="${safeImg}" />`,
  );

  const extraMeta = publishedTime
    ? `<meta property="article:published_time" content="${escapeHtml(publishedTime)}T08:00:00Z" />\n    `
    : '';
  const jsonLdScript = `${extraMeta}<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph,
  }).replace(/<\//g, '<\\/')}</script>`;

  html = html.replace('<!-- JSONLD_SLOT -->', jsonLdScript);
  html = html.replace('<div id="root"></div>', `<div id="root">${makeNavShell(bodyHtml)}</div>`);
  return html;
}

function writeRoute(routePath, html) {
  const clean = routePath.replace(/^\/+/, '').replace(/\/+$/, '');
  if (!clean) {
    fs.writeFileSync(path.join(DIST_DIR, 'index.html'), html, 'utf8');
    return;
  }
  const targetDir = path.join(DIST_DIR, clean);
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf8');
}

const template = fs.readFileSync(path.join(DIST_DIR, 'index.html'), 'utf8');

// Load published articles first so Homepage and /articles/ can embed links
const publishedArticles = [];
if (fs.existsSync(ARTICLES_DIR)) {
  const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith('.md'));
  for (const file of files) {
    const raw = fs.readFileSync(path.join(ARTICLES_DIR, file), 'utf8');
    const { meta, body } = parseFrontmatter(raw);
    const status = (meta.status || 'published').toLowerCase();
    const publishDate = meta.publishDate || TODAY;
    if (status !== 'published' || publishDate > TODAY) continue;
    const slug = meta.slug || file.replace(/\.md$/, '');
    const parts = body.split(/\r?\n---EN---\r?\n/);
    const bodyAr = (parts[0] || '').trim();
    const bodyEn = (parts[1] || parts[0] || '').trim();
    publishedArticles.push({
      slug,
      publishDate,
      title_ar: meta.title_ar || slug,
      title_en: meta.title_en || slug,
      excerpt_ar: meta.excerpt_ar || '',
      excerpt_en: meta.excerpt_en || '',
      category: meta.category || 'enterprise-ai',
      cover: meta.cover || '',
      relatedUrl: meta.relatedUrl || '',
      relatedLabel: meta.relatedLabel || '',
      bodyAr,
      bodyEn,
    });
  }
}
publishedArticles.sort((a, b) => b.publishDate.localeCompare(a.publishDate));

// Write SPA fallback 404.html (uses clean template without broken slot)
fs.writeFileSync(
  path.join(DIST_DIR, '404.html'),
  template.replace('<!-- JSONLD_SLOT -->', ''),
  'utf8',
);

// 1. Prerender Homepage (dist/index.html)
const homeBodyHtml = `
<section class="hero">
  <h1>محمد شعبان العتماني</h1>
  <p>مهندس ميكاترونكس وذكاء اصطناعي · مؤسس «نسرونكس»</p>
  <p>بنسعى نبني تكنولوجيا حقيقية بإتقان تنفع الناس ومؤسساتنا، ونشارك اللي بنعرفه مع الشباب بصدق. بين تأسيس «نسرونكس» للبرمجيات والذكاء الاصطناعي والعمل العام والمبادرات الشبابية، لسه في أول الطريق وبنتعلّم كل يوم، والنية واضحة: عمل متقن، وأثر نافع، والتوفيق دايماً من عند ربنا.</p>
  <blockquote>«الفرق بين الدول النامية والدول المتقدمة اليوم لم يعد الصناعة وحدها، بل مدى امتلاكها للتكنولوجيا والذكاء الاصطناعي ومن يبدأ أولاً. وعندنا عقول شابة قادرة تضع مصر في مصاف الدول المتقدمة برؤية واضحة وانضباط حقيقي.»</blockquote>
  <img src="/assets/gallery/ms_01.jpg" alt="المهندس محمد شعبان إبراهيم العتماني" />
</section>
<section>
  <h2>ثلاثة مسارات بتكمّل بعضها</h2>
  <h3>العمل العام وخدمة المجتمع</h3>
  <p>حضور فعلي في الملفات اللي بتهم البلد والشباب، من نقابة المهندسين وندوات الوزارات والاتحادات الشبابية، لتبني ملف التحول الرقمي والأمن القومي التكنولوجي بلغة عملية قريبة من الناس.</p>
  <h3>بناء الشركات والأنظمة</h3>
  <p>تأسيس شركة «نسرونكس» للبرمجيات المخصصة وحلول الذكاء الاصطناعي وأتمتة الأعمال في مصر والخليج، إلى جانب خبرة ميدانية في التحول الرقمي للمؤسسات والشركات الصناعية.</p>
  <h3>الهندسة والمصدر المفتوح</h3>
  <p>مشاريع وأدوات مفتوحة المصدر منشورة عالمياً على GitHub و PyPI و npm، ومساهمات هندسية لتحسين دعم اللغة العربية وأمان البيانات في أنظمة الذكاء الاصطناعي.</p>
</section>
<section>
  <h2>أحدث المقالات والكتابات</h2>
  <ul>
    ${publishedArticles
      .map(
        (a) =>
          `<li><a href="/articles/${escapeHtml(a.slug)}/">${escapeHtml(a.title_ar)}</a> — ${escapeHtml(a.excerpt_ar)}</li>`,
      )
      .join('\n    ')}
  </ul>
</section>`;

const homeHtml = customizeHtml(template, {
  title: 'المهندس محمد شعبان إبراهيم العتماني | الموقع الرسمي',
  description:
    'الموقع الرسمي للمهندس محمد شعبان إبراهيم العتماني: مهندس ميكاترونكس وذكاء اصطناعي، مؤسس نسرونكس وتكنو إيجيبت، وعضو لجنة بنقابة المهندسين بالجيزة.',
  url: `${SITE_URL}/`,
  graph: [
    PERSON_SCHEMA,
    WEBSITE_SCHEMA,
    NISRONIX_SCHEMA,
    TECHNO_EGYPT_SCHEMA,
    {
      '@type': 'ProfilePage',
      '@id': `${SITE_URL}/#profilepage`,
      url: `${SITE_URL}/`,
      name: 'المهندس محمد شعبان إبراهيم العتماني | الموقع الرسمي',
      mainEntity: { '@id': `${SITE_URL}/#person` },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', '.hero__summary', '.hero__quote'],
      },
    },
    FAQ_SCHEMA,
  ],
  bodyHtml: homeBodyHtml,
});
writeRoute('', homeHtml);

// 2. Prerender the 6 static inner pages
const staticPages = [
  {
    route: 'biography',
    title: 'السيرة والمسيرة | م. محمد شعبان العتماني',
    description:
      'السيرة المهنية والعمل العام والخبرات التنفيذية والشهادات والإجابات المباشرة حول المهندس محمد شعبان إبراهيم العتماني.',
    breadcrumbName: 'السيرة والمسيرة',
    extraGraph: [
      {
        '@type': 'ProfilePage',
        url: `${SITE_URL}/biography/`,
        mainEntity: { '@id': `${SITE_URL}/#person` },
      },
      FAQ_SCHEMA,
    ],
    bodyHtml: `
<h1>السيرة والمسيرة — المهندس محمد شعبان إبراهيم العتماني</h1>
<p>مهندس ميكاترونكس وحلول ذكاء اصطناعي، أعمل على بناء أنظمة تشغيلية آمنة للمؤسسات والمشاركة في ملفات التحول الرقمي وتأهيل الشباب.</p>
<h2>ملخص سريع</h2>
<ul>
  <li>التعليم: بكالوريوس هندسة الميكاترونكس</li>
  <li>التخصص: هندسة البرمجيات والذكاء الاصطناعي والتحول الرقمي</li>
  <li>العمل العام والنقابي: عضو لجنة بنقابة المهندسين بالجيزة · رئيس اتحاد طلاب سابق</li>
  <li>برامج وتأهيل: أكاديمية هواوي للمواهب و NTI · الأمم المتحدة (IOM) · الأكاديمية الوطنية للتدريب · وزارة التخطيط</li>
</ul>
<h2>الخبرات والمسيرة المهنية</h2>
<ul>
  <li>المؤسس ومدير هندسة الحلول — نسرونكس (Nisronix Systems): بناء برمجيات مخصصة وحلول ذكاء اصطناعي وأتمتة أعمال ومنصات مؤسسية تعمل أوفلاين للشركات في مصر والخليج.</li>
  <li>مهندس حلول ذكاء اصطناعي — مجموعة ALIA للاستشارات الاستراتيجية: تصميم أنظمة ذكاء اصطناعي وتشغيل مؤسسي مؤمّنة ومخصصة.</li>
  <li>باحث بالمكتب الفني (مكتب نائب الوزير) — وزارة الاتصالات وتكنولوجيا المعلومات: إعداد دراسات تقنية وتقييم حلول التكنولوجيا الحكومية وأطر الذكاء الاصطناعي.</li>
  <li>مهندس التحول الرقمي وأنظمة الذكاء الاصطناعي — مجموعة عمال مصر (OMC) ومنصة Merkato الصناعية (الفائزة بجائزة إكسون موبيل GESR).</li>
  <li>مهندس أنظمة وتقنية معلومات — القوات الجوية المصرية (هندسة المطارات): تطوير نظام إدارة مخازن ونقاط صرف داخلي يعمل أوفلاين مع شهادة تقدير رسمية.</li>
</ul>
<h2>أسئلة شائعة وإجابات مباشرة</h2>
${FAQ_DATA.map((f) => `<h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p>`).join('\n')}`,
  },
  {
    route: 'vision',
    title: 'الرؤية والملفات | م. محمد شعبان العتماني',
    description:
      'أربعة محاور عملية في الأمن التكنولوجي وسيادة البيانات، والتحول الرقمي للمؤسسات، وتأهيل الشباب، وتوطين التكنولوجيا العربية.',
    breadcrumbName: 'الرؤية والملفات',
    extraGraph: [],
    bodyHtml: `
<h1>الرؤية والملفات — المهندس محمد شعبان إبراهيم العتماني</h1>
<p>أربعة محاور عملية تجمع بين الفهم الهندسي والواقع المؤسسي في مصر والعالم العربي.</p>
<h2>01. الأمن التكنولوجي وسيادة البيانات</h2>
<p>بيانات المؤسسات والشركات والجهات الوطنية هي أخطر أصل تملكه اليوم، والبديل العملي هو بناء أنظمة محلية وآمنة تعمل تحت إدارتك الكاملة.</p>
<h2>02. التحول الرقمي العملي للمؤسسات</h2>
<p>التحول الرقمي الناجح يُقاس بمدى قدرته على تقليل الاختناقات اليومية ورفع كفاءة العمل والتكامل السلس مع واقع المؤسسة.</p>
<h2>03. تأهيل الشباب وربط التعليم بسوق العمل</h2>
<p>تأسيس مبادرة تكنو إيجيبت وتنظيم ورش ومسابقات تقنية بالتعاون مع IEEE وجامعة النيل والعمل عبر نقابة المهندسين لدعم المهندسين الشباب.</p>
<h2>04. توطين التكنولوجيا والتعاون العربي</h2>
<p>الانتقال من استهلاك البرمجيات المستوردة إلى تطوير أدواتنا وحلولنا العربية لخدمة السوق المصري والخليجي والعربي.</p>`,
  },
  {
    route: 'initiatives',
    title: 'المبادرات والأعمال الهندسية | م. محمد شعبان العتماني',
    description:
      'شركة نسرونكس للبرمجيات والذكاء الاصطناعي، ومبادرة تكنو إيجيبت، وأبرز الأنظمة التشغيلية والأدوات المفتوحة المصدر.',
    breadcrumbName: 'المبادرات والأعمال',
    extraGraph: [NISRONIX_SCHEMA, TECHNO_EGYPT_SCHEMA],
    bodyHtml: `
<h1>المبادرات والأعمال الهندسية</h1>
<h2>نسرونكس (Nisronix Systems)</h2>
<p>شركة هندسة برمجيات وحلول ذكاء اصطناعي تخدم الشركات والمؤسسات في مصر والخليج: تطوير البرمجيات المخصصة، ووكلاء الصوت وواتساب بالذكاء الاصطناعي بالعربية، وأتمتة أنظمة الـ ERP والعمليات، والمنصات المؤسسية المعزولة أوفلاين بالكامل، وأدوات التحقيق والتحليل الرقمي.</p>
<h2>مبادرة تكنو إيجيبت (Techno Egypt)</h2>
<p>مبادرة شبابية أسسها المهندس محمد شعبان العتماني لتأهيل وتمكين الشباب في التكنولوجيا والهندسة والأمن السيبراني وريادة الأعمال بالشراكة مع IEEE Computer Society R8 و IEEE Egypt بمشاركة أكثر من 45 خبيراً وطلاب من أكثر من 20 جامعة مصرية.</p>
<h2>المصدر المفتوح والمساهمات العالمية</h2>
<p>حزم وأدوات مفتوحة المصدر منشورة على GitHub و PyPI و npm تشمل ai-io-guard و arabic-pdf-rag و arabic-docx-healer و mena-domain-primitives ومساهمات في مكتبة pypdf العالمية.</p>`,
  },
  {
    route: 'media',
    title: 'المركز الإعلامي والتكريمات | م. محمد شعبان العتماني',
    description:
      'اللقاءات التلفزيونية والإذاعية على القنوات المصرية، والفعاليات الوزارية والميدانية، والشهادات والدروع الرسمية.',
    breadcrumbName: 'المركز الإعلامي',
    extraGraph: [],
    bodyHtml: `
<h1>المركز الإعلامي والتكريمات</h1>
<p>أرشيف مختار من اللقاءات التلفزيونية والإذاعية (برنامج نهارك سعيد على نايل لايف، مصر المستقبل على الفضائية المصرية، عالم موازي على النيل الثقافية، إذاعة راديو مصر)، والمشاركات الوزارية والميدانية، والشهادات والدروع الرسمية.</p>
<h2>أبرز الظهور الإعلامي والميداني</h2>
<ul>
  <li>لقاء برنامج نهارك سعيد على قناة نايل لايف حول مبادرة تكنو إيجيبت وتأهيل الشباب</li>
  <li>لقاء برنامج مصر المستقبل على الفضائية المصرية حول الأمن القومي التكنولوجي والذكاء الاصطناعي</li>
  <li>ورش عمل في وزارة الاتصالات وتكنولوجيا المعلومات ومصلحة الضرائب المصرية</li>
  <li>جائزة إكسون موبيل GESR وشهادة تقدير القوات الجوية المصرية ودروع تكريم إقليمية</li>
</ul>`,
  },
  {
    route: 'articles',
    title: 'المقالات والكتابات | م. محمد شعبان العتماني',
    description:
      'مقالات عملية ثنائية اللغة في الذكاء الاصطناعي للمؤسسات، وهندسة الحلول الميدانية (FDE)، والتحول الرقمي، وتأهيل الشباب.',
    breadcrumbName: 'المقالات',
    extraGraph: [
      {
        '@type': 'Blog',
        '@id': `${SITE_URL}/articles/#blog`,
        url: `${SITE_URL}/articles/`,
        name: 'مقالات المهندس محمد شعبان إبراهيم العتماني',
        author: { '@id': `${SITE_URL}/#person` },
        inLanguage: ['ar', 'en'],
      },
    ],
    bodyHtml: `
<h1>المقالات والكتابات</h1>
<p>مقالات عملية ثنائية اللغة حول التكنولوجيا، والذكاء الاصطناعي في المؤسسات، وهندسة الحلول الميدانية، وتأهيل الشباب لسوق العمل الحديث.</p>
<ul>
  ${publishedArticles
    .map(
      (a) =>
        `<li><h2><a href="/articles/${escapeHtml(a.slug)}/">${escapeHtml(a.title_ar)}</a></h2><p>${escapeHtml(a.excerpt_ar)}</p></li>`,
    )
    .join('\n  ')}
</ul>`,
  },
  {
    route: 'press',
    title: 'المكتب الإعلامي والتواصل | م. محمد شعبان العتماني',
    description:
      'النبذة الرسمية الجاهزة للنشر الصحفي، والصورة الرسمية والبورتريه الخطي، وقنوات التواصل للدعوات والمؤتمرات والمشاريع.',
    breadcrumbName: 'المكتب الإعلامي',
    extraGraph: [
      {
        '@type': 'ContactPage',
        url: `${SITE_URL}/press/`,
        mainEntity: { '@id': `${SITE_URL}/#person` },
      },
    ],
    bodyHtml: `
<h1>المكتب الإعلامي والتواصل</h1>
<h2>نبذة رسمية مختصرة (جاهزة للنشر)</h2>
<p>المهندس محمد شعبان إبراهيم العتماني، مهندس ميكاترونكس وذكاء اصطناعي، ومؤسس شركة «نسرونكس» لهندسة البرمجيات وحلول الذكاء الاصطناعي، ومؤسس مبادرة «تكنو إيجيبت»، وعضو لجنة بنقابة المهندسين بالجيزة.</p>
<h2>قنوات التواصل الرسمية</h2>
<ul>
  <li>البريد الرسمي المباشر: m.shaban@nisronix.com</li>
  <li>المكتب الإعلامي والشراكات: info@nisronix.com</li>
  <li>شركة نسرونكس: https://nisronix.com</li>
  <li>LinkedIn: https://www.linkedin.com/in/msalatmani</li>
  <li>GitHub: https://github.com/m0shaban</li>
</ul>`,
  },
];

for (const page of staticPages) {
  const pageUrl = `${SITE_URL}/${page.route}/`;
  const html = customizeHtml(template, {
    title: page.title,
    description: page.description,
    url: pageUrl,
    graph: [
      PERSON_SCHEMA,
      WEBSITE_SCHEMA,
      makeBreadcrumb([
        { name: 'الرئيسية', url: `${SITE_URL}/` },
        { name: page.breadcrumbName, url: pageUrl },
      ]),
      ...page.extraGraph,
    ],
    bodyHtml: page.bodyHtml,
  });
  writeRoute(page.route, html);
}

// 3. Prerender every published article with full BlogPosting JSON-LD + Speakable + full Arabic & English HTML
for (const art of publishedArticles) {
  const artUrl = `${SITE_URL}/articles/${art.slug}/`;
  const rawCover = art.cover || DEFAULT_CATEGORY_COVER[art.category] || '/assets/gallery/ms_01.jpg';
  const cover = rawCover.startsWith('http')
    ? rawCover
    : `${SITE_URL}${rawCover.startsWith('/') ? '' : '/'}${rawCover}`;

  // Keep <title> crisp for SERPs while keeping brand attribution
  const title =
    art.title_ar.length > 56
      ? `${art.title_ar} | م. محمد شعبان`
      : `${art.title_ar} | م. محمد شعبان العتماني`;

  const description = art.excerpt_ar || art.excerpt_en;
  const wordCount = `${art.bodyAr} ${art.bodyEn}`.split(/\s+/).filter(Boolean).length;

  const articleBodyHtml = `
<article class="prose">
  <p><a href="/articles/">العودة إلى جميع المقالات</a> · ${escapeHtml(art.publishDate)}</p>
  <h1>${escapeHtml(art.title_ar)}</h1>
  <p>${escapeHtml(art.excerpt_ar)}</p>
  ${markdownToHtml(art.bodyAr)}
  <hr />
  <section lang="en" dir="ltr">
    <h2>${escapeHtml(art.title_en)}</h2>
    <p>${escapeHtml(art.excerpt_en)}</p>
    ${markdownToHtml(art.bodyEn)}
  </section>
</article>`;

  const html = customizeHtml(template, {
    title,
    description,
    url: artUrl,
    type: 'article',
    image: cover,
    publishedTime: art.publishDate,
    graph: [
      PERSON_SCHEMA,
      WEBSITE_SCHEMA,
      makeBreadcrumb([
        { name: 'الرئيسية', url: `${SITE_URL}/` },
        { name: 'المقالات', url: `${SITE_URL}/articles/` },
        { name: art.title_ar, url: artUrl },
      ]),
      {
        '@type': 'BlogPosting',
        '@id': `${artUrl}#article`,
        mainEntityOfPage: { '@type': 'WebPage', '@id': artUrl },
        headline: art.title_ar,
        alternativeHeadline: art.title_en,
        description,
        image: cover,
        datePublished: `${art.publishDate}T08:00:00Z`,
        dateModified: `${art.publishDate}T08:00:00Z`,
        author: { '@id': `${SITE_URL}/#person` },
        publisher: { '@id': `${SITE_URL}/#person` },
        articleSection: art.category,
        wordCount,
        inLanguage: ['ar', 'en'],
        speakable: {
          '@type': 'SpeakableSpecification',
          cssSelector: ['h1', '.page-lede', 'article h2', 'article p'],
        },
      },
    ],
    bodyHtml: articleBodyHtml,
  });

  writeRoute(`articles/${art.slug}`, html);
}

console.log(
  `PRERENDER_DONE: home=1, static_routes=${staticPages.length}, articles=${publishedArticles.length}`,
);
