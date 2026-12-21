---
slug: hybrid-search-for-arabic-archives
status: published
publishDate: "2027-01-25"
category: engineering
featured: false
cover: "/assets/articles/cover-opensource-docs.jpg"
title_ar: "البحث الهجين (Hybrid Search): لماذا يتفوق الجمع بين البحث بالكلمات والمعنى في الأرشيفات العربية؟"
title_en: "Hybrid Search for Arabic Archives: Combining Lexical Precision and Semantic Recall"
excerpt_ar: "لماذا يفشل البحث الدلالي وحده مع أرقام القرارات والعقود العربية، وكيف يحقق البحث الهجين أعلى دقة استرجاع."
excerpt_en: "Why pure vector search misses exact Arabic contract numbers and clauses, and why BM25 + semantic fusion wins in production."
readTime_ar: "4 دقائق قراءة"
readTime_en: "4 min read"
relatedUrl: "https://github.com/m0shaban/arabic-pdf-rag"
relatedLabel: "arabic-pdf-rag"
---
لما موظف قانوني أو مالي يبحث داخل أرشيف فيه مئات الآلاف من المستندات عن «المادة 14 من اللائحة رقم 2024/88»، البحث بالمتجهات وحده (Vector Search) غالباً بيجيب فقرات قريبة في المعنى لكنها من لائحة تانية تماماً!

[diagram:arabic-pdf-pipeline]

## سر قوة البحث الهجين في العربية

البحث الهجين يجمع بين محركين يكملان بعضهما في نفس الاستعلام:
- **البحث المعجمي (BM25 / Full-Text):** يصطاد الأرقام الدقيقة، وأكواد الأصناف، وأسماء الجهات، وأرقام المواد القانونية بنسبة تطابق 100%.
- **البحث الدلالي (Dense Vectors):** يفهم المعنى حتى لو استخدم الموظف لفظاً مختلفاً (مثلاً بحث عن «شروط الفسخ» والمستند مكتوب فيه «إنهاء التعاقد»).
- **دمج الترتيب (Reciprocal Rank Fusion + Reranker):** يعيد ترتيب النتائج بحيث يظهر المستند الدقيق فعلاً في أول ثلاث نتائج.

> في المستندات العربية الرسمية، الدقة الحرفية للأرقام والتواريخ لا تقل أهمية عن فهم المعنى العام.

## الخلاصة الهندسية

لو بتبني نظام بحث مؤسسي في 2026، لا تعتمد على قاعدة متجهات منفصلة فقط؛ ابدأ بـ PostgreSQL مع Full-Text عربي مطبّع + `pgvector` ودمج RRF، هتحصل على دقة أعلى وبنية أبسط وأسهل في الصيانة.

---EN---

When a legal or finance analyst searches a massive archive for "Article 14 of Regulation 2024/88," pure vector search frequently retrieves semantically similar clauses from the wrong regulation altogether.

[diagram:arabic-pdf-pipeline]

## Why Hybrid Search Wins on Arabic Archives

Hybrid retrieval pairs two complementary engines in a single query:
- **Lexical Search (BM25 / Full-Text):** Captures exact regulation numbers, SKU codes, organization names, and clause IDs with 100% precision.
- **Semantic Search (Dense Vectors):** Understands intent even when synonyms or different phrasing appear across Arabic documents.
- **Rank Fusion (RRF + Reranker):** Combines both ranked lists so the exact governing document rises cleanly into the top three results.

> In official Arabic archives, exact numeric and clause fidelity matters just as much as semantic meaning.

## Engineering Takeaway

Before deploying a separate standalone vector store, combine normalized Arabic Full-Text search with `pgvector` and Reciprocal Rank Fusion inside PostgreSQL for higher accuracy and simpler operations.
