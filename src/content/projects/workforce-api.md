---
title: "Workforce API"
tagline: "Layered Spring Boot REST API for Department & Employee Management"
summary: "A clean layered Java 21 & Spring Boot 3.2 RESTful backend managing organizational departments and employee records over MySQL with ModelMapper DTO separation."
tier: "additional"
projectType: "Backend API"
techStack: ["Java 21", "Spring Boot 3.2.5", "Spring Data JPA", "MySQL", "ModelMapper", "Maven"]
keyFeatures:
  - "Standard layered architecture (Controller → Service → Repository → MySQL) under dev.habil.employee_ms"
  - "Full CRUD REST endpoints for /api/departments and /api/employees"
  - "DTO separation between JPA entities and API payloads using ModelMapper 3.2.0"
  - "Explicit domain exceptions (BadRequestException, ResourceNotFoundException) for predictable service error handling"
github_link: "https://github.com/devhabil/workforce-api"
order: 5
---

## Overview

**Workforce API** (`devhabil/workforce-api`) is a monolithic, layered RESTful backend service built with Java 21 and Spring Boot `3.2.5`. It focuses on straightforward, maintainable CRUD operations for organizational **departments** and **employees** backed by MySQL.

## Verified Implementation Architecture

The repository (`24` files under `dev.habil.employee_ms`) follows a classic four-part Spring Boot structure:

1. **Controllers (`DepartmentController`, `EmployeeController`):** Expose REST endpoints for `/api/departments` and `/api/employees` (`POST`, `GET` collection, `GET` by ID, `PUT` by ID, and `DELETE` by ID).
2. **DTO Mapping (`DepartmentDto`, `EmployeeDto` + `ModelMapper 3.2.0`):** Separates API request and response shapes from JPA entity classes so internal table models are not leaked directly over HTTP.
3. **Service Layer & Domain Exceptions (`DepartmentServiceImpl`, `EmployeeServiceImpl`):** Encapsulates business logic and signals invalid inputs or missing records through `BadRequestException` and `ResourceNotFoundException`.
4. **Persistence (`DepartmentRepository`, `EmployeeRepository`):** Uses Spring Data JPA over MySQL (`mysql-connector-j`) for relational storage.

## Scope & Clarity

This repository focuses strictly on department and employee master-data management using standard Spring Web, Spring Data JPA, MySQL, and ModelMapper—keeping dependencies minimal and the codebase easy to trace.
