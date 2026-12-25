// Panonun sütunları ve sırası. Kurallar da bu sırayı kullanır.
export const STATUSES = [
  { id: 'todo', label: 'To Do' },
  { id: 'in_progress', label: 'In Progress' },
  { id: 'done', label: 'Done' },
]

// Görevin gidebileceği bir sonraki durumu döner. Done için null döner.
export function getNextStatus(status) {
  const index = STATUSES.findIndex((item) => item.id === status)
  const next = STATUSES[index + 1]
  return next ? next.id : null
}

export function getStatusLabel(status) {
  return STATUSES.find((item) => item.id === status).label
}

export function countOpenSubtasks(task) {
  return task.subtasks.filter((subtask) => !subtask.isDone).length
}

// Taşıma yasaksa nedenini anlatan metni, serbestse null döner.
export function getMoveError(task, newStatus) {
  if (newStatus !== getNextStatus(task.status)) {
    return 'Görevler yalnızca bir sonraki sütuna taşınabilir.'
  }

  const openCount = countOpenSubtasks(task)
  if (newStatus === 'done' && openCount > 0) {
    return `${openCount} alt görev tamamlanmadı.`
  }

  return null
}
