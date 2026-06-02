export class IssueDigitalCardCommand {
  constructor(
    readonly userId: string,
    readonly cardId: string,
    readonly cardNumber: string,
  ) {}
}
