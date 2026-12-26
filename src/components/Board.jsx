import { useState } from 'react'
import { STATUSES } from '../utils/taskRules.js'
import TaskCard from './TaskCard.jsx'

export default function Board({ tasks, users, onMove, onToggleSubtask }) {
  // Yalnızca telefonda işe yarar: hangi sekmenin sütunu açık?
  // Geniş ekranda CSS sekmeleri gizler ve üç sütunu birden gösterir.
  const [activeStatus, setActiveStatus] = useState('todo')

  const columns = STATUSES.map((status) => ({
    ...status,
    tasks: tasks.filter((task) => task.status === status.id),
  }))

  return (
    <>
      <div className="tabs" role="group" aria-label="Gösterilecek sütun">
        {columns.map((column) => (
          <button
            key={column.id}
            type="button"
            aria-pressed={column.id === activeStatus}
            onClick={() => setActiveStatus(column.id)}
          >
            {column.label} <span className="count">{column.tasks.length}</span>
          </button>
        ))}
      </div>

      {/* Tab tuşuyla görünür; klavyeyle 100 kartı geçmeden sütuna atlanır. */}
      <nav className="skip-links" aria-label="Sütunlara geç">
        {columns.map((column) => (
          <a key={column.id} href={`#column-${column.id}`}>
            {column.label} sütununa geç
          </a>
        ))}
      </nav>

      <div className="board">
        {columns.map((column) => (
          <section
            key={column.id}
            id={`column-${column.id}`}
            className={`column column-${column.id}`}
            data-active={column.id === activeStatus}
            tabIndex={-1}
          >
            <h2>
              {column.label} <span className="count">{column.tasks.length}</span>
            </h2>

            {column.tasks.length === 0 ? (
              <p className="column-empty">Bu sütunda görev yok.</p>
            ) : (
              <ul>
                {column.tasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    assignee={users.find((user) => user.id === task.assigneeId)}
                    onMove={onMove}
                    onToggleSubtask={onToggleSubtask}
                  />
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </>
  )
}
