---
title: "ملف الأعمال"
description: "مهندسة برمجيات · Angular · TypeScript · Full Stack"
summary: >-
  مهندسة برمجيات بخبرة مهنية تقارب 4 سنوات في بناء تطبيقات الويب، باستخدام Angular وTypeScript بشكل أساسي،
  إلى جانب خبرة في تطوير تطبيقات الـ Full-Stack والخدمات الخلفية (Backend).
  أستمتع بفهم النظام ككل — من الواجهة والمعمارية البرمجية، إلى الـ APIs والبيانات والاختبارات والأداء والنشر.
  وقد توسّعت اهتماماتي تدريجياً لتتجاوز التطوير البرمجي اليومي نحو الأمن السيبراني، والأنظمة الذكية، وهندسة الحاسوب، والبحث العلمي.

experience:
  - role: "مهندسة برمجيات"
    company: "Beno Technologies"
    location: "الإمارات، دبي — عن بُعد"
    period: "Sep 2022 – Present"
    bullets:
      - "تطوير وصيانة تطبيقات ويب متكاملة (Production-ready) باستخدام Angular و Astro"
      - "قيادة استراتيجيات SEO التقني (Technical SEO) بما يشمل الـ Meta Tags، البيانات المنظمة (Structured Data)، وتحسين الكلمات المفتاحية، مما ساهم في تصدر الصفحات المستهدفة لنتائج البحث الأولى"
      - "تحسين أداء الصفحات وكفاءة سرعة التحميل بنسبة تتراوح بين 10% إلى 20%"
      - "إدارة المحتوى الديناميكي وربطه باستخدام منصات الـ CMS مثل Strapi و Frontmatter"
      - "تحليل الأداء الرقمي وتوجيه التحسينات التقنية بناءً على بيانات Google Search Console و GA4"
      - "التعاون المشترك مع فرق تطوير الخلفية (Backend)، التصميم، والـ SEO لتسليم الميزات البرمجية بكفاءة عالية"
      - "المساهمة في أتمتة وكتابة الاختبارات باستخدام Karma و Spectator و Cypress و Playwright"
      - "إدارة مستودعات الكود البرمجي ضمن بيئة الـ Monorepo باستخدام Bitbucket و Git submodules"
      - "توظيف أدوات الذكاء الاصطناعي (AI tools) لتسريع سير عمل التطوير وتصحيح الأخطاء (Debugging)"

