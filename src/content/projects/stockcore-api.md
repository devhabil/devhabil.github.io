---
title: "StockCore API"
tagline: "Production-Minded Go HTTP Backend Foundation for Inventory & Orders"
summary: "An incrementally built Go HTTP API with Chi v5, PostgreSQL 16, and pgxpool raw SQL, emphasizing strict payload validation, redacted structured logging, atomic mutations, and honest roadmap boundaries."
tier: "featured"
projectType: "Backend API"
statusBadge: "Active · Incremental Build"
techStack: ["Go", "Chi v5", "PostgreSQL 16", "pgx v5", "log/slog"]
keyFeatures:
  - "Layered Handler → Service → Repository → PostgreSQL design using raw parameterized SQL via pgxpool (no ORM)"
  - "Complete /api/v1/products CRUD with UUID validation, bounded offset pagination, atomic PATCH, and race-free DELETE"
  - "Strict JSON decoding (<= 1 MiB limit, unknown fields rejected) and structured log/slog output with header/body/credential redaction"
  - "Database-independent unit and net/http/httptest test suites alongside clear Implemented vs. Planned scope boundaries"
github_link: "https://github.com/devhabil/stockcore-api"
order: 2
---

## Overview

**StockCore API** is an HTTP backend foundation written in Go (`go 1.27.3` in `go.mod`) for an inventory and order management domain. It is developed incrementally with a focus on predictable HTTP semantics, safe SQL execution, clean error boundaries, and transparent engineering documentation separating verified implemented features from planned work.

## Verified Implemented Capabilities

- **Server & Lifecycle (`cmd/api/main.go`, `internal/config`, `internal/database`):** Environment-based configuration (`PORT`, `DATABASE_URL`) validated at startup; `pgxpool` connection pool (max 10 connections) checked via a 5-second `Ping` before accepting traffic; `ReadHeaderTimeout` of 5s; graceful shutdown on `SIGINT`/`SIGTERM` with a 10s shutdown timeout closing the pool after HTTP drain.
- **HTTP Middleware (`internal/httpserver/router.go`):** Built on Chi v5 with request ID injection, structured JSON logging (`log/slog`) that records only request ID, method, path, status, bytes written, and duration (intentionally excluding headers, query strings, bodies, and `DATABASE_URL`), panic recovery, and a 10s per-request timeout.
- **Endpoints & SQL Persistence (`internal/product`, `migrations/000001_create_products`):**
  - `GET /health` returning service status.
  - `POST /api/v1/products` with strict JSON decoding (rejecting unknown fields, trailing objects, and bodies over 1 MiB with `413`), parameterized `INSERT ... RETURNING`, `409` on duplicate SKU, and generic `500` responses hiding database internals.
  - `GET /api/v1/products` with validated `page`/`limit` pagination (`limit` max 100, `OFFSET` capped at `2147483647`, deterministic ordering by `created_at DESC, id DESC`, non-null JSON array).
  - `GET /api/v1/products/{id}` with case-insensitive UUID normalization and `404` mapping on `pgx.ErrNoRows`.
  - `PATCH /api/v1/products/{id}` executing a single fixed parameterized `UPDATE ... RETURNING` (avoiding SELECT-then-UPDATE races), supporting omitted-field preservation and explicit `description: null` clearing.
  - `DELETE /api/v1/products/{id}` performing a permanent hard delete in one parameterized query using `RowsAffected` to distinguish `204` from `404`.
- **Testing:** Automated Go tests across config, database, repository, service, and HTTP handler layers using `testing` and `net/http/httptest` that run without requiring a live PostgreSQL instance.

## Planned Capabilities (Not Implemented Yet)

To maintain technical honesty, the following roadmap items are explicitly **not implemented yet**:

- **Redis caching**
- **JWT authentication** *(current endpoints are unauthenticated)*
- **Docker containerization support**
- **CI/CD pipeline automation**
