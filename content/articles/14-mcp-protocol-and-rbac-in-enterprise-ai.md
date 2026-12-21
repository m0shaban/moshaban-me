---
slug: mcp-protocol-and-rbac-in-enterprise-ai
status: published
publishDate: "2026-12-20"
category: fde
featured: true
cover: "/assets/articles/cover-sovereign-ai.jpg"
title_ar: "بروتوكول MCP وإدارة الصلاحيات (RBAC): إزاي نربط الذكاء الاصطناعي ببيانات الشركة بأمان؟"
title_en: "MCP and Enterprise RBAC: Connecting AI to Company Data Without Risk"
excerpt_ar: "ليه ربط الذكاء الاصطناعي بقواعد بيانات الشركة بدون طبقة صلاحيات واضحة يمثل ثغرة خطيرة، وإزاي بروتوكول MCP بينظّم العلاقة بحدود محكمة."
excerpt_en: "Why wiring AI agents directly to enterprise databases without strict RBAC is dangerous, and how scoped MCP tools enforce safe boundaries."
readTime_ar: "5 دقائق قراءة"
readTime_en: "5 min read"
relatedUrl: "https://github.com/m0shaban/ai-io-guard"
relatedLabel: "ai-io-guard"
---
لما شركة تقرر توصل مساعد ذكاء اصطناعي بقواعد بياناتها الداخلية، بيظهر فوراً سؤال أمني ما ينفعش تأجيله: إزاي نضمن إن موظف المبيعات ما يقدرش يسأل المساعد عن مرتبات الإدارة العليا أو بيانات عملاء قطاع تاني؟

كتير من النماذج التجريبية بتتعمل بحساب «مدير عام» واحد للذكاء الاصطناعي يقرأ كل الجداول، ودي أسرع طريقة لصناعة كارثة أمنية يوم التشغيل الفعلي.

[diagram:mcp-rbac-guard]

## ليه بروتوكول MCP لوحده مش كفاية بدون RBAC؟

بروتوكول MCP (Model Context Protocol) قدّم معياراً نظيفاً جداً لوصف الأدوات اللي يقدر الذكاء الاصطناعي يناديها بدل الكود العشوائي. لكن البروتوكول مجرد قناة اتصال منظمة؛ الأمان الحقيقي ييجي من القواعد الحتمية اللي بتقف قبل وبعد كل أداة:

- ربط كل استدعاء أداة بهوية المستخدم الحقيقية وصلاحياته (Least-Privilege RBAC) وليس بحساب خدمة مفتوح.
- فحص المدخلات ضد هجمات حقن الأوامر (Prompt Injection) قبل تنفيذ أي استعلام.
- تنقيح المخرجات (PII Redaction) ومنع تسريب أرقام الهويات أو البيانات الحساسة في السجلات.

## مقارنة بين الربط العشوائي والربط المحكوم بـ MCP + RBAC

| المعيار | ربط مباشر بحساب Admin | ربط محكوم بـ MCP + RBAC |
|---|---|---|
| عزل الصلاحيات | يرى كل جداول الشركة | يرى فقط ما تسمح به صلاحية الموظف |
| عمليات التعديل | مخاطر تنفيذ أوامر غير مقصودة | أدوات قراءة منفصلة عن أدوات التعديل بموافقة |
| التدقيق والمراجعة | صعب تتبع من سأل عن ماذا | سجل تدقيق كامل بالهوية والوقت والأداة |

> القاعدة الذهبية في أنظمة المؤسسات: الذكاء الاصطناعي لا يُعطى صلاحيات أعلى من الموظف الذي يقف أمام الشاشة.

## الخلاصة

توصيل الذكاء الاصطناعي ببيانات مؤسستك بيحقق نقلة حقيقية في سرعة القرار، بشرط إن طبقة الصلاحيات تكون حتمية (Deterministic) في الكود نفسه، مش مجرد تعليمات مكتوبة داخل الـ Prompt.

---EN---

The moment an enterprise connects an AI assistant to internal databases, one security question becomes non-negotiable: how do you guarantee a sales representative cannot query executive payroll or another division's private accounts?

Too many prototypes wire the AI to a single super-admin service key. That shortcut creates an immediate breach surface on launch day.

[diagram:mcp-rbac-guard]

## Why MCP Needs Deterministic RBAC Around It

The Model Context Protocol (MCP) provides a clean standard for exposing tools and resources to AI agents instead of ad-hoc glue code. Yet MCP is an interface standard, not a security policy by itself. Production safety requires deterministic gates around every tool call:

- Passing the authenticated employee's exact role and tenant scope into every MCP tool call.
- Screening prompts and retrieved documents for prompt-injection patterns before invoking actions.
- Redacting sensitive PII fields from outputs and logs through deterministic guardrails.

## Ad-Hoc Integration vs. Scoped MCP + RBAC

| Dimension | Shared Admin Service Key | Scoped MCP + RBAC Gate |
|---|---|---|
| Data Isolation | Model can read all tables | Strictly bounded to user permissions |
| Write Actions | Risk of unintended mutations | Separate read tools; human approval for writes |
| Auditability | Opaque shared logs | Per-user, per-tool immutable audit trail |

> Golden rule of enterprise AI: never grant an AI agent broader permissions than the employee seated at the keyboard.

## Takeaway

Connecting AI to live systems creates massive operational leverage only when authorization is enforced deterministically in code rather than hoped for inside a system prompt.
