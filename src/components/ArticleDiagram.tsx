import type { Locale } from '@/types';

export type DiagramId =
  | 'sovereign-offline-stack'
  | 'fde-vs-traditional'
  | 'arabic-voice-whatsapp-flow'
  | 'no-api-erp-bridge'
  | 'arabic-pdf-pipeline'
  | 'university-to-industry-bridge'
  | 'mcp-rbac-guard'
  | 'local-vs-cloud-tco';

interface ArticleDiagramProps {
  id: string;
  locale: Locale;
}

const CAPTIONS: Record<DiagramId, { ar: string; en: string }> = {
  'sovereign-offline-stack': {
    ar: 'رسم توضيحي: معمارية الذكاء الاصطناعي المؤسسي المعزول (أوفلاين بالكامل دون مغادرة البيانات للشبكة الداخلية)',
    en: 'Architecture: 100%-Offline Sovereign Enterprise AI Stack with deterministic I/O guardrails and zero cloud egress.',
  },
  'fde-vs-traditional': {
    ar: 'رسم توضيحي: مقارنة دورة التنفيذ بين نموذج التسليم التقليدي ومهندس الحلول الميداني (FDE)',
    en: 'Comparison: Multi-layer traditional handoffs vs. closed-loop Forward Deployed Engineering (FDE).',
  },
  'arabic-voice-whatsapp-flow': {
    ar: 'رسم توضيحي: خط تشغيل وكيل الصوت وواتساب باللهجة المصرية والخليجية مع التحقق من بيانات الـ CRM',
    en: 'Pipeline: Dialect-aware Arabic Voice & WhatsApp AI Agent with CRM verification and human escalation.',
  },
  'no-api-erp-bridge': {
    ar: 'رسم توضيحي: جسر أتمتة الأنظمة القديمة (ERP) بدون API عبر طبقة معزولة وسجل تدقيق كامل',
    en: 'Architecture: Guarded No-API Legacy ERP Automation Bridge with read-only connectors and full audit logs.',
  },
  'arabic-pdf-pipeline': {
    ar: 'رسم توضيحي: معالجة ملفات PDF العربية وفك تشفير رموز /afii قبل الفهرسة والبحث الهجين',
    en: 'Pipeline: Legacy Arabic PDF glyph decoding (ISO/IEC 10036 /afii), RTL reordering, and Hybrid RAG indexing.',
  },
  'university-to-industry-bridge': {
    ar: 'رسم توضيحي: نموذج بناء الجسر العملي بين الدراسة الجامعية وسوق التكنولوجيا الحديث',
    en: 'Framework: Bridging university engineering foundations with open-source proof and field deployment.',
  },
  'mcp-rbac-guard': {
    ar: 'رسم توضيحي: تأمين أدوات الذكاء الاصطناعي عبر بروتوكول MCP وفحص الصلاحيات (RBAC) وحماية الأوامر',
    en: 'Security Flow: MCP tool execution guarded by prompt-injection defense and strict Role-Based Access Control (RBAC).',
  },
  'local-vs-cloud-tco': {
    ar: 'رسم بياني توضيحي: مقارنة التكلفة التراكمية بين السحابة (تتزايد شهرياً) والتشغيل المحلي (نقطة التعادل خلال 9–12 شهراً)',
    en: 'Unit Economics: Cumulative 36-month TCO comparing cloud API scaling vs. fixed local enterprise hardware.',
  },
};

export function isValidDiagramId(id: string): id is DiagramId {
  return id in CAPTIONS;
}

export function getDiagramCaption(id: string, locale: Locale): string {
  if (isValidDiagramId(id)) return CAPTIONS[id][locale];
  return '';
}

