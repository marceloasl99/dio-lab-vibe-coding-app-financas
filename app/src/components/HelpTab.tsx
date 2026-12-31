import type { Lang } from '../lib/prefs';
import { t } from '../lib/i18n';

const COMMANDS: { pt: string; en: string }[] = [
  { pt: 'gastei 45 no almoço', en: 'spent 45 on lunch' },
  { pt: 'paguei 120 de luz ontem', en: 'paid 120 electricity yesterday' },
  { pt: 'recebi 3000 de salário', en: 'received 3000 salary' },
  { pt: 'quero juntar 3000 em 6 meses', en: 'save 3000 in 6 months' },
  { pt: 'reserva de emergência de 5000, 200 por mês', en: 'emergency fund of 5000, 200 per month' },
  { pt: 'como foi minha semana?', en: 'how was my week?' },
  { pt: 'me dá dicas de economia', en: 'give me saving tips' },
  { pt: 'na verdade isso foi transporte', en: 'actually that was transport' },
  { pt: 'apaga o último gasto', en: 'delete the last expense' },
];

export default function HelpTab({ lang }: { lang: Lang }) {
  const isEn = lang === 'en';
  return (
    <div className="tab-scroll">
      <div className="tab-inner help-inner">
        <h1 className="help-title">❓ {t(lang, 'ajudaTitulo')}</h1>
        <p className="help-intro">{t(lang, 'ajudaIntro')}</p>

        <ol className="help-steps">
          <li>{t(lang, 'ajudaPasso1')}</li>
          <li>{t(lang, 'ajudaPasso2')}</li>
          <li>{t(lang, 'ajudaPasso3')}</li>
          <li>{t(lang, 'ajudaPasso4')}</li>
          <li>{t(lang, 'ajudaPasso5')}</li>
        </ol>

        <h2 className="help-sub">{t(lang, 'ajudaComandos')}</h2>
        <div className="cmd-grid">
          {COMMANDS.map((c) => (
            <code key={c.pt} className="cmd-chip">"{isEn ? c.en : c.pt}"</code>
          ))}
        </div>

        <p className="help-note">💡 {t(lang, 'ajudaObs')}</p>
      </div>
    </div>
  );
}
