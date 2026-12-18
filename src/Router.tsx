import { Navigate, Route, Routes } from 'react-router-dom';
import { getTodayDate } from './utils/dateHelpers';
import TasksPage from './pages/tasksPage/TasksPage';
import MyDayPage from './pages/MyDayPage';
import CalendarPage from './pages/CalendarPage';
import ListPage from './pages/ListPage';
import TrashPage from './pages/TrashPage';

export function Router() {
  const todayUrlDate = getTodayDate(true);
  const monthYear = getTodayDate(false, true);

  return (
    <Routes>
      <Route path="/" element={<Navigate to="/tasks" replace />} />
      <Route path="/tasks" element={<TasksPage />} />
      <Route path="/my-day" element={<Navigate to={`/my-day/${todayUrlDate}`} replace />} />
      <Route path="/my-day/:date" element={<MyDayPage />} />
      <Route path="/calendar" element={<Navigate to={`/calendar/${monthYear}`} replace />} />
      <Route path="/calendar/:monthYear" element={<CalendarPage />} />
      <Route path="/list" element={<Navigate to={'/'} replace />} />
      <Route path="/list/:listId" element={<ListPage />} />
      <Route path="/trash" element={<TrashPage />} />
    </Routes>
  );
}