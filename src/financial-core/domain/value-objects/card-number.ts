export class CardNumber {
  private readonly value: string;
  private readonly masked: string;

  constructor(value: string) {
    const digits = value.replace(/\D/g, "");
    if (!this.isValidLuhn(digits)) {
      throw new Error(`Invalid card number: fails Luhn check`);
    }
    if (digits.length < 13 || digits.length > 19) {
      throw new Error(`Invalid card number length: ${digits.length}`);
    }
    this.value = digits;
    this.masked = this.mask(digits);
  }

  private isValidLuhn(digits: string): boolean {
    let sum = 0;
    let alternate = false;
    for (let i = digits.length - 1; i >= 0; i--) {
      let n = parseInt(digits[i], 10);
      if (alternate) {
        n *= 2;
        if (n > 9) n -= 9;
      }
      sum += n;
      alternate = !alternate;
    }
    return sum % 10 === 0;
  }

  private mask(digits: string): string {
    const len = digits.length;
    return digits.slice(0, 4) + "******" + digits.slice(len - 4);
  }

  toString(): string {
    return this.value;
  }

  toMasked(): string {
    return this.masked;
  }

  equals(other: CardNumber): boolean {
    return this.value === other.value;
  }
}
