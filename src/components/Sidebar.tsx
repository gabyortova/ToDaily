import { NavLink } from 'react-router-dom';

const Sidebar = () => {
    return (
        <nav>
            <NavLink to="/tasks">Tasks</NavLink>
            <NavLink to="/my-day">My day</NavLink>
            <NavLink to="/calendar">Calendar</NavLink>
            <NavLink to="/trash">Trash</NavLink>
        </nav>
    );
};

export default Sidebar;