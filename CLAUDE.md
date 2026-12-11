# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

PMS is built on the two official eGovFrame (전자정부 표준프레임워크) "simple homepage" templates, vendored side by side in one repo:

- `backend/` — `egovframe-template-simple-backend`: Spring Boot 3.5 / JDK 17 REST API, eGovFrame RTE 5.0.2, MyBatis, JWT.
- `frontend/` — `egovframe-template-simple-react`: React 18 + Vite 7 SPA (plain JS/JSX, no TypeScript).

The first commit is the untouched upstream template; later commits are PMS changes. So far those are: eGovFrame 5.0.2, and PostgreSQL as the active database (`Globals.DbType=postgres`, `*_SQL_postgres.xml` mappers, `backend/DATABASE/all_sht_*_postgres.sql`). PMS-specific additions are marked with `(PMS)` in comments. `git diff <first-commit> HEAD` shows exactly what diverges from upstream.

Most code, comments and docs are in Korean. `backend/README.md`, `frontend/README.md` and `backend/Docs/*.md` (XML → JavaConfig conversion notes, `db-schema-guide.md`) are the upstream references.

## Commands

Backend (run from `backend/`):

```bash
mvn spring-boot:run                          # API on :8080, Swagger at /swagger-ui/index.html
mvn -B package -Dmaven.test.skip=true        # what CI runs (CI does not run tests)
mvn test                                     # all tests
mvn test -Dtest=EgovJwtTokenUtilTest         # one class
mvn test -Dtest=EgovJwtTokenUtilTest#method  # one method
```

Frontend (run from `frontend/`, Node 20.19–22):

```bash
npm install
npm run dev                          # Vite dev server on :3000
npm run build
npm run lint                         # eslint, --max-warnings 0
npm run test:run                     # vitest, single run (npm run test = watch mode)
npx vitest run src/App.test.jsx      # one test file
```

`.claude/launch.json` defines a `pms-frontend` preview config for the dev server.

### Database and test prerequisites

- The backend needs a running PostgreSQL. Connection comes from `Globals.postgres.*` in `application.properties`, overridable with env vars `PMS_DB_URL`, `PMS_DB_USER`, `PMS_DB_PASSWORD`. The password has no default; locally it lives in git-ignored `backend/config/application.properties`, which Spring Boot only picks up when started from `backend/`.
- A fresh database is initialised with `backend/DATABASE/all_sht_ddl_postgres.sql` then `all_sht_data_postgres.sql`.
- Keep `?stringtype=unspecified` on the JDBC URL: the VOs use `String` fields for numeric/timestamp columns and binding fails without it.
- Most backend tests are `@SpringBootTest` and hit the real database — point `PMS_DB_URL` at a separate test database before running them. `TestEgovLoginApiControllerSelenium` uses `DEFINED_PORT` (so it fails if the backend is already running on 8080) and needs Chrome plus the frontend on :3000. `ProfileTestDev`/`ProfileTestProd` assert `Globals.DbType` is `postgres`.
- Sample logins seeded by the data script: `admin` / `Admin@1234`, `user` / `User@1234`.

## Backend architecture

Entry point is `egovframework.EgovBootApplication`. Two top-level packages:

- `egovframework.com` — cross-cutting: `config/` (JavaConfig that replaced the classic eGovFrame `context-*.xml` files, aggregated by `EgovConfigApp`), `security/`, `jwt/`, `sns/` (Naver/Kakao OAuth), `cmm/` (file handling, shared VOs, `ResultVO`, `EgovUserDetailsHelper`).
- `egovframework.let` — features, named with eGovFrame common-component codes: `cop/bbs` (boards/posts), `cop/com` (board usage), `cop/smt/sim` (schedules), `uat/uia` (login), `uat/esm` (site manager), `uss/umt` (members), `main`.

Things that span several files:

