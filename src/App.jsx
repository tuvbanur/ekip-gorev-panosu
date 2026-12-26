import { useEffect, useState } from 'react'
import Board from './components/Board.jsx'
import FilterBar from './components/FilterBar.jsx'
import NewTaskForm from './components/NewTaskForm.jsx'
import { fetchBoard } from './services/taskService.js'
import { EMPTY_FILTERS, filterTasks } from './utils/filterTasks.js'
import { createTask } from './utils/newTask.js'
import { getStatusLabel } from './utils/taskRules.js'
import { moveTask, toggleSubtask } from './utils/taskUpdates.js'

export default function App() {
  const [loadState, setLoadState] = useState('loading') // loading | error | ready
  const [attempt, setAttempt] = useState(1)
  const [users, setUsers] = useState([])
  const [tasks, setTasks] = useState([])
  const [filters, setFilters] = useState(EMPTY_FILTERS)
  const [notice, setNotice] = useState(null)

  // Ayrı bir state değil; görevler veya filtreler değişince yeniden hesaplanır.
  const visibleTasks = filterTasks(tasks, filters)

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
    // Yeni görev seçili filtreye uymuyorsa görünmez; o zaman filtreleri temizleriz.
    if (filterTasks([newTask], filters).length === 0) setFilters(EMPTY_FILTERS)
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
          <>
            <FilterBar users={users} filters={filters} onChange={setFilters} />
            <p className="result-count" role="status">
              {tasks.length} görevden {visibleTasks.length} tanesi gösteriliyor.
            </p>

            {visibleTasks.length > 0 ? (
              <Board
                tasks={visibleTasks}
                users={users}
                onMove={handleMove}
                onToggleSubtask={handleToggleSubtask}
              />
            ) : (
              <p className="message">
                Aramana uyan görev yok. Farklı bir kelime dene veya filtreleri temizle.
              </p>
            )}
          </>
        )}
      </main>

      {/* Kutu hep sayfada durur; ekran okuyucu içine yazılan mesajı okur. */}
      <div className="notice" role="status">
        {notice && <p>{notice.text}</p>}
      </div>
    </>
  )
}
