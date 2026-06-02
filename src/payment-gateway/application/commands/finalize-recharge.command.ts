export class FinalizeRechargeCommand {
  constructor(
    readonly provider: string,
    readonly externalTransactionId: string,
    readonly status: string,
    readonly userId?: string,
    readonly amount?: number,
  ) {}
}
