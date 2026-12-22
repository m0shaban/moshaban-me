import type { Locale, PolicyPillar, TimelineItem } from '@/types';

export const IDENTITY = {
  fullName: {
    ar: 'المهندس محمد شعبان إبراهيم العتماني',
    en: 'Eng. Mohamed Shaban Ibrahim El-Atmani',
  },
  displayName: {
    ar: 'محمد شعبان العتماني',
    en: 'Mohamed Shaban El-Atmani',
  },
  shortName: {
    ar: 'محمد شعبان العتماني',
    en: 'Mohamed Shaban El-Atmani',
  },
  domain: 'moshaban.me',
  emailOfficial: 'm.shaban@nisronix.com',
  emailPress: 'info@nisronix.com',
  whatsapp: 'https://wa.me/201121891913',
  location: {
    ar: 'مدينة 6 أكتوبر، الجيزة، مصر',
    en: '6th of October City, Giza, Egypt',
  },
  links: {
    nisronix: 'https://nisronix.com',
    nisronixGithub: 'https://github.com/nisronix',
    github: 'https://github.com/m0shaban',
    linkedin: 'https://www.linkedin.com/in/msalatmani',
    youtube: 'https://youtube.com/@msalatmani',
    pypi: 'https://pypi.org/user/msalatmani/',
    npm: 'https://www.npmjs.com/~moshaban',
    x: 'https://x.com/mshabanai',
    facebookOfficial: 'https://www.facebook.com/MSAlAtmaniOfficial',
    facebook: 'https://facebook.com/msalatmani',
    technoEgypt: 'https://www.facebook.com/technoegypt0/',
  },
} as const;

export const FAQ_ITEMS = {
  ar: [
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
  ],
  en: [
    {
      q: 'Who is Eng. Mohamed Shaban Ibrahim El-Atmani?',
      a: 'Eng. Mohamed Shaban Ibrahim El-Atmani is an Egyptian Mechatronics and Applied AI Engineer, Founder of Nisronix Systems for custom software and enterprise AI, Founder of the Techno Egypt youth initiative, and a committee member at the Giza Syndicate of Engineers.',
    },
    {
      q: 'What does Nisronix Systems build?',
      a: 'Nisronix Systems engineers custom enterprise software and AI solutions for Egypt and the GCC, including Arabic AI voice and WhatsApp agents, no-API ERP workflow automation, 100%-offline enterprise AI platforms, and digital forensics tooling.',
    },
    {
      q: 'What is the Techno Egypt Initiative?',
      a: 'Techno Egypt is a youth technical initiative founded by Eng. Mohamed Shaban El-Atmani to bridge university education and modern industry in AI, engineering, cybersecurity, and entrepreneurship, running workshops with IEEE and 45+ experts across 20+ Egyptian universities.',
    },
    {
      q: 'How can media outlets, event organizers, or enterprises get in touch?',
      a: 'Press teams, conference organizers, and enterprises can reach out through moshaban.me/press or directly via m.shaban@nisronix.com for interviews and speaking engagements, or via nisronix.com for enterprise software and AI projects.',
    },
  ],
} as const;

