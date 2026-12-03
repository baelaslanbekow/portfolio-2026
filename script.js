const I18N = {
    ru: {
        metaTitle: 'Асланбеков Баэл — AI Architect & Backend Engineer',
        metaDesc: 'Асланбеков Баэл — Middle AI Architect & Backend Engineer. Автономные B2B AI-агенты, голосовые системы (<200 ms) и распределённый Python-бэкенд (Azamat AI, Jarvis, ZamanAI, Марлис).',
        copiedToast: 'Скопировано в буфер обмена',

        'nav.aria': 'Основная навигация',
        'nav.bio': 'Досье',
        'nav.exp': 'Опыт',
        'nav.skills': 'Стек',
        'nav.projects': 'Проекты',
        'nav.contacts': 'Контакты',
        'nav.cvAria': 'Скачать или распечатать резюме в PDF',
        'nav.cv': 'CV в PDF',
        'settings.aria': 'Настройки',
        'settings.lang': 'Язык',

        'hero.status': 'Бишкек · Открыт к офферам и новым проектам',
        'hero.name': 'Асланбеков<br>Баэл',
        'hero.role': 'AI & Backend Engineer · Founder @ Marlis AI',
        'hero.subtitle': 'Проектирую автономных <span>AI-агентов</span>, голосовые системы с откликом <span>&lt;200 ms</span> и отказоустойчивые B2B-пайплайны — от архитектуры до измеримого бизнес-эффекта',
        'hero.ctaProjects': 'Смотреть проекты',
        'hero.ctaContact': 'Связаться',
        'hero.m1': 'Production-систем в работе',
        'hero.m2': 'Локальный отклик голоса',
        'hero.m3': 'Обработка вебхуков',
        'hero.m4': 'Затрат на B2B-продажи',
        'hero.portraitAria': 'Асланбеков Баэл — портрет',

        'bio.heading': 'Личное дело',
        'bio.cardName': 'Баэл Асланбеков',
        'bio.q1': 'Системная архитектура',
        'bio.q2': 'Team Leadership',
        'bio.q3': 'Аналитическое мышление',
        'bio.q4': 'Продуктовый подход',
        'bio.q5': 'Быстрая адаптация в R&D',
        'bio.lblName': 'Полное имя',
        'bio.valName': 'Асланбеков Баэл Асланбекович',
        'bio.lblDob': 'Дата рождения',
        'bio.valDob': '15 декабря 2007',
        'bio.lblOrigin': 'Место рождения',
        'bio.valOrigin': 'Баткенская обл., с. Бужум',
        'bio.lblCitizen': 'Гражданство',
        'bio.valCitizen': 'Кыргызская Республика',
        'bio.lblLocation': 'Локация и формат',
        'bio.valLocation': 'г. Бишкек · Офис / Remote',
        'bio.lblLangs': 'Языки',
        'bio.valLangs': 'Кыргызский · Русский · English',
        'bio.lblEdu': 'Образование',
        'bio.eduCount': '3 трека',
        'bio.valEdu': '<div class="edu-card"><span class="edu-card__num">01</span><div class="edu-card__title">Кыргызский государственный технический университет</div><div class="edu-card__meta">Машинное обучение</div></div><div class="edu-card"><span class="edu-card__num">02</span><div class="edu-card__title">Бишкекский технический колледж</div><div class="edu-card__meta">Программное обеспечение</div></div><div class="edu-card"><span class="edu-card__num">03</span><div class="edu-card__title">Машинное обучение от компании Google</div><div class="edu-card__meta">(сертификат) ML-пайплайны и модели</div></div>',
        'bio.lblGrade': 'Специализация и грейд',
        'bio.valGrade': 'Middle · AI Architecture & Backend',
        'bio.summary': 'Инженер-архитектор на стыке <strong>прикладного ИИ, распределённого бэкенда и управления продуктом</strong>. Проектирую автономные системы, которые выдерживают реальную нагрузку, интегрируются с бизнес-процессами и приносят измеримую выручку. Опыт руководства образовательной академией и запуска собственного техно-лейбла позволяет переводить задачи бизнеса напрямую в чистую инженерную архитектуру и доводить команды до продакшен-результата.',

        'exp.heading': 'Опыт и траектория',
        'exp.e1Period': '2024 — Настоящее время',
        'exp.e1Badge': 'AI & Backend R&D',
        'exp.e1Role': 'AI Architect & Backend Engineer',
        'exp.e1Org': 'Независимая разработка и B2B-интеграции (Azamat AI, Jarvis, ZamanAI)',
        'exp.e1b1': 'Спроектировал и вывел в продакшен линейку AI-продуктов: асинхронные B2B-агенты продаж, когнитивную платформу с SSE-стримингом и локально-облачные голосовые движки.',
        'exp.e1b2': 'Построил отказоустойчивую шину обработки сообщений на <strong>FastAPI, RabbitMQ, PostgreSQL и Redis</strong> (до 2 400 вебхуков/мин, 99% uptime, задержка кэша ~45 ms).',
        'exp.e1b3': 'Автоматизировал цикл квалификации и закрытия сделок в WhatsApp 24/7, сократив операционные расходы на продажи до <strong>70%</strong>.',
        'exp.e2Period': 'Управленческий опыт',
        'exp.e2Badge': 'Management · EdTech',
        'exp.e2Role': 'Заместитель директора (Deputy Director)',
        'exp.e2b1': 'Операционное управление образовательным центром, координация преподавательского состава и контроль качества учебных программ.',
        'exp.e2b2': 'Преподавание курсов английского языка, разработка методических треков и наставничество студентов.',
        'exp.e2b3': 'Выстраивание продуктового маркетинга, SMM-стратегии и воронок набора потоков.',
        'exp.e3Period': 'Продукт и медиа',
        'exp.e3Badge': 'Founder · MusicTech',
        'exp.e3Role': 'Основатель и руководитель продукта',
        'exp.e3b1': 'Запуск музыкального лейбла с собственной IT-инфраструктурой для артистов из стран СНГ.',
        'exp.e3b2': 'Внедрение AI-инструментов в контент-маркетинг, аналитика стриминговых площадок и управление цифровой дистрибуцией релизов.',
        'exp.e4Period': 'Профильное образование',
        'exp.e4Badge': 'CS & InfoSec',
        'exp.e4Org': 'Кыргызский государственный технический университет · Бишкекский технический колледж · Google',
        'exp.e4b1': 'Фундаментальная программная инженерия, ООП, алгоритмы и кросс-платформенная разработка (<strong>Python, Java, Dart / Flutter</strong>).',
        'exp.e4b2': 'Сетевое администрирование и информационная безопасность: маршрутизация <strong>OSPF, оборудование Cisco</strong>, защита сетевых протоколов.',
        'exp.e4b3': '<strong>Машинное обучение от Google</strong> — профильная подготовка по построению ML-пайплайнов, обучению и оценке моделей.',

        'skills.heading': 'Технологический стек',
        'skills.s1Title': 'AI & LLM Systems',
        'skills.s1Desc': 'Автономные агенты, кастомный RAG, локальный инференс, голосовые пайплайны STT/TTS и fine-tuning',
        'skills.s2Title': 'Python & High-Load Backend',
        'skills.s2Desc': 'Асинхронные микросервисы, очереди сообщений, транзакционные БД, кэширование и SSE-стриминг',
        'skills.s3Title': 'Mobile & Web Interfaces',
        'skills.s3Desc': 'Кросс-платформенные приложения под iOS/Android, голосовые PWA и реактивные веб-клиенты без лишних зависимостей',
        'skills.s4Title': 'Java & Architecture',
        'skills.s4Desc': 'Строгое ООП, паттерны проектирования (SOLID, DI, Repository, Factory) и разработка под Android',
        'skills.s5Title': 'DevOps & InfoSec',
        'skills.s5Desc': 'Контейнеризация ML/веб-сервисов, облачный деплой на Linux, сетевая маршрутизация и безопасность',
        'skills.s6Title': 'Product & Growth',
        'skills.s6Desc': 'Управление командами, B2B-воронки продаж, продуктовый маркетинг и запуск образовательных/медиа-проектов',

        'proj.heading': 'Инженерные проекты',
        'proj.lblProblem': 'Проблема',
        'proj.lblSolution': 'Решение',
        'proj.lblResult': 'Результат',
        'proj.p1Title': 'ZamanAI — Мультиагентная AI-платформа',
        'proj.p1Prob': 'Обычным чат-ботам не хватает прозрачной логики рассуждений, долговременной памяти и живого веб-поиска для решения многошаговых задач.',
        'proj.p1Sol': 'Двухрежимная архитектура на FastAPI: быстрый ответ через Groq и глубокий пайплайн (анализ намерения, веб-поиск, дебаты агентов, рефлексия, SQLite-память) с SSE-стримингом мыслительного процесса.',
        'proj.p1Res': 'Запущен продакшен-стек (GitHub Pages + Render) с мгновенным переключением Fast / Deep Reasoning режимов и визуализацией этапов рассуждения в реальном времени.',
        'proj.p2Title': 'Марлис — Kyrgyz Voice Assistant',
        'proj.p2Prob': 'Отсутствие доступного голосового AI-ассистента, способного точно распознавать речь и вести осмысленный диалог на кыргызском языке.',
        'proj.p2Sol': 'Full-stack PWA-приложение: связка Whisper STT и Llama 3.3 через Groq, асинхронный FastAPI-бэкенд, хранение истории сессий и контроль квот.',
        'proj.p2Res': 'Рабочий облачный продукт с голосовым вводом на мобильных и десктопе, упакованный в Docker и развёрнутый на Render.',
        'proj.p3Title': 'Zaman Track — AI Music Label',
        'proj.p3Prob': 'Независимым артистам в СНГ не хватает прозрачной дистрибуции, аналитики аудитории и системного продвижения релизов.',
        'proj.p3Sol': 'Музыкальный лейбл с IT-подходом: автоматизация контент-маркетинга на базе ИИ, аналитика прослушиваний и выход на мировые площадки.',
        'proj.p3Res': 'Выстроен полный продуктовый цикл от упаковки бренда артиста до масштабирования охватов и монетизации стримингов.',
        'proj.p3Cta': 'Запросить кейс',
        'proj.p4Title': 'GreenBayel — Собственный WhatsApp API-шлюз',
        'proj.p4Prob': 'Сторонние WhatsApp-провайдеры (Green-API и аналоги) требуют регулярной оплаты за каждый номер, режут лимиты и создают внешнюю точку отказа для AI-ботов.',
        'proj.p4Sol': 'Построил автономный self-hosted шлюз на связке Node.js (Baileys) + Python: управление сессиями, стабильная доставка сообщений и медиа через REST API и вебхуки, изоляция и хранение сессий в Docker.',
        'proj.p4Res': 'Полный уход от платных подписок на сторонние API, сокращение расходов на WhatsApp-инфраструктуру до стоимости базового VPS и прямой контроль над каналом для B2B AI-агентов.',
        'proj.p5Title': 'Namaz Pro — Трекер ежедневных молитв и привычек',
        'proj.p5Prob': 'Стандартные таск-менеджеры перегружены лишним функционалом и не адаптированы под ежедневный ритм пятикратных молитв и отслеживание регулярности.',
        'proj.p5Sol': 'Спроектировал легковесное offline-first веб-приложение для трекинга ежедневных молитв: мгновенная отметка выполнения, календарная навигация, аналитика трендов, локальная база на SQLite (WASM), облачная синхронизация через Supabase и экспорт бэкапов.',
        'proj.p5Res': 'Запущен минималистичный B2C-продукт с фокусом на чистый UX, плавные анимации на GSAP, быструю работу на мобильных устройствах и ежедневное удержание пользователя.',
        'proj.marlisKicker': 'Flagship AI SaaS · Production · Solo 0→1',
        'proj.marlisLive': 'LIVE · PRODUCTION · В АКТИВНОМ УЛУЧШЕНИИ',
        'proj.marlisOpen': 'Открыть marlisai.com',
        'proj.marlisArchLbl': 'Production Topology',
        'proj.marlisTitle': 'Marlis AI (marlisai.com) — Мультимодальная AI-платформа',
        'proj.marlisSub': 'Коммерческий AI SaaS на базе дообученной модели MARLIS 2.5 Spark, спроектированный, задеплоенный и монетизированный в одиночку: от UI и авторизации до глобального биллинга и боевого VPS',
        'proj.marlisStat1': 'Полный цикл Solo',
        'proj.marlisStat2': 'Авторизация Google',
        'proj.marlisStat3': 'Подписки (MoR)',
        'proj.marlisP1': '<strong>End-to-End SaaS Architecture</strong> — собрал продукт целиком без сторонних конструкторов: веб-интерфейс, бэкенд на Node.js под управлением PM2 и легковесный слой хранения данных на SQLite.',
        'proj.marlisP2': '<strong>Auth &amp; Monetization</strong> — внедрил вход через Google OAuth 2.0 и приём международных подписок через Dodo Payments с обработкой платёжных статусов и контролем лимитов.',
        'proj.marlisP3': '<strong>Production DevOps</strong> — поднял изолированную инфраструктуру на Linux VPS: обратный прокси Nginx, автопродление SSL через Certbot, защита и маршрутизация трафика через Cloudflare.',
        'proj.marlisP4': '<strong>Fine-tuned MARLIS 2.5 Spark</strong> — провёл дообучение (fine-tuning) модели под прикладные мультимодальные задачи и стиль ответов платформы, выведя её в стабильный продакшен с контролируемым качеством генерации.',
        'proj.marlisRm1Tag': '● В продакшене',
        'proj.marlisRm1Txt': 'MARLIS 2.5 Spark · Google OAuth · Dodo Billing · Linux VPS',
        'proj.marlisRm2Tag': '◐ Активно улучшается',
        'proj.marlisRm2Txt': 'Ускорение стриминга, глубокая мультимодальность и память диалогов',
        'proj.marlisRm3Tag': '○ Следующий этап',
        'proj.marlisRm3Txt': 'Публичный Developer API и командные рабочие пространства',
        'proj.distKicker': 'B2B Production · Distributed Backend',
        'proj.distStat1': 'Вебхуков в минуту',
        'proj.distStat3': 'Задержка кэша',
        'proj.distStat4': 'Расходов на продажи',
        'proj.distTitle': 'Azamat AI — Автономная система B2B-продаж',
        'proj.distSub': 'Распределённый AI-менеджер для WhatsApp и корпоративных мессенджеров: отвечает 24/7, квалифицирует лидов и доводит сделки до оплаты без потерь трафика',
        'proj.distP1': '<strong>ASGI & Concurrency</strong> — неблокирующая обработка пиковых потоков сообщений на asyncio без деградации отклика.',
        'proj.distP2': '<strong>Гарантированная доставка</strong> — очереди RabbitMQ с механизмом retry сохраняют каждый лид при таймаутах LLM или WhatsApp-шлюза.',
        'proj.distP3': '<strong>ACID + Redis-кэш</strong> — строгая консистентность воронки сделок в PostgreSQL и горячий контекст диалогов в памяти.',
        'proj.distP4': '<strong>Чистая архитектура</strong> — слоистая микросервисная структура по SOLID с применением DI, Repository и Factory.',
        'proj.mlKicker': 'Hybrid Voice AI · Local ML & RAG',
        'proj.mlTitle': 'Jarvis — Гибридный голосовой AI-движок и RAG',
        'proj.mlSub': 'Приватный голосовой ассистент с активацией на устройстве (<200 ms): обрабатывает базовые команды локально на ONNX/PyTorch и подключает облачные модели только для сложного синтеза',
        'proj.mlP1': '<strong>Local Edge Wake-Word</strong> — детекция активации и первичный STT на ONNX без непрерывной передачи сырого аудио в облако.',
        'proj.mlP2': '<strong>Легковесный RAG</strong> — собственный векторный поиск по базе знаний на NumPy без накладных расходов тяжёлых фреймворков.',
        'proj.mlP3': '<strong>Умная маршрутизация</strong> — гибридный пайплайн: локальный инференс на PyTorch с оптимизацией VRAM + Groq и ElevenLabs для естественного голоса.',
        'proj.mlP4': '<strong>Fine-Tuning & Context</strong> — дообучение моделей под персональные сценарии и удержание длинного контекста диалога.',
        'proj.mlP5': '<strong>Streaming & MLOps</strong> — потоковая отдача токенов/аудио через FastAPI, упаковка ML-окружения в Docker под Linux.',

        'contact.heading': 'Контакты',
        'contact.lead': 'Открыт к предложениям на позицию AI / Backend Engineer (офис в Бишкеке или удалённо), а также к разработке B2B AI-систем под ключ',
        'contact.tgLbl': 'Telegram · Быстрый ответ',
        'contact.phoneLbl': 'Телефон',
        'footer.cv': 'Версия для печати / PDF',

        'pcv.role': 'AI & Backend Engineer · Founder @ Marlis AI',
        'pcv.loc': 'г. Бишкек (Офис / Remote)',
        'pcv.secProfile': 'Профиль',
        'pcv.summary': 'Инженер-разработчик систем искусственного интеллекта и распределённого бэкенда с управленческим бэкграундом. Специализация: автономные B2B-агенты, голосовые AI-пайплайны с низкой задержкой (<200 ms), кастомный RAG и отказоустойчивые асинхронные сервисы на Python (FastAPI, RabbitMQ, PostgreSQL, Redis). Фокус на чистой архитектуре (SOLID) и измеримом бизнес-эффекте.',
        'pcv.secSkills': 'Ключевой стек',
        'pcv.secExp': 'Опыт работы и лидерство',
        'pcv.exp1b1': 'Разработал и внедрил распределённую платформу B2B-продаж Azamat AI (FastAPI, RabbitMQ, PostgreSQL, Redis): до 2 400 вебхуков/мин, 99% uptime, снижение расходов бизнеса на обработку лидов до 70%.',
        'pcv.exp1b2': 'Спроектировал гибридные голосовые и когнитивные системы (Jarvis, ZamanAI, Марлис) с локальным инференсом на ONNX/PyTorch и облачным стримингом.',
        'pcv.exp2Title': 'Заместитель директора — Zaman Academy',
        'pcv.exp2Meta': 'Управление · EdTech',
        'pcv.exp2b1': 'Руководство командой преподавателей, контроль операционных показателей, ведение курсов английского языка, продуктовый маркетинг и продажи.',
        'pcv.exp3Title': 'Основатель — Zaman Track (MusicTech Label)',
        'pcv.exp3Meta': 'Продукт · AI-маркетинг',
        'pcv.exp3b1': 'Построение IT-инфраструктуры дистрибуции, аналитики релизов и AI-маркетинга для артистов СНГ.',
        'pcv.secProj': 'Избранные инженерные проекты',
        'pcv.p0': 'Коммерческий мультимодальный AI SaaS на базе дообученной модели MARLIS 2.5 Spark (Fine-tuned LLM, Node.js, PM2, SQLite, Google OAuth 2.0, Dodo Payments, Nginx/Cloudflare).',
        'pcv.p1': 'Мультиагентная AI-платформа с памятью на SQLite, веб-поиском, дебатами агентов и SSE-стримингом рассуждений (FastAPI, Groq).',
        'pcv.p2': 'Голосовой AI-ассистент на кыргызском языке (Whisper STT + Llama 3.3, FastAPI, PWA, Docker).',
        'pcv.p3': 'Локальная активация <200 ms на ONNX, кастомный векторный RAG и маршрутизация к Groq / ElevenLabs.',
        'pcv.p4': 'Автономный self-hosted WhatsApp-шлюз (Node.js Baileys + Python FastAPI, REST/Webhooks, Docker) с полным отказом от платных провайдеров.',
        'pcv.edu': 'КГТУ (Машинное обучение) · Бишкекский технический колледж (Программное обеспечение) · Машинное обучение от Google',
    },

    en: {
        metaTitle: 'Bael Aslanbekov — AI Architect & Backend Engineer',
        metaDesc: 'Bael Aslanbekov — Middle AI Architect & Backend Engineer building autonomous B2B AI agents, on-device voice systems (<200 ms), and distributed Python backends.',
        copiedToast: 'Copied to clipboard',

        'nav.aria': 'Primary navigation',
        'nav.bio': 'Dossier',
        'nav.exp': 'Experience',
        'nav.skills': 'Stack',
        'nav.projects': 'Projects',
        'nav.contacts': 'Contact',
        'nav.cvAria': 'Download or print PDF resume',
        'nav.cv': 'CV in PDF',
        'settings.aria': 'Settings',
        'settings.lang': 'Language',

        'hero.status': 'Bishkek · Open to offers and new projects',
        'hero.name': 'Bael<br>Aslanbekov',
        'hero.role': 'AI & Backend Engineer · Founder @ Marlis AI',
        'hero.subtitle': 'Engineering autonomous <span>AI agents</span>, on-device voice systems under <span>200 ms</span>, and fault-tolerant B2B pipelines — from architecture to measurable business impact',
        'hero.ctaProjects': 'Explore projects',
        'hero.ctaContact': 'Get in touch',
        'hero.m1': 'Production systems live',
        'hero.m2': 'On-device voice wake',
        'hero.m3': 'Webhook throughput',
        'hero.m4': 'B2B sales cost saved',
        'hero.portraitAria': 'Bael Aslanbekov — portrait',

        'bio.heading': 'Personal dossier',
        'bio.cardName': 'Bael Aslanbekov',
        'bio.q1': 'System architecture',
        'bio.q2': 'Team leadership',
        'bio.q3': 'Analytical thinking',
        'bio.q4': 'Product mindset',
        'bio.q5': 'Rapid R&D execution',
        'bio.lblName': 'Full name',
        'bio.valName': 'Bael Aslanbekov',
        'bio.lblDob': 'Date of birth',
        'bio.valDob': 'December 15, 2007',
        'bio.lblOrigin': 'Place of birth',
        'bio.valOrigin': 'Batken Region, Buzhum',
        'bio.lblCitizen': 'Citizenship',
        'bio.valCitizen': 'Kyrgyz Republic',
        'bio.lblLocation': 'Location & format',
        'bio.valLocation': 'Bishkek, KG · On-site / Remote',
        'bio.lblLangs': 'Languages',
        'bio.valLangs': 'Kyrgyz · Russian · English',
        'bio.lblEdu': 'Education',
        'bio.eduCount': '3 tracks',
        'bio.valEdu': '<div class="edu-card"><span class="edu-card__num">01</span><div class="edu-card__title">Kyrgyz State Technical University</div><div class="edu-card__meta">Machine Learning</div></div><div class="edu-card"><span class="edu-card__num">02</span><div class="edu-card__title">Bishkek Technical College</div><div class="edu-card__meta">Software Engineering</div></div><div class="edu-card"><span class="edu-card__num">03</span><div class="edu-card__title">Google Machine Learning</div><div class="edu-card__meta">(certificate) ML pipelines &amp; models</div></div>',
        'bio.lblGrade': 'Focus & seniority',
        'bio.valGrade': 'Middle · AI Architecture & Backend',
        'bio.summary': 'Software engineer and AI architect bridging <strong>applied ML, distributed Python backends, and product leadership</strong>. Focused on building autonomous systems that handle real production load, integrate cleanly into business workflows, and generate measurable revenue. Prior leadership experience as Deputy Director of an educational academy and founder of a MusicTech label enables translating business goals directly into clean engineering architecture.',

        'exp.heading': 'Experience and trajectory',
        'exp.e1Period': '2024 — Present',
        'exp.e1Badge': 'AI & Backend R&D',
        'exp.e1Role': 'AI Architect & Backend Engineer',
        'exp.e1Org': 'Independent R&D & B2B Integrations (Azamat AI, Jarvis, ZamanAI)',
        'exp.e1b1': 'Architected and shipped production AI systems: asynchronous B2B sales agents, a dual-mode multi-agent AI workspace with SSE thought streaming, and hybrid voice engines.',
        'exp.e1b2': 'Built a fault-tolerant event pipeline with <strong>FastAPI, RabbitMQ, PostgreSQL, and Redis</strong> sustaining 2,400 webhooks/min at 99% uptime and ~45 ms cache latency.',
        'exp.e1b3': 'Automated 24/7 lead qualification and deal closing on WhatsApp, cutting client sales overhead by up to <strong>70%</strong>.',
        'exp.e2Period': 'Leadership experience',
        'exp.e2Badge': 'Management · EdTech',
        'exp.e2Role': 'Deputy Director',
        'exp.e2b1': 'Led day-to-day academy operations, coordinated teaching staff, and oversaw curriculum quality and student outcomes.',
        'exp.e2b2': 'Taught English language courses, designed learning tracks, and mentored student cohorts.',
        'exp.e2b3': 'Drove product marketing, SMM growth campaigns, and enrollment sales funnels.',
        'exp.e3Period': 'Product & media',
        'exp.e3Badge': 'Founder · MusicTech',
        'exp.e3Role': 'Founder & Product Lead',
        'exp.e3b1': 'Launched a tech-driven music label and distribution platform serving independent CIS artists.',
        'exp.e3b2': 'Integrated AI content marketing workflows, streaming analytics, and global release distribution.',
        'exp.e4Period': 'Academic foundation',
        'exp.e4Badge': 'CS & InfoSec',
        'exp.e4Org': 'Kyrgyz State Technical University · Bishkek Technical College · Google',
        'exp.e4b1': 'Core software engineering, OOP, data structures, and cross-platform development (<strong>Python, Java, Dart / Flutter</strong>).',
        'exp.e4b2': 'Enterprise networking and information security: <strong>OSPF routing, Cisco infrastructure</strong>, and network protocol defense.',
        'exp.e4b3': '<strong>Google Machine Learning</strong> — focused training in ML pipeline design, model training, and evaluation.',

        'skills.heading': 'Technical stack',
        'skills.s1Title': 'AI & LLM Systems',
        'skills.s1Desc': 'Autonomous agents, custom lightweight RAG, local model inference, STT/TTS voice pipelines, and fine-tuning',
        'skills.s2Title': 'Python & High-Load Backend',
        'skills.s2Desc': 'Async microservices, message brokers, ACID databases, in-memory dialogue caching, and real-time SSE',
        'skills.s3Title': 'Mobile & Web Interfaces',
        'skills.s3Desc': 'Cross-platform iOS/Android apps, voice-enabled PWAs, and fast zero-bloat web frontends',
        'skills.s4Title': 'Java & Architecture',
        'skills.s4Desc': 'Strict OOP, architecture patterns (SOLID, DI, Repository, Factory), and native Android modules',
        'skills.s5Title': 'DevOps & InfoSec',
        'skills.s5Desc': 'Containerized ML/web services, Linux cloud deployment, OSPF routing, and Cisco network security',
        'skills.s6Title': 'Product & Growth',
        'skills.s6Desc': 'Team leadership, B2B sales automation funnels, product strategy, and EdTech/media execution',

        'proj.heading': 'Engineering projects',
        'proj.lblProblem': 'Problem',
        'proj.lblSolution': 'Solution',
        'proj.lblResult': 'Impact',
        'proj.p1Title': 'ZamanAI — Multi-Agent AI Platform',
        'proj.p1Prob': 'Standard LLM chats lack transparent multi-step reasoning, persistent memory, and live web grounding for complex tasks.',
        'proj.p1Sol': 'Dual-mode FastAPI platform pairing instant Groq inference with a full cognitive loop (intent parsing, web search, multi-agent debate, reflection, SQLite memory) streamed live via SSE.',
        'proj.p1Res': 'Deployed in production (GitHub Pages + Render) with instant Fast / Deep Reasoning mode switching and real-time reasoning visibility.',
        'proj.p2Title': 'Marlis — Kyrgyz Voice AI Assistant',
        'proj.p2Prob': 'Lack of accessible voice assistants capable of accurate speech recognition and natural dialogue in the Kyrgyz language.',
        'proj.p2Sol': 'Full-stack PWA combining Whisper STT and Llama 3.3 via Groq with an async FastAPI backend, dialogue history, and rate limiting.',
        'proj.p2Res': 'Live cloud MVP with mobile/desktop voice input, containerized with Docker and deployed on Render.',
        'proj.p3Title': 'Zaman Track — AI Music Label',
        'proj.p3Prob': 'Independent CIS artists struggle to access transparent global distribution, release analytics, and systematic marketing.',
        'proj.p3Sol': 'Tech-enabled music label combining AI-assisted content marketing, streaming analytics, and international DSP distribution.',
        'proj.p3Res': 'Established end-to-end release pipelines helping artists grow audience reach, brand equity, and streaming revenue.',
        'proj.p3Cta': 'Request case study',
        'proj.p4Title': 'GreenBayel — Self-Hosted WhatsApp API Gateway',
        'proj.p4Prob': 'Third-party WhatsApp providers (Green-API and similar) charge recurring per-number fees, enforce rate caps, and introduce an external single point of failure for AI bots.',
        'proj.p4Sol': 'Built an autonomous self-hosted gateway powered by Node.js (Baileys) + Python: session lifecycle management, reliable text & media delivery via REST API and webhooks, and isolated session persistence in Docker.',
        'proj.p4Res': 'Eliminated recurring third-party API subscriptions, reduced WhatsApp infrastructure spend to a single base VPS, and gained full direct control over the messaging channel for B2B AI agents.',
        'proj.p5Title': 'Namaz Pro — Daily Prayer & Habit Tracker',
        'proj.p5Prob': 'Standard task managers are cluttered with unnecessary complexity and poorly adapted to the daily rhythm of five prayers and long-term consistency tracking.',
        'proj.p5Sol': 'Engineered a lightweight offline-first web app for daily prayer tracking: instant completion toggles, calendar navigation, trend analytics, an in-browser SQLite (WASM) database, Supabase cloud sync, and backup export.',
        'proj.p5Res': 'Launched a minimalist B2C product focused on clean UX, smooth GSAP animations, fast mobile responsiveness, and daily user retention.',
        'proj.marlisKicker': 'Flagship AI SaaS · Production · Solo 0→1',
        'proj.marlisLive': 'LIVE · PRODUCTION · ACTIVELY EVOLVING',
        'proj.marlisOpen': 'Launch marlisai.com',
        'proj.marlisArchLbl': 'Production Topology',
        'proj.marlisTitle': 'Marlis AI (marlisai.com) — Multimodal AI Platform',
        'proj.marlisSub': 'Commercial AI SaaS built on the fine-tuned MARLIS 2.5 Spark model, architected, deployed, and monetized solo from scratch: from UI and Google OAuth to global subscription billing and a production Linux VPS',
        'proj.marlisStat1': 'Full Solo Cycle',
        'proj.marlisStat2': 'Google Auth',
        'proj.marlisStat3': 'Subscriptions (MoR)',
        'proj.marlisP1': '<strong>End-to-End SaaS Architecture</strong> — built the entire product without third-party builders: web UI, Node.js backend managed by PM2, and a lightweight SQLite persistence layer.',
        'proj.marlisP2': '<strong>Auth &amp; Monetization</strong> — integrated Google OAuth 2.0 authentication and global subscription billing via Dodo Payments with webhook status handling and usage limits.',
        'proj.marlisP3': '<strong>Production DevOps</strong> — provisioned isolated Linux VPS infrastructure with Nginx reverse proxy, automated Certbot SSL renewal, and Cloudflare edge protection &amp; routing.',
        'proj.marlisP4': '<strong>Fine-tuned MARLIS 2.5 Spark</strong> — fine-tuned the model for the platform\'s applied multimodal workflows and response style, shipping it to production with consistent, controlled generation quality.',
        'proj.marlisRm1Tag': '● Live in Production',
        'proj.marlisRm1Txt': 'MARLIS 2.5 Spark · Google OAuth · Dodo Billing · Linux VPS',
        'proj.marlisRm2Tag': '◐ Actively Improving',
        'proj.marlisRm2Txt': 'Faster token streaming, richer multimodality & persistent memory',
        'proj.marlisRm3Tag': '○ Up Next',
        'proj.marlisRm3Txt': 'Public Developer API & collaborative team workspaces',
        'proj.distKicker': 'B2B Production · Distributed Backend',
        'proj.distStat1': 'Webhooks per min',
        'proj.distStat3': 'Cache latency',
        'proj.distStat4': 'Sales cost saved',
        'proj.distTitle': 'Azamat AI — Distributed B2B Sales Platform',
        'proj.distSub': 'Autonomous AI sales manager for WhatsApp and enterprise channels: responds 24/7, qualifies leads, and closes deals without dropping traffic',
        'proj.distP1': '<strong>ASGI & Concurrency</strong> — non-blocking asyncio ingestion handling peak webhook bursts with sub-second response times.',
        'proj.distP2': '<strong>Guaranteed Delivery</strong> — RabbitMQ retry queues prevent lead loss during upstream LLM or WhatsApp gateway outages.',
        'proj.distP3': '<strong>ACID + Redis Cache</strong> — transactional deal state in PostgreSQL paired with hot dialogue context in Redis.',
        'proj.distP4': '<strong>Clean Architecture</strong> — modular SOLID microservices structured with Dependency Injection, Repository, and Factory patterns.',
        'proj.mlKicker': 'Hybrid Voice AI · Local ML & RAG',
        'proj.mlTitle': 'Jarvis — Hybrid Edge/Cloud Voice & RAG Engine',
        'proj.mlSub': 'Privacy-first voice assistant with <200 ms on-device wake-word detection: runs core speech tasks locally on ONNX/PyTorch and routes complex synthesis to cloud APIs',
        'proj.mlP1': '<strong>Local Edge Wake-Word</strong> — on-device ONNX wake trigger and initial STT without streaming continuous raw audio to the cloud.',
        'proj.mlP2': '<strong>Lightweight Custom RAG</strong> — fast NumPy vector retrieval engine without heavy framework overhead.',
        'proj.mlP3': '<strong>Smart Routing</strong> — VRAM-optimized local PyTorch inference paired with Groq and ElevenLabs for natural speech.',
        'proj.mlP4': '<strong>Fine-Tuning & Memory</strong> — domain fine-tuning and multi-turn conversational context retention.',
        'proj.mlP5': '<strong>Streaming & MLOps</strong> — real-time token/audio streaming over FastAPI, containerized with Docker on Linux.',
        'contact.heading': 'Contact',
        'contact.lead': 'Open to Middle AI / Python Backend Engineer roles (Bishkek on-site or remote) and custom B2B AI architecture engagements',
        'contact.tgLbl': 'Telegram · Fastest reply',
        'contact.phoneLbl': 'Phone',
        'footer.cv': 'Print / Save PDF resume',
        'pcv.role': 'AI & Backend Engineer · Founder @ Marlis AI',
        'pcv.loc': 'Bishkek, KG (On-site / Remote)',
        'pcv.secProfile': 'Summary',
        'pcv.summary': 'AI Architect and Python Backend Engineer with leadership background. Experienced in building autonomous B2B sales agents, low-latency (<200 ms) hybrid voice pipelines, custom RAG systems, and fault-tolerant async microservices (FastAPI, RabbitMQ, PostgreSQL, Redis). Focused on SOLID architecture and measurable business ROI.',
        'pcv.secSkills': 'Technical Skills',
        'pcv.secExp': 'Experience & Leadership',
        'pcv.exp1b1': 'Engineered Azamat AI distributed B2B sales platform (FastAPI, RabbitMQ, PostgreSQL, Redis): 2,400 webhooks/min peak throughput, 99% uptime, reducing client sales costs by up to 70%.',
        'pcv.exp1b2': 'Built hybrid voice and cognitive AI products (Jarvis, ZamanAI, Marlis) combining local ONNX/PyTorch inference with low-latency cloud streaming.',
        'pcv.exp2Title': 'Deputy Director — Zaman Academy',
        'pcv.exp2Meta': 'Management · EdTech',
        'pcv.exp2b1': 'Managed teaching staff and operations, taught English language courses, and led product marketing and student acquisition funnels.',
        'pcv.exp3Title': 'Founder — Zaman Track (MusicTech Label)',
        'pcv.exp3Meta': 'Product · AI Marketing',
        'pcv.exp3b1': 'Built IT distribution workflows, release analytics, and AI-assisted marketing pipelines for independent CIS artists.',
        'pcv.secProj': 'Selected Engineering Projects',
        'pcv.p0': 'Commercial multimodal AI SaaS built on the fine-tuned MARLIS 2.5 Spark model (Fine-tuned LLM, Node.js, PM2, SQLite, Google OAuth 2.0, Dodo Payments, Nginx/Cloudflare).',
        'pcv.p1': 'Dual-mode multi-agent AI platform with SQLite memory, web search, agent debate, and SSE reasoning stream (FastAPI, Groq).',
        'pcv.p2': 'Full-stack Kyrgyz-language voice AI assistant (Whisper STT + Llama 3.3, FastAPI, PWA, Docker).',
        'pcv.p3': 'On-device <200 ms ONNX wake-word detection, custom vector RAG, and hybrid Groq / ElevenLabs routing.',
        'pcv.p4': 'Self-hosted WhatsApp messaging gateway (Node.js Baileys + Python FastAPI, REST/Webhooks, Docker) eliminating recurring third-party provider fees.',
        'pcv.edu': 'Kyrgyz State Technical University (Machine Learning) · Bishkek Technical College (Software Engineering) · Google Machine Learning',
    },
};

