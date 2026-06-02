# Architectural Specification

## Principles

This system adopts **Domain-Driven Design (DDD)**, **Clean Architecture (Hexagonal Architecture)**, and **Command Query Responsibility Segregation (CQRS)** to handle high complexity and ensure maintainability.

### 1. Technology Stack
*   **Core:** NestJS with `@nestjs/cqrs` for strict separation of state changes (Commands) and data retrieval (Queries).
*   **Persistence:** PostgreSQL via Prisma ORM, implementing the Repository Pattern.
*   **Security:** Argon2 for state-of-the-art password hashing. JWT dual-token system (Access + Refresh) for session management.
*   **Infrastructure:** Dockerized containers, CI/CD via GitHub Actions.

### 2. Layers (Clean Architecture)

Each Bounded Context is divided into three strict layers:

#### 1. Domain Layer (The Heart)
*   **Pure TypeScript:** No dependencies on NestJS, Prisma, or external libraries.
*   **Entities & Aggregate Roots:** Business objects with identity and internal consistency.
*   **Value Objects:** Immutable objects defined by their attributes (e.g., `Money`, `NationalId`).
*   **Domain Events:** Signals of significant state changes within the domain.
*   **Repository Interfaces:** Definitions of how domain objects are persisted (implemented in Infrastructure).

#### 2. Application Layer (Orchestration)
*   **Use Cases:** Encapsulated in Command and Query handlers.
*   **Services:** Application services that coordinate domain objects and external ports.
*   **DTOs:** Data Transfer Objects for input/output.

#### 3. Infrastructure Layer (Implementation)
*   **Controllers:** HTTP/REST endpoints using NestJS.
*   **Persistence:** Implementation of Repository interfaces using Prisma.
*   **Adapters:** Integrations with external APIs (Banks, Zinli, etc.).
*   **Dependency Injection:** NestJS modules and configuration.

### 3. Bounded Contexts

The monolith is organized into independent contexts to ensure modularity:
1.  **IAM (Identity & Access Management):** Authentication, KYC, and User profiles.
2.  **Financial Core:** Cards management, Ledger transactions, and Balance maintenance.
3.  **Payment Gateway:** External bank integrations, Auto-debit, and Webhooks.
