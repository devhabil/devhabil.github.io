---
title: "SATU Banking"
tagline: "SYNRGY Academy & BCA Bootcamp Team Core Banking Backend"
summary: "A collaborative core banking backend built as the SYNRGY Academy & BCA bootcamp team final project using Java, Spring Boot, Spring Security OAuth2/JWT, PostgreSQL, and Apache Kafka."
tier: "additional"
projectType: "Bootcamp Team Project"
statusBadge: "SYNRGY Academy & BCA Final Project"
techStack: ["Java", "Spring Boot 2.7", "Spring Security", "OAuth2 & JWT", "PostgreSQL", "Apache Kafka", "Docker"]
keyFeatures:
  - "Collaborative cross-functional bootcamp team final project (SYNRGY Academy & BCA)"
  - "OAuth2 authorization/resource server security with JWT access tokens and role-based route access"
  - "Core banking controllers covering Auth/OTP, accounts (Rekening), transfers, balance checks, mutation history, and QRIS (ZXing)"
  - "Asynchronous messaging with Apache Kafka, WebSocket updates, OpenAPI/Swagger documentation, and Docker Compose packaging"
github_link: "https://github.com/devhabil/Satu_Banking"
order: 6
---

## Overview

**SATU Banking** (`com.example.finalProject_synrgy`) is a **collaborative bootcamp team final project** developed during the **SYNRGY Academy & BCA** program. Working alongside a cross-functional Agile team, we built a Java Spring Boot backend modeling core digital banking workflows.

## Verified Architecture & Modules

Inspection of the repository (`122` files, Spring Boot `2.7.14`, Java 17 target) confirms the following implemented components:

- **Authentication & Security (`security/`):** Spring Security paired with OAuth2 Authorization Server and Resource Server configurations, JWT access token conversion (`Oauth2AccessTokenConverter`), role/path repositories (`User`, `Role`, `RolePath`, `Client`), and CORS configuration.
- **Core Banking Controllers (`controller/`):** Endpoints spanning `AuthController` (registration, login, OTP, password/PIN reset), `RekeningController` (account lookup and creation), `ActionController` (fund transfers, balance totals, QRIS payments), `MutasiController` (transaction mutation history), `QrisController` (QR code generation via ZXing), `NotificationController`, `BcaController`, `UserController`, and `FileStorageController`.
- **Persistence & Seeding:** PostgreSQL (`postgresql` runtime driver) accessed through Spring Data JPA repositories with a `DatabaseSeeder` and centralized `GlobalExceptionHandlers`.
- **Async & Operational Tooling:** `spring-kafka` for event messaging, `WebSocketConfiguration` for real-time notifications, `spring-boot-starter-mail` with HTML email templates, OpenAPI/Swagger UI, `dockerfile` + `compose.yaml`, and a GitHub Actions workflow.

## Team Context

Because SATU Banking was built as a bootcamp team project rather than a solo commercial deployment, the repository represents shared engineering collaboration across backend modules under Agile sprint delivery.
