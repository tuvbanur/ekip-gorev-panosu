import { useEffect, useState } from 'react'
import Board from './components/Board.jsx'
import { fetchBoard } from './services/taskService.js'

export default function App() {
  const [loadState, setLoadState] = useState('loading') // loading | error | ready
  const [attempt, setAttempt] = useState(1)
  const [users, setUsers] = useState([])
  const [tasks, setTasks] = useState([])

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

  function handleRetry() {
    setLoadState('loading')
    setAttempt(attempt + 1)
  }

  return (
    <>
      <header className="page-header">
        <h1>Ekip Görev Panosu</h1>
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

        {loadState === 'ready' && <Board tasks={tasks} users={users} />}
      </main>
    </>
  )
}
