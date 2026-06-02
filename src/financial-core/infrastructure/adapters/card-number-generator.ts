export class CardNumberGenerator {
  private readonly bin: string;

  constructor(bin: string = "411111") {
    this.bin = bin;
  }

  generate(): string {
    const len = 16;
    let digits = this.bin;
    for (let i = digits.length; i < len - 1; i++) {
      digits += Math.floor(Math.random() * 10).toString();
    }
    return digits + this.luhnCheckDigit(digits);
  }

  private luhnCheckDigit(partial: string): string {
    let sum = 0;
    let alternate = true;
    for (let i = partial.length - 1; i >= 0; i--) {
      let n = parseInt(partial[i], 10);
      if (alternate) n *= 2;
      if (n > 9) n -= 9;
      sum += n;
      alternate = !alternate;
    }
    return ((sum * 9) % 10).toString();
  }
}
