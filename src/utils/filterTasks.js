export const EMPTY_FILTERS = { search: '', assigneeId: '', priority: '' }

// Atanan kişisi olmayan görevleri seçmek için kullanılan değer.
export const UNASSIGNED = 'none'

// Büyük/küçük harf farkını kaldırır. "API" yazan başlık "api" aranınca da
// bulunsun diye Türkçe küçültmeden sonra ı ve i aynı kabul edilir.
function normalize(text) {
  return text.toLocaleLowerCase('tr').replaceAll('ı', 'i')
}

function matchesAssignee(task, assigneeId) {
  if (assigneeId === '') return true
  if (assigneeId === UNASSIGNED) return task.assigneeId === null
  return task.assigneeId === Number(assigneeId)
}

// Boş bırakılan filtre herkesi geçirir; dolu olanların hepsi birlikte aranır.
export function filterTasks(tasks, filters) {
  const search = normalize(filters.search.trim())

  return tasks.filter(
    (task) =>
      normalize(task.title).includes(search) &&
      matchesAssignee(task, filters.assigneeId) &&
      (filters.priority === '' || task.priority === filters.priority),
  )
}
