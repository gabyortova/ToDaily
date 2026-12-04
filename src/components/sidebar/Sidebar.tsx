import { useState, type KeyboardEvent, type MouseEvent, type SyntheticEvent } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import WbSunnyOutlinedIcon from "@mui/icons-material/WbSunnyOutlined";
import AssignmentTurnedInOutlinedIcon from "@mui/icons-material/AssignmentTurnedInOutlined";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";
import FormatListBulletedOutlinedIcon from "@mui/icons-material/FormatListBulletedOutlined";
import { useLists } from "../../hooks/useLists";
import Logo from "./logo/Logo";
import "./Sidebar.scss";

const Sidebar = () => {
    const { activeLists, addList, softDeleteList } = useLists();
    const navigate = useNavigate();

    const [isCreating, setIsCreating] = useState(false);
    const [newListName, setNewListName] = useState("");

    const resetCreation = () => {
        setIsCreating(false);
        setNewListName("");
    };

    const handleCreateList = (e?: SyntheticEvent<HTMLFormElement>) => {
        e?.preventDefault();
        const trimmed = newListName.trim();
        if (!trimmed) {
            resetCreation();
            return;
        }

        const created = addList(trimmed);
        resetCreation();
        navigate(`/lists/${created.id}`);
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Escape") {
            resetCreation();
        }
    };

    const handleBlur = () => {
        if (!newListName.trim()) {
            resetCreation();
        }
    };

    const handleDeleteList = (e: MouseEvent<HTMLButtonElement>, listId: string) => {
        e.preventDefault();
        e.stopPropagation();
        softDeleteList(listId);
    };

    return (
        <aside className="sidebar" aria-label="Sidebar navigation">
            <div className="sidebar-top">
                <Logo />

                <nav className="sidebar-nav">
                    <NavLink to="/my-day">
                        <WbSunnyOutlinedIcon className="sidebar-icon" fontSize="small" />
                        <span>My day</span>
                    </NavLink>
                    <NavLink to="/tasks">
                        <AssignmentTurnedInOutlinedIcon className="sidebar-icon" fontSize="small" />
                        <span>Tasks</span>
                    </NavLink>
                    <NavLink to="/calendar">
                        <CalendarTodayOutlinedIcon className="sidebar-icon" fontSize="small" />
                        <span>Calendar</span>
                    </NavLink>
                </nav>

                <section className="sidebar-lists" aria-labelledby="sidebar-lists-title">
                    <div className="sidebar-lists-header">
                        <span id="sidebar-lists-title" className="sidebar-lists-title">
                            Lists
                        </span>
                        <button
                            type="button"
                            className="sidebar-add-btn"
                            onClick={() => setIsCreating((prev) => !prev)}
                            aria-label="Create new list"
                        >
                            +
                        </button>
                    </div>

                    {isCreating && (
                        <form className="sidebar-create-form" onSubmit={handleCreateList}>
                            <input
                                type="text"
                                className="sidebar-create-input"
                                value={newListName}
                                onChange={(e) => setNewListName(e.target.value)}
                                onKeyDown={handleKeyDown}
                                onBlur={handleBlur}
                                placeholder="New list name..."
                                autoFocus
                            />
                        </form>
                    )}

                    <ul className="sidebar-lists-items">
                        {activeLists.map((list) => (
                            <li key={list.id} className="sidebar-list-row">
                                <NavLink to={`/lists/${list.id}`}>
                                    {list.color ? (
                                        <span
                                            className="sidebar-list-dot"
                                            style={{ backgroundColor: list.color }}
                                            aria-hidden="true"
                                        />
                                    ) : (
                                        <FormatListBulletedOutlinedIcon
                                            className="sidebar-icon"
                                            fontSize="small"
                                        />
                                    )}
                                    <span className="sidebar-list-name">{list.name}</span>
                                </NavLink>

                                <button
                                    type="button"
                                    className="sidebar-list-delete"
                                    onClick={(e) => handleDeleteList(e, list.id)}
                                    aria-label={`Delete ${list.name}`}
                                >
                                    <DeleteOutlineOutlinedIcon fontSize="small" />
                                </button>
                            </li>
                        ))}
                    </ul>
                </section>
            </div>

            <div className="sidebar-footer">
                <NavLink to="/trash">
                    <DeleteOutlineOutlinedIcon className="sidebar-icon" fontSize="small" />
                    <span>Trash</span>
                </NavLink>
            </div>
        </aside>
    );
};

export default Sidebar;