const CONFIG = {
    selectors: {
        scrollProgress: '#scroll-progress',
        reveal: '.reveal',
        distCard: '.project-card--dist',
        distStat: '.dist-stat-val',
        mlStream: '.ml-console-line--stream',
        anchorLinks: 'a[href^="#"]',
        profileCarousel: '.profile-carousel',
        carouselDots: '.carousel-dot',
        navLinks: '.top-nav__link',
        langButtons: '.lang-btn',
        printButtons: '[data-print-cv]',
        copyButtons: '[data-copy]',
        copyToast: '#copy-toast',
    },
    scrollReveal: {
        threshold: 0.06,
        rootMargin: '0px 0px 0px 0px',
    },
};

const utils = {
    rafThrottle(fn) {
        let scheduled = false;
        let lastArgs;
        return (...args) => {
            lastArgs = args;
            if (scheduled) return;
            scheduled = true;
            requestAnimationFrame(() => {
                scheduled = false;
                fn(...lastArgs);
            });
        };
    },
    prefersReducedMotion() {
        return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    },
    $(sel, root = document) {
        return root.querySelector(sel);
    },
};

const Language = {
    current: 'ru',
    storageKey: 'bael_lang',

    init() {
        const params = new URLSearchParams(window.location.search);
        const queryLang = params.get('lang');
        let saved = null;
        try {
            saved = localStorage.getItem(this.storageKey);
        } catch {}

        const initial = (queryLang === 'en' || queryLang === 'ru')
            ? queryLang
            : (saved === 'en' || saved === 'ru' ? saved : 'ru');

        document.querySelectorAll(CONFIG.selectors.langButtons).forEach((btn) => {
            btn.addEventListener('click', () => this.apply(btn.dataset.lang, true));
        });

        this.apply(initial, false);
    },

    apply(lang, persist = true) {
        if (!I18N[lang]) return;
        this.current = lang;
        const dict = I18N[lang];

        document.documentElement.lang = lang;
        document.title = dict.metaTitle;
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) metaDesc.setAttribute('content', dict.metaDesc);

        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.getAttribute('data-i18n');
            if (dict[key] !== undefined) el.textContent = dict[key];
        });

        document.querySelectorAll('[data-i18n-html]').forEach((el) => {
            const key = el.getAttribute('data-i18n-html');
            if (dict[key] !== undefined) el.innerHTML = dict[key];
        });

        document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
            const key = el.getAttribute('data-i18n-aria');
            if (dict[key] !== undefined) el.setAttribute('aria-label', dict[key]);
        });

        document.querySelectorAll(CONFIG.selectors.langButtons).forEach((btn) => {
            const active = btn.dataset.lang === lang;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-pressed', String(active));
        });

        DistProject.refreshLocale();
        MarlisConsole.render();

        if (persist) {
            try {
                localStorage.setItem(this.storageKey, lang);
            } catch {}
        }
    },
};

