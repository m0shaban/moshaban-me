---
slug: why-rag-fails-on-arabic-documents
status: published
publishDate: "2026-12-21"
category: enterprise-ai
featured: true
cover: "/assets/articles/cover-opensource-docs.jpg"
title_ar: "ليه أنظمة البحث الذكي (RAG) بتفشل مع المستندات العربية، وإزاي بنحل المشكلة؟"
title_en: "Why RAG Systems Fail on Arabic Documents and How to Fix Them"
excerpt_ar: "السبب الحقيقي وراء فشل أغلب أنظمة الذكاء الاصطناعي في قراءة العقود واللوائح العربية، مع معمارية الحل العملي خطوة بخطوة."
excerpt_en: "The real engineering reasons behind poor Arabic RAG accuracy in enterprise contracts and archives, and the deterministic pipeline that fixes them."
readTime_ar: "5 دقائق قراءة"
readTime_en: "5 min read"
relatedUrl: "https://github.com/m0shaban/arabic-pdf-rag"
relatedLabel: "arabic-pdf-rag"
---
كتير من الشركات في مصر والخليج بتجرب تبني نظام بحث ذكي (RAG) على عقودها ولوائحها العربية، وبعد أسابيع من الشغل بتتفاجئ إن النظام بيجاوب غلط أو بيخترع أرقام مش موجودة في الملفات.

الخطأ الشائع إن الناس بتلوم نموذج الذكاء الاصطناعي نفسه، مع إن 80% من المشكلة بيحصل قبل ما النص يوصل للنموذج أصلاً: في مرحلة استخراج النص العربي وتقطيعه وفهرسته.

[diagram:arabic-pdf-pipeline]

## فين بالظبط بيحصل الكسر مع المستندات العربية؟

- ملفات PDF العربية القديمة أو المصدّرة من برامج محاسبة بتستخدم خطوط بدون جدول ToUnicode، فبتطلع الحروف رموزاً مكسورة مثل `/afii` أو كلمات مقلوبة من اليسار لليمين.
- النماذج التضمين (Embeddings) المعتمدة على الإنجليزية بتضعف أمام الجذور العربية والتشكيل وتعدد صيغ الكلمة الواحدة (زي «الفاتورة» و«فواتير» و«الفواتير»).
- التقطيع العشوائي حسب عدد الأحرف بيفصل رقم المادة القانونية أو الجدول المالي عن شرطه الأساسي، فبيوصل للنموذج نص ناقص السياق.

## مقارنة بين النهج الافتراضي والنهج الهندسي الصحيح

| المرحلة | النهج الافتراضي الشائع | النهج الهندسي للمستندات العربية |
|---|---|---|
| استخراج النص | قارئ PDF عام بدون معالجة BiDi | فك رموز /afii وتطبيع الهمزات وإعادة ترتيب RTL |
| التقطيع (Chunking) | تقطيع عشوائي كل 500 حرف | تقطيع هيكلي يحترم البنود والجداول والعناوين |
| الاسترجاع | بحث متجهات فقط (Vector-only) | بحث هجين (BM25 + Vectors + Reranking) |
| التحقق | توليد مباشر بدون مرجع | إسناد إلزامي برقم الصفحة والبند قبل الإجابة |

> جودة الإجابة في أنظمة المؤسسات لا تبدأ باختيار أكبر نموذج لغوي، بل بنظافة كل سطر عربي يدخل الفهرس.

## الخلاصة العملية

قبل ما تصرف ميزانية كبيرة على تغيير النموذج اللغوي، افتح النص الخام اللي بيستخرجه نظامك من 10 ملفات عربية حقيقية. لو النص الخام مقلوب أو ناقص جداول، فالحل يبدأ من طبقة الاستخراج والبحث الهجين أولاً.

---EN---

Many enterprises across Egypt and the GCC deploy Retrieval-Augmented Generation (RAG) over Arabic contracts, regulations, and internal archives, only to discover hallucinated numbers and missed clauses in production.

Teams usually blame the LLM, yet roughly 80% of Arabic RAG failures happen before the prompt ever reaches the model: during extraction, chunking, and retrieval.

[diagram:arabic-pdf-pipeline]

## Where Arabic Document Pipelines Actually Break

- Legacy Arabic PDFs and ERP exports often omit ToUnicode CMaps, producing reversed text or raw `/afii` glyph names instead of readable Arabic.
- English-centric embeddings struggle with Arabic root morphology, diacritics, and orthographic variants (Alef/Teh Marbuta normalization).
- Naive fixed-character chunking splits legal articles and financial tables away from their governing conditions.

## Default Pipeline vs. Arabic-First Engineering

| Stage | Default Generic RAG | Arabic-First Enterprise Pipeline |
|---|---|---|
| Text Extraction | Generic PDF parser without BiDi repair | ISO/IEC 10036 /afii decoding, normalization, logical RTL |
| Chunking | Fixed 500-character splits | Structure-aware chunks preserving clauses and tables |
| Retrieval | Vector similarity only | Hybrid search (Arabic BM25 + dense vectors + reranker) |
| Grounding | Free-form generation | Mandatory page and clause citation checks |

> Enterprise RAG accuracy does not start with a larger model; it starts with clean, verified Arabic text entering your index.

## Practical Takeaway

Before upgrading to a heavier model, inspect the raw extracted text from ten real company PDFs. If tables are shattered or words are reversed, fix the extraction and hybrid retrieval layer first.
