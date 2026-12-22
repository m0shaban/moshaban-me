---
slug: improving-arabic-in-global-open-source
status: published
publishDate: "2026-12-15"
category: engineering
featured: false
cover: "/assets/articles/cover-opensource-docs.jpg"
sourceNote_ar: "توثيق تجربة مساهمة هندسية حقيقية في مكتبة pypdf العالمية (PR #4686) وحزم عربية مفتوحة المصدر"
sourceNote_en: "Documenting a real upstream engineering contribution to py-pdf/pypdf (#4686) and open-source Arabic tooling"
title_ar: "توطين التكنولوجيا من الجذور: ليه لازم نشارك في تطوير الأدوات العالمية لدعم العربية؟"
title_en: "Localizing Technology at the Roots: Why Arabic Engineers Must Contribute Upstream"
excerpt_ar: "قصة إصلاح فك تشفير الرموز العربية /afii في مكتبة pypdf العالمية وفق معيار ISO/IEC 10036، ولماذا يختصر المصدر المفتوح سنوات على كل مطوري المنطقة."
excerpt_en: "Inside fixing ISO/IEC 10036 Arabic /afii glyph decoding in py-pdf/pypdf (#4686) and why upstream open-source work elevates the entire Arabic ecosystem."
readTime_ar: "7 دقائق قراءة"
readTime_en: "7 min read"
relatedUrl: "https://github.com/py-pdf/pypdf/pull/4686"
relatedLabel: "py-pdf/pypdf#4686"
---
كتير من المطورين والشركات في العالم العربي بيشتكوا يومياً إن الأدوات العالمية بتبوّظ النصوص العربية: ملفات PDF بتطلع حروفها متقطعة ومقلوبة، ومستندات Word بيتلخبط فيها اتجاه الـ RTL، ونماذج الذكاء الاصطناعي بتغلط في الأرقام العربية. لكن السؤال الصعب: **بدل ما نشتكي أو نكتب ترقيعات مؤقتة جوه كل مشروع لوحده، ليه ما نصلّحش المشكلة في الجذر داخل المكتبات العالمية المفتوحة المصدر نفسها؟**

مؤخراً فتحت مساهمة هندسية مباشرة (`PR #4686`) في مكتبة **`pypdf`** العالمية (أشهر مكتبة Python لقراءة ملفات PDF، عليها ملايين التحميلات شهرياً وأكثر من 10 آلاف نجمة على GitHub) لحل مشكلة مفتوحة بقالها سنين (Issue `#1381`) خاصة بالملفات العربية القديمة.

[diagram:arabic-pdf-pipeline]

## إيه كانت المشكلة الحقيقية في ملفات PDF العربية القديمة؟

كتير من الوثائق الرسمية، والكتب المطبوعة، وتقارير الجامعات والهيئات العربية المصدّرة بخطوط TrueType/Type1 قديمة ما بيكونش فيها جدول `/ToUnicode CMap`. لما أي برنامج بيحاول يقرأها، بيلاقي أسماء رموز (Glyph Names) طبقاً لمعيار **ISO/IEC 10036 (AFII)** من النطاق `/afii62753` لحد `/afii62841` — ولأن قائمة Adobe الافتراضية (`glyphlist.txt`) ما بتغطيش النطاق ده، كانت النتيجة نص مشوه مليان أسماء `/afii62764/afii62824/...` بدل الكلام العربي!

## كيف اشتغلنا على الإصلاح الهندسي المنهجي؟

في المساهمة المفتوحة المصدر مع مراجعي المكتبة العالميين، ما ينفعش تخمّن حرف واحد. مشينا بخطوات علمية دقيقة:

- **بناء خريطة كاملة متصلة من 89 رمزاً:** ربطنا كل رمز في النطاق `/afii62753`–`/afii62841` بقيمته الدقيقة في Unicode Arabic Presentation Forms-B (`U+FE82`–`U+FEFC`) استناداً للمصدر المعياري الرسمي **سجل ISO/IEC 10036 (`10036ra.org`)**.
- **مراجعة دقيقة لأدق الحالات الخلافية:** أثناء المراجعة التقنية مع مجتمع `pypdf` (`@Master-Norna` و `@stefan6419846`)، راجعنا الرمز `/afii62814` الذي كان فيه تكرار خاطئ في بعض قوائم IBM القديمة، وتم حسمه وتصحيحه بدقة إلى `U+FEDB` (حرف الكاف في بداية الكلمة `kafinitialarabic`) لتكتمل القائمة الـ 89 بلا أي فجوة.
- **اختبار حقيقي على ملف عربي واقعي (`02voc.pdf`):** بدل الاكتفاء باختبارات نظرية، تحققنا من استخراج النص العربي الفعلي في الصفحة الثانية (الشكل 2.2) بحيث اختفت كل رموز `/afii` وخرجت الجملة العربية كاملة ومقروءة.

