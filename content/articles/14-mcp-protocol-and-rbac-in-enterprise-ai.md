---
slug: mcp-protocol-and-rbac-in-enterprise-ai
status: published
publishDate: "2026-12-20"
category: fde
featured: true
cover: "/assets/articles/cover-mcp-rbac.svg"
sourceNote_ar: "مقتطف أمني ومعماري من البابين الرابع والتاسع في موسوعة مهندس الذكاء الاصطناعي الميداني (عقود أدوات MCP ودفاعات OWASP LLM)"
sourceNote_en: "Security & architecture excerpt from Parts IV & IX of the FDE Enterprise AI Encyclopedia (MCP Tool Boundaries & OWASP LLM Defenses)"
title_ar: "بروتوكول MCP وإدارة الصلاحيات (RBAC): إزاي نربط الذكاء الاصطناعي ببيانات الشركة بأمان؟"
title_en: "MCP and Enterprise RBAC: Connecting AI to Company Data Without Risk"
excerpt_ar: "الدليل العملي لتأمين وكلاء الذكاء الاصطناعي في المؤسسات: عزل أدوات MCP، وفرض صلاحيات RBAC الحتمية، وسد ثغرة اختلاط الأوامر بالبيانات."
excerpt_en: "A practical enterprise security blueprint for MCP agents: deterministic RBAC, Control-Data Collapse defense, sandboxed tool contracts, and tamper-evident audit logs."
readTime_ar: "8 دقائق قراءة"
readTime_en: "8 min read"
relatedUrl: "https://github.com/m0shaban/ai-io-guard"
relatedLabel: "ai-io-guard"
---
لما شركة تقرر توصل مساعد ذكاء اصطناعي بقواعد بياناتها الداخلية وأنظمة المبيعات والموارد البشرية، بيظهر فوراً أخطر سؤال أمني في المشروع كله: **إزاي نضمن إن موظف المبيعات ما يقدرش يسأل المساعد عن مرتبات الإدارة العليا، أو إن ملف PDF خارجي ما يخدعش الوكيل ويخليه يسرّب بيانات العملاء؟**

كتير من النماذج التجريبية بتتبني بحساب خدمة «مدير عام» واحد للذكاء الاصطناعي يقرأ كل الجداول، وبيعتمدوا على سطر مكتوب في الـ System Prompt بيقول «من فضلك لا تعرض بيانات سرية». في عالم أمن المعلومات، ده مش أمان؛ دي ثغرة مفتوحة.

[diagram:mcp-rbac-guard]

## 1. فيزياء الخطر: قانون اختلاط الأوامر بالبيانات (Control-Data Collapse)

في الباب التاسع من *موسوعة FDE*، بنوضح إن الخطر الجوهري في النماذج اللغوية إنها ما بتفرقش بنيوياً بين «التعليمات الرسمية» و«البيانات القادمة من الخارج»؛ الكل بيدخل كسلسلة توكنز واحدة. لذلك، أي محاولة لتأمين البيانات عن طريق «إقناع النموذج بالكلام» مصيرها الفشل أمام هجمات حقن الأوامر المباشرة وغير المباشرة (OWASP LLM01).

## 2. كيف يعمل بروتوكول MCP بأمان داخل المؤسسات؟

بروتوكول **MCP (Model Context Protocol)** أعطانا معياراً هندسياً ممتازاً لتعريف الأدوات والموارد اللي يقدر الذكاء الاصطناعي يناديها بطريقة منظمة بدل الكود العشوائي. لكن عشان يكون MCP صالحاً للإنتاج في بنك أو شركة كبرى، لازم تحيطه **أربع بوابات حتمية في الكود نفسه**:

### أ. تمرير هوية المستخدم وصلاحياته (Scoped Least-Privilege RBAC)
ممنوع استخدام مفتاح Admin موحد للأدوات. كل استدعاء لأداة MCP لازم يحمل رمز هوية المستخدم الحقيقي (JWT / Session Scope)، وتقوم قاعدة البيانات نفسها بفرض سياسة الصفوف (Row-Level Security / ACL) بحيث لا تعود للنموذج من الأساس أي معلومة لا يملك الموظف صلاحية رؤيتها.

### ب. فصل أدوات القراءة عن أدوات التعديل (Read vs. Write Split)
أدوات الاستعلام (`get_invoice`, `search_catalog`) يمكن تشغيلها تلقائياً ضمن صلاحية الموظف، بينما أي أداة تغيّر حالة أو ترسل أموالاً أو بريدًا خارجياً (`approve_payment`, `update_ledger`) تبقى محظورة افتراضياً وتمر عبر بوابة **موافقة بشرية صريحة (Human-in-the-Loop)**.

