import { t } from '../lib/i18n';
import type { Lang } from '../lib/prefs';

const VERSION = 'v4.0.0';

export default function Footer({ lang }: { lang: Lang }) {
  return (
    <footer className="app-footer">
      <span>💰 FinAI <span className="footer-version">{VERSION}</span></span>
      <span className="footer-sep">·</span>
      <span>{t(lang, 'footerDisclaimer')}</span>
    </footer>
  );
}