projects:
  - name: "لوحة تحليلات SEO"
    type: "Full-Stack"
    stack: ["Angular", "TypeScript", "Hono", "Cloudflare Workers", "D1 (SQLite)", "Technical SEO"]
    description: >-
      أداة ويب لتحليل الـ SEO، تقوم بتقييم الصفحات والبيانات الوصفية (Metadata) وبيانات Open Graph
      والروابط الأساسية (Canonical URLs) ومؤشرات إمكانية الوصول (Accessibility) وغيرها من عوامل الـ SEO التقني.
      تستخرج العناصر الأساسية لأي رابط وتقيّمها برقم من 0 إلى 100، مع سجل للتحليلات السابقة،
      ومخططات بيانية للمقارنة، وتتبع التغييرات في النتائج، وتقارير قابلة للمشاركة، وتصدير البيانات بصيغة JSON.
      تعمل الواجهة البرمجية على Cloudflare Workers مع قاعدة بيانات D1، وتجلب الصفحات عبر حماية من هجمات SSRF.
    repo: "https://github.com/malakh727/seo-dashboard"
    liveUrl: "https://seo-dashboard.malak-hasan727.workers.dev/"
  - name: "دراسة أمان الكود المولّد بالذكاء الاصطناعي"
    type: "Research"
    stack: ["AI", "Security", "Research", "JavaScript"]
    description: >-
      مشروع بحثي يدرس الثغرات الأمنية في كود الويب المولّد بالذكاء الاصطناعي، من خلال مجموعة موسّعة
      من حالات الاختبار (Test Cases) وتحليل أمني منهجي.
    repo: "https://github.com/malakh727/ai-code-security-study"
    liveUrl: null
  - name: "متتبع القراءة"
    type: "Frontend"
    stack: ["React", "Next.js", "TypeScript", "Zustand", "Tailwind"]
    description: >-
      تطبيق شخصي (Client-side) لتتبع قراءة الكتب والمقالات وغيرها، يستكشف أساليب تطوير React الحديثة،
      وإدارة حالة التطبيق (State)، وتجربة المستخدم. يدعم تصنيف الكتب في رفوف شخصية
      (أريد القراءة / أقرأ الآن / تم الانتهاء)، التقييم بنظام النجوم، تتبع تقدم القراءة،
      والبحث الفوري عن الكتب عبر Open Library API.
    repo: "https://github.com/malakh727/reading-tracker"
    liveUrl: "https://reading-tracker-6gf.pages.dev/"
  - name: "Jobbr"
    type: "Frontend"
    stack: ["React", "TypeScript", "Vite", "Tailwind", "Zustand", "i18next", "Cloudflare Pages"]
    description: >-
      منصة للوظائف عن بُعد بلغتين (العربية والإنجليزية)، تنعكس واجهتها بالكامل عند التبديل إلى العربية (RTL)،
      وتدعم الوضعين الفاتح والداكن. تعرض وظائف حقيقية من Himalayas API عبر وسيط (Proxy) صغير يعمل كـ
      Cloudflare Pages Function، مع حفظ الوظائف المفضلة، ونموذج تقديم مرفق بالسيرة الذاتية مع التحقق من
      المدخلات (React Hook Form + Zod)، وصفحة لمتابعة الطلبات. التقديم تجريبي، ولا يُرسَل أي شيء إلى أصحاب العمل.
    repo: "https://github.com/malakh727/jobber"
    liveUrl: "https://jobber-d35.pages.dev/"
  - name: "Wing Meets Star"
    type: "Personal Project"
    stack: ["Astro", "Web"]
    description: >-
      مساحتي الرقمية الشخصية — حيث تلتقي البرمجة بالكتابة والفضول، وكل ما أعود إليه مراراً.
    repo: "https://github.com/malakh727/wing-meets-star"
    liveUrl: "https://wing-meets-star.pages.dev/"
  - name: "In-One-Touch"
    type: "Full-Stack"
    stack: ["React", "Node.js", "PostgreSQL", "Docker", "Express.js"]
    description: >-
      لوحة تحكم IoT متكاملة تعتمد على واجهة أمامية بـ React وواجهة برمجية REST API بـ Node.js/Express، 
      مدعومة بقاعدة بيانات PostgreSQL عبر Prisma ORM. التطبيق مغلّف بالكامل باستخدام Docker ومنشور على منصة Railway، 
      ويشمل إعدادات الـ CORS، التحقق من المدخلات (Validation)، ونقاط فحص سلامة النظام (Health checks).
    repo: "https://github.com/malakh727/in-one-touch"
    liveUrl: null
  - name: "TaskFlow"
    type: "Full-Stack"
    stack: ["Angular", "ASP.NET Core", "TypeScript", "Entity Framework"]
    description: >-
      نظام CRUD متكامل لإدارة المهام، يعتمد على واجهة أمامية باستخدام Angular 17 (Standalone Components) 
      وخلفية برمجية ASP.NET Core 8 Web API. يطبق النظام الـ Controllers، ومطابقة البيانات عبر DTOs، 
      مع إعدادات CORS وتخزين دائم للبيانات باستخدام Entity Framework Core و SQLite.
    repo: "https://github.com/malakh727/.net-task-flow"
    liveUrl: null
  - name: "مصنّف إشارات المرور (CNN)"
    type: "Machine Learning"
    stack: ["Python", "NumPy", "JavaScript", "Neural Networks"]
    description: >-
      شبكة عصبية التفافية (CNN) مكتوبة من الصفر باستخدام NumPy دون أي مكتبة جاهزة لتعلّم الآلة، تتعرّف على
      10 إشارات مرور مرسومة على شبكة 19 × 19، بدقة 93% على بيانات الاختبار الخاصة بالمساق. يعمل النموذج نفسه
      أيضاً في المتصفح: ارسم إشارة وشاهد تصنيفها فوراً. ويؤكد اختبار تطابق (Parity Test) أن نسخة JavaScript
      تعطي نتائج Python نفسها. مشروع لمساق جامعي في الذكاء الاصطناعي وتعلّم الآلة.
    repo: "https://github.com/malakh727/cnn-predict-sign-direction"
    liveUrl: "https://cnn-sign-demo.pages.dev/"
  - name: "اكتشاف الكواكب الخارجية من بيانات Kepler"
    type: "Data Science"
    stack: ["Python", "scikit-learn", "pandas", "imbalanced-learn", "Jupyter"]
    description: >-
      خط معالجة (Pipeline) لتعلّم الآلة التقليدي يرصد النجوم التي تدور حولها كواكب خارجية من منحنيات
      السطوع (Light Curves) التي رصدها تلسكوب Kepler التابع لناسا: معالجة القيم المتطرفة، واستخراج خصائص
      إحصائية وخصائص FFT، وتقليل الأبعاد بـ PCA، وموازنة فئات غير متوازنة بنسبة 136:1 باستخدام SMOTE، ثم
      نموذج SVM بنواة RBF مضبوط لأعلى استرجاع (Recall). يكتشف الكواكب الخمسة كلها في بيانات الاختبار،
      مقابل عدد كبير من الإنذارات الخاطئة. مشروع لمساق تحليل البيانات الضخمة.
    repo: "https://github.com/malakh727/kepler-exoplanet-detection"
    liveUrl: "https://nbviewer.org/github/malakh727/kepler-exoplanet-detection/blob/main/exoplanet_assignment.ipynb"
    liveLabel: "عرض الـ Notebook"