const ScrollProgress = {
    init() {
        const bar = utils.$(CONFIG.selectors.scrollProgress);
        if (!bar) return;
        const update = utils.rafThrottle(() => {
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const ratio = docHeight > 0 ? Math.min(Math.max(window.scrollY / docHeight, 0), 1) : 0;
            bar.style.transform = `scaleX(${ratio})`;
        });
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update, { passive: true });
        update();
    },
};

const NavSpy = {
    init() {
        const links = [...document.querySelectorAll(CONFIG.selectors.navLinks)];
        if (!links.length) return;
        const map = new Map();
        links.forEach((link) => {
            const id = link.dataset.section;
            const sec = document.getElementById(id);
            if (sec) map.set(sec, link);
        });

        const obs = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                links.forEach((l) => l.classList.remove('is-active'));
                const activeLink = map.get(entry.target);
                if (activeLink) activeLink.classList.add('is-active');
            });
        }, { rootMargin: '-32% 0px -55% 0px', threshold: 0 });

        map.forEach((_, sec) => obs.observe(sec));
    },
};

const ScrollReveal = {
    reveal(el, obs) {
        if (el.classList.contains('visible')) return;
        el.classList.add('visible');
        if (obs) obs.unobserve(el);
    },
    inViewport(el) {
        const rect = el.getBoundingClientRect();
        return rect.top < window.innerHeight * 0.94 && rect.bottom > 0;
    },
    init() {
        const items = document.querySelectorAll(CONFIG.selectors.reveal);
        if (!items.length) return;
        const obs = new IntersectionObserver((entries) => {
            entries.forEach((e) => {
                if (e.isIntersecting) this.reveal(e.target, obs);
            });
        }, CONFIG.scrollReveal);
        items.forEach((el) => {
            obs.observe(el);
            if (this.inViewport(el)) this.reveal(el, obs);
        });
        window.addEventListener('load', () => {
            items.forEach((el) => {
                if (this.inViewport(el)) this.reveal(el, obs);
            });
        }, { once: true });
    },
};

