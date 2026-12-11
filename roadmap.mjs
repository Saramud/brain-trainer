export const ROADMAP = [
  [
    "node",
    "Node.js и TypeScript — дополнение",
    [
      [
        "runtime",
        "Node.js, V8, libuv",
        1,
        "Чем Node.js отличается от браузерного JavaScript? Какую роль играют V8 и libuv?"
      ],
      [
        "loop",
        "Event Loop, очереди и микрозадачи",
        1,
        "Как выполняются Promise, process.nextTick, setImmediate и setTimeout?"
      ],
      [
        "async",
        "Асинхронность и ошибки",
        1,
        "Как обработать ошибки в async/await? Чем Promise.all отличается от Promise.allSettled?"
      ],
      [
        "modules",
        "CommonJS и ES Modules",
        0,
        "Чем require отличается от import? Как работают package.json и type?"
      ],
      [
        "streams",
        "Buffer, Streams и backpressure",
        1,
        "Как обработать большой файл без загрузки целиком в память? Что такое backpressure?"
      ],
      [
        "io",
        "fs, path, HTTP и неблокирующий I/O",
        1,
        "Почему синхронный ввод-вывод в обработчике запроса опасен?"
      ],
      [
        "workers",
        "Worker Threads, процессы и параллелизм",
        0,
        "Как вынести CPU-intensive задачу из основного потока?"
      ],
      [
        "ts",
        "TypeScript на сервере",
        1,
        "Почему типизация TypeScript не заменяет проверку входных данных в runtime?"
      ]
    ]
  ],
  [
    "http",
    "HTTP, API и безопасность — дополнение",
    [
      [
        "http",
        "HTTP, методы и коды ответа",
        1,
        "Чем PUT отличается от PATCH? Какие методы идемпотентны?"
      ],
      [
        "rest",
        "REST, DTO и проектирование API",
        1,
        "Как спроектировать API для ресурса, фильтрации и обработки ошибок?"
      ],
      [
        "auth",
        "Аутентификация и авторизация",
        1,
        "Чем аутентификация отличается от авторизации? Как работают session, JWT и refresh token?"
      ],
      [
        "security",
        "CORS, CSRF, XSS, пароли и секреты",
        1,
        "Чем CORS отличается от защиты от CSRF? Как хранить пароли?"
      ],
      [
        "reliability",
        "Таймауты, повторные попытки и идемпотентность",
        1,
        "Как избежать двойного выполнения операции при повторном запросе?"
      ]
    ]
  ],
  [
    "nest",
    "NestJS",
    [
      [
        "lifecycle",
        "Жизненный цикл запроса",
        1,
        "В каком порядке выполняются middleware, guards, interceptors, pipes, controller и exception filters?"
      ],
      [
        "di",
        "Dependency Injection (DI)",
        1,
        "Как контейнер NestJS разрешает зависимости? Чем отличаются singleton, request и transient scope?"
      ],
      [
        "providers",
        "Способы создания провайдеров в NestJS",
        1,
        "Когда используют useClass, useValue, useFactory и useExisting?"
      ],
      [
        "dynamic",
        "Динамические модули",
        0,
        "Для чего нужны forRoot, forFeature и асинхронная конфигурация модуля?"
      ],
      [
        "cyclic",
        "Циклические модули",
        0,
        "Почему возникают циклические зависимости? Когда используют forwardRef и как избежать цикла?"
      ],
      [
        "validation",
        "Валидация, ошибки и контракт API",
        1,
        "Как работают DTO, ValidationPipe, exception filters и OpenAPI?"
      ],
      [
        "tests",
        "Тесты",
        1,
        "Чем unit-тест отличается от интеграционного и e2e-теста? Как подменить провайдер в TestingModule?"
      ],
      [
        "adapters",
        "Express, Fastify и другие фреймворки",
        0,
        "Чем отличаются Express и Fastify? Как NestJS использует HTTP-адаптер?"
      ]
    ]
  ],
  [
    "sql",
    "SQL и основы баз данных",
    [
      [
        "courses",
        "Бесплатные курсы по SQL",
        0,
        "Практика: решить задачи на SELECT, JOIN и GROUP BY в бесплатном SQL-тренажёре."
      ],
      [
        "basics",
        "Основы SQL",
        1,
        "Чем WHERE отличается от HAVING? Как работают GROUP BY, NULL и агрегатные функции?"
      ],
      [
        "types",
        "Типы данных: деньги, время, строки",
        0,
        "Почему для денег часто выбирают numeric вместо float? Чем timestamp отличается от timestamptz?"
      ],
      [
        "ids",
        "Форматы ID",
        0,
        "Когда выбрать bigint, UUID или другой идентификатор?"
      ],
      [
        "relations",
        "Связи в БД",
        1,
        "Как реализовать связи один-к-одному, один-ко-многим и многие-ко-многим?"
      ],
      [
        "join",
        "JOIN",
        1,
        "Чем INNER JOIN отличается от LEFT JOIN? Когда результат содержит дубликаты?"
      ],
      [
        "constraints",
        "Констрейнты (Constraints)",
        1,
        "Чем отличаются PRIMARY KEY, FOREIGN KEY, UNIQUE, CHECK и NOT NULL?"
      ],
      [
        "normal",
        "Нормализация и денормализация",
        0,
        "Зачем нормализовать схему? Когда оправдана денормализация?"
      ],
      [
        "er",
        "ER-диаграмма",
        0,
        "Как представить сущности, связи и кардинальность для интернет-магазина?"
      ],
      [
        "dbtypes",
        "Виды БД",
        0,
        "Когда выбрать реляционную, документную, key-value или колоночную БД?"
      ]
    ]
  ],
  [
    "performance",
    "Оптимизация и производительность БД",
    [
      [
        "indexes",
        "Индексы",
        1,
        "Как работает B-tree? Почему индекс может не использоваться? Как порядок полей влияет на составной индекс?"
      ],
      [
        "explain",
        "EXPLAIN и EXPLAIN ANALYZE",
        1,
        "Как читать план запроса? Чем оценка строк отличается от фактического количества?"
      ],
      [
        "pagination",
        "Пагинация",
        0,
        "Чем OFFSET/LIMIT отличается от keyset pagination?"
      ],
      [
        "nplus",
        "N+1 Problem",
        1,
        "Как обнаружить N+1 и устранить его без лишней загрузки данных?"
      ],
      [
        "pool",
        "Пул соединений",
        1,
        "Зачем нужен пул соединений? Что произойдёт при исчерпании пула?"
      ],
      [
        "slow",
        "Что делать, если запрос стал работать медленно",
        1,
        "Как локализовать причину: план, индексы, блокировки, статистика, нагрузка?"
      ]
    ]
  ],
  [
    "transactions",
    "Транзакции и конкурентный доступ",
    [
      [
        "tx",
        "Транзакции",
        1,
        "Как обеспечить атомарный перевод денег между счетами? Что делают COMMIT и ROLLBACK?"
      ],
      [
        "acid",
        "ACID",
        1,
        "Что означает каждое свойство ACID?"
      ],
      [
        "isolation",
        "Уровни изоляции транзакций и аномалии",
        1,
        "Что такое dirty read, non-repeatable read, phantom read и serialization anomaly?"
      ],
      [
        "locks",
        "Оптимистичные и пессимистичные блокировки",
        1,
        "Когда использовать версию записи, а когда SELECT FOR UPDATE? Что делать при deadlock?"
      ]
    ]
  ],
  [
    "dbapp",
    "Работа с БД на уровне приложения",
    [
      [
        "orm",
        "ORM (ORM vs Query Builder)",
        1,
        "Когда использовать ORM, Query Builder или чистый SQL?"
      ],
      [
        "migrations",
        "Миграции в БД",
        0,
        "Как безопасно изменить схему в production без потери данных?"
      ],
      [
        "injections",
        "SQL-инъекции",
        1,
        "Почему конкатенация пользовательского ввода опасна? Как помогают параметризованные запросы?"
      ]
    ]
  ],
  [
    "scaling",
    "Архитектура и масштабирование БД",
    [
      [
        "cap",
        "CAP-теорема",
        0,
        "Какой компромисс возникает между consistency и availability при сетевом разделении?"
      ],
      [
        "shard",
        "Шардирование, партиционирование и репликация",
        1,
        "Чем различаются эти три подхода? Что такое replication lag?"
      ],
      [
        "clickhouse",
        "ClickHouse",
        0,
        "Для каких аналитических задач подходит колоночная БД? Чем OLAP отличается от OLTP?"
      ]
    ]
  ],
  [
    "production",
    "Production и системный дизайн — дополнение",
    [
      [
        "cache",
        "Redis, кеширование и инвалидация",
        1,
        "Как работает cache-aside? Что делать при cache stampede?"
      ],
      [
        "queues",
        "Очереди и фоновые задачи",
        0,
        "Зачем нужны очереди? Как обеспечить идемпотентность обработчика сообщений?"
      ],
      [
        "observability",
        "Логи, метрики и трассировка",
        1,
        "Как найти причину медленного HTTP-запроса в production?"
      ],
      [
        "docker",
        "Docker, окружения и CI/CD",
        1,
        "Чем образ отличается от контейнера? Как конфигурировать приложение в разных окружениях?"
      ],
      [
        "architecture",
        "Слои приложения и модульный монолит",
        1,
        "Как разделить controller, service, repository и доменную логику?"
      ],
      [
        "scale",
        "Масштабирование и балансировка нагрузки",
        0,
        "Как масштабировать stateless API и где хранить состояние?"
      ],
      [
        "project",
        "Практический fullstack-проект",
        1,
        "Спроектируй API, БД, авторизацию, тесты и деплой для приложения с пользователями и ролями."
      ]
    ]
  ]
]
export const TOPICS = ROADMAP.flatMap(([group,section,rows])=>rows.map(([id,title,priority,question])=>({id:group+'-'+id,group,section,title,priority:!!priority,question})))
export const REVIEW_DAYS=[1,3,7,14,30,60]
export function gradeTopic(previous={}, remembered=false, now=Date.now()){const stage=Math.min(REVIEW_DAYS.length-1,Math.max(0,Number.isInteger(previous.stage)?previous.stage:0));return { ...previous, status:remembered?'recalled':'learning', stage:remembered?Math.min(stage+1,REVIEW_DAYS.length-1):0, due:now+(remembered?REVIEW_DAYS[stage]*86400000:86400000), reviewedAt:now, reviews:(Number(previous.reviews)||0)+1 }}
