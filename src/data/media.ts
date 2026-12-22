import type { FieldPhotoItem, HonorDocument, TvAppearance } from '@/types';

export const TV_APPEARANCES: TvAppearance[] = [
  {
    id: 'naharak-saeed',
    program: { ar: 'برنامج «نهارك سعيد»', en: '“Naharak Saeed” Show' },
    network: { ar: 'قناة النيل لايف — التلفزيون المصري', en: 'Nile Life TV — Egyptian Television' },
    year: '2024',
    roleTitle: { ar: 'مؤسس مبادرة تكنو إيجيبت', en: 'Founder, Techno Egypt Initiative' },
    summary: {
      ar: 'حوار تلفزيوني كامل حول تأسيس مبادرة تكنو إيجيبت، وبناء بنك الكوادر والأفكار التكنولوجية بالتعاون مع IEEE وجامعة النيل، ونشر الوعي بالأمن القومي التكنولوجي والتحول الرقمي.',
      en: 'Full broadcast interview on founding Techno Egypt, building a youth technology talent bank with IEEE Egypt and Nile University, and advancing technological national security.',
    },
    quote: {
      ar: '«هدفنا بناء أكبر بنك للكوادر والأفكار التكنولوجية والهندسية، ورفع الوعي بالأمن القومي التكنولوجي والتحول الرقمي لكل التخصصات.»',
      en: '“Our goal is building a national talent bank of technical cadres and raising awareness of technological national security across every discipline.”',
    },
    stillSrc: '/assets/gallery/ms_20.jpg',
    youtubeId: 'ijuhLEXahdU',
    youtubeUrl: 'https://youtu.be/ijuhLEXahdU',
  },
  {
    id: 'extra-news',
    program: { ar: 'لقاء «إكسترا نيوز» — مصر الرقمية', en: 'Extra News — Digital Egypt Coverage' },
    network: { ar: 'قناة إكسترا نيوز (Extra News)', en: 'Extra News TV' },
    year: '2025',
    roleTitle: { ar: 'متحدث حول التحول الرقمي ومبادرة سفراء التكنولوجيا لحياة كريمة', en: 'Speaker on Digital Transformation & Tech Ambassadors' },
    summary: {
      ar: 'تغطية إخبارية مباشرة ضمن فعاليات وزارة الاتصالات وتكنولوجيا المعلومات حول إطلاق النموذج التجريبي لمبادرة «سفراء التكنولوجيا لحياة كريمة» ضمن المبادرة الوطنية «سفراء مصر الرقمية».',
      en: 'Broadcast news coverage during MCIT’s launch of the “Technology Ambassadors for Hayah Karima” pilot under the national Digital Egypt Ambassadors initiative.',
    },
    quote: {
      ar: '«نقل التكنولوجيا والوعي الرقمي إلى قلب المجتمع والقرى هو المعنى الحقيقي للتنمية الشاملة.»',
      en: '“Bringing practical technology and digital literacy to communities across Egypt is the real meaning of inclusive development.”',
    },
    stillSrc: '/assets/gallery/ms_21.jpg',
  },
  {
    id: 'masr-el-mostaqbal',
    program: { ar: 'برنامج «مصر المستقبل»', en: '“Masr El-Mostaqbal” (Egypt of the Future)' },
    network: { ar: 'القناة الفضائية المصرية', en: 'Al-Masriya (Egyptian Satellite Channel)' },
    year: '2024',
    roleTitle: { ar: 'مهندس روبوتات ومؤسس مبادرة تكنو إيجيبت', en: 'Robotics Engineer & Techno Egypt Founder' },
    summary: {
      ar: 'حوار حول دور الذكاء الاصطناعي والتكنولوجيا كمعيار فاصل بين الدول النامية والمتقدمة، وكيفية توحيد جهود المبادرات والكيانات الشبابية على رؤية واضحة.',
      en: 'Studio discussion on AI and technology as the defining gap between developing and advanced nations, and aligning youth initiatives around a clear national vision.',
    },
    quote: {
      ar: '«الفرق بين الدول النامية والدول المتقدمة اليوم هو مدى معرفتهم بالتكنولوجيا والذكاء الاصطناعي ومن بدأ الأول.»',
      en: '“The divide between developing and advanced nations today is technological mastery, AI readiness, and who moves first.”',
    },
    stillSrc: '/assets/gallery/ms_17.jpg',
  },
  {
    id: 'alam-mowazi',
    program: { ar: 'برنامج «عالم موازي» (بث مباشر)', en: '“Alam Mowazi” (Live Studio)' },
    network: { ar: 'قناة النيل الثقافية', en: 'Nile Cultural TV' },
    year: '2024',
    roleTitle: { ar: 'مهندس ميكاترونكس · نائب لجنة التدريب المركزية', en: 'Mechatronics Engineer · Central Training Committee Vice Chair' },
    summary: {
      ar: 'حوار مباشر حول تخصص هندسة الميكاترونكس والذكاء الاصطناعي، ونتائج المشروع القومي للتدريب والتأهيل (+10,000 متدرب)، وأهمية الانضباط وتحليل الفجوات التدريبية (TNA).',
      en: 'Live studio interview on Mechatronics & AI careers, scaling the National Training & Qualification Project (10,000+ trainees), and institutional discipline.',
    },
    quote: {
      ar: '«الانضباط هو أساس عملية النجاح؛ وكل المؤسسات التي تعاملنا معها تبحث عن مصلحة الشباب والمواطن المصري.»',
      en: '“Discipline is the foundation of lasting success; every institution we worked with shares the mission of serving youth and citizens.”',
    },
    stillSrc: '/assets/gallery/ms_18.jpg',
  },
  {
    id: 'radio-misr',
    program: { ar: 'استضافات الإذاعة المصرية', en: 'Egyptian National Radio Broadcasts' },
    network: { ar: 'الإذاعة المصرية — حوارات تكنولوجيا وشباب', en: 'Egyptian Radio — Tech & Youth Briefings' },
    year: '2024',
    roleTitle: { ar: 'متحدث تقني وكادر شبابي', en: 'Tech Speaker & Youth Cadre' },
    summary: {
      ar: 'لقاءات إذاعية على الهواء حول دور المبادرات الشبابية في نشر الوعي التكنولوجي وتأهيل الخريجين لسوق العمل الحديث.',
      en: 'Live radio studio interviews discussing youth technical literacy and preparing graduates for the modern digital economy.',
    },
    quote: {
      ar: '«التكنولوجيا أداة تمكين حقيقية لكل شاب مستعد يتعلم ويطوّر تخصصه.»',
      en: '“Technology is a practical force multiplier for every young graduate willing to learn and modernize their field.”',
    },
    stillSrc: '/assets/gallery/ms_40.jpg',
  },
];

