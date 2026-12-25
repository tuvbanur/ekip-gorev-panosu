import { formatDate, isOverdue } from '../utils/dates.js'
import MoveButton from './MoveButton.jsx'
import SubtaskList from './SubtaskList.jsx'

const PRIORITY_LABELS = { high: 'Yüksek', medium: 'Orta', low: 'Düşük' }

export default function TaskCard({ task, assignee, onMove, onToggleSubtask }) {
  const overdue = isOverdue(task)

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
      </dl>

      {task.subtasks.length > 0 && (
        <SubtaskList task={task} onToggle={onToggleSubtask} />
      )}
      <MoveButton task={task} onMove={onMove} />
    </li>
  )
}
