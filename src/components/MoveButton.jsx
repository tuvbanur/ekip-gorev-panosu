import { getMoveError, getNextStatus, getStatusLabel } from '../utils/taskRules.js'

export default function MoveButton({ task, onMove }) {
  const nextStatus = getNextStatus(task.status)
  if (!nextStatus) return null // Done son sütun, gidecek yer yok.

  const error = getMoveError(task, nextStatus)
  const hintId = `move-hint-${task.id}`

  return (
    <div className="move">
      <button
        type="button"
        disabled={error !== null}
        aria-describedby={error ? hintId : undefined}
        onClick={() => onMove(task, nextStatus)}
      >
        {getStatusLabel(nextStatus)} sütununa taşı
      </button>

      {error && (
        <p id={hintId} className="hint">
          Taşınamaz: {error}
        </p>
      )}
    </div>
  )
}
