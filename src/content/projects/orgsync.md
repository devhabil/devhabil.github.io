---
title: "OrgSync"
tagline: "Three-Service Spring Boot & Eureka Microservices Foundation"
summary: "A sanitized Spring Boot microservices foundation consisting of registry-service (Netflix Eureka), department-service, and employee-service communicating over Spring Cloud OpenFeign."
tier: "additional"
projectType: "Microservices Foundation"
techStack: ["Java 17", "Spring Boot 4.1", "Spring Cloud", "Netflix Eureka", "OpenFeign", "MySQL"]
keyFeatures:
  - "Three isolated Maven Spring Boot services: registry-service, department-service, and employee-service"
  - "Service registration and logical discovery backed by Spring Cloud Netflix Eureka"
  - "Declarative inter-service HTTP calls from employee-service to department-service via Spring Cloud OpenFeign (APIClient)"
  - "Separate Spring Data JPA and MySQL persistence layers for Department and Employee entities"
github_link: "https://github.com/devhabil/OrgSync"
order: 4
---

## Overview

**OrgSync** is a sanitized portfolio microservices repository built with Java 17, Spring Boot `4.1.0`, and Spring Cloud `2025.1.2`. It documents a focused, multi-service backend foundation demonstrating service discovery and synchronous inter-service REST communication without exposing any confidential organizational data.

## Verified Service Architecture

Inspection of the repository (`backend/`) confirms three independently structured Maven services:

- **`registry-service`:** Runs a Netflix Eureka discovery server so domain services register and discover peers by logical service name rather than hard-coded host addresses.
- **`department-service`:** Manages `Department` persistence via Spring Data JPA and MySQL, exposing REST endpoints (`DepartmentController`, `DepartmentServiceImpl`, `DepartmentDto`).
- **`employee-service`:** Manages `Employee` persistence in MySQL and uses a Spring Cloud **OpenFeign** client (`APIClient`) to fetch corresponding department details from `department-service`, returning combined `ApiResponseDto` payloads.

## Scope & Honest Boundaries

As noted in the repository README, OrgSync is a learning and portfolio foundation focused on core Eureka registration and OpenFeign service-to-service communication. Extended HR domains such as attendance tracking, payroll processing, centralized config servers, or API gateways are not implemented in this public repository.
