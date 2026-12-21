import type { DeployedSystemItem, OpenSourceAsset } from '@/types';

export const DEPLOYED_SYSTEMS: DeployedSystemItem[] = [
  {
    id: 'nisronix-enterprise',
    year: '2025 – 2026',
    name: {
      ar: 'منصات ذكاء اصطناعي مؤسسية معزولة (أوفلاين بالكامل)',
      en: 'Offline-First Sovereign Enterprise AI Platforms',
    },
    context: {
      ar: 'نسرونكس (Nisronix Systems)',
      en: 'Nisronix Systems',
    },
    summary: {
      ar: 'أنظمة بحث وتحليل مستندات عربية وتفريغ صوتي محلي تعمل داخل خوادم المؤسسة بدون أي تسريب سحابي.',
      en: 'On-premise Arabic document intelligence, private search, and local speech processing with zero cloud dependency.',
    },
    outcome: { ar: 'تشغيل محلي آمن', en: '100% Offline' },
  },
  {
    id: 'alia-crm',
    year: '2025 – 2026',
    name: {
      ar: 'منظومة إدارة الأعمال والـ CRM والأتمتة الذكية',
      en: 'Enterprise CRM, Multi-Agent & Workflow Automation',
    },
    context: {
      ar: 'قطاع الأعمال والمجموعات الصناعية (ALIA / OMC)',
      en: 'Enterprise & Industrial Groups (ALIA / OMC)',
    },
    summary: {
      ar: 'توحيد مسارات المبيعات وتطوير الأعمال ووكلاء واتساب الذكية ولوحات المؤشرات التنفيذية للإدارة العليا.',
      en: 'Unified sales pipelines, Arabic WhatsApp AI agents, workflow automation, and executive BI dashboards.',
    },
    outcome: { ar: 'تشغيل مؤسسي متعدد الشركات', en: 'Multi-Entity Ops' },
  },
  {
    id: 'airforce-supply',
    year: '2026',
    name: {
      ar: 'منظومة الإمداد والمخازن ونقاط الصرف أوفلاين',
      en: 'Air-Gapped Supply, Inventory & POS Platform',
    },
    context: {
      ar: 'القوات الجوية المصرية (هندسة المطارات)',
      en: 'Egyptian Air Force (Airfield Engineering)',
    },
    summary: {
      ar: 'نظام محلي عالي الاعتمادية لإدارة المخازن ونقاط الصرف يعمل بدون إنترنت لتنظيم العمليات اليومية.',
      en: 'Reliable offline-first inventory and point-of-sale ledger built for local unit service facilities.',
    },
    outcome: { ar: 'شهادة تقدير رسمية', en: 'Official Commendation' },
  },
  {
    id: 'merkato',
    year: '2024 – 2025',
    name: {
      ar: 'منصة Merkato الصناعية (B2B)',
      en: 'Merkato Industrial B2B Platform',
    },
    context: {
      ar: 'مجموعة عمال مصر · برنامج إكسون موبيل GESR',
      en: 'OMC Group · ExxonMobil GESR Program',
    },
    summary: {
      ar: 'إدارة العمليات التقنية وتطوير المنصة الصناعية التي حصدت تقدير وجائزة إكسون موبيل ومؤسسة مصر الخير GESR.',
      en: 'Technical operations and platform scaling for the industrial marketplace recognized with the ExxonMobil GESR SaaS Prize.',
    },
    outcome: { ar: 'جائزة إكسون موبيل GESR', en: 'ExxonMobil GESR Award' },
  },
  {
    id: 'oil-skimmer',
    year: '2024',
    name: {
      ar: 'وحدة بحرية ذكية لكشط الزيوت وحماية البيئة المائية',
      en: 'Autonomous Marine Oil-Spill Recovery Vessel (USV)',
    },
    context: {
      ar: 'هندسة الميكاترونكس والأنظمة المدمجة',
      en: 'Mechatronics & Embedded Control Engineering',
    },
    summary: {
      ar: 'نظام ميكاتروني يجمع بين التصميم الميكانيكي والرؤية الحاسوبية والتحكم عن بُعد لاستخلاص البقع الزيتية.',
      en: 'Cyber-physical marine vessel combining mechanical skimming, computer vision slick detection, and telemetry.',
    },
    outcome: { ar: 'نموذج ميداني مكتمل', en: 'Field-Tested Hardware' },
  },
];

