/* Trilingual dictionary: Kazakh (kk), Russian (ru), English (en).
   Every piece of visible text on the page lives here and is bound
   via data-i18n / data-i18n-placeholder attributes in index.html. */

window.TRANSLATIONS = {
  en: {
    title: "Altynai Rgalbekova — Java Backend Developer & KBTU IS Student",
    nav: {
      about: "About",
      skills: "Skills",
      experience: "Experience",
      projects: "Projects",
      education: "Education",
      hobbies: "Hobbies & Plans",
      contact: "Contact"
    },
    hero: {
      location: "Almaty, Kazakhstan",
      name: "Altynai Rgalbekova",
      role: "Java Backend Developer & B.Sc. Information Systems Student at KBTU",
      bio: "Java Backend Developer based in Almaty, Kazakhstan, pursuing a Bachelor's degree in Information Systems at KBTU. Experienced in building distributed microservices with Java 17/21, Spring Boot, PostgreSQL, RabbitMQ, Redis, and Docker.",
      cta1: "View Experience & Projects",
      cta2: "Contact Me"
    },
    skills: {
      hard: "Hard Skills",
      tools: "Tools",
      soft: "Soft Skills",
      hardItems: ["Java", "Spring Framework", "OOP", "PostgreSQL", "REST API", "Hibernate"],
      toolItems: ["Git", "Docker", "RabbitMQ", "Redis", "Postman", "Prometheus", "Grafana"],
      softItems: ["Communication", "Teamwork", "Critical Thinking", "Adaptability"]
    },
    exp: {
      exp1: {
        company: "Alatau City Bank — Backend Java Development",
        meta: "June 2026 – October 2026 | Almaty, Kazakhstan",
        b1: "Participated in External Signing functionality enabling external bank signatories to complete OTP and biometric identification, access document packages, obtain digital certificates, and sign documents remotely.",
        b2: "Worked with Java 17, Spring Boot, PostgreSQL, Redis, RabbitMQ, Docker, and Kubernetes in a distributed microservice environment.",
        b3: "Configured durable systems.exchange (Topic Exchange), routing keys, JSON serialization, persistent message delivery, and event publishing (ExternalSigningEvent, request.completed) via Spring RabbitTemplate.",
        b4: "Containerized the application using Docker and configured CI/CD pipelines for build, test, and deployment."
      },
      exp2: {
        company: "One Technologies — Junior Backend Java Development",
        meta: "November 2025 – May 2026 | Almaty, Kazakhstan",
        b1: "Developed the backend of an admin panel for managing bank branches and ATMs on a public locator page with multilingual content (KK, RU, EN).",
        b2: "Implemented CRUD for reference dictionaries (object types, business directions, cities, working schedules, disability accessibility options) with activity flags.",
        b3: "Built flexible working and holiday schedule logic with templates, per-object overrides, custom dates, and automatic cleanup of expired entries, plus listing, sorting, and filtering."
      }
    },
    projects: {
      p1: {
        type: "Personal Project",
        desc: "Microservices banking backend with client-account, core-banking, payment, and file services; implemented REST APIs, payment processing, balance management, PDF report generation, Redis caching, and RabbitMQ messaging."
      },
      p2: {
        type: "Academic Team Project",
        desc: "Web-based doctor appointment platform featuring automatic 30-second refreshing of doctor availability slots, REST API integration, and PostgreSQL appointment management."
      },
      p3: {
        type: "Academic Team Project",
        desc: "Student tutoring platform connecting students with tutors with service search, tutor profiles, scheduling, booking, and communication features."
      },
      p4: {
        type: "Academic Project",
        desc: "Classroom availability checker built with structured prompt engineering, modular refactoring, and unit/integration tests in Vitest."
      }
    },
    edu: {
      kbtu: {
        name: "Kazakh-British Technical University (KBTU)",
        degree: "Bachelor's Degree in Information Systems",
        period: "2024 – 2028"
      },
      school: {
        name: "Tursabekov Secondary School",
        degree: "Secondary Education",
        period: "Graduated 2024"
      },
      subjectsHeading: "Completed Subjects",
      s1: {
        name: "Software Engineering",
        desc: "Requirements engineering, software architecture, UML modeling, automated testing (Vitest), and AI-assisted development."
      },
      s2: {
        name: "Computer Networks & Cybersecurity (Cisco NetAcad)",
        desc: "Network routing, IPv6, Access Control Lists (ACLs), OpenSSL encryption, and incident response."
      },
      s3: {
        name: "Object-Oriented Programming & Databases",
        desc: "Relational database design, SQL optimization, and SOLID principles."
      },
      s4: {
        name: "Business Intelligence",
        desc: "Data cleaning, normalization, and market analytics."
      }
    },
    hobbies: {
      achievementsLabel: "Achievements",
      achievements: "Commercial FinTech backend experience (Alatau City Bank, One Technologies) and Cisco Networking Academy coursework/certifications.",
      hobbiesLabel: "Hobbies",
      hobbies: "Watching movies, reading books, assembling diamond paintings, and baking.",
      plansLabel: "Future Plans",
      plans: "Graduate from KBTU with a strong software engineering portfolio, specialize in high-load distributed backend systems on Java/Spring, and build AI-powered FinTech solutions."
    },
    contact: {
      nameLabel: "Name",
      namePlaceholder: "Your name",
      messageLabel: "Message",
      messagePlaceholder: "Your message",
      emailLabel: "Email",
      send: "Send via Email",
      copy: "Copy Email",
      copied: "Copied!",
      copyFailed: "Could not copy. Please copy the address manually.",
      errName: "Please enter your name (at least 2 characters).",
      errMessage: "Please enter a message (at least 10 characters).",
      privacy: "Privacy Statement: This website is a personal academic portfolio and does not collect, store, or share personal data of its visitors."
    },
    footer: {
      rights: "© 2026 Altynai Rgalbekova",
      top: "Back to top"
    }
  },

  ru: {
    title: "Алтынай Ргалбекова — Java Backend-разработчик и студентка КБТУ",
    nav: {
      about: "Обо мне",
      skills: "Навыки",
      experience: "Опыт",
      projects: "Проекты",
      education: "Образование",
      hobbies: "Хобби и планы",
      contact: "Контакты"
    },
    hero: {
      location: "Алматы, Казахстан",
      name: "Алтынай Ргалбекова",
      role: "Java Backend-разработчик и студентка бакалавриата «Информационные системы» в КБТУ",
      bio: "Java Backend-разработчик из Алматы (Казахстан), обучаюсь на бакалавриате по направлению «Информационные системы» в КБТУ. Разрабатываю распределенные микросервисы на Java 17/21, Spring Boot, PostgreSQL, RabbitMQ, Redis и Docker.",
      cta1: "Опыт и проекты",
      cta2: "Связаться"
    },
    skills: {
      hard: "Hard Skills",
      tools: "Tools",
      soft: "Soft Skills",
      hardItems: ["Java", "Spring Framework", "OOP", "PostgreSQL", "REST API", "Hibernate"],
      toolItems: ["Git", "Docker", "RabbitMQ", "Redis", "Postman", "Prometheus", "Grafana"],
      softItems: ["Коммуникация", "командная работа", "критическое мышление", "адаптивность"]
    },
    exp: {
      exp1: {
        company: "Alatau City Bank — Backend Java Development",
        meta: "Июнь 2026 – Октябрь 2026 | Алматы, Казахстан",
        b1: "Участвовала в разработке сервиса внешнего подписания (External Signing): OTP и биометрическая идентификация подписантов, доступ к пакетам документов, получение ЭЦП и удаленное подписание.",
        b2: "Работала с Java 17, Spring Boot, PostgreSQL, Redis, RabbitMQ, Docker и Kubernetes в распределенной микросервисной среде.",
        b3: "Настроила durable systems.exchange (Topic Exchange), маршрутизацию по routing key, JSON-сериализацию, гарантированную доставку и публикацию событий (ExternalSigningEvent, request.completed) через Spring RabbitTemplate.",
        b4: "Контейнеризировала приложение в Docker и настроила CI/CD-пайплайн для сборки, тестирования и деплоя."
      },
      exp2: {
        company: "One Technologies — Junior Backend Java Development",
        meta: "Ноябрь 2025 – Май 2026 | Алматы, Казахстан",
        b1: "Разрабатывала бэкенд админ-панели для управления отделениями и банкоматами банка на публичной карте с поддержкой мультиязычности (KK, RU, EN).",
        b2: "Реализовала CRUD для справочников (типы объектов, бизнес-направления, города, графики работы, доступность для людей с инвалидностью) с флагами активности.",
        b3: "Создала гибкую логику рабочих и праздничных графиков с шаблонами, переопределением для отдельных объектов, автоудалением истекших праздников, а также фильтрацией и сортировкой."
      }
    },
    projects: {
      p1: {
        type: "Личный проект",
        desc: "Микросервисный банковский бэкенд (сервисы счетов, ядра, платежей и файлов): REST API, проведение платежей, управление балансом, генерация PDF-отчетов, кэширование в Redis и обмен сообщениями через RabbitMQ."
      },
      p2: {
        type: "Учебный командный проект",
        desc: "Веб-платформа для записи к врачу с автоматическим обновлением слотов каждые 30 секунд, REST API интеграцией и управлением записями в PostgreSQL."
      },
      p3: {
        type: "Учебный командный проект",
        desc: "Платформа студенческого репетиторства с поиском услуг, профилями тьюторов, расписанием, бронированием и коммуникацией."
      },
      p4: {
        type: "Учебный проект",
        desc: "Сервис проверки свободных аудиторий кампуса, созданный с применением prompt engineering, модульного рефакторинга и покрытый unit/интеграционными тестами на Vitest."
      }
    },
    edu: {
      kbtu: {
        name: "Казахстанско-Британский Технический Университет (KBTU)",
        degree: "Бакалавриат, Information Systems",
        period: "2024 – 2028"
      },
      school: {
        name: "Школа имени Турсабекова",
        degree: "Среднее образование",
        period: "выпуск 2024 года"
      },
      subjectsHeading: "Пройденные дисциплины",
      s1: {
        name: "Software Engineering",
        desc: "Сбор требований, архитектура ПО, UML-моделирование, тестирование (Vitest) и AI-assisted разработка."
      },
      s2: {
        name: "Computer Networks & Cybersecurity (Cisco NetAcad)",
        desc: "Маршрутизация, IPv6, списки контроля доступа (ACL), шифрование OpenSSL и реагирование на инциденты."
      },
      s3: {
        name: "Object-Oriented Programming & Databases",
        desc: "Проектирование реляционных баз данных, SQL-оптимизация и принципы SOLID."
      },
      s4: {
        name: "Business Intelligence",
        desc: "Очистка, нормализация данных и рыночная аналитика."
      }
    },
    hobbies: {
      achievementsLabel: "Достижения",
      achievements: "Коммерческий опыт бэкенд-разработки в финтехе (Alatau City Bank, One Technologies) и прохождение курсов Cisco Networking Academy.",
      hobbiesLabel: "Хобби",
      hobbies: "Фильмы, чтение книг, сборка алмазных мозаик и домашняя выпечка.",
      plansLabel: "Планы",
      plans: "Окончить бакалавриат КБТУ с сильным инженерным портфолио, углубляться в архитектуру высоконагруженных распределенных систем на Java/Spring и развивать AI-решения в финтехе."
    },
    contact: {
      nameLabel: "Имя",
      namePlaceholder: "Ваше имя",
      messageLabel: "Сообщение",
      messagePlaceholder: "Ваше сообщение",
      emailLabel: "Email",
      send: "Отправить по Email",
      copy: "Скопировать Email",
      copied: "Скопировано!",
      copyFailed: "Не удалось скопировать. Скопируйте адрес вручную.",
      errName: "Пожалуйста, введите ваше имя (минимум 2 символа).",
      errMessage: "Пожалуйста, введите сообщение (минимум 10 символов).",
      privacy: "Положение о конфиденциальности: этот сайт является личным академическим портфолио и не собирает, не хранит и не передает третьим лицам персональные данные посетителей."
    },
    footer: {
      rights: "© 2026 Алтынай Ргалбекова",
      top: "Наверх"
    }
  },

  kk: {
    title: "Алтынай Рғалбекова — Java Backend әзірлеуші және ҚБТУ студенті",
    nav: {
      about: "Мен туралы",
      skills: "Дағдылар",
      experience: "Тәжірибе",
      projects: "Жобалар",
      education: "Білімі",
      hobbies: "Хобби және жоспарлар",
      contact: "Байланыс"
    },
    hero: {
      location: "Алматы, Қазақстан",
      name: "Алтынай Рғалбекова",
      role: "Java Backend әзірлеуші және ҚБТУ «Ақпараттық жүйелер» бакалавриат студенті",
      bio: "Алматы қаласынан (Қазақстан) Java Backend әзірлеушімін, ҚБТУ-да «Ақпараттық жүйелер» мамандығы бойынша білім аламын. Java 17/21, Spring Boot, PostgreSQL, RabbitMQ, Redis және Docker көмегімен таратылған микросервистер құрастырамын.",
      cta1: "Тәжірибе мен жобалар",
      cta2: "Байланысу"
    },
    skills: {
      hard: "Hard Skills",
      tools: "Tools",
      soft: "Soft Skills",
      hardItems: ["Java", "Spring Framework", "OOP", "PostgreSQL", "REST API", "Hibernate"],
      toolItems: ["Git", "Docker", "RabbitMQ", "Redis", "Postman", "Prometheus", "Grafana"],
      softItems: ["Коммуникация", "командалық жұмыс", "сыни ойлау", "бейімделгіштік"]
    },
    exp: {
      exp1: {
        company: "Alatau City Bank — Backend Java Development",
        meta: "Маусым 2026 – Қазан 2026 | Алматы, Қазақстан",
        b1: "Сыртқы қол қою (External Signing) функционалын әзірлеуге қатыстым: қол қоюшылардың OTP және биометриялық сәйкестендіруі, құжаттар пакетіне қол жеткізу, ЭЦҚ алу және қашықтан қол қою.",
        b2: "Таратылған микросервистік ортада Java 17, Spring Boot, PostgreSQL, Redis, RabbitMQ, Docker және Kubernetes технологияларымен жұмыс істедім.",
        b3: "Тұрақты systems.exchange (Topic Exchange), routing key маршруттау, JSON сериализация, хабарламаларды кепілді жеткізу және Spring RabbitTemplate арқылы оқиғаларды (ExternalSigningEvent, request.completed) жариялауды баптадым.",
        b4: "Қосымшаны Docker-ге контейнерлеп, құрастыру, тестілеу және деплой үшін CI/CD пайплайнын баптадым."
      },
      exp2: {
        company: "One Technologies — Junior Backend Java Development",
        meta: "Қараша 2025 – Мамыр 2026 | Алматы, Қазақстан",
        b1: "Банк бөлімшелері мен банкоматтарын басқаруға арналған көптілді (KK, RU, EN) әкімшілік панелінің бэкендін әзірледім.",
        b2: "Анықтамалықтар үшін (нысан түрлері, бизнес-бағыттар, қалалар, жұмыс кестелері, мүмкіндігі шектеулі жандарға қолжетімділік) белсенділік жалаушалары бар CRUD іске асырдым.",
        b3: "Үлгілер, жеке нысандар үшін кестені қайта анықтау, мерзімі өткен мерекелерді автоматты түрде өшіру, сүзгілеу және сұрыптау мүмкіндіктері бар икемді жұмыс және мереке кестелері логикасын құрдым."
      }
    },
    projects: {
      p1: {
        type: "Жеке жоба",
        desc: "Клиенттік шоттар, ядро, төлемдер және файлдар сервистері бар микросервистік банктік бэкенд: REST API, төлемдерді өңдеу, баланс басқару, PDF есептерді генерациялау, Redis кэштеу және RabbitMQ хабарлама алмасу."
      },
      p2: {
        type: "Оқу командалық жобасы",
        desc: "Дәрігерлердің бос уақытын әр 30 секунд сайын автоматты жаңартатын, REST API және PostgreSQL негізіндегі дәрігерге жазылу веб-платформасы."
      },
      p3: {
        type: "Оқу командалық жобасы",
        desc: "Қызметтерді іздеу, репетитор профильдері, кесте, брондау және байланыс функциялары бар студенттік репетиторлық платформа."
      },
      p4: {
        type: "Оқу жобасы",
        desc: "Құрылымдалған prompt engineering, модульдік рефакторинг және Vitest тесттері қолданылған кампустағы бос аудиторияларды тексеру сервисі."
      }
    },
    edu: {
      kbtu: {
        name: "Қазақ-Британ Техникалық Университеті (KBTU)",
        degree: "Бакалавриат, Information Systems",
        period: "2024 – 2028"
      },
      school: {
        name: "Тұрсабеков атындағы мектеп",
        degree: "Орта білім",
        period: "2024 жылғы түлек"
      },
      subjectsHeading: "Өтілген пәндер",
      s1: {
        name: "Software Engineering",
        desc: "Талаптарды талдау, бағдарламалық жасақтама архитектурасы, UML-модельдеу, тестілеу (Vitest) және AI-assisted әзірлеу."
      },
      s2: {
        name: "Computer Networks & Cybersecurity (Cisco NetAcad)",
        desc: "Желілік маршруттау, IPv6, қолжетімділікті бақылау тізімдері (ACL), OpenSSL шифрлау және инциденттерге әрекет ету."
      },
      s3: {
        name: "Object-Oriented Programming & Databases",
        desc: "Реляциялық дерекқорларды жобалау, SQL оңтайландыру және SOLID қағидаттары."
      },
      s4: {
        name: "Business Intelligence",
        desc: "Деректерді тазалау, қалыпқа келтіру және нарықтық талдау."
      }
    },
    hobbies: {
      achievementsLabel: "Жетістіктер",
      achievements: "Финтех саласындағы коммерциялық бэкенд тәжірибесі (Alatau City Bank, One Technologies) және Cisco Networking Academy курстары.",
      hobbiesLabel: "Хобби",
      hobbies: "Фильмдер көру, кітап оқу, алмазды мозаика құрастыру және тәтті бәліштер пісіру.",
      plansLabel: "Болашақ жоспарлар",
      plans: "ҚБТУ бакалавриатын күшті инженерлік портфолиомен аяқтап, Java/Spring экожүйесіндегі жоғары жүктемелі таратылған жүйелер архитектурасын терең меңгеру және финтехтегі AI шешімдерін дамыту."
    },
    contact: {
      nameLabel: "Атыңыз",
      namePlaceholder: "Атыңыз",
      messageLabel: "Хабарлама",
      messagePlaceholder: "Хабарламаңыз",
      emailLabel: "Email",
      send: "Email арқылы жіберу",
      copy: "Email көшіру",
      copied: "Көшірілді!",
      copyFailed: "Көшіру мүмкін болмады. Мекенжайды қолмен көшіріңіз.",
      errName: "Атыңызды енгізіңіз (кемінде 2 таңба).",
      errMessage: "Хабарламаны енгізіңіз (кемінде 10 таңба).",
      privacy: "Құпиялылық туралы мәлімдеме: бұл сайт жеке академиялық портфолио болып табылады және келушілердің жеке деректерін жинамайды әрі сақтамайды."
    },
    footer: {
      rights: "© 2026 Алтынай Рғалбекова",
      top: "Жоғары"
    }
  }
};
