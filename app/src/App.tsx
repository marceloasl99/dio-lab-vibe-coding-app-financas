import { useState } from 'react';
import { useFinAI } from './lib/store';
import { usePrefs } from './lib/prefs';
import type { UserProfile } from './lib/users';
import Chat from './components/Chat';
import Sidebar from './components/Sidebar';
import UserSelect from './components/UserSelect';
import './App.css';

function Workspace({ user, onExit }: { user: UserProfile; onExit: () => void }) {
  const finai = useFinAI(user.id);
  const prefsApi = usePrefs();
  const displayName = prefsApi.prefs.userName.trim() || user.name;

  return (
    <div className="app">
      <Sidebar finai={finai} prefsApi={prefsApi} user={user} displayName={displayName} onExit={onExit} />
      <main className="main">
        <Chat finai={finai} prefsApi={prefsApi} userName={displayName} />
      </main>
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState<UserProfile | null>(null);

  if (!user) {
    return <UserSelect onSelect={setUser} />;
  }

  return <Workspace user={user} onExit={() => setUser(null)} />;
}
