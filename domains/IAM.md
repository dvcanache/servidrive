# IAM Bounded Context (Identity & Access Management)

Handles Phase 1 of the project: Authentication, Onboarding, and KYC Validation.

## 1. Domain Layer

### Aggregate Root: `User`
*   **Purpose:** Represents a system user and ensures invariants related to identity and access.
*   **Invariants:**
    - A user cannot be marked as `APPROVED` without a valid ID photo.
    - Email must be unique and properly formatted.

### Value Objects
*   **`NationalId`:** Encapsulates regex validation for the Cédula (V/E numbers).
*   **`PhoneNumber`:** Standardized format for international numbers.
*   **`Address`:** Structured address object.

### Domain Events
*   **`UserRegisteredEvent`:** Fired when a new user signs up.
*   **`KycDocumentUploadedEvent`:** Fired when a document is successfully uploaded.
*   **`KycStatusChangedEvent`:** Fired when an admin approves or rejects a user's KYC.

## 2. Application Layer

### Commands (Writes)
*   **`RegisterUserCommand`:** Handles initial registration and password hashing (Argon2).
*   **`UploadKycDocumentCommand`:** Processes document uploads and associations.
*   **`ApproveKycCommand`:** Updates KYC status to `APPROVED`.

### Queries (Reads)
*   **`GetUserKycProfileQuery`:** Retrieves full user profile and document links for the Admin Backoffice.

### Event Handlers
*   **`OnUserRegistered`:** Sends a welcome email to the user.
*   **`OnKycStatusChanged`:** If status becomes `APPROVED`, it triggers card generation in the **Financial Context**.

## 3. Infrastructure Layer
*   **`AuthController`:** Login, Logout, Token Refresh.
*   **`KycController`:** Document upload endpoints (interacting with S3 or similar).
*   **`UserRepository`:** Prisma implementation for user persistence.
