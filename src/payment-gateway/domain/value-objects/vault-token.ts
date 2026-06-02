export class VaultToken {
  private readonly value: string;

  constructor(value: string) {
    if (!value || value.trim().length === 0) {
      throw new Error("Vault token cannot be empty");
    }
    this.value = value;
  }

  toString(): string {
    return this.value;
  }

  equals(other: VaultToken): boolean {
    return this.value === other.value;
  }
}
