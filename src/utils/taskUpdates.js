import { getMoveError } from './taskRules.js'

// Bu fonksiyonlar eldeki listeyi değiştirmez, güncel hâliyle yeni bir liste döner.
// React ekranın yenilenmesi gerektiğini listenin yeni olmasından anlar.

export function moveTask(tasks, taskId, newStatus) {
  return tasks.map((task) => {
    if (task.id !== taskId) return task
    // Kural burada da kontrol edilir; yalnızca düğmenin kapalı olmasına güvenmiyoruz.
    if (getMoveError(task, newStatus)) return task
    return { ...task, status: newStatus }
  })
}

export function toggleSubtask(tasks, taskId, subtaskId) {
  return tasks.map((task) => {
    // Done görevin alt görevi geri açılırsa "Done için hepsi bitmeli" kuralı bozulur.
    if (task.id !== taskId || task.status === 'done') return task

    return {
      ...task,
      subtasks: task.subtasks.map((subtask) =>
        subtask.id === subtaskId
          ? { ...subtask, isDone: !subtask.isDone }
          : subtask,
      ),
    }
  })
}
