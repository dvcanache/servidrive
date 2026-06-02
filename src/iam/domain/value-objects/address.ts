export class Address {
  constructor(
    readonly street: string,
    readonly city: string,
    readonly state: string,
    readonly country: string,
    readonly zipCode: string,
  ) {
    if (!street.trim()) throw new Error("Street is required");
    if (!city.trim()) throw new Error("City is required");
    if (!state.trim()) throw new Error("State is required");
    if (!country.trim()) throw new Error("Country is required");
    if (!zipCode.trim()) throw new Error("Zip code is required");
  }

  toString(): string {
    return `${this.street}, ${this.city}, ${this.state} ${this.zipCode}, ${this.country}`;
  }

  equals(other: Address): boolean {
    return (
      this.street === other.street &&
      this.city === other.city &&
      this.state === other.state &&
      this.country === other.country &&
      this.zipCode === other.zipCode
    );
  }
}
