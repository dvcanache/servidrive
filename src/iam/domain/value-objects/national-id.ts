export class NationalId {
  private readonly value: string;

  constructor(value: string) {
    const normalized = value.trim().toUpperCase();
    this.validate(normalized);
    this.value = normalized;
  }

  private validate(raw: string): void {
    const cédulaPattern = /^[VE]\d{6,9}$/;
    if (!cédulaPattern.test(raw)) {
      throw new Error(`Invalid NationalId format: ${raw}. Must match V/E followed by 6-9 digits.`);
    }
  }

  toString(): string {
    return this.value;
  }

  equals(other: NationalId): boolean {
    return this.value === other.value;
  }
}
