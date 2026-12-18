import { useTasks } from "../../hooks/useTasks";
import TaskElement from "../../components/taskElement/TaskElement";
import AddTaskForm from "../../components/аddTaskForm/AddTaskForm";
import "./TasksPage.scss";

const TasksPage = () => {
    const { tasks } = useTasks();

    return (
        <div>
            <h1>Tasks</h1>

            <AddTaskForm />

            <section className="tasks-list">
                {tasks.map((task) => (
                    <TaskElement key={task.id} task={task} />
                ))}
            </section>
        </div>
    );
};

export default TasksPage;