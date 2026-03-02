// Base error class
export class LLMError extends Error {
  provider?: string;
  model?: string;
  statusCode?: number;
  retryable: boolean;
  retryAfter?: number;
  delayMultiplier: number;

  constructor(
    message: string,
    provider?: string,
    model?: string,
    statusCode?: number,
    retryable: boolean = false,
    retryAfter?: number,
    delayMultiplier: number = 1.0
  ) {
    super(message);
    this.name = this.constructor.name;
    this.provider = provider;
    this.model = model;
    this.statusCode = statusCode;
    this.retryable = retryable;
    this.retryAfter = retryAfter;
    this.delayMultiplier = delayMultiplier;
  }
}

// Rate limiting errors (retryable by default)
export class RateLimitError extends LLMError {
  constructor(message: string, provider?: string, model?: string, statusCode?: number, retryAfter?: number) {
    super(message, provider, model, statusCode, true, retryAfter);
  }
}

export class QuotaExceededError extends RateLimitError {
  constructor(message: string, provider?: string, model?: string, statusCode?: number) {
    super(message, provider, model, statusCode);
    this.retryable = false; // Override parent's retryable=true
  }
}

// Authentication errors
export class AuthenticationError extends LLMError {
  constructor(message: string, provider?: string, model?: string, statusCode?: number) {
    super(message, provider, model, statusCode, false);
  }
}

export class AccessDeniedError extends AuthenticationError {}

// Request/content errors
export class ContextLengthError extends LLMError {
  constructor(message: string, provider?: string, model?: string, statusCode?: number) {
    super(message, provider, model, statusCode, false);
  }
}

export class ContentFilterError extends LLMError {
  constructor(message: string, provider?: string, model?: string, statusCode?: number) {
    super(message, provider, model, statusCode, false);
  }
}

export class InvalidRequestError extends LLMError {
  constructor(message: string, provider?: string, model?: string, statusCode?: number) {
    super(message, provider, model, statusCode, false);
  }
}

// Provider availability errors (retryable by default)
export class ProviderUnavailableError extends LLMError {
  constructor(message: string, provider?: string, model?: string, statusCode?: number, retryAfter?: number) {
    super(message, provider, model, statusCode, true, retryAfter);
  }
}

export class NetworkError extends ProviderUnavailableError {}

// Timeout errors (retryable by default)
export class LLMTimeoutError extends LLMError {
  constructor(message: string, provider?: string, model?: string, statusCode?: number, retryAfter?: number) {
    super(message, provider, model, statusCode, true, retryAfter);
  }
}

// Other errors
export class NotFoundError extends LLMError {
  constructor(message: string, provider?: string, model?: string, statusCode?: number) {
    super(message, provider, model, statusCode, false);
  }
}

export class StreamError extends LLMError {
  constructor(message: string, provider?: string, model?: string, statusCode?: number, retryAfter?: number) {
    super(message, provider, model, statusCode, true, retryAfter);
  }
}

export class AbortError extends LLMError {
  constructor(message: string, provider?: string, model?: string, statusCode?: number) {
    super(message, provider, model, statusCode, false);
  }
}

// Tool-specific errors
export class InvalidToolCallError extends LLMError {
  toolName?: string;
  rawArguments?: unknown;

  constructor(
    message: string,
    toolName?: string,
    rawArguments?: unknown,
    provider?: string,
    model?: string,
    statusCode?: number
  ) {
    super(message, provider, model, statusCode, false);
    this.toolName = toolName;
    this.rawArguments = rawArguments;
  }
}

export class ConfigurationError extends LLMError {
  constructor(message: string, provider?: string, model?: string) {
    super(message, provider, model, undefined, false);
  }
}

// Classification function
export function classifyError(message: string): typeof LLMError {
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('rate limit') || lowerMessage.includes('too many requests')) {
    return RateLimitError;
  }
  if (lowerMessage.includes('quota') || lowerMessage.includes('billing')) {
    return QuotaExceededError;  
  }
  if (lowerMessage.includes('auth') || lowerMessage.includes('api key') || lowerMessage.includes('token')) {
    return AuthenticationError;
  }
  if (lowerMessage.includes('access denied') || lowerMessage.includes('permission')) {
    return AccessDeniedError;
  }
  if (lowerMessage.includes('context') || lowerMessage.includes('token limit') || lowerMessage.includes('max tokens')) {
    return ContextLengthError;
  }
  if (lowerMessage.includes('content filter') || lowerMessage.includes('safety') || lowerMessage.includes('blocked')) {
    return ContentFilterError;
  }
  if (lowerMessage.includes('timeout') || lowerMessage.includes('timed out')) {
    return LLMTimeoutError;
  }
  if (lowerMessage.includes('network') || lowerMessage.includes('connection')) {
    return NetworkError;
  }
  if (lowerMessage.includes('unavailable') || lowerMessage.includes('service down')) {
    return ProviderUnavailableError;
  }
  if (lowerMessage.includes('not found') || lowerMessage.includes('404')) {
    return NotFoundError;
  }
  if (lowerMessage.includes('stream') || lowerMessage.includes('streaming')) {
    return StreamError;
  }
  if (lowerMessage.includes('abort') || lowerMessage.includes('cancelled')) {
    return AbortError;
  }
  if (lowerMessage.includes('tool') || lowerMessage.includes('function call')) {
    return InvalidToolCallError;
  }
  if (lowerMessage.includes('config') || lowerMessage.includes('invalid request')) {
    return InvalidRequestError;
  }
  
  return LLMError; // Default fallback
}
