export class KycDocumentUploadedEvent {
  constructor(
    readonly userId: string,
    readonly documentId: string,
    readonly documentType: string,
    readonly occurredAt: Date = new Date(),
  ) {}
}