const DistProject = {
    formatStat(el, val) {
        const locale = Language.current === 'en' ? 'en-US' : 'ru-RU';
        const prefix = el.dataset.prefix || '';
        const suffix = el.dataset.suffix || '';
        return `${prefix}${val.toLocaleString(locale)}${suffix}`;
    },
    refreshLocale() {
        const card = utils.$(CONFIG.selectors.distCard);
        if (!card) return;
        card.querySelectorAll(CONFIG.selectors.distStat).forEach((el) => {
            if (el.dataset.done) {
                el.textContent = this.formatStat(el, +el.dataset.target);
            }
        });
    },
    init() {
        const card = utils.$(CONFIG.selectors.distCard);
        if (!card) return;
        const stats = card.querySelectorAll(CONFIG.selectors.distStat);
        if (!stats.length) return;

        if (utils.prefersReducedMotion()) {
            stats.forEach((el) => {
                el.dataset.done = '1';
                el.textContent = this.formatStat(el, +el.dataset.target);
            });
            return;
        }

        const runStats = () => stats.forEach((el) => this.count(el));
        const obs = new IntersectionObserver((entries) => {
            entries.forEach((e) => {
                if (!e.isIntersecting) return;
                runStats();
                obs.disconnect();
            });
        }, { threshold: 0.15, rootMargin: '0px 0px 10% 0px' });
        obs.observe(card);
        requestAnimationFrame(() => {
            const rect = card.getBoundingClientRect();
            if (rect.top < window.innerHeight && rect.bottom > 0) runStats();
        });
    },
    count(el) {
        if (el.dataset.done) return;
        el.dataset.done = '1';
        const target = +el.dataset.target;
        const dur = 600;
        const t0 = performance.now();
        const tick = (now) => {
            const p = Math.min((now - t0) / dur, 1);
            const ease = 1 - Math.pow(1 - p, 3);
            el.textContent = this.formatStat(el, Math.round(target * ease));
            if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    },
};

const MarlisConsole = {
    activeTab: 'reasoning',
    traces: {
        ru: {
            reasoning: [
                { cls: 'marlis-line--muted', text: '> route: edge.cloudflare → nginx.ssl → pm2:marlis-api' },
                { cls: 'marlis-line--gold', text: '> model: MARLIS 2.5 Spark (fine-tuned) · инференс активен' },
                { cls: '', text: '> status: стабильный стрим · лимиты проверены (SQLite)' },
            ],
            multimodal: [
                { cls: 'marlis-line--muted', text: '> input: текст + изображения + контекст сессии' },
                { cls: 'marlis-line--gold', text: '> pipeline: MARLIS 2.5 Spark · мультимодальный синтез' },
                { cls: '', text: '> update: в активном улучшении — память и скорость отклика' },
            ],
            billing: [
                { cls: 'marlis-line--muted', text: '> auth: Google OAuth 2.0 · сессия подтверждена' },
                { cls: 'marlis-line--gold', text: '> billing: Dodo Payments (MoR) · международные подписки' },
                { cls: '', text: '> infra: Linux VPS · Nginx + Certbot SSL · 24/7 online' },
            ],
        },
        en: {
            reasoning: [
                { cls: 'marlis-line--muted', text: '> route: edge.cloudflare → nginx.ssl → pm2:marlis-api' },
                { cls: 'marlis-line--gold', text: '> model: MARLIS 2.5 Spark (fine-tuned) · inference active' },
                { cls: '', text: '> status: low-latency stream · quotas verified (SQLite)' },
            ],
            multimodal: [
                { cls: 'marlis-line--muted', text: '> input: text + vision + session context' },
                { cls: 'marlis-line--gold', text: '> pipeline: MARLIS 2.5 Spark · multimodal synthesis' },
                { cls: '', text: '> update: actively shipping — deeper memory & faster stream' },
            ],
            billing: [
                { cls: 'marlis-line--muted', text: '> auth: Google OAuth 2.0 · session verified' },
                { cls: 'marlis-line--gold', text: '> billing: Dodo Payments (MoR) · global subscriptions live' },
                { cls: '', text: '> infra: Linux VPS · Nginx + Certbot SSL · 24/7 online' },
            ],
        },
    },

    init() {
        const root = utils.$('#marlis-console');
        if (!root) return;
        this.output = utils.$('#marlis-console-output', root);
        this.tabs = [...root.querySelectorAll('[data-marlis-tab]')];
        this.tabs.forEach((tab) => {
            tab.addEventListener('click', () => {
                this.activeTab = tab.dataset.marlisTab || 'reasoning';
                this.render();
            });
        });
        this.render();
    },

    render() {
        if (!this.output) return;
        const lang = this.traces[Language.current] ? Language.current : 'ru';
        const lines = this.traces[lang][this.activeTab] || this.traces[lang].reasoning;
        this.tabs.forEach((tab) => {
            const active = tab.dataset.marlisTab === this.activeTab;
            tab.classList.toggle('is-active', active);
            tab.setAttribute('aria-selected', String(active));
        });
        this.output.textContent = '';
        lines.forEach((line) => {
            const div = document.createElement('div');
            div.className = 'marlis-line' + (line.cls ? ' ' + line.cls : '');
            div.textContent = line.text;
            this.output.appendChild(div);
        });
    },
};

const MlProject = {
    init() {
        const stream = utils.$(CONFIG.selectors.mlStream);
        if (!stream) return;
        // Static real pipeline trace (zero infinite typing loops or blinking cursors)
        stream.textContent = 'rag_retrieve → groq_llama3_70b → elevenlabs_tts';
    },
};

const ProfileCarousel = {
    current: 0,
    init() {
        const root = utils.$(CONFIG.selectors.profileCarousel);
        if (!root) return;

        this.slides = [...root.querySelectorAll('.profile-carousel__slide')];
        this.dots = [...document.querySelectorAll(CONFIG.selectors.carouselDots)];
        if (this.slides.length < 2) return;

        this.dots.forEach((dot) => {
            dot.addEventListener('click', () => {
                const index = Number(dot.dataset.slide);
                if (!Number.isNaN(index)) this.goTo(index);
            });
        });
    },
    goTo(index) {
        this.slides[this.current].classList.remove('is-active');
        if (this.dots[this.current]) this.dots[this.current].classList.remove('is-active');
        this.current = (index + this.slides.length) % this.slides.length;
        this.slides[this.current].classList.add('is-active');
        if (this.dots[this.current]) this.dots[this.current].classList.add('is-active');
    },
};

const ClipboardCopy = {
    toastTimer: null,
    init() {
        const toast = utils.$(CONFIG.selectors.copyToast);
        document.querySelectorAll(CONFIG.selectors.copyButtons).forEach((btn) => {
            btn.addEventListener('click', async (e) => {
                e.preventDefault();
                e.stopPropagation();
                const value = btn.dataset.copy;
                if (!value) return;
                try {
                    await navigator.clipboard.writeText(value);
                    this.showToast(toast, `${I18N[Language.current].copiedToast}: ${value}`);
                } catch {}
            });
        });
    },
    showToast(toast, msg) {
        if (!toast) return;
        toast.textContent = msg;
        toast.classList.add('is-visible');
        clearTimeout(this.toastTimer);
        this.toastTimer = setTimeout(() => {
            toast.classList.remove('is-visible');
        }, 2200);
    },
};

const PrintCV = {
    init() {
        document.querySelectorAll(CONFIG.selectors.printButtons).forEach((btn) => {
            btn.addEventListener('click', () => window.print());
        });
    },
};

const SmoothScroll = {
    init() {
        document.querySelectorAll(CONFIG.selectors.anchorLinks).forEach((link) => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (!href || href === '#') return;
                const target = utils.$(href);
                if (!target) return;
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
        });
    },
};

