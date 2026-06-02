export class Money {
  constructor(
    readonly amount: number,
    readonly currency: string = "USD",
  ) {
    if (!Number.isFinite(amount)) {
      throw new Error("Amount must be a finite number");
    }
    if (amount < 0) {
      throw new Error("Amount cannot be negative");
    }
    if (!currency || currency.trim().length === 0) {
      throw new Error("Currency is required");
    }
  }

  add(other: Money): Money {
    this.assertSameCurrency(other);
    return new Money(
      this.round(this.amount + other.amount),
      this.currency,
    );
  }

  subtract(other: Money): Money {
    this.assertSameCurrency(other);
    const result = this.round(this.amount - other.amount);
    if (result < 0) {
      throw new Error("Insufficient funds");
    }
    return new Money(result, this.currency);
  }

  equals(other: Money): boolean {
    return this.amount === other.amount && this.currency === other.currency;
  }

  toString(): string {
    return `${this.currency} ${this.amount.toFixed(2)}`;
  }

  private assertSameCurrency(other: Money): void {
    if (this.currency !== other.currency) {
      throw new Error(
        `Currency mismatch: ${this.currency} vs ${other.currency}`,
      );
    }
  }

  private round(value: number): number {
    return Math.round(value * 100) / 100;
  }
}
