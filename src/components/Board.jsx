import Column from "./Column"
import '../styles/Board.css'
import { DndContext } from '@dnd-kit/core'

const Board = ({ tasks, deleteTask, moveTask, handleDragEnd, updateTasks }) => {
    const columns = [
        "todo",
        "doing",
        "done",
    ]

    return (
        <DndContext onDragEnd={handleDragEnd}>
            <div className="board">
                {columns.map((column) => (
                    <Column
                        key={column}
                        title={column}
                        tasks={
                            tasks.filter(
                                task => task.status === column
                            )
                        }
                        deleteTask={deleteTask}
                        moveTask={moveTask}
                        updateTasks={updateTasks}
                    />
                ))}
            </div>
        </DndContext>
    )
}

export default Board
