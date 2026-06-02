import { PaymentProvider } from "../value-objects/payment-provider";
import { VaultToken } from "../value-objects/vault-token";
import { MandateCreatedEvent } from "../domain-events/mandate-created.event";

export class PaymentMandate {
  private readonly _domainEvents: object[] = [];
  private _isActive: boolean;

  private constructor(
    readonly id: string,
    readonly userId: string,
    readonly provider: PaymentProvider,
    readonly vaultToken: VaultToken,
    isActive: boolean,
  ) {
    this._isActive = isActive;
  }

  static create(props: {
    id: string;
    userId: string;
    provider: PaymentProvider;
    vaultToken: VaultToken;
  }): PaymentMandate {
    const mandate = new PaymentMandate(
      props.id,
      props.userId,
      props.provider,
      props.vaultToken,
      true,
    );

    mandate.addDomainEvent(
      new MandateCreatedEvent(mandate.id, mandate.userId, mandate.provider),
    );

    return mandate;
  }

  static reconstitute(props: {
    id: string;
    userId: string;
    provider: PaymentProvider;
    vaultToken: VaultToken;
    isActive: boolean;
  }): PaymentMandate {
    return new PaymentMandate(
      props.id,
      props.userId,
      props.provider,
      props.vaultToken,
      props.isActive,
    );
  }

  get isActive(): boolean {
    return this._isActive;
  }

  get domainEvents(): readonly object[] {
    return this._domainEvents;
  }

  clearEvents(): void {
    this._domainEvents.length = 0;
  }

  private addDomainEvent(event: object): void {
    this._domainEvents.push(event);
  }

  deactivate(): void {
    this._isActive = false;
  }

  activate(): void {
    this._isActive = true;
  }
}
