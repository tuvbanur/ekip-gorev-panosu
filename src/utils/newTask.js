import { getToday } from './dates.js'

export const EMPTY_FORM = {
  title: '',
  assigneeId: '',
  priority: 'medium',
  dueDate: '',
}

// Hatalı alanları mesajlarıyla döner. Boş nesne, formun geçerli olduğunu gösterir.
export function validateNewTask(values, today = getToday()) {
  const errors = {}

  if (values.title.trim() === '') {
    errors.title = 'Görev için bir başlık yaz.'
  }
  if (values.assigneeId === '') {
    errors.assigneeId = 'Görevi yapacak kişiyi seç.'
  }
  // Son tarih isteğe bağlı; yalnızca girildiyse kontrol edilir.
  if (values.dueDate !== '' && values.dueDate < today) {
    errors.dueDate = 'Bugünü veya ileri bir tarihi seç.'
  }

  return errors
}

// Formdaki metinleri, dosyadaki görevlerle aynı yapıda bir göreve çevirir.
export function createTask(values, tasks) {
  const highestId = Math.max(0, ...tasks.map((task) => task.id))

  return {
    id: highestId + 1,
    title: values.title.trim(),
    assigneeId: Number(values.assigneeId),
    priority: values.priority,
    dueDate: values.dueDate || null,
    status: 'todo',
    subtasks: [],
  }
}
