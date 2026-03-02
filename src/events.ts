// Export frozen Events object with 35+ constants organized by domain
export const Events = Object.freeze({
  // Session domain (4 events)
  SESSION_START: "session:start",
  SESSION_END: "session:end", 
  SESSION_FORK: "session:fork",
  SESSION_RESUME: "session:resume",
  
  // Prompt domain (2 events)
  PROMPT_SUBMIT: "prompt:submit",
  PROMPT_COMPLETE: "prompt:complete",
  
  // Provider domain (5 events)
  PROVIDER_REQUEST: "provider:request",
  PROVIDER_RESPONSE: "provider:response",
  PROVIDER_ERROR: "provider:error",
  PROVIDER_RETRY: "provider:retry", 
  PROVIDER_THROTTLE: "provider:throttle",
  
  // Tool domain (3 events)
  TOOL_PRE: "tool:pre",
  TOOL_POST: "tool:post",
  TOOL_ERROR: "tool:error",
  
  // Context domain (2 events)
  CONTEXT_PRE_COMPACT: "context:pre_compact",
  CONTEXT_POST_COMPACT: "context:post_compact",
  
  // Orchestrator domain (1 event)
  ORCHESTRATOR_COMPLETE: "orchestrator:complete",
  
  // Cancel domain (2 events)
  CANCEL_REQUESTED: "cancel:requested",
  CANCEL_COMPLETED: "cancel:completed",
  
  // User domain (1 event)
  USER_NOTIFICATION: "user:notification",
  
  // Approval domain (3 events)
  APPROVAL_REQUIRED: "approval:required",
  APPROVAL_GRANTED: "approval:granted",
  APPROVAL_DENIED: "approval:denied",
  
  // LLM domain (2 events)
  LLM_REQUEST: "llm:request",
  LLM_RESPONSE: "llm:response",
  
  // Content block domain (3 events)
  CONTENT_BLOCK_START: "content_block:start",
  CONTENT_BLOCK_DELTA: "content_block:delta", 
  CONTENT_BLOCK_END: "content_block:end",
  
  // Thinking domain (2 events)
  THINKING_DELTA: "thinking:delta",
  THINKING_FINAL: "thinking:final",
  
  // Execution domain (2 events)
  EXECUTION_START: "execution:start",
  EXECUTION_END: "execution:end",
  
  // Artifact domain (2 events)
  ARTIFACT_WRITE: "artifact:write",
  ARTIFACT_READ: "artifact:read",
  
  // Policy domain (1 event)
  POLICY_VIOLATION: "policy:violation",
} as const);

// Export ALL_EVENTS array and EventName union
export const ALL_EVENTS = Object.values(Events) as readonly string[];
export type EventName = typeof Events[keyof typeof Events];