export const OPEN_SOURCE_ASSETS: OpenSourceAsset[] = [
  {
    id: 'sovereign-ai-kit',
    name: 'nisronix/sovereign-ai-kit',
    registry: 'MIT Kit',
    version: 'GitHub',
    summary: {
      ar: 'بنية تشغيل ذكاء اصطناعي معزولة محلياً مع معالجة المستندات العربية وحماية البيانات.',
      en: 'Air-gapped enterprise AI stack with Arabic document normalization and local data guardrails.',
    },
    repoUrl: 'https://github.com/nisronix/sovereign-ai-kit',
    liveUrl: 'https://github.com/nisronix/sovereign-ai-kit',
  },
  {
    id: 'mena-compliance-kit',
    name: 'nisronix/mena-compliance-kit',
    registry: 'MIT Kit',
    version: 'GitHub',
    summary: {
      ar: 'أدوات تحقق مفتوحة المصدر لقواعد الفاتورة الإلكترونية وحماية البيانات في مصر والخليج.',
      en: 'Open-source validators for Egypt ETA, Saudi ZATCA, and regional PDPL privacy compliance.',
    },
    repoUrl: 'https://github.com/nisronix/mena-compliance-kit',
    liveUrl: 'https://github.com/nisronix/mena-compliance-kit',
  },
  {
    id: 'ai-io-guard',
    name: 'ai-io-guard',
    registry: 'PyPI',
    version: 'v0.2.0',
    summary: {
      ar: 'جدار حماية يعمل أوفلاين لمنع تسريب البيانات الشخصية والبنكية عبر نماذج الذكاء الاصطناعي.',
      en: 'Offline PII redactor and data-boundary firewall for enterprise LLM workflows.',
    },
    repoUrl: 'https://github.com/m0shaban/ai-io-guard',
    liveUrl: 'https://pypi.org/project/ai-io-guard/',
  },
  {
    id: 'pypdf-4686',
    name: 'py-pdf/pypdf#4686',
    registry: 'Upstream PR',
    version: 'Open Source',
    summary: {
      ar: 'مساهمة كود مباشرة في مكتبة pypdf العالمية لإصلاح قراءة ملفات PDF العربية القديمة.',
      en: 'Direct upstream contribution to pypdf decoding legacy Arabic glyph encodings.',
    },
    repoUrl: 'https://github.com/py-pdf/pypdf/pull/4686',
    liveUrl: 'https://github.com/py-pdf/pypdf/pull/4686',
  },
  {
    id: 'arabic-docs-suite',
    name: 'arabic-pdf-rag · arabic-docx-healer',
    registry: 'PyPI',
    version: 'Live',
    summary: {
      ar: 'حزمتان لمعالجة ملفات PDF و Word العربية وإصلاح اتجاه النصوص لأنظمة البحث المؤسسي.',
      en: 'Arabic-first PDF extraction and Word RTL layout repair packages for enterprise RAG.',
    },
    repoUrl: 'https://github.com/m0shaban/arabic-pdf-rag',
    liveUrl: 'https://pypi.org/user/msalatmani/',
  },
  {
    id: 'mena-primitives-and-infra',
    name: 'mena-domain-primitives · prompt-shield · llm-failover · robovai-ocr',
    registry: 'npm',
    version: 'PyPI & npm',
    summary: {
      ar: 'مجموعة أدوات مفتوحة المصدر لأمان الأوامر، واستمرارية تشغيل النماذج، وقراءة المستندات العربية.',
      en: 'Suite of open-source TypeScript and Python utilities for prompt safety, LLM failover, and Arabic OCR.',
    },
    repoUrl: 'https://github.com/m0shaban',
    liveUrl: 'https://www.npmjs.com/~moshaban',
  },
];
