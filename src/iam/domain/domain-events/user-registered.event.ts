export class UserRegisteredEvent {
  constructor(
    readonly userId: string,
    readonly email: string,
    readonly fullName: string,
    readonly occurredAt: Date = new Date(),
  ) {}
}
