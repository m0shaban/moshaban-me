---
slug: why-rag-fails-on-arabic-documents
status: published
publishDate: "2026-12-21"
category: enterprise-ai
featured: true
cover: "/assets/articles/cover-arabic-rag.svg"
sourceNote_ar: "مقتطف معمّق من الباب الثالث في موسوعة مهندس الذكاء الاصطناعي الميداني (استيعاب العربية وخوارزمية RRF رباعية الطبقات)"
sourceNote_en: "Deep excerpt from Part III of the FDE Enterprise AI Encyclopedia (Arabic Ingestion, Contextual Headers & Hybrid RRF)"
title_ar: "ليه أنظمة البحث الذكي (RAG) بتفشل مع المستندات العربية، وإزاي بنحل المشكلة؟"
title_en: "Why RAG Systems Fail on Arabic Documents and How to Fix Them"
excerpt_ar: "تشريح هندسي لأسباب فشل أنظمة الـ RAG في العقود واللوائح العربية: تطبيع اليونيكود، التقطيع البنيوي، حقن الترويسات، والبحث الهجين بخوارزمية RRF."
excerpt_en: "An engineering deep-dive into Arabic RAG failures—Unicode normalization, contextual header injection, Hybrid RRF (k=60), and pre-injection ACL security."
readTime_ar: "8 دقائق قراءة"
readTime_en: "8 min read"
relatedUrl: "https://github.com/m0shaban/arabic-pdf-rag"
relatedLabel: "arabic-pdf-rag"
---
كتير من الشركات والبنوك والجهات في مصر والخليج بتجرب تبني نظام بحث ذكي (RAG) على عقودها ولوائحها العربية، وبعد أسابيع من الشغل بتتفاجئ إن النظام بيجاوب إجابات ناقصة أو بيخترع أرقاماً وبنوداً مش موجودة في الملفات.

الخطأ الشائع إن الإدارة بتلوم نموذج الذكاء الاصطناعي نفسه وتجري تدفع اشتراكاً أغلى، مع إن **أكثر من 80% من أخطاء الـ RAG العربي بتحصل قبل ما النص يوصل للنموذج اللغوي أصلاً**: في مراحل الاستخراج، والتطبيع اللغوي، والتقطيع، والاسترجاع الهجين.

[diagram:arabic-pdf-pipeline]

## 1. أين ينكسر النص العربي قبل الفهرسة؟

في الباب الثالث من *موسوعة مهندس الذكاء الاصطناعي الميداني*، نرصد أربع نقاط فشل متكررة في كل مشروع عربي تقريباً:

### أ. تشويه خطوط PDF القديمة ورموز `/afii`
ملفات PDF المصدّرة من أنظمة محاسبة أو أرشيفات قديمة غالباً بتفتقد جدول `/ToUnicode` أو بتحفظ الحروف بالترتيب البصري المقلوب (Visual Order) بدل الترتيب المنطقي (Logical RTL)، فبتتحول كلمة «الإدارة» إلى حروف متقطعة معكوسة لا يستطيع محرك البحث العثور عليها.

### ب. فوضى اليونيكود في الكتابة العربية اليومية
الموظف الواحد قد يكتب في نفس المستند «الإداره»، «الادارة»، «الإدارة»، وأحياناً بالتشكيل أو الكشيدة (`ـــــ`) أو بأرقام هندية (`٢٠٢٦`) مقابل عربية (`2026`). بدون **طبقة تطبيع عربية ذكية (Arabic Normalization)** في فهرس البحث (مع الحفاظ على النص الأصلي للعرض)، تضيع نصف النتائج المطابقة.

### ج. التقطيع الأعمى وحقن الترويسات السياقية (Contextual Header Injection)
لو قطّعت عقداً من 60 صفحة كل 500 حرف عشوائياً، هتلاقي فقرة بتقول «تُطبق غرامة 5% عند التأخير» مفصولة تماماً عن عنوان الباب («الباب الرابع: توريد الخامات — عقد رقم 2025/14»). الحل هو **التقطيع البنيوي + حقن الترويسة السياقية** في رأس كل قطعة حتى يعرف محرك البحث بالضبط لأي عقد وأي بند تنتمي هذه الفقرة.

### د. الاعتماد على بحث المتجهات وحده (Vector-Only Trap)
البحث بالمتجهات (Dense Vectors) ممتاز في فهم المعنى، لكنه ضعيف جداً أمام أرقام القرارات الدقيقة، وأكواد الأصناف، وأرقام المواد القانونية. عشان كده بنستخدم **البحث الهجين المدمج بخوارزمية Reciprocal Rank Fusion (RRF)** بثابت التنعيم المعتمد `k = 60` لجمع دقة البحث المعجمي (BM25) مع عمق البحث الدلالي، ثم إعادة الترتيب بـ Reranker متعدد اللغات.

## 2. مقارنة بين النهج الافتراضي والنهج الهندسي الصحيح