export const POLICY_PILLARS: PolicyPillar[] = [
  {
    index: '01',
    title: {
      ar: 'الأمن التكنولوجي وسيادة البيانات',
      en: 'Technological Security & Data Sovereignty',
    },
    thesis: {
      ar: 'بيانات المؤسسات والشركات والجهات الوطنية هي أخطر أصل تملكه اليوم. الاعتماد الكامل على خدمات خارجية غير خاضعة لسيطرتك يخلق نقطة ضعف حقيقية، والبديل هو بناء أنظمة محلية وآمنة تعمل تحت إدارتك الكاملة.',
      en: 'Institutional and national data is today’s most critical strategic asset. Relying entirely on external cloud tools creates unnecessary exposure; the practical answer is local-first, secure systems under full organizational control.',
    },
    actions: {
      ar: [
        'تطوير حلول ذكاء اصطناعي مؤسسية تعمل أوفلاين بالكامل عبر شركة «نسرونكس».',
        'نشر أدوات مفتوحة المصدر لحماية البيانات الحساسة ومنع تسريبها.',
        'نشر الوعي بالأمن السيبراني والأمن القومي التكنولوجي في الجامعات والإعلام.',
      ],
      en: [
        'Building fully offline enterprise AI platforms through Nisronix.',
        'Releasing open-source tools for deterministic data protection and privacy compliance.',
        'Raising public awareness around cybersecurity and technological sovereignty.',
      ],
    },
  },
  {
    index: '02',
    title: {
      ar: 'التحول الرقمي العملي للمؤسسات',
      en: 'Practical Institutional Digital Transformation',
    },
    thesis: {
      ar: 'التحول الرقمي الناجح لا يُقاس بعدد الشاشات ولا العروض التقديمية، بل بمدى قدرته على تقليل الاختناقات اليومية، ورفع كفاءة العمل، والتكامل السلس مع واقع المؤسسة وتشريعاتها.',
      en: 'Real digital transformation is not measured by slide decks, but by how reliably software removes operational bottlenecks, fits real workflows, and works under daily pressure.',
    },
    actions: {
      ar: [
        'المشاركة في أبحاث التطوير المؤسسي وندوات التحول الرقمي بالوزارات والهيئات.',
        'أتمتة العمليات الإدارية والتجارية وأنظمة الـ ERP والـ CRM في شركات ومجموعات صناعية.',
        'تقديم ورش تطبيقية للكوادر المالية والإدارية حول توظيف الذكاء الاصطناعي في العمل اليومي.',
      ],
      en: [
        'Supporting GovTech research and institutional modernization sessions across ministries.',
        'Automating ERP, CRM, and operational workflows for enterprise and industrial groups.',
        'Delivering hands-on AI workshops for finance, operations, and management teams.',
      ],
    },
  },
  {
    index: '03',
    title: {
      ar: 'تأهيل الشباب وربط التعليم بسوق العمل',
      en: 'Youth Empowerment & Market Alignment',
    },
    thesis: {
      ar: 'أكبر ثروة تملكها مصر هي شبابها، لكن الفجوة بين الدراسة النظرية ومتطلبات سوق التكنولوجيا الحديث تحتاج عملاً منظماً يجمع بين التدريب التطبيقي وفتح المجال لكل التخصصات وليس الهندسة وحدها.',
      en: 'Egypt’s greatest asset is its youth, yet closing the gap between university classrooms and modern industry takes structured, applied programs open to students across all disciplines.',
    },
    actions: {
      ar: [
        'تأسيس مبادرة «تكنو إيجيبت» وتنظيم ورش ومسابقات تقنية بالتعاون مع IEEE وجامعة النيل.',
        'المشاركة في قيادة برامج التدريب والتأهيل الشبابي بالتعاون مع وزارة الشباب والرياضة.',
        'العمل عبر نقابة المهندسين لدعم المهندسين الشباب وربطهم بالتقنيات الحديثة وريادة الأعمال.',
      ],
      en: [
        'Founding Techno Egypt and running technical workshops with IEEE and Nile University.',
        'Co-leading national youth qualification programs with the Ministry of Youth & Sports.',
        'Supporting young engineers through syndicate initiatives and entrepreneurship tracks.',
      ],
    },
  },
  {
    index: '04',
    title: {
      ar: 'توطين التكنولوجيا والتعاون العربي',
      en: 'Technology Localization & Regional Collaboration',
    },
    thesis: {
      ar: 'الانتقال من استهلاك البرمجيات المستوردة إلى تطوير أدواتنا وحلولنا العربية هو الطريق الحقيقي للمنافسة إقليمياً وعالمياً، وبناء شراكات صناعية وتقنية قوية بين مصر والعالم العربي.',
      en: 'Moving from consuming imported software to building reliable Arabic and regional technology is how we compete globally and deepen industrial collaboration across the Arab world.',
    },
    actions: {
      ar: [
        'تطوير برمجيات وحلول ذكاء اصطناعي باللغة العربية تخدم السوق المصري والخليجي.',
        'المساهمة المفتوحة المصدر في أدوات ومكتبات عالمية لتحسين دعم اللغة العربية.',
        'المشاركة في برامج تدريب وتبادل خبرات تقنية مع وفود ومؤسسات من ليبيا والمغرب.',
      ],
      en: [
        'Engineering Arabic-native software and AI systems serving Egypt and the GCC.',
        'Contributing upstream open-source fixes that strengthen Arabic document support globally.',
        'Collaborating on technical capacity building with delegations from Libya and Morocco.',
      ],
    },
  },
];

