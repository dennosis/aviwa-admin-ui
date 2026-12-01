export class ApplicationException extends Error {
  constructor(
    message: string,
    public readonly description: string,
    public readonly originalError?: unknown,
  ) {
    super(message);
  }
}