## ليه المساهمة في المصدر المفتوح استثمار استراتيجي لينا كعرب؟

| الفائدة | أثر الترقيعة الخاصة (Private Patch) | أثر الإصلاح في المصدر المفتوح (Upstream PR) |
|---|---|---|
| عدد المستفيدين | مشروع واحد فقط داخل شركتك | ملايين المطورين والشركات والجامعات العربية |
| الصيانة المستقبلية | تنكسر مع كل تحديث للمكتبة | تُصان وتُختبر تلقائياً في CI المكتبة للأبد |
| السمعة الهندسية | غير مرئية للسوق العالمي | دليل موثق ومراجع عالمياً على الكفاءة الهندسية |
| دعم الذكاء الاصطناعي | يظل الـ RAG العربي ضعيفاً عالمياً | تتحسن دقة أدوات الـ RAG العربية في كل مكان |

> توطين التكنولوجيا الحقيقي يبدأ حين ينتقل المهندس العربي من مقعد المستهلك الشاكي إلى مقعد المساهم الذي يضبط المعايير العالمية بيده.

## الخطوة القادمة للمطورين والشركات العربية

لو واجهت مشكلة متكررة مع اللغة العربية في أي أداة مفتوحة المصدر (PDF، OCR، DOCX، أو فهرسة)، وثّقها بملف اختبار صغير واضح وافتح Pull Request نظيف. نفس المبدأ ده هو اللي بنينا عليه أدواتنا المفتوحة المنشورة على PyPI و npm مثل `arabic-pdf-rag` و `arabic-docx-healer` و `ai-io-guard` و `mena-domain-primitives`.

---EN---

Developers and organizations across the Arab world complain daily that global software mishandles Arabic: PDF extractors output broken reversed characters, Word processors scramble RTL layouts, and AI pipelines misread Arabic numbers. Instead of writing isolated private workarounds in every project, **fixing the root defect upstream inside global open-source libraries upgrades the entire Arabic ecosystem at once.**

I recently submitted an upstream engineering fix (`PR #4686`) to **`pypdf`** (Python's most widely deployed PDF library, with millions of monthly downloads and 10k+ GitHub stars) to resolve a long-standing Arabic extraction defect (`Issue #1381`).

[diagram:arabic-pdf-pipeline]

## What Actually Broke Legacy Arabic PDFs?

Many official Arabic reports, academic papers, and archived documents built with legacy TrueType/Type1 fonts omit a `/ToUnicode` CMap. Instead, they store **ISO/IEC 10036 (AFII)** glyph names across `/afii62753`–`/afii62841`. Because Adobe's standard `glyphlist.txt` omits those Arabic positional forms, extractors dumped raw `/afii62764/afii62824` strings instead of readable Arabic.

## Inside the Upstream Verification Process

Upstream maintainers rightly demand rigor—zero guesswork:

- **Complete 89-entry contiguous table:** Mapped `/afii62753`–`/afii62841` to Unicode Arabic Presentation Forms-B (`U+FE82`–`U+FEFC`) directly against the authoritative **ISO/IEC 10036 Registry (`10036ra.org`)**.
- **Collaborative peer review:** Working with `pypdf` reviewers (`@stefan6419846` and `@Master-Norna`), we resolved an upstream duplicate artifact on `/afii62814` (confirming `U+FEDB`, `ARABIC LETTER KAF INITIAL FORM`) and tightened docstring citations.
- **Real-world regression test (`02voc.pdf`):** Verified on an authentic multi-page Arabic PDF from issue `#1381` that zero raw `/afii` tokens remain and the full Arabic figure caption extracts cleanly.

## Private Workaround vs. Upstream Open-Source Fix

| Impact Dimension | Private Local Patch | Upstream Open-Source PR |
|---|---|---|
| Reach | One company's codebase | Millions of developers, universities & pipelines |
| Maintenance | Breaks on every library upgrade | Maintained & tested permanently in upstream CI |
| Engineering Credibility | Invisible externally | Peer-reviewed public proof of mastery |
| Arabic AI Ecosystem | Arabic RAG stays fragile | Improves Arabic RAG quality globally |

> Real technology localization begins when regional engineers move from complaining consumers to upstream contributors shaping global standards.

## Moving Forward

That exact philosophy drives our published open-source tools on PyPI and npm (`arabic-pdf-rag`, `arabic-docx-healer`, `ai-io-guard`, and `mena-domain-primitives`)—solving real Arabic and MENA production problems cleanly at the foundation.