export const FULL_TIMELINE: TimelineItem[] = [
  {
    period: 'الحالي',
    track: 'executive',
    role: {
      ar: 'المؤسس ومدير هندسة الحلول',
      en: 'Founder & Solutions Engineering Lead',
    },
    entity: {
      ar: 'نسرونكس (Nisronix Systems)',
      en: 'Nisronix Systems',
    },
    summary: {
      ar: 'بناء برمجيات مخصصة وحلول ذكاء اصطناعي وأتمتة أعمال ومنصات مؤسسية تعمل أوفلاين للشركات في مصر والخليج.',
      en: 'Building custom software, Arabic AI agents, ERP automation, and offline enterprise platforms for Egypt and the GCC.',
    },
  },
  {
    period: 'الحالي',
    track: 'executive',
    role: {
      ar: 'مهندس حلول ذكاء اصطناعي',
      en: 'AI Solutions Engineer',
    },
    entity: {
      ar: 'مجموعة ALIA للاستشارات الاستراتيجية',
      en: 'ALIA Strategic Consulting (Amer Vision Group)',
    },
    summary: {
      ar: 'تصميم أنظمة ذكاء اصطناعي وتشغيل مؤسسي مؤمّنة ومخصصة لعملاء القطاع الخاص والشركات الكبرى.',
      en: 'Architecting high-assurance, deployed AI systems and institutional operational platforms.',
    },
  },
  {
    period: '2025',
    track: 'institutional',
    role: {
      ar: 'باحث بالمكتب الفني (مكتب نائب الوزير)',
      en: 'Technical Office Researcher (Deputy Minister’s Office)',
    },
    entity: {
      ar: 'وزارة الاتصالات وتكنولوجيا المعلومات',
      en: 'Ministry of Communications & Information Technology',
    },
    summary: {
      ar: 'إعداد دراسات تقنية وتقييم حلول التكنولوجيا الحكومية وأطر الذكاء الاصطناعي ومشاريع التحول الرقمي.',
      en: 'Technical research and evaluation of GovTech frameworks and institutional digital transformation.',
    },
  },
  {
    period: '2024 – 2025',
    track: 'executive',
    role: {
      ar: 'مهندس التحول الرقمي وأنظمة الذكاء الاصطناعي',
      en: 'Digital Transformation & AI Systems Engineer',
    },
    entity: {
      ar: 'مجموعة عمال مصر (OMC) ومنصة Merkato الصناعية',
      en: 'OMC Group & Merkato Industrial',
    },
    summary: {
      ar: 'تطوير أنظمة الأعمال والـ CRM والأتمتة بالمجموعة، وإدارة العمليات التقنية لمنصة Merkato الفائزة بجائزة إكسون موبيل GESR.',
      en: 'Led group CRM/ERP modernization, workflow automation, and operations for Merkato (ExxonMobil GESR award winner).',
    },
  },
  {
    period: '2026',
    track: 'institutional',
    role: {
      ar: 'مهندس أنظمة وتقنية معلومات',
      en: 'Systems & IT Engineer (National Service)',
    },
    entity: {
      ar: 'القوات الجوية المصرية (هندسة المطارات)',
      en: 'Egyptian Air Force (Airfield Engineering)',
    },
    summary: {
      ar: 'تنفيذ أعمال تقنية وتطوير نظام إدارة مخازن ونقاط صرف داخلي يعمل أوفلاين، مع الحصول على شهادة تقدير رسمية.',
      en: 'Executed engineering IT projects and built an offline inventory and POS platform, earning an official Certificate of Merit.',
    },
  },
  {
    period: 'مستمر',
    track: 'civic',
    role: {
      ar: 'العمل العام والنقابي والمبادرات الشبابية',
      en: 'Public Initiatives, Syndicate & Youth Leadership',
    },
    entity: {
      ar: 'نقابة المهندسين بالجيزة · مبادرة تكنو إيجيبت · اتحاد طلاب تحيا مصر',
      en: 'Giza Syndicate of Engineers · Techno Egypt · Tahya Misr Union',
    },
    summary: {
      ar: 'عضو لجنة بنقابة المهندسين بالجيزة، ومؤسس مبادرة تكنو إيجيبت، ورئيس اتحاد طلاب سابق، ومشارك في برامج تدريبية وتقنية للشباب.',
      en: 'Committee member at the Giza Syndicate of Engineers, Founder of Techno Egypt, former Student Union President, and youth mentor.',
    },
  },
];

