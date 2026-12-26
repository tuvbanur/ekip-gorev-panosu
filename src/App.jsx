import { useEffect, useState } from 'react'
import Board from './components/Board.jsx'
import NewTaskForm from './components/NewTaskForm.jsx'
import { fetchBoard } from './services/taskService.js'
import { createTask } from './utils/newTask.js'
import { getStatusLabel } from './utils/taskRules.js'
import { moveTask, toggleSubtask } from './utils/taskUpdates.js'

export default function App() {
  const [loadState, setLoadState] = useState('loading') // loading | error | ready
  const [attempt, setAttempt] = useState(1)
  const [users, setUsers] = useState([])
  const [tasks, setTasks] = useState([])
  const [notice, setNotice] = useState(null)

  // attempt her değiştiğinde veri yeniden yüklenir.
  useEffect(() => {
    let ignore = false

    fetchBoard()
      .then((data) => {
        if (ignore) return
        setUsers(data.users)
        setTasks(data.tasks)
        setLoadState('ready')
      })
      .catch(() => {
        if (!ignore) setLoadState('error')
      })

    // Bu yükleme artık geçerli değilse geç gelen cevabı yok sayar.
    return () => {
      ignore = true
    }
  }, [attempt])

  // Bilgi mesajı 4 saniye sonra kaybolur.
  useEffect(() => {
    if (!notice) return
    const timer = setTimeout(() => setNotice(null), 4000)
    return () => clearTimeout(timer)
  }, [notice])

  function handleCreate(values) {
    const newTask = createTask(values, tasks)
    // Yeni görev, hemen görülebilsin diye listenin başına eklenir.
    setTasks([newTask, ...tasks])
    setNotice({ text: `“${newTask.title}” To Do sütununa eklendi.` })
  }

  function handleMove(task, newStatus) {
    setTasks(moveTask(tasks, task.id, newStatus))
    setNotice({ text: `“${task.title}” ${getStatusLabel(newStatus)} sütununa taşındı.` })
  }

  function handleToggleSubtask(taskId, subtaskId) {
    setTasks(toggleSubtask(tasks, taskId, subtaskId))
  }

  function handleRetry() {
    setLoadState('loading')
    setAttempt(attempt + 1)
  }

  return (
    <>
      <header className="page-header">
        <h1>Ekip Görev Panosu</h1>
        {loadState === 'ready' && (
          <NewTaskForm users={users} onCreate={handleCreate} />
        )}
      </header>

      <main>
        {loadState === 'loading' && (
          <p className="message" role="status">
            Görevler yükleniyor…
          </p>
        )}

        {loadState === 'error' && (
          <div className="message" role="alert">
            <p>Görevler yüklenemedi. Bağlantını kontrol edip tekrar dene.</p>
            <button type="button" onClick={handleRetry}>
              Tekrar dene
            </button>
          </div>
        )}

        {loadState === 'ready' && (
          <Board
            tasks={tasks}
            users={users}
            onMove={handleMove}
            onToggleSubtask={handleToggleSubtask}
          />
        )}
      </main>

      {/* Kutu hep sayfada durur; ekran okuyucu içine yazılan mesajı okur. */}
      <div className="notice" role="status">
        {notice && <p>{notice.text}</p>}
      </div>
    </>
  )
}
