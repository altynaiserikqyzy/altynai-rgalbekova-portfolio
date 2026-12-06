/* Pure data dictionary (kk / ru / en), mapped 1:1 to CONTENT.md.
   Zero DOM logic lives here. */

export const TRANSLATIONS = {
  en: {
    meta: {
      index: "Altynai Rgalbekova — Java Backend Developer & KBTU IS Student",
      engineering: "Engineering — Altynai Rgalbekova",
      academics: "Academics — Altynai Rgalbekova",
      beyond: "Beyond Code — Altynai Rgalbekova"
    },
    a11y: { skip: "Skip to main content" },
    brand: { name: "altynai.", tag: "PORTFOLIO // 2026" },
    nav: {
      menu: "Menu",
      overview: "Overview",
      engineering: "Engineering",
      academics: "Academics",
      beyond: "Beyond Code",
      contact: "Get in Touch",
      back: "Back"
    },
    theme: { toDark: "Switch to dark theme", toLight: "Switch to light theme" },
    footer: { rights: "© 2026 Altynai Rgalbekova. Personal portfolio." },

    p1: {
      hero: {
        stamp: "[ JAVA BACKEND // KBTU IS ]",
        name: "Altynai Rgalbekova",
        subtitle: "Java Backend Developer & Information Systems Undergraduate at KBTU",
        summary: "Building reliable backend microservices with Java 17/21, Spring Boot, PostgreSQL, and RabbitMQ. Outside engineering, I gravitate toward classic literature, mountain trails, quiet crafts, and long-horizon dreams.",
        portraitAlt: "Altynai outdoors in the mountains",
        projectsCta: "Explore my work",
        contactCta: "Get in touch",
        stackLabel: "Core Stack",
        chips: ["Java 17/21", "Spring Boot", "PostgreSQL", "RabbitMQ", "Redis", "Docker", "REST API"]
      },
      origin: {
        stamp: "[ SEMEY // ALMATY ]",
        title: "From Semey to Almaty",
        body: "I grew up in Semey (Abai Region) along the Irtysh River—a city shaped by literature and quiet rhythm—and moved to Almaty to study Information Systems at KBTU and build FinTech backend services."
      },
      motto: {
        label: "Life Motto",
        quote: "“Even if we walk away from the sun, we are still moving toward the dawn.”",
        reflection: "To me, this line stands for quiet hope and steady momentum. Even uncertain or difficult stretches can turn into part of something worthwhile—as long as I keep learning, adapting, and moving forward."
      },
      tilesLabel: "Explore",
      tiles: {
        engineering: {
          num: "01",
          title: "Experience & Projects",
          desc: "Hands-on Java backend experience at Alatau City Bank & One Technologies, microservices, and web apps.",
          cta: "Open"
        },
        academics: {
          num: "02",
          title: "Education & Roadmap",
          desc: "KBTU Information Systems coursework, Abai Studies, and future horizons from Java to Antarctica.",
          cta: "Open"
        },
        beyond: {
          num: "03",
          title: "Life Beyond Code",
          desc: "Semey & Almaty landmarks, 10 classic novels, cinema, music playlist, and creative crafts.",
          cta: "Open"
        }
      },
      contact: {
        label: "Contact",
        title: "Let's Connect",
        emailLabel: "Email",
        email: "altynaiserikqyzyy@gmail.com",
        copy: "Copy Email",
        copied: "Copied!",
        copyFail: "Could not copy — please copy the address manually.",
        github: "GitHub",
        gitlab: "GitLab",
        nameLabel: "Your Name",
        namePlaceholder: "Your name",
        messageLabel: "Your Message",
        messagePlaceholder: "Write your message...",
        submit: "Open in Mail Client",
        errName: "Please enter your name.",
        errMessage: "Please write a message.",
        privacyLabel: "Privacy Statement",
        privacy: "Only voluntarily shared academic, practical, and creative information is published. No phone numbers, home addresses, birth dates, national IDs, or academic grades/GPA are stored or displayed. Zero tracking cookies, analytics, or server databases are used (localStorage stores only theme and language preferences). The form prepares a mailto: draft directly in your email client."
      }
    },

    p2: {
      heading: "Practical Engineering Experience",
      note: "Hands-on engineering practice; unpaid experience.",
      projectLinkAria: "Open project repository",
      jobs: [
        {
          org: "Alatau City Bank",
          role: "Backend Java Development",
          meta: "June 2026 – October 2026 | Almaty, Kazakhstan",
          badge: "Hands-on engineering practice; unpaid experience",
          bullets: [
            "Developed External Signing microservice workflows supporting OTP and biometric identification, document package access, digital certificates, and remote signing.",
            "Built backend services using Java 17, Spring Boot, PostgreSQL, Redis, RabbitMQ, and Docker.",
            "Configured durable systems.exchange (Topic Exchange), routing keys, JSON serialization, persistent delivery, and domain event publishing (ExternalSigningEvent, request.completed) via Spring RabbitTemplate."
          ]
        },
        {
          org: "One Technologies",
          role: "Junior Backend Java Development",
          meta: "November 2025 – May 2026 | Almaty, Kazakhstan",
          badge: "Hands-on engineering practice; unpaid experience",
          bullets: [
            "Built the backend for a multilingual (KK, RU, EN) administrative panel managing bank branches and ATMs on a public locator.",
            "Implemented CRUD APIs for reference dictionaries (object types, business directions, cities, schedule types, disability accessibility) with activity flags.",
            "Engineered a flexible working and holiday schedule engine supporting reusable templates, per-object overrides, automatic expiration of past holidays, sorting, and filtering."
          ]
        }
      ],
      projectsLabel: "Projects",
      filters: { all: "All", java: "Java / Spring", python: "Python / Django", frontend: "Frontend / AI" },
      items: [
        {
          title: "Banking Backend Platform",
          stack: "Java 21, Spring Boot, Spring Data JPA, PostgreSQL, RabbitMQ, Redis, Docker",
          desc: "Multi-service banking backend (client-account-service, core-banking-service, payment-service, file-service for PDF generation).",
          url: "https://gitlab.com/altynaiserikqyzy-group"
        },
        {
          title: "Online Doctor Appointment System",
          stack: "Python, Django REST Framework, Angular, PostgreSQL",
          desc: "Team healthcare booking web platform with automatic 30-second slot refresh and role-based endpoint access.",
          url: "https://github.com/altynaiserikqyzy/Doctor-Appointment-Online-System"
        },
        {
          title: "NoRetake — Student Tutoring Platform",
          stack: "Python, Django REST Framework, Angular",
          desc: "Peer-to-peer student tutoring web application with tutor search, profiles, booking, and scheduling.",
          url: "https://github.com/altynaiserikqyzy"
        },
        {
          title: "Smart Campus Room Availability Checker",
          stack: "React, TypeScript, Vite, Vitest, Bolt.new",
          desc: "Classroom availability checker built via structured prompt design, modular refactoring, and unit/integration testing.",
          url: "https://github.com/altynaiserikqyzy"
        },
        {
          title: "Personal Portfolio",
          stack: "HTML5, Modular CSS, Vanilla JS, ES Modules, i18n",
          desc: "This 4-page personal portfolio built with decoupled modular architecture, localization, and responsive layout.",
          url: "https://github.com/altynaiserikqyzy"
        }
      ],
      skills: {
        label: "Technical Skills Matrix",
        coreTitle: "Core Backend",
        core: ["Java 17/21", "Spring Framework", "Spring Boot", "Spring Data JPA", "Hibernate", "OOP", "PostgreSQL", "REST API"],
        infraTitle: "Infrastructure & Tools",
        infra: ["Git", "Docker", "RabbitMQ", "Redis", "Postman", "Prometheus", "Grafana"],
        softTitle: "Collaboration",
        soft: ["Communication", "Teamwork", "Critical Thinking", "Adaptability"]
      }
    },

    p3: {
      eduLabel: "Education",
      edu: [
        {
          name: "Kazakh-British Technical University (KBTU)",
          degree: "B.Sc. in Information Systems",
          meta: "2024 – 2028 | Almaty"
        },
        {
          name: "Tursabekov Secondary School",
          degree: "Secondary Education",
          meta: "Graduated 2024"
        }
      ],
      subjectsLabel: "Selected KBTU Subjects",
      statusDone: "Completed",
      statusNow: "Current Focus",
      subjects: [
        {
          code: "CSCI2105",
          title: "Algorithms & Data Structures",
          desc: "Algorithmic complexity analysis, data structures, and memory-efficient problem solving."
        },
        {
          code: "CSCI2106 · CSCI2104",
          title: "OOP & Design and Databases",
          desc: "SOLID principles, object-oriented software architecture, relational database modeling, and SQL optimization."
        },
        {
          code: "INFT2102",
          title: "IT Infrastructure & Computer Networks",
          desc: "Network protocols, routing fundamentals, and enterprise IT infrastructure architecture."
        },
        {
          code: "INFT2205 · GEO225",
          title: "Web Development & Geographic Information Systems",
          desc: "Full-stack web application fundamentals and spatial data processing with GIS."
        },
        {
          code: "LAN1159",
          title: "Abai Studies",
          desc: "Literary, ethical, and philosophical legacy of Abai Kunanbayuly, deeply connected to hometown Semey."
        },
        {
          code: "CSCI2208 · INFT4111 · INFT1307",
          title: "Software Engineering Tools, Cybersecurity Basics & Flutter",
          desc: "Modern software engineering workflows, information security fundamentals, and cross-platform mobile development with Flutter."
        }
      ],
      roadmapLabel: "Future Roadmap & Broad Horizons",
      roadmap: [
        {
          title: "Backend & FinTech Engineering Mastery",
          desc: "Graduate from KBTU with a strong engineering portfolio and build resilient, scalable distributed backend systems in Java/Spring and FinTech."
        },
        {
          title: "Spirituality, Philosophy & World Religions",
          desc: "Deeply study spirituality, philosophy, and world religions—exploring diverse cultures, worldviews, and traditions to understand their history, values, and impact on humanity."
        },
        {
          title: "The Antarctica Expedition Dream",
          desc: "Travel to remote corners of the planet, starting with a dream expedition to Antarctica to witness its vast icy landscapes and experience a completely different natural world firsthand."
        }
      ]
    },

    p4: {
      lifeLabel: "Cinema, Music, Crafts & Family",
      backToTop: "Back to top",
      placesLabel: "Beloved Places",
      places: {
        semey: {
          tag: "[ SEMEY // HOMETOWN ]",
          topoAlt: "Minimal topographic line art inspired by the Irtysh River",
          title: "Semey — the Irtysh River",
          imageAlt: "The Irtysh River flowing through Semey",
          body: "Semey holds a special place in my life as my hometown. It is tied to warm memories, family, and a true sense of home—especially its calm atmosphere and peaceful walks along the Irtysh River."
        },
        almaty: {
          tag: "[ ALMATY // MOUNTAINS ]",
          topoAlt: "Minimal topographic line art inspired by the Trans-Ili Alatau",
          title: "Almaty — Trans-Ili Alatau",
          imageAlt: "Snow-capped peaks of the Trans-Ili Alatau near Almaty",
          body: "For me, Almaty is defined by its mountains, scenic landscapes, and unique city atmosphere. I love hiking in the Trans-Ili Alatau mountains and staying close to nature—especially at Medeu, Shymbulak, and Big Almaty Lake."
        }
      },
      shelf: {
        label: "Personal Reading Shelf",
        intro: "Books hold a special place in my life—especially classic literature with deep characters, strong personalities, and compelling plots.",
        hint: "Click a card to read the reflection",
        editionLabel: "Edition",
        sourceLabel: "Image source:",
        coverFallback: "Cover image unavailable",
        featured: [
          {
            title: "Jane Eyre",
            author: "Charlotte Brontë",
            genre: "Victorian novel · Bildungsroman",
            edition: "Open Road Media eBook · ISBN 9781453265178",
            sourceName: "Open Road Media",
            sourceUrl: "https://openroadmedia.com/ebook/jane-eyre/9781453265178",
            cover: "./images/books/jane-eyre.jpg",
            coverAlt: "Cover of Jane Eyre by Charlotte Brontë",
            reflection: "Inner dignity, independence, and staying true to one's principles despite hardship."
          },
          {
            title: "Les Misérables",
            author: "Victor Hugo",
            genre: "Historical novel · Volume One",
            edition: "Wordsworth Editions, Classics · ISBN 9781853260858",
            sourceName: "Wordsworth Editions",
            sourceUrl: "https://wordsworth-editions.com/product/les-miserables-volume-one/",
            cover: "./images/books/les-miserables.jpg",
            coverAlt: "Cover of Les Misérables by Victor Hugo",
            reflection: "An epic exploration of conscience, mercy, social justice, and human transformation."
          },
          {
            title: "Persuasion",
            author: "Jane Austen",
            genre: "Romance · social novel",
            edition: "Flame Tree Collectable Classics / Simon & Schuster · ISBN 9781787557000",
            sourceName: "Simon & Schuster",
            sourceUrl: "https://www.simonandschuster.com/books/Persuasion/Jane-Austen/Flame-Tree-Collectable-Classics/9781787557000",
            cover: "./images/books/persuasion.jpg",
            coverAlt: "Cover of Persuasion by Jane Austen",
            reflection: "A subtle portrait of quiet resilience, second chances, and enduring affection."
          },
          {
            title: "North and South",
            author: "Elizabeth Gaskell",
            genre: "Industrial novel · social realism",
            edition: "Start Publishing LLC / Simon & Schuster AU · ISBN 9781625584755",
            sourceName: "Simon & Schuster AU",
            sourceUrl: "https://www.simonandschuster.com.au/books/North-and-South/Elizabeth-Gaskell/Unexpurgated-Start-Publishing-LLC/9781625584755",
            cover: "./images/books/north-and-south.jpg",
            coverAlt: "Cover of North and South by Elizabeth Gaskell",
            reflection: "A compelling collision of industrial change, empathy, and strong character growth."
          },
          {
            title: "The Age of Innocence",
            author: "Edith Wharton",
            genre: "Literary fiction · social novel",
            edition: "Enriched Classics / Simon & Schuster · ISBN 9780684842370",
            sourceName: "Simon & Schuster",
            sourceUrl: "https://www.simonandschuster.com/books/The-Age-of-Innocence/Edith-Wharton/9780684842370",
            cover: "./images/books/age-of-innocence.jpg",
            coverAlt: "Cover of The Age of Innocence by Edith Wharton",
            reflection: "A nuanced look at duty, unspoken rules of society, and personal choices."
          }
        ],
        moreLabel: "Also on the shelf",
        more: [
          { title: "The Tenant of Wildfell Hall", author: "Anne Brontë" },
          { title: "Middlemarch", author: "George Eliot" },
          { title: "Vanity Fair", author: "William Makepeace Thackeray" },
          { title: "The Awakening", author: "Kate Chopin" },
          { title: "Emma", author: "Jane Austen" }
        ],
        close: "Close"
      },
      cinema: {
        label: "Cinema",
        body: "Diverse genres and iconic global pop-culture films—including Pirates of the Caribbean and Harry Potter, alongside cult classics from different decades."
      },
      music: {
        label: "Music Playlist",
        artistGroup: "Choose a music artist",
        artists: ["The Neighbourhood", "Chase Atlantic", "Lana Del Rey", "Sleepy Hallow", "Imagine Dragons", "Olivia Rodrigo", "Ariana Grande", "Rihanna", "Alena Shvets (Алёна Швец)"],
        moods: ["A hazy, late-night indie mood.", "Dark pop with restless energy.", "Cinematic, slow-burning nostalgia.", "A confident beat for a long walk.", "An upbeat lift when I need momentum.", "Honest lyrics for every kind of day.", "Bright pop and a little sparkle.", "Bold rhythm and feel-good confidence.", "Playful storytelling with a soft edge."]
      },
      gallery: {
        label: "Small things I make, and places I notice",
        intro: "A small visual journal of details I notice in photographs — nature, diamond mosaics, and home baking. Choose a category, then open a card to read a note.",
        filterGroup: "Gallery categories",
        filters: { all: "All", nature: "Nature", mosaics: "Mosaics", baking: "Baking" },
        previous: "Previous card",
        next: "Next card",
        close: "Close gallery note",
        items: [
          { title: "Ice Cavern", note: "A quiet pocket of blue ice and soft reflected light—nature making its own sculpture.", alt: "Blue ice cavern with layered frozen walls", category: "nature" },
          { title: "Ice Arch", note: "An arch shaped by time and weather, with a view that makes the landscape feel immense.", alt: "Natural arch carved into a frozen landscape", category: "nature" },
          { title: "Snow Slope", note: "A simple sweep of snow and mountain shadow, where small changes in light do all the work.", alt: "Snow-covered mountain slope in cool light", category: "nature" },
          { title: "Jellyfish Mosaic", note: "A bright, patient craft project: one small sparkling piece at a time.", alt: "Colorful diamond mosaic depicting a jellyfish", category: "mosaics" },
          { title: "Waterfall Mosaic", note: "A favorite mix of color and texture, assembled slowly into a flowing scene.", alt: "Diamond mosaic artwork of a waterfall", category: "mosaics" },
          { title: "Mosaic Detail", note: "A close look at the tiny facets that make a finished mosaic catch the light.", alt: "Close detail of sparkling diamond mosaic pieces", category: "mosaics" },
          { title: "01 · Cinnamon Rolls", note: "Soft, fragrant rolls made for a slow morning and a shared cup of tea.", alt: "Freshly baked cinnamon rolls at home", category: "baking" },
          { title: "02 · Berry Danishes", note: "Flaky pastries with berries: a colorful weekend baking experiment.", alt: "Homemade berry danishes on a plate", category: "baking" },
          { title: "03 · Raspberry Tart", note: "A bright raspberry tart that turns a home-baking afternoon into a celebration.", alt: "Homemade raspberry tart with fresh berries", category: "baking" }
        ]
      },
      visuals: {
        readingTitle: "A Quiet Reading Corner",
        readingAlt: "A book and kalimba in a cozy reading corner",
        readingNote: "A little space for a chapter, a cup of tea, and a few kalimba notes.",
        booksTitle: "Books at Home",
        booksAlt: "A stack of books waiting to be read",
        cinemaAlt: "A cozy cinema night atmosphere",
        musicAlt: "A calm music-listening moment",
        craftsAlt: "A cozy evening desk with fairy lights, a laptop, notes, and a humidifier",
        familyAlt: "A family enjoying a winter outing together on a snowy ski slope"
      },
      crafts: {
        label: "Creative Crafts & Tech Curiosity",
        body: "Hands-on creativity—coloring books, diamond mosaics, and home baking—alongside exploring programming and artificial intelligence to experiment with new technologies."
      },
      family: {
        label: "Family & Walks",
        body: "Going for walks (especially with my younger sister), visiting relatives, and balancing studies, personal interests, and family time."
      }
    }
  },

  ru: {
    meta: {
      index: "Алтынай Ргалбекова — Java Backend-разработчик и студентка КБТУ",
      engineering: "Инженерия — Алтынай Ргалбекова",
      academics: "Образование — Алтынай Ргалбекова",
      beyond: "Вне кода — Алтынай Ргалбекова"
    },
    a11y: { skip: "Перейти к содержимому" },
    brand: { name: "altynai.", tag: "PORTFOLIO // 2026" },
    nav: {
      menu: "Меню",
      overview: "Обзор",
      engineering: "Инженерия",
      academics: "Образование",
      beyond: "Вне кода",
      contact: "Связаться",
      back: "Назад"
    },
    theme: { toDark: "Включить тёмную тему", toLight: "Включить светлую тему" },
    footer: { rights: "© 2026 Алтынай Ргалбекова. Персональное портфолио." },

    p1: {
      hero: {
        stamp: "[ JAVA BACKEND // КБТУ ИС ]",
        name: "Алтынай Ргалбекова",
        subtitle: "Java Backend-разработчик и студентка «Информационных систем» в КБТУ",
        summary: "Собираю надёжные бэкенд-микросервисы на Java 17/21, Spring Boot, PostgreSQL и RabbitMQ. Вне кода тянет к классической литературе, горным тропам, спокойному творчеству и далёким мечтам.",
        portraitAlt: "Алтынай на прогулке в горах",
        projectsCta: "Мои проекты",
        contactCta: "Связаться",
        stackLabel: "Основной стек",
        chips: ["Java 17/21", "Spring Boot", "PostgreSQL", "RabbitMQ", "Redis", "Docker", "REST API"]
      },
      origin: {
        stamp: "[ SEMEY // ALMATY ]",
        title: "Из Семея в Алматы",
        body: "Выросла в Семее (область Абай) у Иртыша — в городе с литературным характером и спокойным ритмом, а в Алматы пришла за образованием в КБТУ и финтех-бэкендом."
      },
      motto: {
        label: "Жизненное кредо",
        quote: "«Даже если мы идём прочь от солнца, мы движемся навстречу рассвету».",
        reflection: "Для меня эта фраза — про тихую надежду и ровное движение вперёд. Даже сложные и неопределённые периоды могут оказаться частью чего-то доброго, если продолжать учиться, замечать важное и не сбавлять шаг."
      },
      tilesLabel: "Разделы сайта",
      tiles: {
        engineering: {
          num: "01",
          title: "Опыт и проекты",
          desc: "Практический опыт Java Backend в Alatau City Bank и One Technologies, микросервисы и веб-платформы.",
          cta: "Открыть"
        },
        academics: {
          num: "02",
          title: "Образование и планы",
          desc: "Учёба в КБТУ, ключевые дисциплины, изучение философии и мечта об экспедиции в Антарктиду.",
          cta: "Открыть"
        },
        beyond: {
          num: "03",
          title: "Вне кода",
          desc: "Любимые места Семея и Алматы, 10 классических романов, кино, плейлист и творческие хобби.",
          cta: "Открыть"
        }
      },
      contact: {
        label: "Контакты",
        title: "Давайте общаться",
        emailLabel: "Email",
        email: "altynaiserikqyzyy@gmail.com",
        copy: "Копировать",
        copied: "Скопировано!",
        copyFail: "Не удалось скопировать — скопируйте адрес вручную.",
        github: "GitHub",
        gitlab: "GitLab",
        nameLabel: "Ваше имя",
        namePlaceholder: "Ваше имя",
        messageLabel: "Сообщение",
        messagePlaceholder: "Напишите сообщение...",
        submit: "Открыть в почте",
        errName: "Пожалуйста, введите ваше имя.",
        errMessage: "Пожалуйста, напишите сообщение.",
        privacyLabel: "Положение о конфиденциальности",
        privacy: "На сайте опубликована только добровольно предоставленная учебная, практическая и творческая информация. Номера телефонов, адреса, дата рождения, документы и оценки/GPA не публикуются. Сайт не использует cookie-трекеры, аналитику и серверные базы данных (localStorage хранит только тему и язык). Форма формирует черновик письма напрямую в вашем почтовом клиенте (mailto:)."
      }
    },

    p2: {
      heading: "Практический инженерный опыт",
      note: "Практический инженерный опыт без коммерческой оплаты.",
      projectLinkAria: "Открыть репозиторий проекта",
      jobs: [
        {
          org: "Alatau City Bank",
          role: "Backend Java Development",
          meta: "Июнь 2026 – Октябрь 2026 | Алматы, Казахстан",
          badge: "Практический опыт без коммерческой оплаты",
          bullets: [
            "Разрабатывала микросервис внешнего подписания (External Signing) с поддержкой OTP и биометрической идентификации, доступа к пакетам документов, цифровых сертификатов и удалённого подписания.",
            "Создавала бэкенд-сервисы на стеке Java 17, Spring Boot, PostgreSQL, Redis, RabbitMQ и Docker.",
            "Настраивала отказоустойчивый systems.exchange (Topic Exchange), ключи маршрутизации, JSON-сериализацию, персистентную доставку и публикацию событий (ExternalSigningEvent, request.completed) через Spring RabbitTemplate."
          ]
        },
        {
          org: "One Technologies",
          role: "Junior Backend Java Development",
          meta: "Ноябрь 2025 – Май 2026 | Алматы, Казахстан",
          badge: "Практический опыт без коммерческой оплаты",
          bullets: [
            "Разработала бэкенд многоязычной (KK, RU, EN) административной панели для управления отделениями банка и банкоматами на публичной карте.",
            "Реализовала CRUD API для справочников (типы объектов, бизнес-направления, города, типы расписаний, доступность для людей с инвалидностью) с флагами активности.",
            "Создала гибкий механизм рабочих и праздничных расписаний с шаблонами, индивидуальными переопределениями, автоистечением прошедших праздников, сортировкой и фильтрацией."
          ]
        }
      ],
      projectsLabel: "Проекты",
      filters: { all: "Все", java: "Java / Spring", python: "Python / Django", frontend: "Frontend / AI" },
      items: [
        {
          title: "Banking Backend Platform",
          stack: "Java 21, Spring Boot, Spring Data JPA, PostgreSQL, RabbitMQ, Redis, Docker",
          desc: "Многосервисный банковский бэкенд (client-account-service, core-banking-service, payment-service, file-service для генерации PDF).",
          url: "https://gitlab.com/altynaiserikqyzy-group"
        },
        {
          title: "Online Doctor Appointment System",
          stack: "Python, Django REST Framework, Angular, PostgreSQL",
          desc: "Командная веб-платформа записи к врачу с автоматическим обновлением доступных слотов каждые 30 секунд и ролевым доступом к эндпоинтам.",
          url: "https://github.com/altynaiserikqyzy/Doctor-Appointment-Online-System"
        },
        {
          title: "NoRetake — Student Tutoring Platform",
          stack: "Python, Django REST Framework, Angular",
          desc: "Платформа взаимного студенческого репетиторства с поиском тьюторов, профилями, бронированием занятий и расписанием.",
          url: "https://github.com/altynaiserikqyzy"
        },
        {
          title: "Smart Campus Room Availability Checker",
          stack: "React, TypeScript, Vite, Vitest, Bolt.new",
          desc: "Веб-сервис проверки свободных аудиторий кампуса, созданный через структурированный промпт-инжиниринг, модульный рефакторинг и модульные/интеграционные тесты.",
          url: "https://github.com/altynaiserikqyzy"
        },
        {
          title: "Personal Portfolio",
          stack: "HTML5, Modular CSS, Vanilla JS, ES Modules, i18n",
          desc: "Данное 4-страничное персональное портфолио с модульной архитектурой, локализацией и адаптивной вёрсткой.",
          url: "https://github.com/altynaiserikqyzy"
        }
      ],
      skills: {
        label: "Матрица технических навыков",
        coreTitle: "Основной бэкенд",
        core: ["Java 17/21", "Spring Framework", "Spring Boot", "Spring Data JPA", "Hibernate", "OOP", "PostgreSQL", "REST API"],
        infraTitle: "Инфраструктура и инструменты",
        infra: ["Git", "Docker", "RabbitMQ", "Redis", "Postman", "Prometheus", "Grafana"],
        softTitle: "Командная работа",
        soft: ["Коммуникация", "Командная работа", "Критическое мышление", "Адаптивность"]
      }
    },

    p3: {
      eduLabel: "Образование",
      edu: [
        {
          name: "Казахстанско-Британский Технический Университет (КБТУ)",
          degree: "Бакалавриат «Информационные системы»",
          meta: "2024 – 2028 | Алматы"
        },
        {
          name: "Школа имени Турсабекова",
          degree: "Среднее образование",
          meta: "Выпуск 2024"
        }
      ],
      subjectsLabel: "Избранные дисциплины КБТУ",
      statusDone: "Завершённые",
      statusNow: "Текущий фокус",
      subjects: [
        {
          code: "CSCI2105",
          title: "Алгоритмы и структуры данных",
          desc: "Анализ алгоритмической сложности, структуры данных и оптимизация работы с памятью."
        },
        {
          code: "CSCI2106 · CSCI2104",
          title: "ООП и проектирование и Базы данных",
          desc: "Принципы SOLID, объектно-ориентированное проектирование, реляционное моделирование БД и оптимизация SQL."
        },
        {
          code: "INFT2102",
          title: "ИТ-инфраструктура и компьютерные сети",
          desc: "Сетевые протоколы, основы маршрутизации и архитектура корпоративной ИТ-инфраструктуры."
        },
        {
          code: "INFT2205 · GEO225",
          title: "Веб-разработка и Геоинформационные системы",
          desc: "Основы полнофункциональной веб-разработки и работа с пространственными данными в ГИС."
        },
        {
          code: "LAN1159",
          title: "Изучение наследия Абая",
          desc: "Изучение литературного, этического и философского наследия Абая Кунанбайулы, неразрывно связанного с родным Семеем."
        },
        {
          code: "CSCI2208 · INFT4111 · INFT1307",
          title: "Инструменты разработки ПО, основы кибербезопасности и Flutter",
          desc: "Современные инструменты разработки ПО, основы кибербезопасности и кроссплатформенная мобильная разработка на Flutter."
        }
      ],
      roadmapLabel: "Будущие планы и широкие горизонты",
      roadmap: [
        {
          title: "Мастерство в бэкенде и финтехе",
          desc: "Окончить КБТУ с сильным инженерным портфолио и проектировать отказоустойчивые распределённые бэкенд-системы на Java/Spring и в финтехе."
        },
        {
          title: "Духовность, философия и мировые религии",
          desc: "Глубже изучать духовность, философию и религии мира — знакомиться с разными культурами, мировоззрениями и традициями, понимать их историю, ценности и влияние на человечество."
        },
        {
          title: "Мечта об экспедиции в Антарктиду",
          desc: "Путешествовать в необычные и отдалённые уголки планеты — и прежде всего отправиться в экспедицию в Антарктиду, чтобы увидеть её бескрайние ледяные пейзажи и прикоснуться к совершенно другому миру природы."
        }
      ]
    },

    p4: {
      lifeLabel: "Кино, музыка, творчество и семья",
      backToTop: "Наверх",
      placesLabel: "Любимые места",
      places: {
        semey: {
          tag: "[ SEMEY // HOMETOWN ]",
          topoAlt: "Минималистичная топографическая графика по мотивам Иртыша",
          title: "Семей — река Иртыш",
          imageAlt: "Река Иртыш в Семее",
          body: "Семей занимает особое место в моей жизни как родной город. С ним связаны воспоминания, семья и ощущение дома. Мне нравится его спокойная атмосфера и прогулки вдоль Иртыша."
        },
        almaty: {
          tag: "[ ALMATY // MOUNTAINS ]",
          topoAlt: "Минималистичная топографическая графика по мотивам Заилийского Алатау",
          title: "Алматы — Заилийский Алатау",
          imageAlt: "Заснеженные вершины Заилийского Алатау рядом с Алматы",
          body: "Алматы для меня — это прежде всего горы, красивые пейзажи и особая атмосфера города. Мне нравятся горы Заилийского Алатау, прогулки и возможность побыть ближе к природе. Среди любимых мест — Медеу, Шымбулак и Большое Алматинское озеро."
        }
      },
      shelf: {
        label: "Книжная полка",
        intro: "Особое место в моей жизни занимают книги. Я люблю классическую литературу, особенно произведения с глубокими персонажами, сильными характерами и интересными сюжетами.",
        hint: "Нажмите на карточку, чтобы прочитать размышление",
        editionLabel: "Издание",
        sourceLabel: "Источник изображения:",
        coverFallback: "Обложка недоступна",
        featured: [
          {
            title: "Джейн Эйр",
            author: "Шарлотта Бронте",
            genre: "Викторианский роман · роман воспитания",
            edition: "Электронное издание Open Road Media · ISBN 9781453265178",
            sourceName: "Open Road Media",
            sourceUrl: "https://openroadmedia.com/ebook/jane-eyre/9781453265178",
            cover: "./images/books/jane-eyre.jpg",
            coverAlt: "Обложка книги «Джейн Эйр» Шарлотты Бронте",
            reflection: "История о внутреннем достоинстве, независимости и верности своим принципам вопреки испытаниям."
          },
          {
            title: "Отверженные",
            author: "Виктор Гюго",
            genre: "Исторический роман · первый том",
            edition: "Wordsworth Editions, Classics · ISBN 9781853260858",
            sourceName: "Wordsworth Editions",
            sourceUrl: "https://wordsworth-editions.com/product/les-miserables-volume-one/",
            cover: "./images/books/les-miserables.jpg",
            coverAlt: "Обложка романа «Отверженные» Виктора Гюго",
            reflection: "Масштабное размышление о совести, милосердии, справедливости и силе человеческого преображения."
          },
          {
            title: "Доводы рассудка",
            author: "Джейн Остин",
            genre: "Романтический · социальный роман",
            edition: "Flame Tree Collectable Classics / Simon & Schuster · ISBN 9781787557000",
            sourceName: "Simon & Schuster",
            sourceUrl: "https://www.simonandschuster.com/books/Persuasion/Jane-Austen/Flame-Tree-Collectable-Classics/9781787557000",
            cover: "./images/books/persuasion.jpg",
            coverAlt: "Обложка романа «Доводы рассудка» Джейн Остин",
            reflection: "Тонкий и зрелый портрет тихой стойкости, второго шанса и глубины искренних чувств."
          },
          {
            title: "Север и Юг",
            author: "Элизабет Гаскелл",
            genre: "Индустриальный роман · социальный реализм",
            edition: "Start Publishing LLC / Simon & Schuster AU · ISBN 9781625584755",
            sourceName: "Simon & Schuster AU",
            sourceUrl: "https://www.simonandschuster.com.au/books/North-and-South/Elizabeth-Gaskell/Unexpurgated-Start-Publishing-LLC/9781625584755",
            cover: "./images/books/north-and-south.jpg",
            coverAlt: "Обложка романа «Север и Юг» Элизабет Гаскелл",
            reflection: "Увлекательное столкновение индустриальных перемен, эмпатии и сильного развития характеров."
          },
          {
            title: "Эпоха невинности",
            author: "Эдит Уортон",
            genre: "Художественная проза · социальный роман",
            edition: "Enriched Classics / Simon & Schuster · ISBN 9780684842370",
            sourceName: "Simon & Schuster",
            sourceUrl: "https://www.simonandschuster.com/books/The-Age-of-Innocence/Edith-Wharton/9780684842370",
            cover: "./images/books/age-of-innocence.jpg",
            coverAlt: "Обложка романа «Эпоха невинности» Эдит Уортон",
            reflection: "Тонкий взгляд на чувство долга, негласные правила общества и личный выбор."
          }
        ],
        moreLabel: "Также на полке",
        more: [
          { title: "Незнакомка из Уайлдфелл-Холла", author: "Энн Бронте" },
          { title: "Мидлмарч", author: "Джордж Элиот" },
          { title: "Ярмарка тщеславия", author: "Уильям Теккерей" },
          { title: "Пробуждение", author: "Кейт Шопен" },
          { title: "Эмма", author: "Джейн Остин" }
        ],
        close: "Закрыть"
      },
      cinema: {
        label: "Кино",
        body: "Фильмы разных жанров, особенно картины, ставшие частью мировой поп-культуры — среди любимых «Пираты Карибского моря» и «Гарри Поттер», а также культовое кино разных лет."
      },
      music: {
        label: "Музыкальный плейлист",
        artistGroup: "Выберите исполнителя",
        artists: ["The Neighbourhood", "Chase Atlantic", "Lana Del Rey", "Sleepy Hallow", "Imagine Dragons", "Olivia Rodrigo", "Ariana Grande", "Rihanna", "Alena Shvets (Алёна Швец)"],
        moods: ["Туманный инди-настрой для позднего вечера.", "Тёмный поп с беспокойной энергией.", "Кинематографичная ностальгия и медленный ритм.", "Уверенный бит для долгой прогулки.", "Бодрый заряд, когда нужно двигаться дальше.", "Искренние тексты на каждый день.", "Яркий поп и немного блеска.", "Смелый ритм и хорошее настроение.", "Игривые истории с мягким звучанием."]
      },
      gallery: {
        label: "Маленькие вещи, которые я создаю, и места, которые замечаю",
        intro: "Небольшой визуальный дневник — фотографии деталей, которые я замечаю — о природе, алмазной мозаике и домашней выпечке. Выберите категорию и откройте карточку, чтобы прочитать заметку.",
        filterGroup: "Категории галереи",
        filters: { all: "Всё", nature: "Природа", mosaics: "Мозаики", baking: "Выпечка" },
        previous: "Предыдущая карточка", next: "Следующая карточка", close: "Закрыть заметку",
        items: [
          { title: "Ледяная пещера", note: "Тихий уголок голубого льда и мягких отражений — скульптура, созданная самой природой.", alt: "Голубая ледяная пещера со слоями замёрзших стен", category: "nature" },
          { title: "Ледяная арка", note: "Арка, созданная временем и погодой; рядом пейзаж кажется бескрайним.", alt: "Природная арка среди замёрзшего пейзажа", category: "nature" },
          { title: "Снежный склон", note: "Простая линия снега и горной тени, где всё решают небольшие перемены света.", alt: "Заснеженный горный склон в холодном свете", category: "nature" },
          { title: "Мозаика с медузой", note: "Яркая кропотливая работа: по одной маленькой сияющей детали за раз.", alt: "Цветная алмазная мозаика с изображением медузы", category: "mosaics" },
          { title: "Мозаика с водопадом", note: "Любимое сочетание цвета и фактуры, которое постепенно складывается в пейзаж.", alt: "Алмазная мозаика с изображением водопада", category: "mosaics" },
          { title: "Фрагмент мозаики", note: "Крупный план маленьких граней, благодаря которым готовая мозаика ловит свет.", alt: "Крупный план сверкающих деталей алмазной мозаики", category: "mosaics" },
          { title: "01 · Булочки с корицей", note: "Мягкие ароматные булочки для неспешного утра и чая в хорошей компании.", alt: "Домашние свежеиспечённые булочки с корицей", category: "baking" },
          { title: "02 · Ягодные слойки", note: "Хрустящая выпечка с ягодами — яркий эксперимент выходного дня.", alt: "Домашние ягодные слойки на тарелке", category: "baking" },
          { title: "03 · Малиновый тарт", note: "Яркий тарт с малиной превращает домашнюю выпечку в маленький праздник.", alt: "Домашний малиновый тарт со свежими ягодами", category: "baking" }
        ]
      },
      visuals: {
        readingTitle: "Уютный уголок для чтения", readingAlt: "Книга и калимба в уютном уголке для чтения",
        readingNote: "Место для нескольких страниц, чашки чая и спокойных мелодий на калимбе.",
        booksTitle: "Книги дома", booksAlt: "Стопка книг, ожидающих своего читателя",
        cinemaAlt: "Уютная атмосфера вечера кино", musicAlt: "Спокойный момент прослушивания музыки",
        craftsAlt: "Уютный вечерний стол с гирляндой, ноутбуком, заметками и увлажнителем воздуха",
        familyAlt: "Семейная зимняя прогулка вместе на заснеженном горнолыжном склоне"
      },
      crafts: {
        label: "Творчество и интерес к технологиям",
        body: "Творчество в свободное время — раскраски, алмазные мозаики и домашняя выпечка, а также изучение программирования и искусственного интеллекта, эксперименты с новыми технологиями."
      },
      family: {
        label: "Семья и прогулки",
        body: "Прогулки в свободное от учёбы время (особенно вместе с младшей сестрой), встречи с родственниками и баланс между учёбой, личными интересами и общением с близкими."
      }
    }
  },

  kk: {
    meta: {
      index: "Алтынай Рғалбекова — Java Backend әзірлеуші және ҚБТУ студенті",
      engineering: "Инженерия — Алтынай Рғалбекова",
      academics: "Білім — Алтынай Рғалбекова",
      beyond: "Кодтан тыс — Алтынай Рғалбекова"
    },
    a11y: { skip: "Негізгі мазмұнға өту" },
    brand: { name: "altynai.", tag: "PORTFOLIO // 2026" },
    nav: {
      menu: "Мәзір",
      overview: "Шолу",
      engineering: "Инженерия",
      academics: "Білім",
      beyond: "Кодтан тыс",
      contact: "Байланысу",
      back: "Артқа"
    },
    theme: { toDark: "Қараңғы тақырыпқа ауысу", toLight: "Ашық тақырыпқа ауысу" },
    footer: { rights: "© 2026 Алтынай Рғалбекова. Жеке портфолио." },

    p1: {
      hero: {
        stamp: "[ JAVA BACKEND // ҚБТУ АЖ ]",
        name: "Алтынай Рғалбекова",
        subtitle: "Java Backend әзірлеуші және ҚБТУ «Ақпараттық жүйелер» студенті",
        summary: "Java 17/21, Spring Boot, PostgreSQL және RabbitMQ негізінде сенімді бэкенд-микросервистер құрастырамын. Кодтан тыс уақытта классикалық әдебиетке, тау соқпақтарына, тыныш шығармашылыққа және үлкен армандарға жақынмын.",
        portraitAlt: "Алтынай тауда серуендеп жүр",
        projectsCta: "Жұмыстарымды көру",
        contactCta: "Байланысу",
        stackLabel: "Негізгі стек",
        chips: ["Java 17/21", "Spring Boot", "PostgreSQL", "RabbitMQ", "Redis", "Docker", "REST API"]
      },
      origin: {
        stamp: "[ SEMEY // ALMATY ]",
        title: "Семейден Алматыға",
        body: "Ертіс жағасындағы әдеби әрі сабырлы Семейде (Абай облысы) өстім, ал Алматыға ҚБТУ-да оқу және финтех бэкенд-сервистерін әзірлеу үшін келдім."
      },
      motto: {
        label: "Өмірлік ұстаным",
        quote: "«Күннен алыстап бара жатсақ та, біз таңның атуына қарай қадам басамыз».",
        reflection: "Мен үшін бұл тіркес — сабырлы үміт пен тоқтаусыз алға жылжу. Белгісіздік пен қиын сәттер де жақсы нәрсенің бөлігіне айналуы мүмкін — бастысы оқуды, үйренуді және өз бетіммен өсуді жалғастыру."
      },
      tilesLabel: "Сайт бөлімдері",
      tiles: {
        engineering: {
          num: "01",
          title: "Тәжірибе мен жобалар",
          desc: "Alatau City Bank және One Technologies-тегі практикалық Java Backend тәжірибесі, микросервистер және веб-жобалар.",
          cta: "Ашу"
        },
        academics: {
          num: "02",
          title: "Білім мен жоспарлар",
          desc: "ҚБТУ пәндері, философия мен әлем мәдениеттерін зерттеу және Антарктидаға саяхат арманы.",
          cta: "Ашу"
        },
        beyond: {
          num: "03",
          title: "Кодтан тыс өмір",
          desc: "Семей мен Алматының сүйікті орындары, 10 классикалық роман, кино, музыка және шығармашылық.",
          cta: "Ашу"
        }
      },
      contact: {
        label: "Байланыс",
        title: "Байланысайық",
        emailLabel: "Email",
        email: "altynaiserikqyzyy@gmail.com",
        copy: "Көшіру",
        copied: "Көшірілді!",
        copyFail: "Көшіру мүмкін болмады — мекенжайды қолмен көшіріңіз.",
        github: "GitHub",
        gitlab: "GitLab",
        nameLabel: "Сіздің атыңыз",
        namePlaceholder: "Атыңыз",
        messageLabel: "Хабарлама",
        messagePlaceholder: "Хабарламаңызды жазыңыз...",
        submit: "Поштада ашу",
        errName: "Атыңызды енгізіңіз.",
        errMessage: "Хабарлама жазыңыз.",
        privacyLabel: "Құпиялылық туралы мәлімдеме",
        privacy: "Сайтта тек өз еркіммен жариялаған оқу, практикалық және шығармашылық ақпарат берілген. Телефон нөмірлері, мекенжай, туған күні, құжаттар мен бағалар/GPA жарияланбайды. Сайт cookie-трекерлерді, талдау жүйелерін және серверлік дерекқорларды қолданбайды (localStorage тек тақырып пен тілді сақтайды). Форма хатты тікелей пошта бағдарламаңызда (mailto:) дайындайды."
      }
    },

    p2: {
      heading: "Практикалық инженерлік тәжірибе",
      note: "Коммерциялық ақы төленбеген практикалық инженерлік тәжірибе.",
      projectLinkAria: "Жобаның репозиторийін ашу",
      jobs: [
        {
          org: "Alatau City Bank",
          role: "Backend Java Development",
          meta: "Маусым 2026 – Қазан 2026 | Алматы, Қазақстан",
          badge: "Ақы төленбеген практикалық тәжірибе",
          bullets: [
            "OTP және биометриялық сәйкестендіруді, құжаттар пакетіне қолжетімділікті, цифрлық сертификаттарды және қашықтан қол қоюды қолдайтын External Signing микросервисін әзірледім.",
            "Java 17, Spring Boot, PostgreSQL, Redis, RabbitMQ және Docker стекінде бэкенд-сервистер құрастырдым.",
            "Spring RabbitTemplate арқылы тұрақты systems.exchange (Topic Exchange), бағыттау кілттерін, JSON-сериализацияны, тұрақты жеткізуді және оқиғаларды (ExternalSigningEvent, request.completed) жариялауды баптадым."
          ]
        },
        {
          org: "One Technologies",
          role: "Junior Backend Java Development",
          meta: "Қараша 2025 – Мамыр 2026 | Алматы, Қазақстан",
          badge: "Ақы төленбеген практикалық тәжірибе",
          bullets: [
            "Жария картадағы банк бөлімшелері мен банкоматтарды басқаруға арналған көптілді (KK, RU, EN) әкімшілік панельдің бэкендін әзірледім.",
            "Белсенділік жалаушалары бар анықтамалықтар (нысан түрлері, бизнес бағыттары, қалалар, кесте түрлері, мүгедектігі бар жандарға қолжетімділік) үшін CRUD API іске асырдым.",
            "Үлгілерді, жеке өзгерістерді, өткен мерекелердің автомерзімін аяқтауды, сұрыптау мен сүзуді қолдайтын икемді жұмыс және мерекелік кестелер жүйесін құрдым."
          ]
        }
      ],
      projectsLabel: "Жобалар",
      filters: { all: "Барлығы", java: "Java / Spring", python: "Python / Django", frontend: "Frontend / AI" },
      items: [
        {
          title: "Banking Backend Platform",
          stack: "Java 21, Spring Boot, Spring Data JPA, PostgreSQL, RabbitMQ, Redis, Docker",
          desc: "PDF генерациясына арналған client-account-service, core-banking-service, payment-service және file-service сервистерін қамтитын көпсервисті банктік бэкенд.",
          url: "https://gitlab.com/altynaiserikqyzy-group"
        },
        {
          title: "Online Doctor Appointment System",
          stack: "Python, Django REST Framework, Angular, PostgreSQL",
          desc: "Қолжетімді уақыт аралықтарын әр 30 секунд сайын автоматты жаңартатын және рөлдік қолжетімділігі бар командалық медициналық веб-платформа.",
          url: "https://github.com/altynaiserikqyzy/Doctor-Appointment-Online-System"
        },
        {
          title: "NoRetake — Student Tutoring Platform",
          stack: "Python, Django REST Framework, Angular",
          desc: "Тьюторларды іздеу, профильдер, сабақтарды брондау және кесте жүргізу мүмкіндігі бар студенттік репетиторлық веб-қосымша.",
          url: "https://github.com/altynaiserikqyzy"
        },
        {
          title: "Smart Campus Room Availability Checker",
          stack: "React, TypeScript, Vite, Vitest, Bolt.new",
          desc: "Құрылымдық промпт-инжиниринг, модульдік рефакторинг және модульдік/интеграциялық тестілеу арқылы жасалған бос аудиторияларды тексеру веб-сервисі.",
          url: "https://github.com/altynaiserikqyzy"
        },
        {
          title: "Personal Portfolio",
          stack: "HTML5, Modular CSS, Vanilla JS, ES Modules, i18n",
          desc: "Модульдік архитектурамен, локализациямен және бейімделгіш беттеумен жасалған осы 4 беттік жеке портфолио.",
          url: "https://github.com/altynaiserikqyzy"
        }
      ],
      skills: {
        label: "Техникалық дағдылар матрицасы",
        coreTitle: "Негізгі бэкенд",
        core: ["Java 17/21", "Spring Framework", "Spring Boot", "Spring Data JPA", "Hibernate", "OOP", "PostgreSQL", "REST API"],
        infraTitle: "Инфрақұрылым және құралдар",
        infra: ["Git", "Docker", "RabbitMQ", "Redis", "Postman", "Prometheus", "Grafana"],
        softTitle: "Командалық жұмыс",
        soft: ["Коммуникация", "Командалық жұмыс", "Сыни ойлау", "Бейімделгіштік"]
      }
    },

    p3: {
      eduLabel: "Білім",
      edu: [
        {
          name: "Қазақстан-Британ Техникалық Университеті (ҚБТУ)",
          degree: "«Ақпараттық жүйелер» бакалавриаты",
          meta: "2024 – 2028 | Алматы"
        },
        {
          name: "Тұрсабеков атындағы мектеп",
          degree: "Орта білім",
          meta: "2024 ж. түлегі"
        }
      ],
      subjectsLabel: "ҚБТУ таңдаулы пәндері",
      statusDone: "Аяқталған",
      statusNow: "Ағымдағы бағыт",
      subjects: [
        {
          code: "CSCI2105",
          title: "Алгоритмдер және деректер құрылымдары",
          desc: "Алгоритмдік күрделілікті талдау, деректер құрылымдары және жадты тиімді пайдалану."
        },
        {
          code: "CSCI2106 · CSCI2104",
          title: "ООП жобалау және Дерекқорлар",
          desc: "SOLID қағидаттары, объектіге бағытталған жобалау, реляциялық дерекқорларды модельдеу және SQL оңтайландыру."
        },
        {
          code: "INFT2102",
          title: "АТ-инфрақұрылым және компьютерлік желілер",
          desc: "Желілік хаттамалар, маршруттау негіздері және корпоративтік АТ-инфрақұрылым архитектурасы."
        },
        {
          code: "INFT2205 · GEO225",
          title: "Веб-әзірлеу және Геоақпараттық жүйелер",
          desc: "Толық циклді веб-әзірлеу негіздері және ГАЖ (GIS) көмегімен кеңістіктік деректерді өңдеу."
        },
        {
          code: "LAN1159",
          title: "Абайтану",
          desc: "Туған жерім Семеймен тығыз байланысты Абай Құнанбайұлының әдеби, этикалық және философиялық мұрасын зерделеу."
        },
        {
          code: "CSCI2208 · INFT4111 · INFT1307",
          title: "Бағдарламалық жасақтаманы әзірлеу құралдары, киберқауіпсіздік негіздері және Flutter",
          desc: "Бағдарламалық жасақтаманы әзірлеу құралдары, киберқауіпсіздік негіздері және Flutter-де кроссплатформалық мобильді әзірлеу."
        }
      ],
      roadmapLabel: "Болашақ жоспарлар мен кең аңғарлар",
      roadmap: [
        {
          title: "Бэкенд және финтех инженериясында шеберлік",
          desc: "ҚБТУ-ды мықты инженерлік портфолиомен тәмамдап, Java/Spring және финтех саласында төзімді таратылған бэкенд-жүйелерді құрастыру."
        },
        {
          title: "Руханият, философия және әлем діндері",
          desc: "Руханиятты, философияны және әлем діндерін тереңірек зерттеп, түрлі мәдениеттер мен дүниетанымдардың тарихын, құндылықтарын және адамзатқа ықпалын түсіну."
        },
        {
          title: "Антарктида экспедициясы арманы",
          desc: "Ғаламшардың ерекше әрі шалғай түкпірлеріне саяхаттау — ең алдымен Антарктидаға экспедицияға барып, оның шексіз мұзды пейзаждарын көру және мүлде бөлек табиғат әлемімен танысу."
        }
      ]
    },

    p4: {
      lifeLabel: "Кино, музыка, шығармашылық және отбасы",
      backToTop: "Жоғарыға",
      placesLabel: "Сүйікті орындар",
      places: {
        semey: {
          tag: "[ SEMEY // HOMETOWN ]",
          topoAlt: "Ертіс өзенінен шабыт алған минималистік топографиялық сызықтар",
          title: "Семей — Ертіс өзені",
          imageAlt: "Семей қаласынан ағып өтетін Ертіс өзені",
          body: "Семей туған қалам ретінде өмірімде ерекше орын алады. Онымен жылы естеліктер, отбасым және туған үйдің сезімі байланысты. Маған қаланың тыныш атмосферасы мен Ертіс жағалауындағы серуендер ұнайды."
        },
        almaty: {
          tag: "[ ALMATY // MOUNTAINS ]",
          topoAlt: "Іле Алатауынан шабыт алған минималистік топографиялық сызықтар",
          title: "Алматы — Іле Алатауы",
          imageAlt: "Алматы маңындағы Іле Алатауының қарлы шыңдары",
          body: "Алматы мен үшін ең алдымен таулар, әсем табиғат және қаланың ерекше атмосферасы. Іле Алатауының таулары, серуендеу және табиғатқа жақын болу мүмкіндігі ұнайды. Ерекше атап өтетін сүйікті орындарым — Медеу, Шымбұлақ және Үлкен Алматы көлі."
        }
      },
      shelf: {
        label: "Кітап сөресі",
        intro: "Өмірімде кітаптар ерекше орын алады. Маған классикалық әдебиет, әсіресе терең кейіпкерлері, мықты мінездері және қызықты сюжеттері бар шығармалар ұнайды.",
        hint: "Ой толғауды оқу үшін карточканы басыңыз",
        editionLabel: "Басылымы",
        sourceLabel: "Сурет көзі:",
        coverFallback: "Мұқаба суреті қолжетімсіз",
        featured: [
          {
            title: "Джейн Эйр",
            author: "Шарлотта Бронте",
            genre: "Викториандық роман · тәрбие романы",
            edition: "Open Road Media электронды басылымы · ISBN 9781453265178",
            sourceName: "Open Road Media",
            sourceUrl: "https://openroadmedia.com/ebook/jane-eyre/9781453265178",
            cover: "./images/books/jane-eyre.jpg",
            coverAlt: "Шарлотта Бронтенің «Джейн Эйр» кітабының мұқабасы",
            reflection: "Қиындықтарға қарамастан ішкі абыройды, тәуелсіздікті және өз ұстанымдарына адалдықты сақтау туралы хикая."
          },
          {
            title: "Аластатылғандар",
            author: "Виктор Гюго",
            genre: "Тарихи роман · бірінші том",
            edition: "Wordsworth Editions, Classics · ISBN 9781853260858",
            sourceName: "Wordsworth Editions",
            sourceUrl: "https://wordsworth-editions.com/product/les-miserables-volume-one/",
            cover: "./images/books/les-miserables.jpg",
            coverAlt: "Виктор Гюгоның «Аластатылғандар» романының мұқабасы",
            reflection: "Ар-ождан, мейірімділік, әділеттілік және адам жанының өзгеруі туралы ауқымды туынды."
          },
          {
            title: "Ақыл мен сезім уәждері",
            author: "Джейн Остин",
            genre: "Махаббат романы · әлеуметтік роман",
            edition: "Flame Tree Collectable Classics / Simon & Schuster · ISBN 9781787557000",
            sourceName: "Simon & Schuster",
            sourceUrl: "https://www.simonandschuster.com/books/Persuasion/Jane-Austen/Flame-Tree-Collectable-Classics/9781787557000",
            cover: "./images/books/persuasion.jpg",
            coverAlt: "Джейн Остиннің «Ақыл мен сезім уәждері» кітабының мұқабасы",
            reflection: "Сабырлы төзімділік, екінші мүмкіндік және шынайы сезім тереңдігінің нәзік көрінісі."
          },
          {
            title: "Солтүстік пен Оңтүстік",
            author: "Элизабет Гаскелл",
            genre: "Индустриялық роман · әлеуметтік реализм",
            edition: "Start Publishing LLC / Simon & Schuster AU · ISBN 9781625584755",
            sourceName: "Simon & Schuster AU",
            sourceUrl: "https://www.simonandschuster.com.au/books/North-and-South/Elizabeth-Gaskell/Unexpurgated-Start-Publishing-LLC/9781625584755",
            cover: "./images/books/north-and-south.jpg",
            coverAlt: "Элизабет Гаскеллдің «Солтүстік пен Оңтүстік» романының мұқабасы",
            reflection: "Өнеркәсіптік өзгерістер, эмпатия және мінез-құлықтың кемелденуі тоғысқан әсерлі роман."
          },
          {
            title: "Пәктік дәуірі",
            author: "Эдит Уортон",
            genre: "Көркем проза · әлеуметтік роман",
            edition: "Enriched Classics / Simon & Schuster · ISBN 9780684842370",
            sourceName: "Simon & Schuster",
            sourceUrl: "https://www.simonandschuster.com/books/The-Age-of-Innocence/Edith-Wharton/9780684842370",
            cover: "./images/books/age-of-innocence.jpg",
            coverAlt: "Эдит Уортонның «Пәктік дәуірі» романының мұқабасы",
            reflection: "Парыз сезімі, қоғамның жазылмаған қағидалары және жеке таңдау туралы терең туынды."
          }
        ],
        moreLabel: "Сөреде оқырман күтуде",
        more: [
          { title: "Уайлдфелл-Холл бейтаныс әйелі", author: "Энн Бронте" },
          { title: "Мидлмарч", author: "Джордж Элиот" },
          { title: "Даңққұмарлық жәрмеңкесі", author: "Уильям Теккерей" },
          { title: "Ояну", author: "Кейт Шопен" },
          { title: "Эмма", author: "Джейн Остин" }
        ],
        close: "Жабу"
      },
      cinema: {
        label: "Кино",
        body: "Түрлі жанрдағы фильмдер, әсіресе әлемдік поп-мәдениеттің бөлігіне айналған туындылар — сүйікті «Кариб теңізінің қарақшылары» мен «Гарри Поттер», сондай-ақ әр жылдардағы культтік кино."
      },
      music: {
        label: "Музыкалық плейлист",
        artistGroup: "Орындаушыны таңдаңыз",
        artists: ["The Neighbourhood", "Chase Atlantic", "Lana Del Rey", "Sleepy Hallow", "Imagine Dragons", "Olivia Rodrigo", "Ariana Grande", "Rihanna", "Alena Shvets (Алёна Швец)"],
        moods: ["Кешкі уақытқа арналған мұнарлы инди көңіл күйі.", "Мазасыз энергиясы бар қараңғы поп.", "Кинодағыдай баяу сағыныш сазы.", "Ұзақ серуенге арналған нық ырғақ.", "Қозғалыс қажет болғанда жігер беретін әуен.", "Кез келген күнге арналған шынайы сөздер.", "Жарқын поп және аздап жарқыл.", "Батыл ырғақ пен көтеріңкі сенім.", "Жұмсақ әуезі бар ойнақы әңгімелер."]
      },
      gallery: {
        label: "Жасайтын шағын дүниелерім мен байқайтын орындарым",
        intro: "Байқайтын сәттерімнің шағын визуалды күнделігі: табиғат көріністері, алмазды мозаика және үйде пісірілген тәттілер. Санатты таңдап, жазбаны оқу үшін карточканы ашыңыз.",
        filterGroup: "Галерея санаттары",
        filters: { all: "Барлығы", nature: "Табиғат", mosaics: "Мозаика", baking: "Пісіру" },
        previous: "Алдыңғы карточка", next: "Келесі карточка", close: "Жазбаны жабу",
        items: [
          { title: "Мұз үңгірі", note: "Көгілдір мұз бен жұмсақ шағылыстардың тыныш мекені — табиғаттың өзі жасаған мүсін.", alt: "Қабат-қабат мұзды қабырғалары бар көгілдір үңгір", category: "nature" },
          { title: "Мұз доғасы", note: "Уақыт пен ауа райы қалыптастырған доға; оның жанында кеңістік шексіз сезіледі.", alt: "Мұзды ландшафттағы табиғи доға", category: "nature" },
          { title: "Қарлы беткей", note: "Қар мен тау көлеңкесінің қарапайым сызығы, мұнда жарықтың аз өзгерісі көріністі құбылтады.", alt: "Салқын жарық түскен қарлы тау беткейі", category: "nature" },
          { title: "Медуза мозаикасы", note: "Әр жолы бір кішкентай жарқыраған бөлшекті қосып жасалған түрлі-түсті қолөнер.", alt: "Медуза бейнеленген түрлі-түсті алмазды мозаика", category: "mosaics" },
          { title: "Сарқырама мозаикасы", note: "Түс пен бедердің сүйікті үйлесімі, біртіндеп ағынды көрініске айналады.", alt: "Сарқырама бейнеленген алмазды мозаика", category: "mosaics" },
          { title: "Мозаика бөлшегі", note: "Дайын мозаиканы жарықта жарқырататын ұсақ қырлардың жақыннан көрінісі.", alt: "Жарқыраған алмазды мозаика бөлшектерінің жақын көрінісі", category: "mosaics" },
          { title: "01 · Даршын тоқаштары", note: "Баяу таңға және шай үстінде бөлісуге арналған жұмсақ, хош иісті тоқаштар.", alt: "Үйде жаңадан пісірілген даршын тоқаштары", category: "baking" },
          { title: "02 · Жидек қосылған слойкалар", note: "Жидегі бар қатпарлы тәттілер — демалыс күнгі жарқын тәжірибе.", alt: "Тәрелкедегі үйде пісірілген жидек слойкалары", category: "baking" },
          { title: "03 · Таңқурай тарт", note: "Жарқын таңқурай тарт үйдегі пісіру күнін шағын мерекеге айналдырады.", alt: "Жаңа жидектермен безендірілген үй таңқурай тарты", category: "baking" }
        ]
      },
      visuals: {
        readingTitle: "Жайлы оқу бұрышы", readingAlt: "Жайлы оқу бұрышындағы кітап пен калимба",
        readingNote: "Бірнеше бет оқып, шай ішіп, калимбада әуен ойнауға арналған тыныш орын.",
        booksTitle: "Үйдегі кітаптар", booksAlt: "Оқылуын күтіп тұрған кітаптар топтамасы",
        cinemaAlt: "Жайлы кино кешінің атмосферасы", musicAlt: "Музыка тыңдаған тыныш сәт",
        craftsAlt: "Шамдар тізбегі, ноутбук, жазбалар мен ауа ылғалдандырғышы бар жайлы кешкі үстел",
        familyAlt: "Отбасының қарлы шаңғы беткейіндегі ортақ қысқы серуені"
      },
      crafts: {
        label: "Шығармашылық және технологияға қызығушылық",
        body: "Бос уақыттағы шығармашылық — бояу кітапшалары, алмазды мозаика және үйде нан-тоқаш өнімдерін пісіру, сондай-ақ жаңа технологиялармен тәжірибе жасау үшін бағдарламалау мен жасанды интеллектті зерттеу."
      },
      family: {
        label: "Отбасы және серуендер",
        body: "Оқудан бос уақытта серуендеу (әсіресе сіңліммен бірге қыдыру), туыстарға бару және оқу, жеке қызығушылықтар мен жақындарыммен уақыт өткізу арасындағы тепе-теңдікті сақтау."
      }
    }
  }
};
