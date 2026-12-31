import { useMemo, useState } from 'react';
import { useFinAI } from './lib/store';
import { usePrefs } from './lib/prefs';
import type { UserProfile } from './lib/users';
import { rangeForPeriod, type PeriodId } from './lib/period';
import Chat from './components/Chat';
import UserSelect from './components/UserSelect';
import TopBar, { type TabId } from './components/TopBar';
import AnalysisTab from './components/AnalysisTab';
import ProfileTab from './components/ProfileTab';
import HelpTab from './components/HelpTab';
import MonthPanel from './components/MonthPanel';
import ApiLog from './components/ApiLog';
import Footer from './components/Footer';
import type { PrefsApi } from './lib/prefs';
import type { FinAI } from './lib/store';
import './App.css';

function Workspace({ user, onExit, prefsApi }: { user: UserProfile; onExit: () => void; prefsApi: PrefsApi }) {
  const finai: FinAI = useFinAI(user.id);
  const [tab, setTab] = useState<TabId>('assistant');
  const [period, setPeriod] = useState<PeriodId>('month');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const lang = prefsApi.prefs.lang;

  const range = useMemo(
    () => rangeForPeriod(period, from, to) ?? rangeForPeriod('month', '', ''),
    [period, from, to],
  )!;

  const periodApi = { period, setPeriod, from, setFrom, to, setTo };

  return (
    <div className="app-shell">
      <TopBar
        prefsApi={prefsApi}
        tab={tab}
        onTab={setTab}
        periodApi={periodApi}
        userChip={
          <button className="user-chip" onClick={onExit} title="Trocar de perfil">
            <span>{user.avatar}</span>
            <span className="user-chip-name">{user.name}</span>
          </button>
        }
      />
      <main className="tab-content">
        {tab === 'assistant' && (
          <div className="assistant-layout">
            <div className="chat-center">
              <Chat finai={finai} prefsApi={prefsApi} userName={user.name} />
            </div>
            <MonthPanel finai={finai} lang={lang} range={range} />
          </div>
        )}
        {tab === 'analysis' && <AnalysisTab finai={finai} lang={lang} range={range} />}
        {tab === 'help' && <HelpTab lang={lang} />}
        {tab === 'profile' && <ProfileTab finai={finai} user={user} prefsApi={prefsApi} onExit={onExit} />}
      </main>
      <ApiLog lang={lang} />
      <Footer lang={lang} />
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const prefsApi = usePrefs();

  if (!user) {
    return (
      <div className="app-shell">
        <TopBar prefsApi={prefsApi} />
        <UserSelect onSelect={setUser} lang={prefsApi.prefs.lang} />
      </div>
    );
  }

  return <Workspace user={user} onExit={() => setUser(null)} prefsApi={prefsApi} />;
}