const SettingsMenu = {
    init() {
        const dock = utils.$('#settings-dock');
        const btn = utils.$('#settings-gear-btn');
        const popover = utils.$('#settings-popover');
        if (!dock || !btn || !popover) return;

        const setOpen = (open) => {
            dock.classList.toggle('is-open', open);
            btn.setAttribute('aria-expanded', String(open));
            popover.setAttribute('aria-hidden', String(!open));
        };

        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            setOpen(!dock.classList.contains('is-open'));
        });

        popover.querySelectorAll('[data-print-cv]').forEach((cvBtn) => {
            cvBtn.addEventListener('click', () => setOpen(false));
        });

        document.addEventListener('click', (e) => {
            if (!dock.contains(e.target) && dock.classList.contains('is-open')) {
                setOpen(false);
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && dock.classList.contains('is-open')) {
                setOpen(false);
                btn.focus();
            }
        });
    },
};

const App = {
    init() {
        Language.init();
        SettingsMenu.init();
        ScrollProgress.init();
        NavSpy.init();
        ScrollReveal.init();
        SmoothScroll.init();
        ProfileCarousel.init();
        DistProject.init();
        MarlisConsole.init();
        MlProject.init();
        ClipboardCopy.init();
        PrintCV.init();
    },
};

document.documentElement.classList.add('js');
document.addEventListener('DOMContentLoaded', () => App.init());
