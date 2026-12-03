import { Router } from './Router';
import Sidebar from './components/Sidebar';

export function App() {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <Router />
      </main>
    </div>
  );
}

export default App;