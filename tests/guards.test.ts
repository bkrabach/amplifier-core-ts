import { describe, it, expect } from 'vitest';
import { 
  isTextBlock, isThinkingBlock, isRedactedThinkingBlock,
  isToolCallBlock, isToolResultBlock, isImageBlock, 
  isReasoningBlock, isRetryableError 
} from '../src/guards.js';
import { ContentBlock, TextBlock, ToolCallBlock } from '../src/types.js';
import { LLMError, RateLimitError, AuthenticationError } from '../src/errors.js';

describe('Type Guards', () => {
  const textBlock: TextBlock = { type: "text", text: "hello" };
  const toolBlock: ToolCallBlock = { type: "tool_call", id: "1", name: "test", input: {} };
  
  it('should correctly identify text blocks', () => {
    expect(isTextBlock(textBlock)).toBe(true);
    expect(isTextBlock(toolBlock)).toBe(false);
  });

  it('should correctly identify tool call blocks', () => {
    expect(isToolCallBlock(toolBlock)).toBe(true);
    expect(isToolCallBlock(textBlock)).toBe(false);
  });

  it('should handle all content block types', () => {
    const blocks: ContentBlock[] = [
      { type: "text", text: "hello" },
      { type: "thinking", thinking: "hmm" },
      { type: "redacted_thinking", data: "hidden" },
      { type: "tool_call", id: "1", name: "test", input: {} },
      { type: "tool_result", tool_call_id: "1", output: "result" },
      { type: "image", source: {} },
      { type: "reasoning", content: [], summary: [] }
    ];

    expect(blocks.filter(isTextBlock)).toHaveLength(1);
    expect(blocks.filter(isThinkingBlock)).toHaveLength(1);
    expect(blocks.filter(isRedactedThinkingBlock)).toHaveLength(1);
    expect(blocks.filter(isToolCallBlock)).toHaveLength(1);
    expect(blocks.filter(isToolResultBlock)).toHaveLength(1);
    expect(blocks.filter(isImageBlock)).toHaveLength(1);
    expect(blocks.filter(isReasoningBlock)).toHaveLength(1);
  });

  it('should correctly identify retryable errors', () => {
    const retryable = new RateLimitError("Too many requests");
    const nonRetryable = new AuthenticationError("Invalid key");
    const baseNonRetryable = new LLMError("Base error", undefined, undefined, undefined, false);
    const baseRetryable = new LLMError("Base error", undefined, undefined, undefined, true);
    
    expect(isRetryableError(retryable)).toBe(true);
    expect(isRetryableError(nonRetryable)).toBe(false);
    expect(isRetryableError(baseNonRetryable)).toBe(false);
    expect(isRetryableError(baseRetryable)).toBe(true);
    expect(isRetryableError(new Error("regular error"))).toBe(false);
    expect(isRetryableError("not an error")).toBe(false);
  });
});
