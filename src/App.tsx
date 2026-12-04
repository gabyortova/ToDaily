import { Router } from './Router';
import Sidebar from './components/sidebar/Sidebar';
import TopBar from './components/topBar/TopBar';

export function App() {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="main-content">
        <TopBar/>
        <Router />
      </main>
    </div>
  );
}

export default App;