export const FIELD_PHOTOS: FieldPhotoItem[] = [
  {
    id: 'saudi-ai-program-2026',
    src: '/assets/media/saudi_ai_program_2026.jpg',
    year: '2026',
    title: {
      ar: 'تنفيذ المحتوى الفني للبرنامج المهني للذكاء الاصطناعي بالمملكة العربية السعودية',
      en: 'Open-Source AI Models Professional Program — Saudi Arabia',
    },
    context: {
      ar: 'لقطة توثيقية من بدء تسجيل وتنفيذ المحتوى العلمي للبرنامج المهني المتخصص في استخدام التقنيات مفتوحة المصدر لتطوير نماذج الذكاء الاصطناعي للمملكة العربية السعودية.',
      en: 'Documentary frame from filming the technical curriculum for a specialized professional program on building AI models with open-source technologies in Saudi Arabia.',
    },
  },
  {
    id: 'mcit-panel',
    src: '/assets/gallery/ms_15.jpg',
    year: 'يوليو 2025',
    title: {
      ar: 'ندوة وزارة الاتصالات مع د. غادة لبيب نائب الوزير',
      en: 'MCIT Panel with Deputy Minister Dr. Ghada Labib',
    },
    context: {
      ar: 'ندوة «واقع وآفاق الرقمنة والذكاء الاصطناعي في مصر» بمقر وزارة الاتصالات وتكنولوجيا المعلومات (6 يوليو 2025).',
      en: 'Featured speaker on “Reality & Horizons of Digitization and AI in Egypt” at MCIT HQ (July 6, 2025).',
    },
  },
  {
    id: 'minister-youth-briefing',
    src: '/assets/gallery/ms_10.jpg',
    year: '2024',
    title: {
      ar: 'عرض مبادرة تكنو إيجيبت على معالي د. أشرف صبحي وزير الشباب والرياضة',
      en: 'Presenting Techno Egypt to H.E. Dr. Ashraf Sobhy, Minister of Youth & Sports',
    },
    context: {
      ar: 'لقاء عرض خطط المبادرة أمام معالي وزير الشباب والرياضة وقيادات الوزارة واتحاد بشبابها.',
      en: 'Formal briefing presenting Techno Egypt’s youth technical training roadmap to the Minister of Youth & Sports and ministry leadership.',
    },
  },
  {
    id: 'egyptian-tax-authority',
    src: '/assets/gallery/ms_03.jpg',
    year: '2025',
    title: {
      ar: 'ورشة الذكاء الاصطناعي بمركز تدريب مصلحة الضرائب المصرية',
      en: 'AI in Finance & Business Workshop — Egyptian Tax Authority',
    },
    context: {
      ar: 'تقديم ورشة «AI in Finance & Business 101: Zero to Hero» بقاعة مركز تدريب مصلحة الضرائب (وزارة المالية).',
      en: 'Delivering “AI in Finance & Business 101: Zero to Hero” at the Egyptian Tax Authority Training Center (Ministry of Finance).',
    },
  },
  {
    id: 'un-habitat-wuf',
    src: '/assets/gallery/ms_28.jpg',
    year: '2024',
    title: {
      ar: 'المشاركة في المنتدى الحضري العالمي (UN-Habitat World Urban Forum)',
      en: 'UN-Habitat World Urban Forum Participation',
    },
    context: {
      ar: 'حضور ومشاركة ضمن فعاليات المنتدى الحضري العالمي للأمم المتحدة حول المدن الذكية والتحول الرقمي المستدام.',
      en: 'Participating in the UN-Habitat World Urban Forum sessions on smart cities and sustainable digital transformation.',
    },
  },
  {
    id: 'omc-libya-shield-stage',
    src: '/assets/gallery/ms_33.jpg',
    year: '2025',
    title: {
      ar: 'التكريم على منصة منظومة عمال مصر مع الوفد الليبي',
      en: 'Official Shield Presentation — OMC Group & Libyan Delegation',
    },
    context: {
      ar: 'تسلّم درع التكريم خلال برنامج الأمن السيبراني وتكنولوجيا المعلومات بمشاركة قيادات عمال مصر والجانب الليبي.',
      en: 'Receiving official honors during the Cybersecurity & IT executive training program with OMC Group and Libyan leadership.',
    },
  },
  {
    id: 'youth-parliament-civic',
    src: '/assets/gallery/ms_50.jpg',
    year: '2024',
    title: {
      ar: 'الإدارة المركزية للبرلمان والتعليم المدني — وزارة الشباب والرياضة',
      en: 'Central Administration for Parliament & Civic Education — Ministry of Youth',
    },
    context: {
      ar: 'تقديم جلسات التوعية التكنولوجية والتمكين الشبابي بالتعاون مع مديرية الشباب والرياضة بالجيزة.',
      en: 'Delivering technology awareness and youth empowerment sessions with the Ministry of Youth & Sports (Giza).',
    },
  },
  {
    id: 'omc-cyber-keynote',
    src: '/assets/gallery/ms_26.jpg',
    year: '2025',
    title: {
      ar: 'محاضرة الأمن السيبراني والتحول الرقمي — مجموعة عمال مصر',
      en: 'Cybersecurity & Digital Transformation Keynote — OMC Group',
    },
    context: {
      ar: 'كلمة رئيسية ضمن البرامج التدريبية الإقليمية للمجموعة بحضور المتدربين والوفود.',
      en: 'Keynote session during regional capacity-building programs at OMC Group.',
    },
  },
  {
    id: 'ieee-genzeurs',
    src: '/assets/gallery/ms_27.jpg',
    year: '2024',
    title: {
      ar: 'هاكاثون GenZeurs — بالشراكة مع IEEE Egypt وجامعة النيل',
      en: 'GenZeurs Hackathon — IEEE Egypt & Nile University',
    },
    context: {
      ar: 'المشاركة والتنظيم التقني في هاكاثون الابتكار الرقمي والإلكترونيات لرواد الأعمال الشباب.',
      en: 'Technical co-organization and mentorship at the GenZeurs digital and electronics pre-startup hackathon.',
    },
  },
  {
    id: 'national-hall-audience',
    src: '/assets/gallery/ms_49.jpg',
    year: '2024–2025',
    title: {
      ar: 'الملتقيات الجماهيرية والمؤتمرات الشبابية الكبرى',
      en: 'National Youth Conferences & Mass Technical Forums',
    },
    context: {
      ar: 'مشاركة وتنظيم فعاليات تدريبية وتأهيلية بحضور مئات الطلاب والمهندسين.',
      en: 'Co-organizing and addressing large-scale national qualification forums across Egyptian governorates.',
    },
  },
  {
    id: 'ai-stage-session',
    src: '/assets/gallery/ms_55.jpg',
    year: '2025',
    title: {
      ar: 'جلسات تطبيقات الذكاء الاصطناعي وبناء الأنظمة',
      en: 'Applied Artificial Intelligence & Systems Keynotes',
    },
    context: {
      ar: 'شرح عملي لكيفية توظيف الذكاء الاصطناعي في الأعمال والهندسة وسوق العمل.',
      en: 'Practical workshops translating AI engineering into real business and industrial workflows.',
    },
  },
  {
    id: 'auditorium-cohort',
    src: '/assets/gallery/ms_37.jpg',
    year: '2024',
    title: {
      ar: 'خريجو وفرق العمل في البرامج التدريبية',
      en: 'Training Cohorts & Engineering Student Teams',
    },
    context: {
      ar: 'صورة جماعية مع إحدى الدفعات المشاركة في برامج التأهيل التكنولوجي والهندسي.',
      en: 'Cohort group photo following applied technology and entrepreneurship workshops.',
    },
  },
  {
    id: 'honors-wall',
    src: '/assets/gallery/ms_16.jpg',
    year: '2025',
    title: {
      ar: 'أرشيف الدروع والتكريمات الرسمية',
      en: 'Archive of Official Shields & Recognitions',
    },
    context: {
      ar: 'لقطة من مقر عرض الدروع والشهادات الصادرة عن الجهات الوطنية والإقليمية.',
      en: 'Inspecting the documented collection of national and regional institutional honors.',
    },
  },
];

