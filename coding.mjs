export const TASKS=[
  {
    "id": "validate",
    "topic": "node-ts",
    "lang": "ts",
    "title": "Проверка входных данных",
    "prompt": "Напиши solve(input): верни true только для объекта с непустым строковым name и целочисленным age от 18 до 120. Не доверяй типам входящих данных.",
    "starter": "function solve(input: unknown): boolean {\n  // TODO\n  return false\n}",
    "cases": [
      {
        "args": [
          {
            "name": "Ada",
            "age": 25
          }
        ],
        "expected": true
      },
      {
        "args": [
          null
        ],
        "expected": false
      },
      {
        "args": [
          {
            "name": " ",
            "age": 20
          }
        ],
        "expected": false
      },
      {
        "args": [
          {
            "name": "Ada",
            "age": "25"
          }
        ],
        "expected": false
      },
      {
        "args": [
          {
            "name": "Ada",
            "age": 17
          }
        ],
        "expected": false
      },
      {
        "args": [
          {
            "name": "Ada",
            "age": 120
          }
        ],
        "expected": true
      }
    ]
  },
  {
    "id": "async",
    "topic": "node-async",
    "lang": "js",
    "title": "Асинхронные результаты",
    "prompt": "Реализуй async solve(jobs). jobs — функции, возвращающие Promise или бросающие ошибку. Запусти все и верни массив значений в исходном порядке, заменяя ошибки на null. Обёртка создаёт функции из входных объектов.",
    "starter": "async function solve(jobs) {\n  // TODO\n  return []\n}",
    "transform": "jobs",
    "cases": [
      {
        "args": [
          [
            {
              "value": 10
            },
            {
              "fail": true
            },
            {
              "value": 30
            }
          ]
        ],
        "expected": [
          10,
          null,
          30
        ]
      },
      {
        "args": [
          []
        ],
        "expected": []
      },
      {
        "args": [
          [
            {
              "syncFail": true
            },
            {
              "value": 0
            },
            {
              "value": false
            }
          ]
        ],
        "expected": [
          null,
          0,
          false
        ]
      }
    ]
  },
  {
    "id": "loop",
    "topic": "node-loop",
    "lang": "js",
    "title": "Микрозадачи и таймеры",
    "prompt": "Напиши async solve(), вернув массив, показывающий фактический порядок событий: синхронная запись sync, Promise.then с записью micro, setTimeout с записью timer. Используй реальные механизмы очередей, а не фиксированный массив (это проверяется вручную).",
    "starter": "async function solve() {\n  const events = []\n  // TODO\n  return events\n}",
    "cases": [
      {
        "args": [],
        "expected": [
          "sync",
          "micro",
          "timer"
        ]
      }
    ]
  },
  {
    "id": "pagination",
    "topic": "performance-pagination",
    "lang": "js",
    "title": "Keyset-пагинация",
    "prompt": "Реализуй solve(rows, afterId, limit): записи уже отсортированы по уникальному числовому id. Верни не более limit записей с id > afterId; null означает начало. Не изменяй вход.",
    "starter": "function solve(rows, afterId, limit) {\n  // TODO\n  return []\n}",
    "cases": [
      {
        "args": [
          [
            {
              "id": 1
            },
            {
              "id": 3
            },
            {
              "id": 7
            }
          ],
          1,
          1
        ],
        "expected": [
          {
            "id": 3
          }
        ]
      },
      {
        "args": [
          [
            {
              "id": 1
            },
            {
              "id": 3
            }
          ],
          null,
          2
        ],
        "expected": [
          {
            "id": 1
          },
          {
            "id": 3
          }
        ]
      },
      {
        "args": [
          [
            {
              "id": 1
            }
          ],
          1,
          5
        ],
        "expected": []
      },
      {
        "args": [
          [
            {
              "id": 1
            }
          ],
          null,
          0
        ],
        "expected": []
      }
    ]
  },
  {
    "id": "di",
    "topic": "nest-di",
    "lang": "ts",
    "title": "Внедрение зависимости",
    "prompt": "Реализуй solve(repo, id): repo.find(id) возвращает пользователя или null. Верни имя пользователя или null. Используй переданную зависимость, не создавай собственный репозиторий. Это модель DI, не настоящий NestJS.",
    "starter": "type User = { name: string }\ntype Repo = { find(id: number): User | null }\nfunction solve(repo: Repo, id: number): string | null {\n  // TODO\n  return null\n}",
    "transform": "repo",
    "cases": [
      {
        "args": [
          {
            "1": {
              "name": "Ada"
            }
          },
          1
        ],
        "expected": "Ada"
      },
      {
        "args": [
          {},
          5
        ],
        "expected": null
      },
      {
        "args": [
          {
            "3": {
              "name": "Max"
            }
          },
          3
        ],
        "expected": "Max"
      }
    ]
  },
  {
    "id": "http",
    "topic": "http-http",
    "lang": "js",
    "title": "Контракт HTTP API",
    "prompt": "Напиши solve(method, exists): для GET верни 200 если ресурс есть, иначе 404; для DELETE — 204 если есть, иначе 404; для остальных — 405.",
    "starter": "function solve(method, exists) {\n  // TODO\n  return 0\n}",
    "cases": [
      {
        "args": [
          "GET",
          true
        ],
        "expected": 200
      },
      {
        "args": [
          "GET",
          false
        ],
        "expected": 404
      },
      {
        "args": [
          "DELETE",
          true
        ],
        "expected": 204
      },
      {
        "args": [
          "POST",
          true
        ],
        "expected": 405
      },
      {
        "args": [
          "DELETE",
          false
        ],
        "expected": 404
      }
    ]
  },
  {
    "id": "sql-select",
    "topic": "sql-basics",
    "lang": "sql",
    "title": "SELECT и WHERE",
    "prompt": "Выведи id и name всех активных пользователей, отсортируй по id.",
    "starter": "SELECT id, name\nFROM users\n-- TODO\n",
    "query": "SELECT id, name FROM users WHERE active = true ORDER BY id"
  },
  {
    "id": "sql-join",
    "topic": "sql-join",
    "lang": "sql",
    "title": "LEFT JOIN и агрегирование",
    "prompt": "Выведи name и количество заказов (псевдоним order_count) для каждого пользователя, включая тех, у кого заказов нет. Отсортируй по users.id.",
    "starter": "SELECT u.name, COUNT(o.id) AS order_count\nFROM users u\n-- TODO\n",
    "query": "SELECT u.name, COUNT(o.id) AS order_count FROM users u LEFT JOIN orders o ON o.user_id=u.id GROUP BY u.id,u.name ORDER BY u.id"
  },
  {
    "id": "sql-group",
    "topic": "sql-basics",
    "lang": "sql",
    "title": "GROUP BY и HAVING",
    "prompt": "Выведи user_id и суммарную стоимость заказов (total) для пользователей, у которых сумма > 100. Сортировка по user_id.",
    "starter": "SELECT user_id, SUM(amount) AS total\nFROM orders\n-- TODO\n",
    "query": "SELECT user_id,SUM(amount) AS total FROM orders GROUP BY user_id HAVING SUM(amount)>100 ORDER BY user_id"
  },
  {
    "id": "sql-page",
    "topic": "performance-pagination",
    "lang": "sql",
    "title": "SQL keyset-пагинация",
    "prompt": "Выведи id и amount следующих двух заказов после id=1, отсортируй по id.",
    "starter": "SELECT id, amount\nFROM orders\n-- TODO\n",
    "query": "SELECT id,amount FROM orders WHERE id>1 ORDER BY id LIMIT 2"
  }
]
export const LABS=[
  {
    "id": "lab-node",
    "topic": "node-io",
    "title": "HTTP-сервер на Node.js",
    "steps": [
      "Создай TypeScript-проект с node:http, без NestJS.",
      "GET /health возвращает 200 и JSON; неизвестный путь — 404.",
      "Добавь POST /tasks, асинхронное чтение тела, лимит 16 КБ и обработку некорректного JSON.",
      "Проверь curl или node:test: 200, 201, 400, 404, 413."
    ],
    "docs": "https://nodejs.org/api/http.html"
  },
  {
    "id": "lab-nest",
    "topic": "nest-lifecycle",
    "title": "NestJS: Tasks API",
    "steps": [
      "Создай NestJS-проект и TasksModule.",
      "Раздели TasksController, TasksService и репозиторий через DI.",
      "Реализуй GET/POST/PATCH/DELETE, DTO и ValidationPipe.",
      "Проверь корректные и некорректные запросы e2e-тестами."
    ],
    "docs": "https://docs.nestjs.com/"
  },
  {
    "id": "lab-provider",
    "topic": "nest-providers",
    "title": "Провайдеры и тестирование",
    "steps": [
      "Вынеси интерфейс хранилища за injection token.",
      "Подключи useClass для реализации и useValue для mock.",
      "Напиши unit-тесты сервиса: успех, отсутствие ресурса, ошибка репозитория."
    ],
    "docs": "https://docs.nestjs.com/fundamentals/custom-providers"
  },
  {
    "id": "lab-db",
    "topic": "dbapp-migrations",
    "title": "PostgreSQL и миграции",
    "steps": [
      "Подними PostgreSQL в Docker, добавь users и tasks.",
      "Создай миграцию с PK, FK, NOT NULL и UNIQUE там, где требуется.",
      "Подключи Prisma или TypeORM и убери in-memory repository.",
      "Проверь миграцию на пустой базе и сохранность существующих данных."
    ],
    "docs": "https://www.postgresql.org/docs/current/ddl.html"
  },
  {
    "id": "lab-tx",
    "topic": "transactions-isolation",
    "title": "Транзакции и конкурентность",
    "steps": [
      "Добавь accounts и атомарный перевод между счетами.",
      "Проверь откат при ошибке второго UPDATE.",
      "Запусти конкурентные запросы из двух независимых подключений; сравни уровни изоляции и блокировки.",
      "Напиши тест: суммарный баланс не меняется, отрицательных остатков нет."
    ],
    "docs": "https://www.postgresql.org/docs/current/transaction-iso.html"
  },
  {
    "id": "lab-perf",
    "topic": "performance-explain",
    "title": "Производительность базы",
    "steps": [
      "Создай реалистичный объём тестовых записей.",
      "Измерь запрос до и после индекса с EXPLAIN (ANALYZE, BUFFERS).",
      "Сравни OFFSET с keyset, исправь N+1.",
      "Сохрани планы и измерения; опиши ограничения эксперимента."
    ],
    "docs": "https://www.postgresql.org/docs/current/using-explain.html"
  },
  {
    "id": "lab-fullstack",
    "topic": "production-project",
    "title": "Fullstack-проект: менеджер задач",
    "steps": [
      "Подключи React/TypeScript UI к NestJS API и PostgreSQL.",
      "Добавь регистрацию, авторизацию, проверку владельца ресурсов и безопасное хеширование паролей.",
      "Добавь интеграционные и e2e-тесты, Docker Compose, логирование, healthcheck.",
      "Опиши архитектуру и запусти проект локально с чистой БД."
    ],
    "docs": "https://docs.nestjs.com/security/authentication"
  }
]
export const SCHEMAS=["CREATE TABLE users(id int PRIMARY KEY, name text NOT NULL, active boolean NOT NULL); CREATE TABLE orders(id int PRIMARY KEY, user_id int REFERENCES users(id), amount int NOT NULL); INSERT INTO users VALUES (1,'Ada',true),(2,'Max',false),(3,'Lin',true),(4,'Kim',true); INSERT INTO orders VALUES (1,1,80),(2,1,50),(3,2,20),(4,4,120);","CREATE TABLE users(id int PRIMARY KEY, name text NOT NULL, active boolean NOT NULL); CREATE TABLE orders(id int PRIMARY KEY, user_id int REFERENCES users(id), amount int NOT NULL); INSERT INTO users VALUES (5,'Eva',false),(7,'Tom',true),(9,'Ira',true); INSERT INTO orders VALUES (5,7,99),(8,7,2),(9,5,100);"]
