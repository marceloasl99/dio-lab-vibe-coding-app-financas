import { t } from '../lib/i18n';
import type { Lang } from '../lib/prefs';

export default function Footer({ lang }: { lang: Lang }) {
  return (
    <footer className="app-footer">
      <span>💰 FinAI</span>
      <span className="footer-sep">·</span>
      <span>{t(lang, 'footerDisclaimer')}</span>
    </footer>
  );
}
