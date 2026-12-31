import type { PrefsApi } from '../lib/prefs';

export default function Settings({ prefsApi }: { prefsApi: PrefsApi }) {
  const { prefs, update, reset, presetAccents } = prefsApi;

  return (
    <section className="panel settings">
      <h2>Personalizar 🎨</h2>
      <label className="field">
        <span>Seu nome</span>
        <input
          type="text"
          placeholder="Como posso te chamar?"
          value={prefs.userName}
          onChange={(e) => update({ userName: e.target.value })}
          maxLength={30}
        />
      </label>
      <label className="field">
        <span>Nome do app</span>
        <input
          type="text"
          placeholder="FinAI"
          value={prefs.appName}
          onChange={(e) => update({ appName: e.target.value || 'FinAI' })}
          maxLength={20}
        />
      </label>
      <div className="field">
        <span>Cor de destaque</span>
        <div className="swatches">
          {presetAccents.map((c) => (
            <button
              key={c}
              className={`swatch ${prefs.accent === c ? 'active' : ''}`}
              style={{ background: c }}
              onClick={() => update({ accent: c })}
              aria-label={`Cor ${c}`}
            />
          ))}
          <label className="swatch custom" title="Cor personalizada">
            <input
              type="color"
              value={prefs.accent}
              onChange={(e) => update({ accent: e.target.value })}
            />
          </label>
        </div>
      </div>
      <button className="reset-btn" onClick={reset}>Restaurar padrão</button>
    </section>
  );
}
