import { useFinAI } from './lib/store';
import Chat from './components/Chat';
import Sidebar from './components/Sidebar';
import './App.css';

export default function App() {
  const finai = useFinAI();

  return (
    <div className="app">
      <Sidebar finai={finai} />
      <main className="main">
        <Chat finai={finai} />
      </main>
    </div>
  );
}
