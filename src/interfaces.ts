import { 
  Message, ToolSpec, ToolCall, ToolResult, ChatRequest, ChatResponse,
  ProviderInfo, ModelInfo, HookHandlerFn, HookResult,
  ApprovalRequest, ApprovalResponse
} from './types.js';

// Provider interface - LLM backend abstraction
export interface Provider {
  readonly name: string;
  getInfo(): ProviderInfo;
  listModels(): Promise<ModelInfo[]>;
  complete(request: ChatRequest): Promise<ChatResponse>;
  parseToolCalls(response: ChatResponse): ToolCall[];
}

// Tool interface - capability execution  
export interface Tool {
  readonly name: string;
  readonly description: string;
  getSpec(): ToolSpec;
  execute(input: Record<string, unknown>): Promise<ToolResult>;
}

// Context manager interface - message/history management
export interface ContextManager {
  addMessage(message: Message): Promise<void>;
  getMessagesForRequest(options?: { 
    tokenBudget?: number; 
    provider?: Provider 
  }): Promise<Message[]>;
  getMessages(): Promise<Message[]>;
  setMessages(messages: Message[]): Promise<void>;
  clear(): Promise<void>;
}

// Orchestrator interface - execution loop controller
export interface Orchestrator {
  execute(
    prompt: string,
    context: ContextManager,
    providers: Record<string, Provider>,
    tools: Record<string, Tool>,
    hooks: HookRegistry,
    options?: Record<string, unknown>
  ): Promise<string>;
}

// Hook registry interface - event lifecycle management
export interface HookRegistry {
  register(event: string, handler: HookHandlerFn, priority?: number, name?: string): () => void;
  on(event: string, handler: HookHandlerFn, priority?: number, name?: string): () => void;
  unregister(name: string): void;
  emit(event: string, data: Record<string, unknown>): Promise<HookResult>;
  emitAndCollect(event: string, data: Record<string, unknown>, timeout?: number): Promise<unknown[]>;
  listHandlers(event?: string): Record<string, string[]>;
}

// Approval provider interface - human approval workflows
export interface ApprovalProvider {
  requestApproval(request: ApprovalRequest): Promise<ApprovalResponse>;
}
