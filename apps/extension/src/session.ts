import type { InteractionEventV1, SessionStatus } from "@neoflo/shared";

export type ExtensionState = { consented:boolean; status:Extract<SessionStatus,"ready"|"recording"|"paused">; sessionId?:string; allowedOrigins:string[]; nextSequence:number; queued:InteractionEventV1[]; apiBase:string };
export const DEFAULT_STATE: ExtensionState = { consented:false, status:"ready", allowedOrigins:[], nextSequence:0, queued:[], apiBase:"http://localhost:3000" };
export async function loadState(){ const saved=await chrome.storage.local.get("traceState"); return { ...DEFAULT_STATE, ...(saved.traceState as Partial<ExtensionState>|undefined) }; }
export async function saveState(state:ExtensionState){ await chrome.storage.local.set({traceState:state}); }
export function canCapture(state:ExtensionState, origin:string){ return state.consented && state.status==="recording" && state.allowedOrigins.includes(origin); }
export function isBlockedOrigin(origin:string){ return /^(chrome|edge|about):/.test(origin)||/(bank|payment|password|auth|login)/i.test(origin); }
