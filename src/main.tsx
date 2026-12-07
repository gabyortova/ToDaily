import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { SettingsProvider } from './providers/SettingsProvider.tsx';
import { TasksProvider } from './providers/TasksProvider.tsx';
import { ListsProvider } from './providers/ListsProvider.tsx';
import App from './App.tsx';
import './styles/main.scss';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <SettingsProvider>
        <ListsProvider>
          <TasksProvider>
            <App />
          </TasksProvider>
        </ListsProvider>
      </SettingsProvider>
    </BrowserRouter>
  </StrictMode>
)
