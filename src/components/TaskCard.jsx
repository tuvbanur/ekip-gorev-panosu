import { formatDate, isOverdue } from '../utils/dates.js'
import { countOpenSubtasks } from '../utils/taskRules.js'

const PRIORITY_LABELS = { high: 'Yüksek', medium: 'Orta', low: 'Düşük' }

export default function TaskCard({ task, assignee }) {
  const overdue = isOverdue(task)
  const total = task.subtasks.length
  const completed = total - countOpenSubtasks(task)

  return (
    <li className={overdue ? 'card card-overdue' : 'card'}>
      <h3>{task.title}</h3>

      <dl>
        <div>
          <dt>Atanan</dt>
          <dd>{assignee ? assignee.name : 'Atanmamış'}</dd>
        </div>
        <div>
          <dt>Öncelik</dt>
          <dd className={`priority-${task.priority}`}>
            {PRIORITY_LABELS[task.priority]}
          </dd>
        </div>
        <div>
          <dt>Son tarih</dt>
          <dd>
            {task.dueDate ? formatDate(task.dueDate) : 'Belirlenmemiş'}
            {overdue && <strong className="overdue">Gecikti</strong>}
          </dd>
        </div>
        {total > 0 && (
          <div>
            <dt>Alt görev</dt>
            <dd>
              {completed} / {total}
            </dd>
          </div>
        )}
      </dl>
    </li>
  )
}
