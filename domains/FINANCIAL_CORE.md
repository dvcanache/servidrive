# Financial Core Bounded Context (Cards & Ledger)

Handles Phase 2 of the project: Digital Cards, Balance Ledger, and Trip Transactions.

## 1. Domain Layer

### Aggregate Roots
*   **`DigitalCard`:** Manages its own balance and status.
*   **`LedgerTransaction`:** Immutable record of money movement.

### Value Objects
*   **`Money`:** Encapsulates amount and currency (e.g., `{ amount: 50.00, currency: 'USD' }`).
*   **`CardNumber`:** Handles Luhn algorithm validation and masks the output for display.

### Invariants
*   **Balance Integrity:** A `DigitalCard`'s balance cannot fall below zero.
*   **Status Locking:** A `BLOCKED` card cannot process any `LedgerTransaction`.

## 2. Application Layer

### Commands (Writes)
*   **`IssueDigitalCardCommand`:** Creates a new virtual card for an approved user.
*   **`ProcessTripPaymentCommand`:** Deducts trip costs from the card balance and records the transaction.

### Queries (Reads)
*   **`GetCardBalanceQuery`:** Retrieves current available balance.
*   **`GetPaginatedTransactionHistoryQuery`:** Returns a historical list of ledger entries.

### Idempotency
*   **Network Resilience:** Command handlers for transactions verify `Idempotency Keys` to ensure retries do not result in double billing.

## 3. Infrastructure Layer
*   **`CardsController`:** Management endpoints for users and admins.
*   **`LedgerRepository`:** High-performance persistence for transaction records.
*   **`IdempotencyService`:** Redis-backed or DB-backed service to track processed keys.
