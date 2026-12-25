import { STATUSES } from '../utils/taskRules.js'
import TaskCard from './TaskCard.jsx'

export default function Board({ tasks, users, onMove, onToggleSubtask }) {
  return (
    <div className="board">
      {STATUSES.map((status) => {
        const columnTasks = tasks.filter((task) => task.status === status.id)

        return (
          <section key={status.id} className={`column column-${status.id}`}>
            <h2>
              {status.label} <span className="count">{columnTasks.length}</span>
            </h2>

            {columnTasks.length === 0 ? (
              <p className="column-empty">Bu sütunda görev yok.</p>
            ) : (
              <ul>
                {columnTasks.map((task) => (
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
        )
      })}
    </div>
  )
}