export const OFFICIAL_HONORS: HonorDocument[] = [
  {
    id: 'air-force',
    src: '/assets/honors/army_certificate.jpg',
    year: '2026',
    title: {
      ar: 'شهادة تقدير رسمية من القوات الجوية المصرية',
      en: 'Egyptian Air Force Certificate of Appreciation',
    },
    issuer: {
      ar: 'الكتيبة 5 مهندسين مطارات — القوات الجوية المصرية',
      en: '5th Airfield Engineering Battalion — Egyptian Air Force',
    },
    detail: {
      ar: 'تقديراً للأداء الهندسي وتطوير نظام الإمداد والمخازن ونقاط الصرف الداخلي أوفلاين خلال الخدمة الوطنية.',
      en: 'Awarded for engineering an offline-first internal supply, inventory, and POS system during national military service.',
    },
  },
  {
    id: 'syndicate-giza-2026',
    src: '/assets/gallery/ms_04.jpg',
    year: '2026',
    title: {
      ar: 'قرار تشكيل اللجنة الإلكترونية ولجنة شباب المهندسين — نقابة المهندسين بالجيزة (2026)',
      en: 'Official Appointment — Electronic & Young Engineers Committees, Giza Syndicate (2026)',
    },
    issuer: {
      ar: 'نقابة المهندسين المصرية — النقابة الفرعية بالجيزة',
      en: 'Egyptian Syndicate of Engineers — Giza Sub-Syndicate',
    },
    detail: {
      ar: 'الوثيقة الرسمية لتشكيل اللجان النوعية بالنقابة الفرعية بالجيزة لعام 2026 (عضوية اللجنة الإلكترونية إلى جانب لجنة شباب المهندسين).',
      en: 'Official 2026 committee formation record appointing Eng. Mohamed Shaban to both the Electronic Committee and the Young Engineers Committee.',
    },
  },
  {
    id: 'exxonmobil',
    src: '/assets/honors/exxonmobil_award.jpg',
    year: '2024',
    title: {
      ar: 'شهادة تقدير وجائزة إكسون موبيل GESR — منصة Merkato',
      en: 'ExxonMobil GESR Award — Merkato Industrial',
    },
    issuer: {
      ar: 'إكسون موبيل مصر ومؤسسة مصر الخير (GESR)',
      en: 'ExxonMobil Egypt & Misr El-Kheir (GESR)',
    },
    detail: {
      ar: 'تكريم برنامج ريادة الأعمال الصناعية والتكنولوجية عن منصة Merkato الصناعية.',
      en: 'Recognized for industrial SaaS and supply-chain innovation under the GESR entrepreneurship track.',
    },
  },
  {
    id: 'libya-shield',
    src: '/assets/honors/shield_libya.jpg',
    year: '2025',
    title: {
      ar: 'درع وزير العمل الليبي ومنظومة عمال مصر (OMC)',
      en: 'Libyan Minister of Labor & OMC Group Shield',
    },
    issuer: {
      ar: 'د.م/ عبدالله الشارف (وزير العمل الليبي) · م/ هيثم حسين (رئيس عمال مصر)',
      en: 'Libyan Ministry of Labor & Rehabilitation · OMC Group Chairman',
    },
    detail: {
      ar: 'تقديراً لإثراء البرنامج التدريبي في «الأمن السيبراني وتكنولوجيا المعلومات» للكوادر الإقليمية.',
      en: 'Honored for enriching the regional Cybersecurity & Information Technology capacity-building program.',
    },
  },
  {
    id: 'morocco-shield',
    src: '/assets/honors/shield_morocco.jpg',
    year: '2025',
    title: {
      ar: 'درع غرفة التجارة والصناعة والخدمات للدار البيضاء–سطات',
      en: 'Casablanca–Settat Chamber of Commerce Shield (Morocco)',
    },
    issuer: {
      ar: 'المملكة المغربية — غرفة التجارة والصناعة والخدمات (CCISCS)',
      en: 'Kingdom of Morocco — CCISCS',
    },
    detail: {
      ar: 'درع الوفد المغربي الرسمي خلال لقاءات التعاون الصناعي والتحول الرقمي الإقليمي.',
      en: 'Official delegation shield presented during regional industrial and digital-transformation briefings.',
    },
  },
  {
    id: 'tahya-misr',
    src: '/assets/honors/shield_tahya_misr.jpg',
    year: '2024',
    title: {
      ar: 'درع اتحاد طلاب تحيا مصر (تحت رعاية وزير الشباب والرياضة)',
      en: 'Tahya Misr Students Union Shield (Ministry of Youth & Sports)',
    },
    issuer: {
      ar: 'تحت رعاية معالي الدكتور أشرف صبحي — وزير الشباب والرياضة',
      en: 'Under the auspices of H.E. Dr. Ashraf Sobhy, Minister of Youth & Sports',
    },
    detail: {
      ar: 'تقديراً للبصمة المتميزة في العمل العام والبرامج التدريبية خلال موسم أنشطة 2024.',
      en: 'Honored for public service and national student training programs during the 2024 season.',
    },
  },
  {
    id: 'egyptian-board',
    src: '/assets/honors/shield_egyptian_board.jpg',
    year: '2024',
    title: {
      ar: 'درع أكاديمية البورد المصري',
      en: 'Egyptian Board Academy Honor Shield',
    },
    issuer: {
      ar: 'أكاديمية البورد المصري — المنحة المدعمة لطلاب الجامعات',
      en: 'Egyptian Board Academy — University Scholarship Track',
    },
    detail: {
      ar: 'تكريم للمشاركة في تقديم ورش تطبيقات الذكاء الاصطناعي وإدارة الوقت لطلاب الجامعات.',
      en: 'Recognized for delivering applied AI and productivity workshops in the university scholarship program.',
    },
  },
  {
    id: 'ieee-nile-cert',
    src: '/assets/gallery/ms_31.jpg',
    year: '2024',
    title: {
      ar: 'تكريم جامعة النيل وفرع IEEE Egypt',
      en: 'Nile University & IEEE Egypt Recognition',
    },
    issuer: {
      ar: 'جامعة النيل · IEEE Egypt Computer Society & Consultants Network',
      en: 'Nile University · IEEE Egypt',
    },
    detail: {
      ar: 'تكريم رسمي للمشاركة في ورش التحول الرقمي وفعاليات تكنو إيجيبت بجامعة النيل.',
      en: 'Official recognition for co-delivering digital transformation workshops and Techno Egypt tracks at Nile University.',
    },
  },
];
