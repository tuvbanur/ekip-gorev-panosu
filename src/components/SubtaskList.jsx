import { countOpenSubtasks } from '../utils/taskRules.js'

export default function SubtaskList({ task, onToggle }) {
  const total = task.subtasks.length
  const completed = total - countOpenSubtasks(task)
  const isLocked = task.status === 'done'

  return (
    <details className="subtasks">
      <summary>
        Alt görevler {completed} / {total}
      </summary>

      <ul>
        {task.subtasks.map((subtask) => (
          <li key={subtask.id}>
            <label>
              <input
                type="checkbox"
                checked={subtask.isDone}
                disabled={isLocked}
                onChange={() => onToggle(task.id, subtask.id)}
              />
              {subtask.title}
            </label>
          </li>
        ))}
      </ul>

      {isLocked && (
        <p className="hint">Tamamlanan görevin alt görevleri değiştirilemez.</p>
      )}
    </details>
  )
}
