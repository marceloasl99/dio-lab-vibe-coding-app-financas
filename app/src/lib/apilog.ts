/**
 * Log em tempo real das chamadas às APIs de LLM — estilo console de dev.
 * Guarda as últimas N chamadas para monitoramento do "tráfego" por provider.
 */

export interface ApiLogEntry {
  id: number;
  time: string;
  provider: string;
  status: 'ok' | 'fail' | 'timeout' | 'parse_error';
  latencyMs: number;
  kind?: string;
}

const MAX_ENTRIES = 50;
let entries: ApiLogEntry[] = [];
let seq = 0;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((fn) => fn());
}

export function logApiCall(e: Omit<ApiLogEntry, 'id' | 'time'>) {
  seq += 1;
  entries = [{ ...e, id: seq, time: new Date().toLocaleTimeString() }, ...entries].slice(0, MAX_ENTRIES);
  emit();
}

export function clearApiLog() {
  entries = [];
  emit();
}

export function subscribeApiLog(fn: () => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function getApiLog(): ApiLogEntry[] {
  return entries;
}
