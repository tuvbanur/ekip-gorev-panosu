import { getMoveError, getNextStatus, getStatusLabel } from '../utils/taskRules.js'

export default function MoveButton({ task, onMove }) {
  const nextStatus = getNextStatus(task.status)
  if (!nextStatus) return null // Done son sütun, gidecek yer yok.

  const error = getMoveError(task, nextStatus)
  const hintId = `move-hint-${task.id}`

  function handleClick(event) {
    // Kart taşınınca bu düğme sütundan kalkar ve klavye odağı kaybolur.
    // Kullanıcı yerini kaybetmesin diye odağı önce komşu karta veriyoruz.
    const card = event.currentTarget.closest('.card')
    const neighbor =
      card.nextElementSibling ??
      card.previousElementSibling ??
      card.closest('.column')
    neighbor.focus({ preventScroll: true })

    onMove(task, nextStatus)
  }

  return (
    <div className="move">
      <button
        type="button"
        disabled={error !== null}
        aria-describedby={error ? hintId : undefined}
        onClick={handleClick}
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
