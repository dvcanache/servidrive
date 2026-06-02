# Payment Gateway & Auto-Debit Bounded Context

Handles integrations with external financial providers, cron jobs, and webhooks.

## 1. Anti-Corruption Layer (ACL)
To isolate the **Financial Core** from external API changes, an internal `IPaymentGateway` interface is defined in the application layer.
*   **Adapters:** Individual implementations for Zinli, Binance Pay, and local banks.
*   **Mapping:** External data formats are mapped to internal Domain objects (e.g., `Money`).

## 2. Auto-Debit System
*   **Cron Job:** A NestJS `@Cron` service dispatches the `EvaluateAutoDebitCommand` periodically.
*   **Logic:**
    1.  Query active mandates (`payment_mandates`).
    2.  Check required balances via the **Financial Core** context.
    3.  Initiate charges via the appropriate ACL Adapter.

## 3. Webhooks & Async Processing
*   **Infrastructure Controllers:** Receive asynchronous callbacks from payment gateways.
*   **Mapping:** Callbacks are mapped to a `FinalizeRechargeCommand`.
*   **Dispatch:** Dispatched to the Application layer for processing and balance update.

## 4. Components
*   **`ZinliAdapter` / `BinancePayAdapter`:** External integrations.
*   **`AutoDebitService`:** Orchestrates the recurring charging logic.
*   **`WebhookController`:** Secure public endpoints for provider callbacks.
