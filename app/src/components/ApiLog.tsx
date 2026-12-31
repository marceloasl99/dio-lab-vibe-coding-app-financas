import { useSyncExternalStore } from 'react';
import { subscribeApiLog, getApiLog, clearApiLog } from '../lib/apilog';
import { t } from '../lib/i18n';
import type { Lang } from '../lib/prefs';

const STATUS_ICON: Record<string, string> = { ok: '✅', fail: '❌', timeout: '⏱️', parse_error: '⚠️' };

export default function ApiLog({ lang }: { lang: Lang }) {
  const entries = useSyncExternalStore(subscribeApiLog, getApiLog);

  return (
    <div className="api-log">
      <div className="api-log-head">
        <span>🛰️ {t(lang, 'apiLog')}</span>
        <button className="api-log-clear" onClick={clearApiLog}>{t(lang, 'apiLimpar')}</button>
      </div>
      <div className="api-log-body">
        {entries.length === 0 ? (
          <span className="api-log-empty">{t(lang, 'apiLogVazio')}</span>
        ) : (
          entries.map((e) => (
            <div key={e.id} className="api-log-row">
              <span className="api-log-time">{e.time}</span>
              <span className={`api-log-status s-${e.status}`}>{STATUS_ICON[e.status] ?? '•'}</span>
              <span className="api-log-provider">{e.provider}</span>
              {e.kind && <span className="api-log-kind">→ {e.kind}</span>}
              <span className="api-log-latency">{e.latencyMs}ms</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
