# Servidrive Backend

Enterprise-grade backend for Servidrive. Implements high-complexity financial ledgers and strict KYC compliance.

## Architecture

Built with **Domain-Driven Design (DDD)**, **Clean Architecture**, and **CQRS**.

### Bounded Contexts

1.  **IAM (Identity & Access Management)**
    - **Domain**: `User` Aggregate, `NationalId`, `PhoneNumber`, `Address` Value Objects.
    - **Features**: Registration (Argon2), Login/Refresh (JWT), KYC status management.
    - **Events**: `UserRegistered`, `KycStatusChanged`.

2.  **Financial Core (Cards & Ledger)**
    - **Domain**: `DigitalCard` Aggregate, `LedgerTransaction` Entity, `Money` Value Object.
    - **Features**: Automatic card issuance upon KYC approval, Trip payments, Balance management.
    - **Cross-Context**: Listens to `KycStatusChanged` to trigger `IssueDigitalCard`.

3.  **Payment Gateway & Auto-Debit**
    - **Infrastructure**: Anti-Corruption Layer (ACL) for external providers.
    - **Adapters**: Zinli, Binance Pay, Bank Transfers.
    - **Features**: Payment mandates, Auto-debit orchestration (Ready for Cron).

## Tech Stack

- **Framework**: NestJS + `@nestjs/cqrs`
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Security**: Argon2, JWT
- **Containerization**: Docker (Postgres 16)

## Getting Started

### Prerequisites
- Node.js 22+
- Docker & Docker Compose

### Setup
1.  **Environment**: `.env` file created with defaults.
2.  **Infrastructure**:
    ```bash
    docker-compose up -d db
    ```
3.  **Prisma**:
    ```bash
    npx prisma generate
    npx prisma migrate dev
    ```
4.  **Run**:
    ```bash
    npm run start:dev
    ```

## Project Standards

See `GEMINI.md` for detailed architectural mandates and coding conventions.
