import { describe, it, expect } from 'vitest';
import { 
  Provider, Tool, ContextManager, Orchestrator, 
  HookRegistry, ApprovalProvider 
} from '../src/interfaces.js';
import { 
  ProviderInfo, ModelInfo, ToolSpec, ToolResult, 
  Message, ChatRequest, ChatResponse, HookResult,
  ApprovalRequest, ApprovalResponse
} from '../src/types.js';

describe('Interfaces', () => {
  it('should allow mock Provider implementation', () => {
    const mockProvider: Provider = {
      name: "test-provider",
      getInfo: (): ProviderInfo => ({
        id: "test",
        display_name: "Test Provider",
        credential_env_vars: [],
        capabilities: [],
        defaults: {},
        config_fields: []
      }),
      listModels: async (): Promise<ModelInfo[]> => [{
        id: "test-model",
        display_name: "Test Model",
        context_window: 4096,
        max_output_tokens: 1024,
        capabilities: [],
        defaults: {}
      }],
      complete: async (request: ChatRequest): Promise<ChatResponse> => ({
        content: [{ type: "text", text: "response" }]
      }),
      parseToolCalls: (response: ChatResponse) => []
    };

    expect(mockProvider.name).toBe("test-provider");
    expect(typeof mockProvider.getInfo).toBe("function");
  });

  it('should allow mock Tool implementation', () => {
    const mockTool: Tool = {
      name: "test-tool",
      description: "A test tool",
      getSpec: (): ToolSpec => ({
        name: "test-tool",
        description: "A test tool",
        parameters: {}
      }),
      execute: async (input: Record<string, unknown>): Promise<ToolResult> => ({
        success: true,
        output: "result"
      })
    };

    expect(mockTool.name).toBe("test-tool");
    expect(mockTool.description).toBe("A test tool");
  });

  it('should allow mock ContextManager implementation', () => {
    const messages: Message[] = [];
    
    const mockContext: ContextManager = {
      addMessage: async (message: Message) => {
        messages.push(message);
      },
      getMessagesForRequest: async (options?) => messages,
      getMessages: async () => messages,
      setMessages: async (newMessages: Message[]) => {
        messages.length = 0;
        messages.push(...newMessages);
      },
      clear: async () => {
        messages.length = 0;
      }
    };

    expect(typeof mockContext.addMessage).toBe("function");
    expect(typeof mockContext.getMessages).toBe("function");
  });

  it('should allow mock Orchestrator implementation', () => {
    const mockOrchestrator: Orchestrator = {
      execute: async (prompt, context, providers, tools, hooks, options?) => {
        return `Executed: ${prompt}`;
      }
    };

    expect(typeof mockOrchestrator.execute).toBe("function");
  });

  it('should allow mock HookRegistry implementation', () => {
    const mockRegistry: HookRegistry = {
      register: (event, handler, priority?, name?) => () => {},
      on: (event, handler, priority?, name?) => () => {},
      unregister: (name) => {},
      emit: async (event, data): Promise<HookResult> => ({ action: "continue" }),
      emitAndCollect: async (event, data, timeout?) => [],
      listHandlers: (event?) => ({})
    };

    expect(typeof mockRegistry.register).toBe("function");
    expect(typeof mockRegistry.emit).toBe("function");
  });

  it('should allow mock ApprovalProvider implementation', () => {
    const mockApproval: ApprovalProvider = {
      requestApproval: async (request: ApprovalRequest): Promise<ApprovalResponse> => ({
        approved: true,
        reason: "Auto-approved for testing"
      })
    };

    expect(typeof mockApproval.requestApproval).toBe("function");
  });
});
