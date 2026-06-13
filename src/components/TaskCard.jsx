import '../styles/TaskCard.css'
import { useDraggable } from '@dnd-kit/core'
import { useState } from 'react'

const TaskCard = ({ task, deleteTask, moveTask, updateTasks }) => {
    const isTodo = task.status === 'todo'
    const isDone = task.status === 'done'

    const [isEditing, setIsEditing] = useState(false)
    const [editedTitle, setEditedTitle] = useState(task.title)

    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
    } = useDraggable({ id: task.id })

    const style = transform
        ? {
            transform: `translate3d(
                ${transform.x}px,
                ${transform.y}px,
                0
            )`,
        }
        : undefined

    if (isEditing) {
        return (
            <div className="task-card">
                <input className='edit-task-input' value={editedTitle} onChange={(e) => setEditedTitle(e.target.value)} />
                <button
                    className='save-edit-title'
                    onClick={() => {
                        updateTasks(task.id, editedTitle)
                        setIsEditing(false)
                    }}
                >
                    Save
                </button>
            </div>
        )
    }

    return (
        <div className='task-card' onDoubleClick={() => setIsEditing(true)} ref={setNodeRef} style={style} {...listeners} {...attributes}>
            <p>
                {task.title}
                <span className={`priority ${task.priority}`}>
                    {task.priority}
                </span>
            </p>
            <p className="due-date">
                Due: {task.dueDate}
            </p>
            <div className="actions">
                {!isTodo && (
                    <button
                        onClick={() => moveTask(task.id, -1)}
                    >
                        ←
                    </button>
                )}
                {!isDone && (
                    <button
                        onClick={() => moveTask(task.id, 1)}
                    >
                        →
                    </button>
                )}

                <button className='delete' onClick={() => deleteTask(task.id)}>
                    Delete
                </button>
            </div>

        </div>
    )
}

export default TaskCard