export const CREDENTIALS_LIST = {
  ar: [
    'أخصائي ذكاء اصطناعي معتمد، أكاديمية هواوي للمواهب والمعهد القومي للاتصالات (NTI)',
    'مطور ذكاء اصطناعي توليدي ونماذج لغوية، الأمم المتحدة (IOM) و Sprints',
    'برنامج القيادة التنفيذية للقيم، الأكاديمية الوطنية للتدريب (NTA)',
    'سفير التنمية المستدامة والحوكمة، وزارة التخطيط والتنمية الاقتصادية',
    'التصنيع والتصميم الرقمي، جامعة ولاية نيويورك (SUNY Buffalo)',
    'الأنظمة المدمجة وإنترنت الأشياء، جامعة كاليفورنيا إيرفين (UC Irvine)',
    'التمويل في ريادة الأعمال، الغرفة الإسلامية للتجارة والصناعة (ICCD)',
    'الروبوتات والأتمتة الصناعية المتقدمة، نقابة المهندسين المصرية',
  ],
  en: [
    'Certified AI Specialist, Huawei ICT Talent Academy & National Telecommunication Institute (NTI)',
    'Generative AI & LLM Developer, United Nations (IOM) & Sprints',
    'Executive Value Leadership Program, National Training Academy (NTA)',
    'Sustainable Development & Governance Ambassador, Ministry of Planning & Economic Development',
    'Digital Manufacturing & Design, State University of New York (SUNY Buffalo)',
    'Embedded Systems & IoT Specialization, University of California, Irvine (UC Irvine)',
    'Finance in Entrepreneurship, Islamic Chamber of Commerce, Industry & Agriculture (ICCD)',
    'Advanced Industrial Robotics & Automation, Egyptian Engineers Syndicate',
  ],
} as const;

