export class ConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ConfigError";
  }
}

export class DatabaseError extends Error {
  constructor(message: string, options?: ErrorOptions) {
    super(message, options);
    this.name = "DatabaseError";
  }
}

export class ClickRequestError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ClickRequestError";
  }
}