| المرحلة | النهج الافتراضي الشائع | النهج الهندسي للمستندات العربية (FDE) |
|---|---|---|
| استخراج النص | قارئ PDF عام بدون معالجة BiDi | فك رموز `/afii` وإعادة ترتيب RTL والحفاظ على الجداول |
| المعالجة اللغوية | بدون تطبيع أو بتجذير جاف يشوّه المعنى | تطبيع الألف والياء والأرقام في الفهرس مع حفظ النص الأصلي |
| التقطيع (Chunking) | تقطيع عشوائي كل 500 حرف | تقطيع يحترم المواد والجداول + حقن الترويسة السياقية |
| الاسترجاع | بحث متجهات فقط (Vector-only) | بحث هجين (Arabic BM25 + Dense Vectors + RRF `k=60` + Reranker) |
| الصلاحيات والأمان | تصفية بعد استرجاع النتائج (ثغرة خطيرة) | تصفية إلزامية بـ ACL/RBAC داخل الاستعلام قبل الحقن |

## 3. مقياس ثالوث الجودة (RAG Triad) قبل الإطلاق

قبل ما تعلن إن نظام البحث جاهز للاستخدام في الشركة، اختبره على 50 سؤالاً حقيقياً من موظفيك وفق ثلاث معايير قياسية (من الباب العاشر):
- **ملاءمة السياق (Context Relevance):** هل القطع المسترجعة تحتوي فعلاً على المعلومة المطلوبة؟
- **الأمانة ونفي الهلوسة (Faithfulness / Groundedness):** هل كل جملة في الإجابة مسندة لرقم صفحة وبند موجود فعلاً في السياق المسترجع؟
- **ملاءمة الإجابة (Answer Relevancy):** هل أجاب النظام مباشرة وبوضوح على سؤال الموظف؟

> جودة الإجابة في أنظمة المؤسسات لا تبدأ باختيار أكبر نموذج لغوي، بل بنظافة كل سطر عربي يدخل الفهرس وبانضباط طبقة الاسترجاع.

## الخلاصة العملية

قبل ما تصرف ميزانية إضافية على تغيير النموذج اللغوي، افتح النص الخام اللي بيستخرجه نظامك من 10 ملفات عربية حقيقية. لو النص الخام مقلوب أو الجداول مكسورة، فإصلاح طبقة الاستخراج والبحث الهجين هيرفع دقة نظامك فوراً بأكثر من الضعف.

---EN---

Enterprises, banks, and agencies across Egypt and the GCC frequently build RAG systems over Arabic contracts and policies—only to see missed clauses and invented figures in production.

Teams often respond by upgrading to a more expensive LLM, yet **over 80% of Arabic RAG failures occur before a single token reaches the model**: during extraction, Unicode normalization, chunking, and retrieval.

[diagram:arabic-pdf-pipeline]

## 1. Four Points Where Arabic Pipelines Break

Part III of the *FDE Enterprise AI Encyclopedia* isolates four recurring failure modes across Arabic enterprise deployments:

### A. Legacy PDF Glyphs & Visual RTL Ordering
Older Arabic PDFs and ERP exports frequently omit `/ToUnicode` CMaps or store glyphs in reversed visual order, turning readable contracts into unusable `/afii` strings or backwards words.

### B. Arabic Orthographic & Numeral Variance
Real corporate archives mix Alef forms, Teh Marbuta/Heh endings, optional diacritics, Tatweel stretches, and Eastern/Western numerals (`٢٠٢٦` vs `2026`). Dedicated search-index normalization (while keeping raw display text intact) dramatically boosts recall.

### C. Blind Chunking vs. Contextual Header Injection
Splitting a 60-page contract every 500 characters detaches penalty clauses from their governing contract number and section header. Structure-aware chunking with **Contextual Header Injection** prepends document/section lineage to every chunk so retrieval stays grounded.

### D. The Vector-Only Retrieval Trap
Pure dense vector search captures meaning but routinely misses exact regulation numbers, SKU codes, and legal article IDs. **Hybrid Search fused via Reciprocal Rank Fusion (`RRF`, `k = 60`)** combines lexical BM25 precision with semantic vectors and a multilingual reranker.

## 2. Default Generic RAG vs. Arabic-First Engineering

| Stage | Generic Default RAG | Arabic-First Enterprise Pipeline (FDE) |
|---|---|---|
| Extraction | Generic parser without BiDi repair | ISO/IEC 10036 `/afii` decode, RTL shaping, table preservation |
| Normalization | None or destructive stemming | Dual-track normalization for search + raw text for citation |
| Chunking | Fixed 500-char windows | Clause/table-aware chunks + Contextual Header Injection |
| Retrieval | Vector similarity only | Arabic BM25 + Dense Vectors + RRF (`k=60`) + Reranker |
| Access Control | Post-retrieval filtering (leak risk) | Pre-injection ACL/RBAC enforced inside the database query |

## 3. Verifying With the RAG Triad Before Go-Live

Benchmark against 50 authentic employee questions across three metrics: **Context Relevance**, **Faithfulness / Groundedness** (mandatory page/clause citation), and **Answer Relevancy**.

> Enterprise RAG accuracy does not start with a bigger LLM; it starts with clean Arabic text entering a hybrid, permission-scoped index.
