export class PhoneNumber {
  private readonly value: string;

  constructor(value: string) {
    const normalized = value.replace(/\s+/g, "");
    this.validate(normalized);
    this.value = normalized;
  }

  private validate(raw: string): void {
    const phonePattern = /^\+[1-9]\d{7,14}$/;
    if (!phonePattern.test(raw)) {
      throw new Error(
        `Invalid phone number: ${raw}. Must be in E.164 format (e.g. +584141234567).`,
      );
    }
  }

  toString(): string {
    return this.value;
  }

  equals(other: PhoneNumber): boolean {
    return this.value === other.value;
  }
}
