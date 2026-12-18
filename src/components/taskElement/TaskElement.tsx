import type { ToDoElement } from "../../types/todoTypes";
import { useTasks } from "../../hooks/useTasks";
import "./TaskElement.scss";

interface TaskElementProps {
    task: ToDoElement;
}

const TaskElement = ({ task }: TaskElementProps) => {
    const { id, name, checked, backgroundColor, textColor } = task;
    const { updateTask } = useTasks();

    const date = "date" in task ? task.date : undefined;
    const startTime = "startTime" in task ? task.startTime : undefined;
    const endTime = "endTime" in task ? task.endTime : undefined;

    const handleToggle = (e: React.ChangeEvent<HTMLInputElement>) => {
        updateTask(id, { checked: e.target.checked });
    };

    return (
        <div className="task-element" style={{ backgroundColor, color: textColor }}>
            <div className={`task-element-checkbox-name ${checked ? "is-completed" : ""}`}>
                <input type="checkbox" checked={checked} onChange={handleToggle} />
                <p>{name}</p>
            </div>

            <div className="task-element-date-time">
                {date && <p>{date}</p>}
                {startTime && (
                    <p>
                        {startTime}h{endTime && ` - ${endTime}h`}
                    </p>
                )}
            </div>
        </div>
    );
};

export default TaskElement;
