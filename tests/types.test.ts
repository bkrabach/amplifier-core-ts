import { describe, it, expect } from 'vitest';
import { Message, ToolResult, HookResult, ChatRequest, ChatResponse, TextBlock, ToolCallBlock } from '../src/types.js';
import { isTextBlock, isToolCallBlock } from '../src/guards.js';

describe('Types', () => {
  it('should accept Message with string content', () => {
    const message: Message = {
      role: "user",
      content: "Hello world"
    };
    expect(message.role).toBe("user");
    expect(message.content).toBe("Hello world");
  });

  it('should accept Message with ContentBlock[] content', () => {
    const textBlock: TextBlock = { type: "text", text: "Hello" };
    const message: Message = {
      role: "assistant", 
      content: [textBlock]
    };
    expect(message.content).toHaveLength(1);
    expect((message.content as TextBlock[])[0].type).toBe("text");
  });

  it('should have correct ToolResult defaults', () => {
    const result: ToolResult = { success: true };
    expect(result.success).toBe(true);
    expect(result.output).toBeUndefined();
    expect(result.error).toBeUndefined();
  });

  it('should have correct ChatRequest minimal shape', () => {
    const request: ChatRequest = {
      messages: [{ role: "user", content: "test" }]
    };
    expect(request.messages).toHaveLength(1);
  });

  it('should have correct ChatResponse minimal shape', () => {
    const response: ChatResponse = {
      content: [{ type: "text", text: "response" }]
    };
    expect(response.content).toHaveLength(1);
  });

  it('should work with type guards', () => {
    const textBlock: TextBlock = { type: "text", text: "Hello" };
    const toolBlock: ToolCallBlock = { type: "tool_call", id: "1", name: "test", input: {} };
    const blocks = [textBlock, toolBlock];
    
    const textBlocks = blocks.filter(isTextBlock);
    expect(textBlocks).toHaveLength(1);
    expect(textBlocks[0].text).toBe("Hello");
    
    const toolBlocks = blocks.filter(isToolCallBlock);
    expect(toolBlocks).toHaveLength(1);
    expect(toolBlocks[0].name).toBe("test");
  });
});