research:
  - title: "Is AI-Generated Web Code Vulnerability-Free?"
    venue: "ورقة مؤتمر · 2026"
    description: >-
      بحث يدرس الثغرات الأمنية التي قد تظهر في كود الويب المولّد بالذكاء الاصطناعي، ويقيّم التطبيقات
      المولّدة آلياً من خلال تحليل أمني منهجي.
    links:
      - label: "عرض الورقة على IEEE Xplore ↗"
        href: "https://ieeexplore.ieee.org/document/11657834"
  - title: "Molecular Physics"
    venue: "نشر في مجلة علمية · 2025"
    description: >-
      مشاركة في تأليف بحث يدرس التأثيرات النظائرية الجزيئية في ثاني أكسيد الكربون (CO₂)،
      نُشر في مجلة Molecular Physics.
    links:
      - label: "قراءة الورقة ↗"
        href: "https://doi.org/10.1080/00268976.2025.2550568"

skillGroups:
  - label: "تطوير الويب والتطبيقات"
    skills:
      [
        "Angular",
        "TypeScript",
        "JavaScript",
        "React",
        "Next.js",
        "Astro",
        "HTML5",
        "CSS3",
        "Tailwind CSS",
        "DaisyUI",
      ]
  - label: "الخدمات الخلفية والبيانات"
    skills:
      [
        "Node.js",
        "Express.js",
        "ASP.NET Core",
        "PostgreSQL",
        "Strapi",
        "Frontmatter CMS",
        "Deno",
      ]
  - label: "الاختبار والجودة"
    skills: ["Cypress", "Playwright", "Karma", "Spectator"]
  - label: "الـ SEO والأداء والتحليلات"
    skills: ["Technical SEO", "Google Search Console", "GA4"]
  - label: "البنية التحتية والأدوات"
    skills: ["Git", "Docker", "Monorepo", "Linux", "AWS", "Vercel", "Figma"]
  - label: "المفاهيم البرمجية"
    skills:
      [
        "هياكل البيانات والخوارزميات (DSA)",
        "تحسين الأداء (Performance Optimization)",
        "REST APIs",
      ]
  - label: "لغات البرمجة الأساسية"
    skills: ["Python", "C++"]
  - label: "الخدمات السحابية"
    skills: ["AWS Amplify", "Route 53"]

education:
  - degree: "ماجستير في هندسة أنظمة الحاسوب الذكية والآمنة"
    school: "الجامعة الهاشمية"
    period: "2025 – حاليًا"
    note: "توسيع خلفيتي في هندسة الحاسوب، والأمن السيبراني، والأنظمة الذكية، ومنهجية البحث العلمي"
  - degree: "بكالوريوس هندسة الحاسوب"
    school: "جامعة البلقاء التطبيقية — كلية الهندسة التكنولوجية"
    period: "2018 – 2023"
    note: "المعدل التراكمي: 3.71 / 4.00"

activities:
  - text: "قيادة ورش عمل وجلسات تعليمية في HTML و CSS و JavaScript، والمساهمة في إثراء المحتوى التقني لمجتمع IEEE BAU CS"
  - text: "إرشاد وتوجيه المتدربين في بيئة العمل، وتقديم الدعم ومراجعة المخرجات البرمجية (Code Review)"

contact:
  - label: "GitHub"
    href: "https://github.com/malakh727"
    icon: "↗"
  - label: "LinkedIn"
    href: "https://www.linkedin.com/in/malak-hasan-2000/"
    icon: "↗"
  - label: "ORCID"
    href: "https://orcid.org/0009-0006-1038-8004"
    icon: "↗"
  - label: "Facebook"
    href: "https://www.facebook.com/malak.hasan.464"
    icon: "↗"
  - label: "Instagram"
    href: "https://www.instagram.com/Malak.hasan7.2"
    icon: "↗"
  - label: "malak.hasan727@gmail.com"
    href: "mailto:malak.hasan727@gmail.com"
    icon: "✉"
---
