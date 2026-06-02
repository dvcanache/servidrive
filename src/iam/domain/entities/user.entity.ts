import { NationalId } from "../value-objects/national-id";
import { PhoneNumber } from "../value-objects/phone-number";
import { Address } from "../value-objects/address";
import { UserRegisteredEvent } from "../domain-events/user-registered.event";
import { KycStatusChangedEvent } from "../domain-events/kyc-status-changed.event";

export enum KycStatus {
  PENDING = "PENDING",
  SUBMITTED = "SUBMITTED",
  APPROVED = "APPROVED",
  REJECTED = "REJECTED",
}

export class User {
  private readonly _domainEvents: object[] = [];
  private _kycStatus: KycStatus;
  private _hasIdPhoto: boolean = false;

  private constructor(
    readonly id: string,
    readonly email: string,
    readonly passwordHash: string,
    readonly fullName: string,
    kycStatus: KycStatus,
    readonly autoDebitEnabled: boolean,
    readonly nationalId?: NationalId,
    readonly phoneNumber?: PhoneNumber,
    readonly address?: Address,
  ) {
    this._kycStatus = kycStatus;
  }

  static register(props: {
    id: string;
    email: string;
    passwordHash: string;
    fullName: string;
  }): User {
    const user = new User(
      props.id,
      props.email,
      props.passwordHash,
      props.fullName,
      KycStatus.PENDING,
      false,
    );

    user.addDomainEvent(
      new UserRegisteredEvent(user.id, user.email, user.fullName),
    );

    return user;
  }

  static reconstitute(props: {
    id: string;
    email: string;
    passwordHash: string;
    fullName: string;
    kycStatus: KycStatus;
    autoDebitEnabled: boolean;
  }): User {
    return new User(
      props.id,
      props.email,
      props.passwordHash,
      props.fullName,
      props.kycStatus,
      props.autoDebitEnabled,
    );
  }

  get kycStatus(): KycStatus {
    return this._kycStatus;
  }

  get hasIdPhoto(): boolean {
    return this._hasIdPhoto;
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

  markIdPhotoUploaded(): void {
    this._hasIdPhoto = true;
  }

  approveKyc(): void {
    if (!this._hasIdPhoto) {
      throw new Error(
        "Cannot approve KYC: user must upload a valid ID photo first.",
      );
    }
    const previous = this._kycStatus;
    this._kycStatus = KycStatus.APPROVED;
    this.addDomainEvent(
      new KycStatusChangedEvent(this.id, previous, KycStatus.APPROVED),
    );
  }

  rejectKyc(): void {
    const previous = this._kycStatus;
    this._kycStatus = KycStatus.REJECTED;
    this.addDomainEvent(
      new KycStatusChangedEvent(this.id, previous, KycStatus.REJECTED),
    );
  }

  submitKyc(): void {
    this._kycStatus = KycStatus.SUBMITTED;
  }
}
