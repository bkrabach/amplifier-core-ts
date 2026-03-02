// Literal types (use union types, not enums)
export type Role = "system" | "developer" | "user" | "assistant" | "function" | "tool";
export type Visibility = "internal" | "developer" | "user";
export type ModuleType = "orchestrator" | "provider" | "tool" | "context" | "hook";
export type SessionState = "running" | "completed" | "failed" | "cancelled";
export type HookAction = "continue" | "deny" | "modify" | "inject_context" | "ask_user";
export type CancellationState = "none" | "graceful" | "immediate";
export type ContentBlockType = "text" | "thinking" | "redacted_thinking" | "tool_call" | "tool_result" | "image" | "reasoning";

// Content block discriminated unions (discriminated on type field)
export interface TextBlock {
  type: "text";
  text: string;
  visibility?: Visibility;
}

export interface ThinkingBlock {
  type: "thinking";
  thinking: string;
  signature?: string;
  visibility?: Visibility;
}

export interface RedactedThinkingBlock {
  type: "redacted_thinking";
  data: string;
  visibility?: Visibility;
}

export interface ToolCallBlock {
  type: "tool_call";
  id: string;
  name: string;
  input: Record<string, unknown>;
  visibility?: Visibility;
}

export interface ToolResultBlock {
  type: "tool_result";
  tool_call_id: string;
  output: unknown;
  visibility?: Visibility;
}

export interface ImageBlock {
  type: "image";
  source: Record<string, unknown>;
  visibility?: Visibility;
}

export interface ReasoningBlock {
  type: "reasoning";
  content: unknown[];
  summary: unknown[];
  visibility?: Visibility;
}

export type ContentBlock = TextBlock | ThinkingBlock | RedactedThinkingBlock | ToolCallBlock | ToolResultBlock | ImageBlock | ReasoningBlock;

// Message and tool types
export interface Message {
  role: Role;
  content: string | ContentBlock[];
  name?: string;
  tool_call_id?: string;
  metadata?: Record<string, unknown>;
}

export interface ToolSpec {
  name: string;
  description?: string;
  parameters: Record<string, unknown>;
}

export interface ToolCall {
  id: string;
  name: string;
  arguments: Record<string, unknown>;
}

export interface ToolResult {
  success: boolean;
  output?: unknown;
  error?: { message: string; [key: string]: unknown };
}

// Usage and response formats
export interface Usage {
  input_tokens: number;
  output_tokens: number;
  total_tokens: number;
  reasoning_tokens?: number;
  cache_read_tokens?: number;
  cache_write_tokens?: number;
}

export interface ResponseFormatText {
  type: "text";
}

export interface ResponseFormatJson {
  type: "json";
}

export interface ResponseFormatJsonSchema {
  type: "json_schema";
  json_schema: Record<string, unknown>;
  strict?: boolean;
}

export type ResponseFormat = ResponseFormatText | ResponseFormatJson | ResponseFormatJsonSchema;

// Chat request/response
export interface ChatRequest {
  messages: Message[];
  tools?: ToolSpec[];
  response_format?: ResponseFormat;
  temperature?: number;
  top_p?: number;
  max_output_tokens?: number;
  stream?: boolean;
  model?: string;
  tool_choice?: string | Record<string, unknown>;
  stop?: string[];
  reasoning_effort?: string;
  timeout?: number;
  metadata?: Record<string, unknown>;
}

export interface ChatResponse {
  content: ContentBlock[];
  tool_calls?: ToolCall[];
  usage?: Usage;
  finish_reason?: string;
  metadata?: Record<string, unknown>;
}

// Hook types
export interface HookResult {
  action: HookAction;
  data?: unknown;
  reason?: string;
  context_injection?: string;
  context_injection_role?: Role;
  ephemeral?: boolean;
  approval_prompt?: string;
  approval_options?: string[];
  approval_timeout?: number;
  approval_default?: string;
  suppress_output?: boolean;
  user_message?: string;
  user_message_level?: string;
  user_message_source?: string;
  append_to_last_tool_result?: string;
}

export type HookHandlerFn = (event: string, data: Record<string, unknown>) => Promise<HookResult>;

// Module metadata types
export interface ModelInfo {
  id: string;
  display_name: string;
  context_window: number;
  max_output_tokens: number;
  capabilities: string[];
  defaults: Record<string, unknown>;
}

export interface ConfigField {
  id: string;
  display_name: string;
  field_type: "text" | "secret" | "choice" | "boolean";
  prompt: string;
  env_var?: string;
  choices?: string[];
  required?: boolean;
  default?: string;
}

export interface ProviderInfo {
  id: string;
  display_name: string;
  credential_env_vars: string[];
  capabilities: string[];
  defaults: Record<string, unknown>;
  config_fields: ConfigField[];
}

export interface ModuleInfo {
  id: string;
  name: string;
  version: string;
  type: ModuleType;
  mount_point: string;
  description: string;
  config_schema?: Record<string, unknown>;
}

export interface SessionStatus {
  session_id: string;
  started_at: string;
  ended_at?: string;
  status: SessionState;
  total_messages: number;
  tool_invocations: number;
  tool_successes: number;
  tool_failures: number;
  total_input_tokens: number;
  total_output_tokens: number;
  estimated_cost?: number;
  last_activity?: string;
  last_error?: Record<string, unknown>;
}

// Approval types
export interface ApprovalRequest {
  tool_name: string;
  action: string;
  details: Record<string, unknown>;
  risk_level: string;
  timeout?: number;
}

export interface ApprovalResponse {
  approved: boolean;
  reason?: string;
  remember?: boolean;
}
