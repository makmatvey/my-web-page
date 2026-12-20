export const links = {
  telegram: 'https://t.me/iqqmaxxingg',
  email: 'matvey.myown@gmail.com',
  github: 'https://github.com/makmatvey',
  linkedin: 'https://www.linkedin.com/in/matsvey-makushenka-a296b0385',
  klasna: 'https://github.com/makmatvey/edtech-frontend',
  flights: 'https://github.com/makmatvey/ITStepFinalProject',
  codewars: 'https://www.codewars.com/users/makmatvey',
  hackathon: 'https://www.lbsuhack.by/',
}
export const copy = {
  ru: {
    name: 'Матвей Макушенко',
    location: 'Минск, Беларусь',
    skip: 'Перейти к содержимому',
    nav: ['Проекты', 'Услуги', 'Навыки', 'Обо мне', 'Контакты'],
    menu: 'Главное меню',
    theme: 'Переключить цветовую тему',
    language: 'Switch to English',
    title:
      'Матвей Макушенко — Frontend-разработчик | JavaScript, React и TypeScript',
    role: 'разработчик',
    intro:
      'Делаю личные кабинеты на React и TypeScript. Вывожу данные из API в таблицы и расписания.',
    status: 'Ищу работу в штате и беру заказы.',
    message: 'Написать в Telegram',
    cv: 'Резюме (PDF)',
    code: 'Код',
    close: 'Закрыть',
    more: 'Подробнее о проекте',
    featured: 'Школьный портал',
    projectIntro:
      'Прототип для хакатона LBSU. В команде из четырёх человек работал над экраном входа и кабинетами ученика и учителя.',
    tabs: ['Ученик', 'Учитель', 'Вход'],
    screens: 'Скриншоты Klasna',
    expand: 'Увеличить',
    captions: [
      'Ученик видит расписание, оценки и число заданий на одном экране.',
      'Учитель видит уроки на сегодня и может перейти к заполнению журнала.',
      'Экран входа в школьный портал для обеих ролей.',
    ],
    work: 'Избранные проекты',
    problem: 'Задача',
    solution: 'Решение',
    result: 'Результат',
    demo: 'Открыть демо',
    tech: 'Как устроено табло',
    source: 'Исходный код',
    projects: [
      {
        title: 'Klasna · Кабинеты ученика и учителя',
        kind: 'Командный прототип · LBSU Hackathon 2026',
        problem:
          'Собрать учебные материалы, оценки и расписание в одном месте. Ученику нужно найти задание, учителю — проверить работу и заполнить журнал.',
        solution:
          'Разделили интерфейс по ролям. Я участвовал в разработке экранов на React и TypeScript с помощью ИИ. Для переходов между разделами команда использовала React Router.',
        result:
          'В прототипе есть 2 кабинета и общий вход. В мини-демо можно поставить оценку от лица учителя и увидеть её в дневнике ученика.',
      },
      {
        title: 'Belavia · Интерактивное табло рейсов',
        kind: 'Учебный проект ITSTEP · JavaScript',
        problem:
          'Помочь пассажиру найти время и статус рейса среди прилётов и вылетов.',
        solution:
          'Сделал табло на JavaScript, добавил цветовые статусы и подключил REST API на JSON Server. Для сборки использовал Parcel.',
        result:
          '3 страницы — табло, информация о компании и флот. В демо доступны оба режима табло на учебных данных.',
      },
      {
        title: 'Срез · Запись в барбершоп',
        kind: 'Демонстрационный проект для малого бизнеса',
        problem:
          'Дать клиенту возможность выбрать мастера и время без переписки, а администратору — увидеть и отменить запись.',
        solution:
          'Собрал пример с ценами, выбором даты и проверкой свободного времени. Все данные тестовые, вводить телефон или имя не нужно.',
        result:
          '3 услуги и 2 мастера. Занятый слот исчезает из списка доступных и возвращается после отмены.',
      },
    ],
    techText: [
      'Для прилётов и вылетов API возвращает разные поля. В одном случае важен город отправления, в другом — пункт назначения.',
      'В исходном проекте два модуля запрашивают данные по адресам /arrivals и /departures и заполняют свои HTML-шаблоны. Это позволяет менять строки таблицы без перезагрузки страницы.',
      'Проверка — переключить «Прилёты → Вылеты → Прилёты» и сверить города, заголовок времени и статусы. Встроенный пример использует снимок данных проекта.',
    ],
    modules: 'Модули табло на GitHub',
    services: 'Чем могу помочь',
    offer: [
      [
        'Адаптивные сайты',
        'Сверстаю страницы по макету и проверю их на телефоне и компьютере.',
      ],
      [
        'Личные кабинеты',
        'Соберу интерфейс с формами, расписанием и таблицами для разных пользователей.',
      ],
      [
        'Подключение API',
        'Подключу сайт к готовому API, добавлю состояния загрузки и обработку ошибок.',
      ],
      [
        'Доработка интерфейса',
        'Исправлю вёрстку, навигацию и отображение элементов на узких экранах.',
      ],
    ],
    discuss: 'Обсудить задачу',
    stack: 'Технические навыки',
    groups: [
      'Интерфейсы',
      'Данные и инструменты',
      'Изучаю',
      'Практика с помощью ИИ',
    ],
    about: 'Обо мне и достижения',
    bio: 'Я Матвей, разработчик из Минска. Начинал с C++ и алгоритмов. Сейчас пишу на JavaScript, изучаю Node.js и Express, чтобы работать и с интерфейсом, и с серверной частью приложения.',
    education:
      'Третий год изучаю программирование в ITSTEP Academy. Окончу школу в 2028 году. Говорю на русском и белорусском, английский — B1.',
    prod: 'Призёр первого отборочного этапа и участник второго этапа Международной олимпиады по промышленной разработке.',
    cert: 'Диплом призёра (PDF)',
    hack: 'В команде из четырёх человек разработали прототип Klasna.',
    practice: 'Решаю задачи по алгоритмам на JavaScript.',
    contact: 'Давайте работать вместе',
    contactText:
      'Рассматриваю вакансии Junior Frontend Developer, стажировки и небольшие заказы. График по договорённости.',
    prompt:
      'Для вакансии пришлите описание роли. Для проекта расскажите, что нужно сделать и к какому сроку.',
    copy: 'Скопировать адрес',
    copied: 'Адрес скопирован',
    manual: 'Выделите и скопируйте адрес',
    top: 'Наверх',
    stats: 'Статистика действий без персональных данных',
    privacy:
      'Этот сайт считает просмотры проектов и переходы по кнопкам без cookies, имён и идентификаторов посетителей.',
  },
  en: {
    name: 'Matsvey Makushenka',
    location: 'Minsk, Belarus',
    skip: 'Skip to content',
    nav: ['Work', 'Services', 'Skills', 'About', 'Contact'],
    menu: 'Main menu',
    theme: 'Switch color theme',
    language: 'Switch to Russian',
    title:
      'Matsvey Makushenka — Frontend Developer | JavaScript, React & TypeScript',
    role: 'Developer',
    intro:
      'I build dashboards with React and TypeScript. I turn API data into tables and schedules.',
    status: 'Open to employment and freelance projects.',
    message: 'Message on Telegram',
    cv: 'Résumé (PDF)',
    code: 'Code',
    close: 'Close',
    more: 'Project details',
    featured: 'School portal',
    projectIntro:
      'A prototype for the LBSU hackathon. I worked on the sign-in screen and student and teacher dashboards in a team of four.',
    tabs: ['Student', 'Teacher', 'Sign in'],
    screens: 'Klasna screenshots',
    expand: 'Enlarge',
    captions: [
      'Students see their schedule, grades and pending assignments at a glance.',
      'Teachers see today’s classes and can open the gradebook.',
      'The sign-in screen for both roles.',
    ],
    work: 'Selected projects',
    problem: 'Challenge',
    solution: 'Approach',
    result: 'Result',
    demo: 'Open demo',
    tech: 'How the flight board works',
    source: 'Source code',
    projects: [
      {
        title: 'Klasna · Student and teacher dashboards',
        kind: 'Team prototype · LBSU Hackathon 2026',
        problem:
          'Bring materials, grades and schedules together. Students need to find assignments and teachers need to review work and record grades.',
        solution:
          'We designed separate views for each role. I worked on the interfaces using AI-assisted coding with React and TypeScript. The team used React Router for navigation.',
        result:
          'Two dashboards with a shared sign-in screen. In the mini demo, enter a grade as a teacher and see it in the student’s diary.',
      },
      {
        title: 'Belavia · Flight information board',
        kind: 'ITSTEP coursework · JavaScript',
        problem:
          'Help passengers find the time and status of an arriving or departing flight.',
        solution:
          'I built the board in vanilla JavaScript with color-coded statuses, connected it to a JSON Server REST API and used Parcel for the build.',
        result:
          'Three pages cover flights, the company and the fleet. The demo shows both board modes with sample data.',
      },
      {
        title: 'Srez · Barbershop bookings',
        kind: 'Small business demo project',
        problem:
          'Let clients choose a barber and time without sending messages. Staff need to review and cancel bookings.',
        solution:
          'I put together a service list with prices, dates and availability checks. All data is fictional. No name or phone number is required.',
        result:
          'Three services and two barbers. Booked slots disappear from the available times and return when cancelled.',
      },
    ],
    techText: [
      'Arrivals and departures use different fields. Passengers need the origin for arrivals and the destination for departures.',
      'In the original project, two modules request /arrivals and /departures and populate their own HTML templates. This lets the board update its rows without reloading the page.',
      'To check the fix, switch from arrivals to departures and back. Verify the cities, time heading and statuses. This embedded example uses a snapshot of the project data.',
    ],
    modules: 'Flight board modules on GitHub',
    services: 'How I can help',
    offer: [
      [
        'Responsive websites',
        'I turn your designs into web pages and check them on phones and desktops.',
      ],
      [
        'Dashboards',
        'I build forms, schedules and tables for different user roles.',
      ],
      [
        'API integration',
        'I connect your site to an existing API and handle loading and error states.',
      ],
      [
        'Interface fixes',
        'I fix layout issues, navigation and problems on narrow screens.',
      ],
    ],
    discuss: 'Discuss a project',
    stack: 'Technical skills',
    groups: [
      'Interfaces',
      'Data and tools',
      'Learning',
      'AI-assisted practice',
    ],
    about: 'About me and achievements',
    bio: 'I’m Matsvey, a developer based in Minsk. I started with C++ and algorithms. I now write JavaScript and study Node.js and Express to work on both sides of a web app.',
    education:
      'I’m in my third year of programming at ITSTEP Academy and expect to finish secondary school in 2028. I speak Russian and Belarusian natively and English at B1 level.',
    prod: 'First qualifying round prizewinner and second round participant in the international software development olympiad.',
    cert: 'View award (PDF)',
    hack: 'Built the Klasna prototype as part of a team of four.',
    practice: 'I practise algorithms in JavaScript.',
    contact: 'Let’s work together',
    contactText:
      'I’m interested in junior frontend roles, internships and small freelance projects. My schedule is negotiable.',
    prompt:
      'Hiring? Send the job description. For freelance work, tell me what you need and when you need it.',
    copy: 'Copy email',
    copied: 'Email copied',
    manual: 'Select and copy the email address',
    top: 'Back to top',
    stats: 'Anonymous event counts',
    privacy:
      'This site counts project views and button clicks without cookies, names or visitor identifiers.',
  },
}
