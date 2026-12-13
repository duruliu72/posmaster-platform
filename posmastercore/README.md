# posmastercore

REST API for products, articles and their child articles. Spring Boot 4, Java 25, PostgreSQL, Flyway.

## Run locally

1. Copy `.env.example` to `.env` and fill in your PostgreSQL username and password.
2. `./mvnw spring-boot:run`

| URL | What |
| --- | --- |
| http://localhost:8080/swagger-ui.html | Interactive API docs |
| http://localhost:8080/v3/api-docs | OpenAPI document |
| http://localhost:8080/actuator/health | Health (includes the database) |

Or run the API and a PostgreSQL together in Docker: `docker compose up --build` (PostgreSQL on host port 5433).

## API

| Method | Path | Notes |
| --- | --- | --- |
| GET | `/api/articles?page=0&size=20` | Newest first. Summaries with `childCount`, no content. `size` 1–100. |
| GET | `/api/articles/{id}` | Article with its children |
| POST | `/api/articles` | `201 Created` with `Location` |
| PUT | `/api/articles/{id}` | Body must include the `version` you read |
| DELETE | `/api/articles/{id}` | Also deletes its children |
| GET, POST | `/api/articles/{articleId}/children` | |
| GET, PUT, DELETE | `/api/articles/{articleId}/children/{id}` | PUT needs `version` too |
| GET | `/api/products?search=&category=&status=&page=0&size=20` | Newest first. All filters optional; `search` matches name or SKU |
| GET | `/api/products/{id}` | |
| POST | `/api/products` | `201 Created`. `stock` defaults to 0, `status` to `ACTIVE`. Duplicate `sku` → `409` |
| PUT | `/api/products/{id}` | Full replacement, needs `version` |
| DELETE | `/api/products/{id}` | |

Product `status` is one of `ACTIVE`, `DRAFT`, `ARCHIVED`. `price` has at most 2 decimals.

**Optimistic locking.** Every response carries a `version`. Send it back on `PUT`. If someone else saved in the
meantime, you get `409 Conflict`: reload and apply your change again. Each successful update increases `version` by 1.

**Errors** are [RFC 9457](https://www.rfc-editor.org/rfc/rfc9457) problem details (`application/problem+json`):
`400` with an `errors` map per field, `404`, `409`.

**Timestamps** are ISO-8601 with a timezone offset, for example `2026-12-10T09:30:00+06:00`.

## Code layout

```
article/   one feature = one package: controllers, services, repositories, model classes
product/   same layout, for the product catalog
common/    paging, error handling, OpenAPI setup
db/migration/   Flyway migrations V1, V2, V3...; never edit one that has run, add a new one
```

- Controllers → services → repositories (JdbcClient with named parameters).
- Repositories and domain classes are package-private; only the HTTP API is public.
- Request/response classes are plain classes kept separate from the domain classes. Responses and domain
  objects are immutable (final fields, getters). Requests have a no-arg constructor and setters for JSON binding.
- Services are `@Transactional(readOnly = true)` by default; writing methods opt in.

## Tests

`./mvnw test` runs everything:

- **Controller tests** (`@WebMvcTest`): HTTP layer only, services mocked. Always run.
- **Integration tests** (`AbstractIntegrationTest`): the whole app against real PostgreSQL, so the SQL is tested.
  They use Testcontainers when Docker is available, which is how CI runs them.
  Without Docker, point them at a dedicated database whose name contains `test`. Every test empties the tables:

  ```bash
  IT_DB_URL=jdbc:postgresql://localhost:5432/posmaster_test ./mvnw test
  ```

  Username and password come from `.env`, or from `IT_DB_USERNAME` / `IT_DB_PASSWORD`.
  With neither Docker nor `IT_DB_URL`, the integration tests are skipped.
