import { describe, it, expect } from 'vitest';
import { 
  LLMError, RateLimitError, QuotaExceededError, AuthenticationError, 
  AccessDeniedError, ContextLengthError, ContentFilterError, 
  InvalidRequestError, ProviderUnavailableError, NetworkError,
  LLMTimeoutError, NotFoundError, StreamError, AbortError,
  InvalidToolCallError, ConfigurationError, classifyError 
} from '../src/errors.js';

describe('Error Hierarchy', () => {
  it('should have correct instanceof chains', () => {
    const quotaError = new QuotaExceededError("Quota exceeded");
    
    expect(quotaError instanceof QuotaExceededError).toBe(true);
    expect(quotaError instanceof RateLimitError).toBe(true);
    expect(quotaError instanceof LLMError).toBe(true);
    expect(quotaError instanceof Error).toBe(true);
    
    const networkError = new NetworkError("Connection failed");
    expect(networkError instanceof NetworkError).toBe(true);
    expect(networkError instanceof ProviderUnavailableError).toBe(true);
    expect(networkError instanceof LLMError).toBe(true);
  });

  it('should have correct retryable defaults', () => {
    expect(new LLMError("base").retryable).toBe(false);
    expect(new RateLimitError("rate").retryable).toBe(true);
    expect(new QuotaExceededError("quota").retryable).toBe(false); // Overridden
    expect(new ProviderUnavailableError("unavailable").retryable).toBe(true);
    expect(new NetworkError("network").retryable).toBe(true);
    expect(new LLMTimeoutError("timeout").retryable).toBe(true);
    expect(new StreamError("stream").retryable).toBe(true);
    expect(new AuthenticationError("auth").retryable).toBe(false);
  });

  it('should allow access to all properties', () => {
    const error = new LLMError("test", "openai", "gpt-4", 429, true, 60, 2.0);
    
    expect(error.message).toBe("test");
    expect(error.provider).toBe("openai");
    expect(error.model).toBe("gpt-4");
    expect(error.statusCode).toBe(429);
    expect(error.retryable).toBe(true);
    expect(error.retryAfter).toBe(60);
    expect(error.delayMultiplier).toBe(2.0);
  });

  it('should have correct error names', () => {
    expect(new LLMError("test").name).toBe("LLMError");
    expect(new RateLimitError("test").name).toBe("RateLimitError");
    expect(new InvalidToolCallError("test").name).toBe("InvalidToolCallError");
  });

  it('should classify error messages correctly', () => {
    expect(classifyError("Rate limit exceeded")).toBe(RateLimitError);
    expect(classifyError("Quota exhausted")).toBe(QuotaExceededError);
    expect(classifyError("Invalid API key")).toBe(AuthenticationError);
    expect(classifyError("Access denied")).toBe(AccessDeniedError);
    expect(classifyError("Context length exceeded")).toBe(ContextLengthError);
    expect(classifyError("Content filtered")).toBe(ContentFilterError);
    expect(classifyError("Request timeout")).toBe(LLMTimeoutError);
    expect(classifyError("Network error")).toBe(NetworkError);
    expect(classifyError("Service unavailable")).toBe(ProviderUnavailableError);
    expect(classifyError("Model not found")).toBe(NotFoundError);
    expect(classifyError("Stream error")).toBe(StreamError);
    expect(classifyError("Request aborted")).toBe(AbortError);
    expect(classifyError("Invalid function call")).toBe(InvalidToolCallError);
    expect(classifyError("Invalid request format")).toBe(InvalidRequestError);
    expect(classifyError("Unknown error")).toBe(LLMError);
  });

  it('should handle InvalidToolCallError specific properties', () => {
    const toolError = new InvalidToolCallError("Bad call", "test_tool", { arg: "value" });
    expect(toolError.toolName).toBe("test_tool");
    expect(toolError.rawArguments).toEqual({ arg: "value" });
  });
});
