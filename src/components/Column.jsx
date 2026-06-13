import TaskCard from "./TaskCard"
import '../styles/Column.css'
import { useDroppable } from "@dnd-kit/core"

const Column = ({ title, tasks, deleteTask, moveTask, updateTasks }) => {
    const { setNodeRef, isOver } = useDroppable({ id: title, })
    return (
        <div className={`column ${isOver ? 'active' : ''}`} ref={setNodeRef}>
            <h2>{title} ({tasks.length})</h2>
            {tasks.map(task => (
                <TaskCard
                    key={task.id}
                    task={task}
                    deleteTask={deleteTask}
                    moveTask={moveTask}
                    updateTasks={updateTasks}
                />
            ))}
        </div>
    )
}

export default Column
