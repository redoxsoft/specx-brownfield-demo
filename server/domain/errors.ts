/** Invalid input. The error handler in `app.ts` maps it to `400`. */
export class DomainValidationError extends Error {
  constructor(
    public readonly code: string,
    message: string,
  ) {
    super(message)
    this.name = 'DomainValidationError'
  }
}

/** A resource that does not exist. The error handler in `app.ts` maps it to `404`. */
export class NotFoundError extends Error {
  readonly code = 'NOT_FOUND'

  constructor(message: string) {
    super(message)
    this.name = 'NotFoundError'
  }
}