### ج. عزل التنفيذ وحماية المدخلات والمخرجات (`ai-io-guard`)
- فحص المدخلات ضد أنماط حقن الأوامر ومحارف اليونيكود الخفية قبل وصولها للوكيل.
- تشغيل أي أدوات تعالج ملفات أو أكواد داخل حاويات معزولة (Sandboxed Containers) بحدود ذاكرة ووقت صارمة وبلا وصول غير مصرح للشبكة.
- تنقيح المخرجات (PII Redaction) تلقائياً لمنع تسريب الأرقام القومية أو مفاتيح الـ API في الردود أو ملفات الـ Logs.

### د. سجل تدقيق مشفر غير قابل للتعديل (Tamper-Evident Audit Chain)
كل استدعاء أداة يُسجَّل بالهوية، والوقت، والمدخلات، والنتيجة في سلسلة تدقيق محمية بتجزئة تراكمية (HMAC-SHA256) تمكّن فريق الأمن من مراجعة أي حادثة بدقة تامة.

## 3. مقارنة بين الربط العشوائي والربط المحكوم بـ MCP + RBAC

| المعيار الأمني | ربط مباشر بحساب Admin + Prompt | ربط محكوم بـ MCP + RBAC + Guardrails |
|---|---|---|
| عزل البيانات بين الأقسام | يعتمد على «أدب النموذج» فقط | مفروض حتمياً في قاعدة البيانات (RLS/ACL) |
| مقاومة حقن الأوامر | ضعيفة جداً | وسوم حدودية + فحص مدخلات + أدوات مقيدة |
| عمليات الكتابة والتعديل | مخاطرة تنفيذ قرارات غير مقصودة | فصل كامل وموافقة بشرية إلزامية (HITL) |
| الامتثال والتدقيق | صعب تتبع من سأل عن ماذا | سجل تدقيق مشفر لكل مستخدم ولكل أداة |

> القاعدة الذهبية في أنظمة المؤسسات: الذكاء الاصطناعي لا يُعطى أبداً صلاحية واحدة أعلى من الموظف الذي يجلس أمام الشاشة.

## الخلاصة

بروتوكول MCP يختصر شهوراً من كود الربط المكرر، وعندما ندمجه مع RBAC حتمي وحاويات معزولة وبوابة `ai-io-guard` نحصل على وكيل مؤسسي سريع ومفيد ومعتمد من إدارات أمن المعلومات.

---EN---

When an enterprise wires an AI assistant to internal databases, CRM, and HR systems, one non-negotiable security question dominates: **how do you guarantee a sales rep cannot query executive payroll, and that an external PDF cannot trick the agent into exfiltrating client records?**

Too many pilots wire a single super-admin service key to the model and write "please do not reveal confidential data" in the system prompt. In security engineering, polite prose is not an access boundary.

[diagram:mcp-rbac-guard]

## 1. The Root Physics: Control-Data Collapse

As detailed in Part IX of the *FDE Encyclopedia*, LLMs process trusted system instructions and untrusted external text inside one unified token stream. Relying on prompt wording alone will always fail against direct or indirect Prompt Injection (OWASP LLM01).

## 2. Four Deterministic Gates Around Production MCP

The **Model Context Protocol (MCP)** standardizes how AI agents call enterprise tools cleanly—but production readiness demands four code-enforced boundaries around every MCP server:

### A. User-Scoped Least-Privilege RBAC
Never run tools under a shared super-admin key. Pass the authenticated employee's identity token into every tool call and enforce Row-Level Security / ACL filtering at the database layer before data ever enters the LLM context.

### B. Strict Read vs. Write Tool Separation
Read tools run automatically inside the user's scope; any state-mutating or external-sending action requires explicit Human-in-the-Loop confirmation.

### C. Sandboxed Execution & `ai-io-guard`
Screen inputs for injection vectors and hidden Unicode characters, isolate file/code tools in resource-capped containers, and apply deterministic PII/secret redaction on all outputs and logs.

### D. Tamper-Evident Audit Chains
Record user identity, timestamp, tool name, and outcome in an append-only HMAC-SHA256 audit log so security teams can trace every interaction.

## 3. Ad-Hoc Integration vs. Scoped MCP + RBAC

| Security Dimension | Shared Admin Key + Prompt | Scoped MCP + RBAC + Guardrails |
|---|---|---|
| Cross-Department Isolation | Relies on model obedience | Enforced deterministically in DB (RLS/ACL) |
| Prompt Injection Defense | Fragile | Input shields, boundary tags, scoped tools |
| Mutating Actions | High unintended-action risk | Explicit Human-in-the-Loop approval gate |
| Auditability | Opaque shared logs | Cryptographically chained per-user audit log |

> Golden rule of enterprise AI: never grant an AI agent a single permission broader than the employee sitting at the screen.
