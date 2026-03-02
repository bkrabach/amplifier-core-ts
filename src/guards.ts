import { 
  ContentBlock, TextBlock, ThinkingBlock, RedactedThinkingBlock, 
  ToolCallBlock, ToolResultBlock, ImageBlock, ReasoningBlock 
} from './types.js';
import { LLMError } from './errors.js';

// Content block type guards
export function isTextBlock(block: ContentBlock): block is TextBlock {
  return block.type === "text";
}

export function isThinkingBlock(block: ContentBlock): block is ThinkingBlock {
  return block.type === "thinking";
}

export function isRedactedThinkingBlock(block: ContentBlock): block is RedactedThinkingBlock {
  return block.type === "redacted_thinking";
}

export function isToolCallBlock(block: ContentBlock): block is ToolCallBlock {
  return block.type === "tool_call";
}

export function isToolResultBlock(block: ContentBlock): block is ToolResultBlock {
  return block.type === "tool_result";
}

export function isImageBlock(block: ContentBlock): block is ImageBlock {
  return block.type === "image";
}

export function isReasoningBlock(block: ContentBlock): block is ReasoningBlock {
  return block.type === "reasoning";
}

// Error type guard
export function isRetryableError(error: unknown): boolean {
  return error instanceof LLMError && error.retryable;
}
