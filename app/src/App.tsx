import { useFinAI } from './lib/store';
import { usePrefs } from './lib/prefs';
import Chat from './components/Chat';
import Sidebar from './components/Sidebar';
import './App.css';

export default function App() {
  const finai = useFinAI();
  const prefsApi = usePrefs();

  return (
    <div className="app">
      <Sidebar finai={finai} prefsApi={prefsApi} />
      <main className="main">
        <Chat finai={finai} prefsApi={prefsApi} />
      </main>
    </div>
  );
}
