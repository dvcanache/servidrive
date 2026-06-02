# Database Schema (Prisma)

The persistence layer is managed by Prisma ORM. While the domain logic is decoupled, the database schema reflects the relational mapping of the Bounded Contexts.

## Tables & Models

### IAM Context

#### `users`
- `id`: UUID (Primary Key)
- `email`: VARCHAR (Unique)
- `password_hash`: VARCHAR (Argon2)
- `full_name`: VARCHAR
- `kyc_status`: ENUM (`PENDING`, `SUBMITTED`, `APPROVED`, `REJECTED`)
- `auto_debit_enabled`: BOOLEAN

#### `kyc_documents`
- `id`: UUID (Primary Key)
- `user_id`: UUID (Foreign Key -> `users.id`)
- `document_type`: ENUM (`NATIONAL_ID`, `PASSPORT`, `SELFIE`)
- `secure_url`: VARCHAR
- `uploaded_at`: TIMESTAMP

### Financial Context

#### `digital_cards`
- `id`: UUID (Primary Key)
- `user_id`: UUID (Foreign Key -> `users.id`)
- `card_number_hash`: VARCHAR
- `balance_amount`: DECIMAL(10, 2)
- `status`: ENUM (`ACTIVE`, `BLOCKED`, `INACTIVE`)

#### `ledger_transactions`
- `id`: UUID (Primary Key)
- `card_id`: UUID (Foreign Key -> `digital_cards.id`)
- `idempotency_key`: VARCHAR (Unique)
- `type`: ENUM (`CREDIT`, `DEBIT`)
- `amount`: DECIMAL(10, 2)
- `reference`: VARCHAR

### Payment Context

#### `payment_mandates`
- `id`: UUID (Primary Key)
- `user_id`: UUID (Foreign Key -> `users.id`)
- `provider`: ENUM (`ZINLI`, `BINANCE_PAY`, `BANK_TRANSFER`)
- `vault_token`: VARCHAR
- `is_active`: BOOLEAN

## Constraints & Standards
*   **Precision:** Financial amounts must use `DECIMAL(10, 2)` to avoid floating-point errors.
*   **Auditability:** All transactions must have an `idempotency_key`.
*   **Naming:** Snake_case for database fields, CamelCase for Prisma models.