- **DB selection is string-driven.** `Globals.DbType` picks both the datasource properties (`Globals.<dbType>.*` in `EgovConfigAppDatasource`) and the MyBatis mappers (`classpath:/egovframework/mapper/let/**/*_<dbType>.xml` in `EgovConfigAppMapper`). Every mapper exists once per vendor (`hsql`, `mysql`, `oracle`, `postgres`, …). Only the `_postgres.xml` files are loaded here, so SQL changes go there; the other vendor files are inert upstream copies. `hsql` is the only value that uses the embedded DB (`db/shtdb.sql`).
- **Layering.** `*ApiController` → `Egov*Service` / `Egov*ServiceImpl` → `*DAO extends EgovAbstractMapper`, which calls MyBatis statements by string id (`"BBSManageDAO.selectBoardArticle"`) matching the mapper XML `namespace`. There are no MyBatis mapper interfaces. `cop/bbs` has been restructured upstream into `controller` / `domain/{model,repository}` / `dto/{request,response}`; the other features still use the older `service` / `service/impl` / `web` layout with VOs.
- **Transactions are AOP by naming convention**, not `@Transactional`: `EgovConfigAppTransaction` wraps `egovframework.let..impl.*Impl.*(..)` and `egovframework.com..*Impl.*(..)`. A service class outside an `impl` package or not ending in `Impl` gets no transaction.
- **IDs come from table-based generators**, not sequences: beans in `EgovConfigAppIdGen` read/advance rows in the `IDS` and `COMTECOPSEQ` tables. A new ID-bearing entity needs a generator bean and a seed row.
- **Auth.** Stateless JWT. `POST /auth/login-jwt` sets an `ACCESS_TOKEN` cookie; `JwtAuthenticationFilter` reads that cookie (falling back to the `Authorization` header) and grants `ROLE_ADMIN` or `ROLE_USER` from `LoginVO.groupNm`. All URL authorisation is in `SecurityConfig.filterChain()` — a new endpoint is authenticated-only by default and must be added to the whitelists or role matchers there to be public or admin-only. CORS origins come from `Globals.Allow.Origin`.
- **Passwords are double-hashed.** The client sends `Base64(SHA-256(id + password))` (`frontend/src/utils/passwordHash.js`); the server hashes that again before comparing. Raw passwords never reach the API, including when calling it from Swagger or curl.
- **Response envelope.** Controllers return `ResultVO` (`resultCode`, `resultMessage`, `result` map) with codes from `ResponseCode` (200 / 403 / 700 / 800 / 900), usually with HTTP 200. The frontend branches on `resultCode`, mirrored in `frontend/src/constants/code.js`.
- Logging is Log4j2 (`log4j2-spring.xml`); Logback is excluded in `pom.xml`. Several dependency versions are pinned there for CVEs — check the comment before changing one.

## Frontend architecture

- `src/routes/index.jsx` holds every route plus the client-side guard for `/admin/**` and `/mypage/**`; paths are constants in `src/constants/url.js`.
- `src/contexts/AuthContext.jsx` derives the logged-in user and roles from `GET /auth/me` (cookie-based; no token in JS storage).
- All API calls go through `requestFetch` in `src/api/egovFetch.js`: callback style (`handler`, `errorHandler`), `credentials: "include"`, and a redirect to the login page when `resultCode` is 403.
- `@` aliases `src/`. Both `src/config.js` (hardcoded `http://localhost:8080`) and `src/config/index.js` (reads `VITE_APP_EGOV_CONTEXT_URL`) exist and `@/config` matches either; check which one resolves before relying on the env var. Board IDs (`NOTICE_BBS_ID`, `GALLERY_BBS_ID`) are hardcoded there and must match seeded data.
- Pages under `about/`, `intro/`, `support/` are static upstream samples with no backend behind them; `inform/` and `admin/` are the working features.
- Tests are collected only from `src/**/*.test.{js,jsx}` (jsdom, `vitest.setup.js`).

## Working guidelines

Tradeoff: These guidelines bias toward caution over speed. For trivial tasks, use judgment.

1. Think Before Coding
Don't assume. Don't hide confusion. Surface tradeoffs.

Before implementing:

State your assumptions explicitly. If uncertain, ask.
If multiple interpretations exist, present them - don't pick silently.
If a simpler approach exists, say so. Push back when warranted.
If something is unclear, stop. Name what's confusing. Ask.

2. Simplicity First
Minimum code that solves the problem. Nothing speculative.

No features beyond what was asked.
No abstractions for single-use code.
No "flexibility" or "configurability" that was not requested.
No error handling for impossible scenarios.
If you write 200 lines and it could be 50, rewrite it.
Ask yourself: "Would a senior engineer say this is overcomplicated?" If yes, simplify.

3. Surgical Changes
Touch only what you must. Clean up only your own mess.

When editing existing code:

Don't "improve" adjacent code, comments, or formatting.
Don't refactor things that aren't broken.
Match existing style, even if you'd do it differently.
If you notice unrelated dead code, mention it - do not delete it.
When your changes create orphans:

Remove imports/variables/functions that YOUR changes made unused.
Do not remove pre-existing dead code unless asked.
The test: Every changed line should trace directly to the user's request.

4. Goal-Driven Execution
Define success criteria. Loop until verified.

Transform tasks into verifiable goals:

"Add validation" → "Write tests for invalid inputs, then make them pass"
"Fix the bug" → "Write a test that reproduces it, then make it pass"
"Refactor X" → "Ensure tests pass before and after"
For multi-step tasks, state a brief plan:

1. [Step] → verify: [check]
2. [Step] → verify: [check]
3. [Step] → verify: [check]
Strong success criteria let you loop independently. Weak criteria ("make it work") require constant clarification.
