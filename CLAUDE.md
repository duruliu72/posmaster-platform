# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository layout

Two independent projects with no shared build — run commands from inside each folder:

- `posmastercore/` — Spring Boot 4 (Java 25) REST API over PostgreSQL. Maven, Flyway, `JdbcClient` (no JPA). Its `README.md` is the API reference (endpoints, error format, optimistic locking); keep it in sync when the API changes.
- `admin-panel/` — React 18 + TypeScript admin dashboard, bundled with Webpack + Babel (not Vite/CRA). It is **not wired to the API yet**: login and data are front-end mocks (`src/auth/users.ts`, `src/data/products.ts`).

The root `.gitignore` excludes `.env.example`, `mvnw`, `mvnw.cmd` and `.mvn/`, so they exist locally but are not committed.

## posmastercore

Commands (on Windows use `mvnw.cmd`):

```bash
./mvnw spring-boot:run                       # needs DB_URL / DB_USERNAME / DB_PASSWORD, read from posmastercore/.env
./mvnw test                                  # all tests
./mvnw test -Dtest=ProductControllerTest     # one class
./mvnw test -Dtest=ProductControllerTest#methodName
```

Swagger UI: http://localhost:8080/swagger-ui.html · health: `/actuator/health`.

Tests: `@WebMvcTest` controller tests mock the service and need no database. `PosmastercoreApplicationTests` is a full `@SpringBootTest` and needs a reachable PostgreSQL. The README also describes Testcontainers integration tests (`AbstractIntegrationTest`, `IT_DB_URL`) and a `docker compose` setup, but neither exists in the repo yet — the Testcontainers dependency is in the pom.

Architecture and conventions:

- Package-per-feature (`article/`, `product/`), plus `common/` for `PageResponse`, `GlobalExceptionHandler` (RFC 9457 problem details) and OpenAPI config.
- Controller → service → repository. Repositories and domain classes are package-private; only controllers and request/response DTOs are public.
- Repositories use `JdbcClient` with named parameters and hand-written row mappers; optional filters are expressed in SQL as `CAST(:p AS TEXT) IS NULL OR ...` (see `ProductRepository`).
- Optimistic locking: every table has a `version` column. Updates run `... WHERE id = :id AND version = :expected` and return empty on a miss; the service turns that into `ResourceNotFoundException` (404) or `OptimisticLockingFailureException` (409). Duplicate unique keys (`DuplicateKeyException`) map to 409.
- Request DTOs: no-arg constructor + setters, Bean Validation annotations. Responses and domain objects: immutable (final fields, getters).
- Services are `@Transactional(readOnly = true)` at class level; write methods add `@Transactional`.
- Flyway migrations in `src/main/resources/db/migration` (`V<n>__name.sql`). Never edit a migration that has run — add a new one. `baseline-version=2` exists because V1/V2 tables pre-dated Flyway.
- Request handling runs on virtual threads (`spring.threads.virtual.enabled=true`).

## admin-panel

```bash
npm install
npm start          # dev server on http://localhost:3000 (HMR, history fallback)
npm run build      # production build to dist/
npm run typecheck  # tsc --noEmit
```

No test runner or linter is configured. Babel only strips types; type errors come from `fork-ts-checker-webpack-plugin` during start/build or from `npm run typecheck`. `tsconfig` is strict with `noUnusedLocals`/`noUnusedParameters`.

Architecture:

- `src/layout/menuConfig.ts` is the single source of truth for navigation **and** authorization: each menu entry has a route and optional `roles` (inherited by children). `findTrail` drives breadcrumbs/page titles; `canAccessPath` drives access checks.
- Routing (`src/App.tsx`): `RequireAuth` wraps the layout (redirects to `/login`); `RequireAccess` shows a 403 page when the role may not open the path. Any path that is in the menu but has no dedicated page renders `Placeholder`; paths not in the menu go to `/404`. To add a real page, add a `<Route>` for its path wrapped in `RequireAccess`.
- Roles: `admin`, `manager`, `cashier` (demo accounts in `src/auth/users.ts`).
- Charts use ApexCharts (`react-apexcharts`); shared chart styling lives in `src/widgets/chartTheme.ts`, light/dark theme in `src/components/ThemeContext.tsx`.
- Front-end product status is lowercase (`active`), while the API uses `ACTIVE`/`DRAFT`/`ARCHIVED` — map between them when connecting to the backend.