export const SITE_COPY = {
  ar: {
    brandSub: 'الموقع الرسمي · moshaban.me',
    nav: {
      home: 'الرئيسية',
      biography: 'السيرة والمسيرة',
      vision: 'الرؤية والملفات',
      initiatives: 'المبادرات والأعمال',
      media: 'المركز الإعلامي',
      articles: 'المقالات',
      press: 'المكتب الإعلامي',
    },
    hero: {
      kicker: 'مهندس · مصر',
      roles:
        'مهندس ميكاترونكس وذكاء اصطناعي · مؤسس «نسرونكس»',
      summary:
        'بنسعى نبني تكنولوجيا حقيقية بإتقان تنفع الناس ومؤسساتنا، ونشارك اللي بنعرفه مع الشباب بصدق. بين تأسيس «نسرونكس» للبرمجيات والذكاء الاصطناعي والعمل العام والمبادرات الشبابية، لسه في أول الطريق وبنتعلّم كل يوم، والنية واضحة: عمل متقن، وأثر نافع، والتوفيق دايماً من عند ربنا.',
      quote:
        '«الفرق بين الدول النامية والدول المتقدمة اليوم لم يعد الصناعة وحدها، بل مدى امتلاكها للتكنولوجيا والذكاء الاصطناعي ومن يبدأ أولاً. وعندنا عقول شابة قادرة تضع مصر في مصاف الدول المتقدمة برؤية واضحة وانضباط حقيقي.»',
      quoteCite: 'من لقاء برنامج «مصر المستقبل»، الفضائية المصرية',
      ctaBio: 'تعرّف على مسيرتي',
      ctaMedia: 'اللقاءات والتكريمات',
      ctaPress: 'تواصل ودعوات',
      portraitSub: 'مهندس ميكاترونكس وذكاء اصطناعي · مصر',
    },
    home: {
      dispatchLabel: 'أحدث مقال منشور',
      dispatchCta: 'قراءة المقال',
      dimsKicker: 'الصورة الكاملة',
      dimsTitle: 'ثلاثة مسارات بتكمّل بعضها',
      dims: [
        {
          num: '01',
          title: 'العمل العام وخدمة المجتمع',
          body: 'حضور فعلي في الملفات اللي بتهم البلد والشباب، من نقابة المهندسين وندوات الوزارات والاتحادات الشبابية، لتبني ملف التحول الرقمي والأمن القومي التكنولوجي بلغة عملية قريبة من الناس.',
          cta: 'استعراض الرؤية والملفات',
          to: '/vision',
        },
        {
          num: '02',
          title: 'بناء الشركات والأنظمة',
          body: 'تأسيس شركة «نسرونكس» للبرمجيات المخصصة وحلول الذكاء الاصطناعي وأتمتة الأعمال في مصر والخليج، إلى جانب خبرة ميدانية في التحول الرقمي للمؤسسات والشركات الصناعية.',
          cta: 'تصفح المبادرات والأعمال',
          to: '/initiatives',
        },
        {
          num: '03',
          title: 'الهندسة والمصدر المفتوح',
          body: 'لأن الفكرة الحقيقية بتبان في التنفيذ: مشاريع وأدوات مفتوحة المصدر منشورة عالمياً، ومساهمات هندسية لتحسين دعم اللغة العربية وأمان البيانات في أنظمة الذكاء الاصطناعي.',
          cta: 'عرض الأعمال الهندسية',
          to: '/initiatives',
        },
      ],
      visionKicker: 'أفكار وملفات شغال عليها',
      visionTitle: 'أربعة محاور أساسية',
      visionMore: 'قراءة التفاصيل كاملة',
      mediaKicker: 'الظهور الإعلامي والتوثيق',
      mediaTitle: 'مختارات من اللقاءات والفعاليات والتكريمات',
      mediaMore: 'دخول المركز الإعلامي الكامل',
      articlesKicker: 'مقالات وأفكار',
      articlesTitle: 'أحدث المقالات والكتابات',
      articlesMore: 'جميع المقالات',
    },
    biography: {
      kicker: 'السيرة الذاتية',
      title: 'السيرة والمسيرة',
      lede: 'مهندس ميكاترونكس وحلول ذكاء اصطناعي، أعمل على بناء أنظمة تشغيلية آمنة للمؤسسات والمشاركة في ملفات التحول الرقمي وتأهيل الشباب.',
      factsTitle: 'ملخص سريع',
      facts: [
        { k: 'التعليم', v: 'بكالوريوس هندسة الميكاترونكس' },
        { k: 'التخصص', v: 'هندسة البرمجيات والذكاء الاصطناعي والتحول الرقمي' },
        { k: 'العمل العام والنقابي', v: 'عضو لجنة بنقابة المهندسين بالجيزة · رئيس اتحاد طلاب سابق' },
        { k: 'برامج وتأهيل', v: 'أكاديمية هواوي للمواهب و NTI · الأمم المتحدة (IOM) · الأكاديمية الوطنية للتدريب · وزارة التخطيط' },
      ],
      timelineTitle: 'الخبرات والمسيرة المهنية',
      credentialsTitle: 'شهادات وبرامج مختارة',
    },
    vision: {
      kicker: 'رؤية ومنهج عمل',
      title: 'الرؤية والملفات',
      lede: 'أربعة محاور عملية تجمع بين الفهم الهندسي والواقع المؤسسي في مصر والعالم العربي، بعيداً عن التنظير.',
      actionLabel: 'خطوات ومنجزات فعلية:',
    },
    initiatives: {
      kicker: 'الأعمال والمبادرات',
      title: 'المبادرات والأعمال الهندسية',
      lede: 'ملخص للشركات والمبادرات الشبابية التي أسستها، وأبرز الأنظمة التشغيلية والأدوات المفتوحة المصدر التي أعمل عليها.',
      flagshipsTitle: 'الكيانات والمبادرات الرئيسية',
      systemsTitle: 'نماذج من الأنظمة والمشاريع المنفّذة',
      ossTitle: 'المصدر المفتوح والمساهمات العالمية',
      ossSub: 'أدوات وحزم برمجية منشورة ومفتوحة للجميع على GitHub و PyPI و npm.',
    },
    media: {
      kicker: 'المركز الإعلامي والتوثيق',
      title: 'اللقاءات والفعاليات والتكريمات',
      lede: 'أرشيف مختار من اللقاءات التلفزيونية والإذاعية، والمشاركات الوزارية والميدانية، والشهادات والدروع الرسمية.',
      tvTitle: 'اللقاءات التلفزيونية والإذاعية',
      watchYoutube: 'مشاهدة الحلقة على يوتيوب',
      photosTitle: 'الفعاليات الوزارية والميدانية',
      honorsTitle: 'الشهادات والوثائق والدروع الرسمية',
      close: 'إغلاق',
    },
    articles: {
      kicker: 'مقالات وأفكار',
      title: 'المقالات والكتابات',
      lede: 'مقالات مختصرة وعملية حول التكنولوجيا، والذكاء الاصطناعي في المؤسسات، وتأهيل الشباب لسوق العمل الحديث.',
      back: 'العودة إلى جميع المقالات',
      related: 'رابط تقني مرتبط',
    },
    press: {
      kicker: 'المكتب الإعلامي والتواصل',
      title: 'المكتب الإعلامي والتواصل',
      lede: 'للصحفيين ومنظمي الفعاليات والمؤسسات والشركات: نبذة رسمية جاهزة للنشر، وقنوات التواصل المباشرة للدعوات والتعاون.',
      bioShortTitle: 'نبذة رسمية مختصرة (جاهزة للنشر)',
      bioShort:
        'المهندس محمد شعبان إبراهيم العتماني، مهندس ميكاترونكس وذكاء اصطناعي، ومؤسس شركة «نسرونكس» لهندسة البرمجيات وحلول الذكاء الاصطناعي، ومؤسس مبادرة «تكنو إيجيبت»، وعضو لجنة بنقابة المهندسين بالجيزة. شارك في برامج تأهيل شبابية وتقنية لآلاف الطلاب والمهندسين، وقدّم جلسات وندوات متخصصة في وزارة الاتصالات ومصلحة الضرائب، وله عدد من التكريمات الوطنية والإقليمية.',
      copyBio: 'نسخ النبذة الرسمية',
      copied: 'تم النسخ',
      downloadPortrait: 'تحميل الصورة الرسمية',
      channelsTitle: 'قنوات التواصل الرسمية',
      formTitle: 'دعوة أو طلب تعاون',
      name: 'الاسم والجهة',
      track: 'موضوع التواصل',
      tracks: [
        'دعوة إعلامية أو لقاء صحفي / تلفزيوني',
        'دعوة مؤتمر أو ندوة أو ورشة عمل',
        'مشروع برمجيات أو ذكاء اصطناعي (نسرونكس)',
        'شراكة شبابية أو مبادرة تدريبية',
      ],
      details: 'ملخص سريع للتفاصيل',
      sendEmail: 'إرسال عبر البريد الرسمي',
      sendWhatsapp: 'تواصل عبر واتساب',
      note: 'تُفتح رسالتك منظمة مباشرة عبر البريد أو واتساب بدون نماذج تتبع خارجية.',
    },
    footer: {
      rights: 'الموقع الرسمي للمهندس محمد شعبان إبراهيم العتماني · moshaban.me',
    },
  },
  en: {
    brandSub: 'Official Website · moshaban.me',
    nav: {
      home: 'Home',
      biography: 'Biography',
      vision: 'Vision',
      initiatives: 'Initiatives',
      media: 'Media',
      articles: 'Writing',
      press: 'Press',
    },
    hero: {
      kicker: 'Engineer · Egypt',
      roles:
        'Mechatronics & Applied AI Engineer · Founder of Nisronix',
      summary:
        'Striving to build dependable software and AI with genuine craft that serves people and institutions, while sharing what we learn honestly with young engineers. Between founding Nisronix Systems and public youth initiatives, we are still early in the journey, learning every day with a clear intention: sincere work, lasting benefit, and trusting God for guidance and impact.',
      quote:
        '“The divide between developing and advanced nations today is no longer industry alone, but technological mastery, AI readiness, and who starts first. With clear vision and real discipline, our youth can place Egypt among leading nations.”',
      quoteCite: 'From “Masr El-Mostaqbal”, Egyptian Satellite Channel (Al-Masriya)',
      ctaBio: 'Biography & Experience',
      ctaMedia: 'Media & Honors',
      ctaPress: 'Press & Contact',
      portraitSub: 'Mechatronics & Applied AI Engineer · Egypt',
    },
    home: {
      dispatchLabel: 'Latest Essay',
      dispatchCta: 'Read essay',
      dimsKicker: 'Full Picture',
      dimsTitle: 'Three Connected Tracks',
      dims: [
        {
          num: '01',
          title: 'Public Work & Civic Impact',
          body: 'Active participation in files that matter to youth and institutions, across the Engineers Syndicate, ministerial sessions, and national youth programs.',
          cta: 'Explore Vision & Files',
          to: '/vision',
        },
        {
          num: '02',
          title: 'Company & Systems Building',
          body: 'Founder of Nisronix for custom software, Arabic AI agents, ERP automation, and offline enterprise platforms serving Egypt and the GCC.',
          cta: 'Explore Initiatives & Work',
          to: '/initiatives',
        },
        {
          num: '03',
          title: 'Engineering & Open Source',
          body: 'Backing ideas with live execution: published open-source packages and upstream contributions improving Arabic language support and AI data security.',
          cta: 'View Engineering Work',
          to: '/initiatives',
        },
      ],
      visionKicker: 'Core Focus Areas',
      visionTitle: 'Four Practical Pillars',
      visionMore: 'Read full vision',
      mediaKicker: 'Media & Recognition',
      mediaTitle: 'Selected Broadcasts, Events & Honors',
      mediaMore: 'Open full Media Center',
      articlesKicker: 'Essays & Notes',
      articlesTitle: 'Recent Writing',
      articlesMore: 'All articles',
    },
    biography: {
      kicker: 'Biography',
      title: 'Biography & Experience',
      lede: 'Mechatronics and Applied AI Engineer focused on secure enterprise systems, institutional digital transformation, and youth technical initiatives.',
      factsTitle: 'Profile Overview',
      facts: [
        { k: 'Education', v: 'B.Sc. in Mechatronics Engineering' },
        { k: 'Focus', v: 'Software, Enterprise AI & Digital Transformation' },
        { k: 'Public & Syndicate', v: 'Giza Syndicate of Engineers · Former Student Union President' },
        { k: 'Programs & Training', v: 'Huawei Talent Academy & NTI · UN (IOM) · National Training Academy · Ministry of Planning' },
      ],
      timelineTitle: 'Experience & Public Roles',
      credentialsTitle: 'Selected Credentials & Programs',
    },
    vision: {
      kicker: 'Vision & Focus',
      title: 'Vision & Core Files',
      lede: 'Four practical pillars connecting engineering depth with real institutional and youth priorities across Egypt and the region.',
      actionLabel: 'Concrete work on the ground:',
    },
    initiatives: {
      kicker: 'Ventures & Initiatives',
      title: 'Initiatives & Engineering Work',
      lede: 'An overview of the companies and youth initiatives I founded, alongside selected deployed systems and open-source tools.',
      flagshipsTitle: 'Core Entities & Initiatives',
      systemsTitle: 'Selected Deployed Systems',
      ossTitle: 'Open-Source Tools & Contributions',
      ossSub: 'Public packages and upstream engineering contributions on GitHub, PyPI, and npm.',
    },
    media: {
      kicker: 'Media Center',
      title: 'Broadcasts, Events & Honors',
      lede: 'Selected television and radio interviews, ministerial and field appearances, and official certificates and shields.',
      tvTitle: 'Television & Radio Interviews',
      watchYoutube: 'Watch interview on YouTube',
      photosTitle: 'Ministerial & Field Appearances',
      honorsTitle: 'Official Certificates, Documents & Shields',
      close: 'Close',
    },
    articles: {
      kicker: 'Writing',
      title: 'Articles & Essays',
      lede: 'Concise essays on technology, practical enterprise AI, and preparing young graduates for modern industry.',
      back: 'Back to all articles',
      related: 'Related link',
    },
    press: {
      kicker: 'Press & Contact',
      title: 'Press Kit & Contact',
      lede: 'For journalists, event organizers, institutions, and companies: copy-ready biography, official portrait, and direct inquiry channels.',
      bioShortTitle: 'Official Short Bio (Press-Ready)',
      bioShort:
        'Eng. Mohamed Shaban Ibrahim El-Atmani is a Mechatronics and Applied AI Engineer, Founder of Nisronix Systems for custom software and AI engineering, Founder of Techno Egypt, and a committee member at the Giza Syndicate of Engineers. He has led youth technical programs reaching thousands of students, delivered specialized sessions at MCIT and the Egyptian Tax Authority, and received national and regional recognitions.',
      copyBio: 'Copy official bio',
      copied: 'Copied',
      downloadPortrait: 'Download official portrait',
      channelsTitle: 'Official Channels',
      formTitle: 'Invitations & Inquiries',
      name: 'Name & Organization',
      track: 'Inquiry Type',
      tracks: [
        'Media Interview / Press Request',
        'Conference, Panel or Institutional Workshop',
        'Custom Software / AI Project (Nisronix)',
        'Youth Initiative or Training Partnership',
      ],
      details: 'Brief summary',
      sendEmail: 'Send via Official Email',
      sendWhatsapp: 'Message on WhatsApp',
      note: 'Opens directly in your email client or WhatsApp with your summary pre-filled.',
    },
    footer: {
      rights: 'Official Website of Eng. Mohamed Shaban Ibrahim El-Atmani · moshaban.me',
    },
  },
} as const;

export function getSiteCopy(locale: Locale) {
  return SITE_COPY[locale];
}