function FlowNodes({
  title,
  steps,
  footerNote,
}: {
  title: string;
  steps: Array<{ tag: string; label: string; sub: string; accent?: boolean }>;
  footerNote: string;
}) {
  const count = steps.length;
  const viewW = 760;
  const padX = 26;
  const gap = 22;
  const boxW = (viewW - padX * 2 - gap * (count - 1)) / count;
  const boxY = 66;
  const boxH = 108;

  return (
    <svg
      viewBox={`0 0 ${viewW} 230`}
      role="img"
      aria-label={title}
      className="diagram-svg"
    >
      <defs>
        <marker
          id="brass-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--brass)" />
        </marker>
      </defs>

      <rect x="1" y="1" width={viewW - 2} height="228" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" />
      <text x={viewW / 2} y="34" textAnchor="middle" fill="var(--ink)" fontSize="14" fontWeight="700">
        {title}
      </text>
      <line x1="26" y1="48" x2={viewW - 26} y2="48" stroke="var(--border)" strokeWidth="1" />

      {steps.map((step, i) => {
        const x = padX + i * (boxW + gap);
        const cx = x + boxW / 2;
        return (
          <g key={step.tag}>
            <rect
              x={x}
              y={boxY}
              width={boxW}
              height={boxH}
              rx="8"
              fill={step.accent ? 'var(--brass-soft)' : 'var(--bg-subtle)'}
              stroke={step.accent ? 'var(--brass)' : 'var(--border-strong)'}
              strokeWidth={step.accent ? '1.6' : '1'}
            />
            <text
              x={cx}
              y={boxY + 26}
              textAnchor="middle"
              fill="var(--brass)"
              fontSize="11"
              fontWeight="700"
              fontFamily="var(--font-mono)"
            >
              {step.tag}
            </text>
            <text
              x={cx}
              y={boxY + 56}
              textAnchor="middle"
              fill="var(--ink)"
              fontSize="12.5"
              fontWeight="700"
            >
              {step.label}
            </text>
            <text
              x={cx}
              y={boxY + 80}
              textAnchor="middle"
              fill="var(--ink-muted)"
              fontSize="10.5"
            >
              {step.sub}
            </text>
            {i < count - 1 && (
              <line
                x1={x + boxW + 3}
                y1={boxY + boxH / 2}
                x2={x + boxW + gap - 4}
                y2={boxY + boxH / 2}
                stroke="var(--brass)"
                strokeWidth="1.6"
                markerEnd="url(#brass-arrow)"
              />
            )}
          </g>
        );
      })}

      <rect x="26" y="190" width={viewW - 52} height="26" rx="5" fill="var(--bg-subtle)" />
      <text x={viewW / 2} y="207" textAnchor="middle" fill="var(--ink-secondary)" fontSize="11" fontWeight="600">
        {footerNote}
      </text>
    </svg>
  );
}

