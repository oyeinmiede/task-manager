import { useState } from "react"

function AddTaskForm({ addTask }) {
    const [title, setTitle] = useState("")

    const [priority, setPriority] = useState("medium")
    const [dueDate, setDueDate] = useState("")

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!title.trim()) return

        addTask(title, priority, dueDate)
        setTitle("")
    }
    return (
        <form className="task-form" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Enter task..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <select
                value={priority}
                onChange={(e) =>
                    setPriority(e.target.value)
                }
            >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
            </select>

            <input
                type="date"
                value={dueDate}
                onChange={(e) =>
                    setDueDate(e.target.value)
                }
            />

            <button type="submit">Add task</button>
        </form>
    )
}

export default AddTaskForm
