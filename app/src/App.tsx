import { useState } from 'react';
import { useFinAI } from './lib/store';
import { usePrefs } from './lib/prefs';
import type { UserProfile } from './lib/users';
import Chat from './components/Chat';
import Sidebar from './components/Sidebar';
import UserSelect from './components/UserSelect';
import TopBar from './components/TopBar';
import ChartsPanel from './components/ChartsPanel';
import type { PrefsApi } from './lib/prefs';
import type { FinAI } from './lib/store';
import './App.css';

function Workspace({ user, onExit, prefsApi }: { user: UserProfile; onExit: () => void; prefsApi: PrefsApi }) {
  const finai: FinAI = useFinAI(user.id);

  return (
    <div className="app-shell">
      <TopBar prefsApi={prefsApi} />
      <div className="app-body">
        <Sidebar finai={finai} prefsApi={prefsApi} user={user} onExit={onExit} />
        <main className="main">
          <Chat finai={finai} prefsApi={prefsApi} userName={user.name} />
          <ChartsPanel transactions={finai.state.transactions} lang={prefsApi.prefs.lang} />
        </main>
      </div>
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