export function ArticleDiagram({ id, locale }: ArticleDiagramProps) {
  if (!isValidDiagramId(id)) return null;
  const ar = locale === 'ar';

  let content: React.ReactNode = null;

  if (id === 'sovereign-offline-stack') {
    content = (
      <FlowNodes
        title={ar ? 'معمارية الذكاء الاصطناعي المؤسسي المعزول (On-Premise)' : '100%-Offline Sovereign Enterprise AI Stack'}
        steps={[
          { tag: '01', label: ar ? 'بيانات المؤسسة' : 'Enterprise Data', sub: ar ? 'ERP · PDF · أرشيف' : 'ERP · PDFs · SQL' },
          { tag: '02', label: ar ? 'فهرسة عربية محلية' : 'Local Arabic RAG', sub: ar ? 'OCR + بحث هجين' : 'OCR + Hybrid Index' },
          { tag: '03', label: 'ai-io-guard', sub: ar ? 'منع تسريب وهلوسة' : 'PII & Policy Gate', accent: true },
          { tag: '04', label: ar ? 'نموذج محلي معزول' : 'Local LLM Node', sub: ar ? 'صفر اتصال خارجي' : 'Air-Gapped Inference' },
        ]}
        footerNote={
          ar
            ? 'جميع المراحل تعمل داخل شبكة المؤسسة فقط (Zero External Cloud Egress) مع سجل تدقيق كامل لكل استعلام.'
            : 'All 4 stages execute strictly inside the enterprise LAN (Zero Cloud Egress) with immutable audit logs.'
        }
      />
    );
  } else if (id === 'fde-vs-traditional') {
    content = (
      <svg viewBox="0 0 760 250" role="img" aria-label={CAPTIONS[id][locale]} className="diagram-svg">
        <rect x="1" y="1" width="758" height="248" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" />
        <text x="380" y="34" textAnchor="middle" fill="var(--ink)" fontSize="14" fontWeight="700">
          {ar ? 'النموذج التقليدي المعزول مقابل مهندس الحلول الميداني (FDE)' : 'Traditional Siloed Handoffs vs. Forward Deployed Engineering'}
        </text>
        <line x1="26" y1="48" x2="734" y2="48" stroke="var(--border)" />

        {/* Row 1: Traditional */}
        <text x="36" y="78" fill="var(--ink-subtle)" fontSize="11.5" fontWeight="700">
          {ar ? 'النموذج التقليدي (شهور من التسليمات)' : 'Traditional Siloed Model (Months of Handoffs)'}
        </text>
        {[
          ar ? 'طلب الإدارة' : 'Executive Brief',
          ar ? 'محلل أعمال' : 'Business Analyst',
          ar ? 'فريق كود معزول' : 'Remote Dev Team',
          ar ? 'نظام بعيد عن الواقع' : 'Unused Prototype',
        ].map((lbl, i) => {
          const x = 36 + i * 176;
          return (
            <g key={lbl}>
              <rect x={x} y="90" width="154" height="42" rx="6" fill="var(--bg-subtle)" stroke="var(--border-strong)" />
              <text x={x + 77} y="115" textAnchor="middle" fill="var(--ink-muted)" fontSize="11.5" fontWeight="600">
                {lbl}
              </text>
              {i < 3 && <line x1={x + 156} y1="111" x2={x + 174} y2="111" stroke="var(--border-strong)" strokeWidth="1.5" strokeDasharray="3 3" />}
            </g>
          );
        })}

        {/* Row 2: FDE */}
        <text x="36" y="164" fill="var(--brass)" fontSize="11.5" fontWeight="700">
          {ar ? 'نموذج مهندس الحلول الميداني FDE (أيام للتشغيل الفعلي)' : 'Forward Deployed Engineer (Days to Live Production)'}
        </text>
        {[
          ar ? 'ملاحظة الميدان 48 ساعة' : '48h Field Discovery',
          ar ? 'مواصفة واضحة Spec' : 'Tight Spec & Guardrails',
          ar ? 'بناء وتكامل مباشر' : 'Live Integration',
          ar ? 'تشغيل مقاس الأثر' : 'Measured Production ROI',
        ].map((lbl, i) => {
          const x = 36 + i * 176;
          return (
            <g key={lbl}>
              <rect x={x} y="176" width="154" height="46" rx="6" fill="var(--brass-soft)" stroke="var(--brass)" strokeWidth="1.4" />
              <text x={x + 77} y="203" textAnchor="middle" fill="var(--ink)" fontSize="11.5" fontWeight="700">
                {lbl}
              </text>
              {i < 3 && <line x1={x + 156} y1="199" x2={x + 174} y2="199" stroke="var(--brass)" strokeWidth="1.8" />}
            </g>
          );
        })}
      </svg>
    );
  } else if (id === 'arabic-voice-whatsapp-flow') {
    content = (
      <FlowNodes
        title={ar ? 'خط تشغيل وكيل الصوت وواتساب بالعربية' : 'Arabic Voice & WhatsApp AI Agent Pipeline'}
        steps={[
          { tag: 'IN', label: ar ? 'مكالمة أو واتساب' : 'Voice / WhatsApp', sub: ar ? 'مصري · خليجي · فصحى' : 'Egyptian & GCC Dialects' },
          { tag: 'NLU', label: ar ? 'فهم النية والكيانات' : 'Intent & Entity Engine', sub: ar ? 'تفريغ فوري + سياق' : 'Low-Latency ASR + NLU' },
          { tag: 'CRM', label: ar ? 'تحقق من الـ CRM' : 'Live CRM / ERP Check', sub: ar ? 'أسعار ومخزون حقيقي' : 'Real Stock & Pricing', accent: true },
          { tag: 'OUT', label: ar ? 'رد دقيق أو تصعيد' : 'Verified Action', sub: ar ? 'تحويل لموظف عند الحاجة' : 'Human Handoff Ready' },
        ]}
        footerNote={
          ar
            ? 'لا يختلق الوكيل أسعاراً أو مواعيد؛ كل إجابة تُسحب من قاعدة بيانات الشركة وتُسجّل لحظياً في الـ CRM.'
            : 'Zero invented quotes or schedules: every reply is grounded in live CRM/ERP records with full escalation.'
        }
      />
    );
  } else if (id === 'no-api-erp-bridge') {
    content = (
      <FlowNodes
        title={ar ? 'أتمتة الأنظمة القديمة (Legacy ERP) بدون API رسمي' : 'Guarded No-API Legacy ERP Automation Bridge'}
        steps={[
          { tag: 'ERP', label: ar ? 'نظام قديم مغلق' : 'Legacy Desktop ERP', sub: ar ? 'بدون API أو توثيق' : 'Closed UI / Local DB' },
          { tag: 'GATE', label: ar ? 'طبقة عزل وقراءة' : 'Guarded Bridge', sub: ar ? 'صلاحية قراءة + تحقق' : 'Read-Only + Validation', accent: true },
          { tag: 'QUEUE', label: ar ? 'طابور أحداث آمن' : 'Idempotent Queue', sub: ar ? 'إعادة محاولة ومنع تكرار' : 'Retry & Deduplication' },
          { tag: 'AI', label: ar ? 'أتمتة وتقارير حية' : 'Modern Workflows', sub: ar ? 'واتساب · لوحة قيادة' : 'Alerts · Dashboards' },
        ]}
        footerNote={
          ar
            ? 'قاعدة السلامة: لا تعديل مباشر على قاعدة بيانات النظام القديم دون طبقة تحقق وسجل تدقيق قابل للتراجع.'
            : 'Safety rule: never mutate legacy ERP tables directly without validation gates and reversible audit logs.'
        }
      />
    );
  } else if (id === 'arabic-pdf-pipeline') {
    content = (
      <FlowNodes
        title={ar ? 'معالجة مستندات PDF العربية وفك تشفير رموز /afii' : 'Arabic PDF Recovery & ISO/IEC 10036 /afii Pipeline'}
        steps={[
          { tag: 'RAW', label: ar ? 'ملف PDF عربي قديم' : 'Legacy Arabic PDF', sub: ar ? 'بدون جدول ToUnicode' : 'Missing ToUnicode CMap' },
          { tag: 'FIX', label: ar ? 'فك رموز /afii' : '/afii Glyph Decoder', sub: ar ? 'معيار ISO/IEC 10036' : 'pypdf Upstream Fix', accent: true },
          { tag: 'RTL', label: ar ? 'إعادة ترتيب RTL' : 'Logical RTL Shaping', sub: ar ? 'تصحيح الحروف المعكوسة' : 'BiDi & Ligature Repair' },
          { tag: 'RAG', label: ar ? 'بحث هجين دقيق' : 'Hybrid RAG Index', sub: ar ? 'كلمات + دلالة معنوية' : 'BM25 + Semantic Vectors' },
        ]}
        footerNote={
          ar
            ? 'جودة استرجاع الإجابة في أنظمة الذكاء الاصطناعي تبدأ من نظافة النص العربي المستخرج قبل وصوله للنموذج.'
            : 'Enterprise RAG accuracy starts with clean Arabic glyph extraction long before the prompt reaches an LLM.'
        }
      />
    );
  } else if (id === 'university-to-industry-bridge') {
    content = (
      <FlowNodes
        title={ar ? 'مسار الانتقال من الدراسة الجامعية إلى مهندس جاهز للسوق' : 'University-to-Market Engineering Readiness Path'}
        steps={[
          { tag: '01', label: ar ? 'الأساس الهندسي' : 'Core Foundations', sub: ar ? 'خوارزميات ونظم وتحكم' : 'Systems, Math & Logic' },
          { tag: '02', label: ar ? 'مشاريع حقيقية' : 'Applied Projects', sub: ar ? 'مشكلات فعلية لا تمارين' : 'Real Problems, Not Demos' },
          { tag: '03', label: ar ? 'مجتمع ومصدر مفتوح' : 'Community & OSS', sub: ar ? 'تكنو إيجيبت · GitHub' : 'Techno Egypt · GitHub', accent: true },
          { tag: '04', label: ar ? 'دليل عمل موثق' : 'Proof of Work', sub: ar ? 'أنظمة تعمل في الإنتاج' : 'Deployed Production Impact' },
        ]}
        footerNote={
          ar
            ? 'الشركات الكبرى تبحث عن دليل تنفيذ حقيقي ومهارة حل المشكلات الميدانية قبل عدد الشهادات النظرية.'
            : 'Top employers hire on verifiable proof of work and real problem-solving discipline, not certificate counts.'
        }
      />
    );
  } else if (id === 'mcp-rbac-guard') {
    content = (
      <FlowNodes
        title={ar ? 'بروتوكول MCP مع بوابة الصلاحيات (RBAC) ومنع حقن الأوامر' : 'Zero-Trust MCP Execution with Prompt Shield & RBAC'}
        steps={[
          { tag: 'USER', label: ar ? 'طلب الموظف' : 'User Query', sub: ar ? 'هوية ودور وظيفي' : 'Authenticated Identity' },
          { tag: 'GUARD', label: ar ? 'حماية الأوامر' : 'Prompt Shield', sub: ar ? 'صد حقن الأوامر' : 'Injection & PII Filter', accent: true },
          { tag: 'RBAC', label: ar ? 'فحص الصلاحيات' : 'RBAC Policy Gate', sub: ar ? 'نطاق البيانات المسموح' : 'Least-Privilege Scope', accent: true },
          { tag: 'MCP', label: ar ? 'تنفيذ أداة MCP' : 'Scoped MCP Tool', sub: ar ? 'استجابة موثقة ومراقبة' : 'Audited Tool Result' },
        ]}
        footerNote={
          ar
            ? 'لا يرى نموذج الذكاء الاصطناعي أبداً بيانات تتجاوز صلاحية المستخدم الحقيقية في نظام المؤسسة.'
            : 'The LLM never sees or executes beyond the requesting employee’s deterministic RBAC permissions.'
        }
      />
    );
  } else if (id === 'local-vs-cloud-tco') {
    content = (
      <svg viewBox="0 0 760 250" role="img" aria-label={CAPTIONS[id][locale]} className="diagram-svg">
        <rect x="1" y="1" width="758" height="248" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" />
        <text x="380" y="34" textAnchor="middle" fill="var(--ink)" fontSize="14" fontWeight="700">
          {ar ? 'مقارنة التكلفة التراكمية على مدار 36 شهراً (سحابة مقابل محلي)' : '36-Month Cumulative TCO: Cloud APIs vs. Local Enterprise AI'}
        </text>
        <line x1="26" y1="48" x2="734" y2="48" stroke="var(--border)" />

        {/* Axes */}
        <line x1="90" y1="195" x2="690" y2="195" stroke="var(--border-strong)" strokeWidth="1.5" />
        <line x1="90" y1="68" x2="90" y2="195" stroke="var(--border-strong)" strokeWidth="1.5" />

        {/* Grid lines */}
        <line x1="90" y1="152" x2="690" y2="152" stroke="var(--border)" strokeDasharray="4 4" />
        <line x1="90" y1="110" x2="690" y2="110" stroke="var(--border)" strokeDasharray="4 4" />

        {/* Cloud API curve (steep rising) */}
        <path d="M 90 192 L 290 148 L 490 105 L 680 68" fill="none" stroke="var(--ink-subtle)" strokeWidth="2.5" strokeDasharray="6 4" />
        {/* Local Hardware curve (initial CapEx then flat) */}
        <path d="M 90 156 L 290 148 L 490 140 L 680 132" fill="none" stroke="var(--brass)" strokeWidth="3" />

        {/* Break-even point */}
        <circle cx="290" cy="148" r="5.5" fill="var(--brass)" stroke="var(--bg-surface)" strokeWidth="2" />
        <text x="290" y="134" textAnchor="middle" fill="var(--brass)" fontSize="11" fontWeight="700">
          {ar ? 'نقطة التعادل (9–12 شهراً)' : 'Break-Even (Months 9–12)'}
        </text>

        {/* Legend labels */}
        <text x="675" y="84" textAnchor="end" fill="var(--ink-muted)" fontSize="11" fontWeight="700">
          {ar ? 'اشتراكات سحابية + توكنز' : 'Cloud Seats + Token Scaling'}
        </text>
        <text x="675" y="124" textAnchor="end" fill="var(--brass)" fontSize="11" fontWeight="700">
          {ar ? 'خادم محلي مملوك للمؤسسة' : 'Owned Local Enterprise Node'}
        </text>

        {/* X labels */}
        {[
          [90, ar ? 'شهر 1' : 'M1'],
          [290, ar ? 'شهر 12' : 'M12'],
          [490, ar ? 'شهر 24' : 'M24'],
          [680, ar ? 'شهر 36' : 'M36'],
        ].map(([x, lbl]) => (
          <text key={String(lbl)} x={Number(x)} y="214" textAnchor="middle" fill="var(--ink-subtle)" fontSize="11" fontFamily="var(--font-mono)">
            {lbl}
          </text>
        ))}

        <text x="380" y="236" textAnchor="middle" fill="var(--ink-muted)" fontSize="10.5">
          {ar
            ? 'للفرق التي تتجاوز 50 مستخدماً أو تعالج آلاف المستندات يومياً: التشغيل المحلي يحقق وفراً مستداماً وسيادة كاملة.'
            : 'For 50+ active seats or high daily document volume, local inference delivers lasting savings plus full sovereignty.'}
        </text>
      </svg>
    );
  }

  return (
    <figure className="diagram-figure">
      {content}
      <figcaption className="diagram-figure__caption">{CAPTIONS[id][locale]}</figcaption>
    </figure>
  );
}
