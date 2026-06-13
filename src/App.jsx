import { useState, useEffect } from 'react'
import { initialTasks } from './data/initialTasks'
import Board from './components/Board'
import './App.css'
import AddTaskForm from './components/AddTaskForm'

function App() {
  const [tasks, setTasks] = useState(() => {
    const stored = localStorage.getItem("tasks")
    return stored ? JSON.parse(stored) : initialTasks
  })

  const resetBoard = () => {
    setTasks(initialTasks);
  };

  const addTask = (title, priority, dueDate) => {
    const newTask = {
      id: Date.now(),
      title,
      status: "todo",
      priority,
      dueDate
    }
    setTasks((prev) => [
      ...prev,
      newTask,
    ])
  }

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter(
      (task) => task.id !== id
    ))
  }

  const moveTask = (id, direction) => {
    const columns = ["todo", "doing", "done"]
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== id) return task
        const currentIndex = columns.indexOf(task.status)
        const nextIndex = currentIndex + direction

        if (
          nextIndex < 0 ||
          nextIndex >= columns.length
        ) {
          return task
        }

        return {
          ...task,
          status: columns[nextIndex]
        }
      })
    )
  }

  const handleDragEnd = (event) => {
    const { active, over } = event
    if (!over) return
    setTasks(prev => prev.map(task => task.id === active.id ? { ...task, status: over.id, } : task))
  }

  const updateTasks = (id, newTitle) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id
          ? {...task, title: newTitle}
          : task
      )
    )
  }

  useEffect(() => {
    localStorage.setItem(
      "tasks",
      JSON.stringify(tasks)
    );
  }, [tasks]);

  return (
    <div className='app'>
      <AddTaskForm
        addTask={addTask}
      />
      <button className='reset' onClick={resetBoard}>
        Reset Board
      </button>
      <Board
        tasks={tasks}
        deleteTask={deleteTask}
        moveTask={moveTask}
        handleDragEnd={handleDragEnd}
        updateTasks={updateTasks}
      />
    </div>
  )
}

export default App
