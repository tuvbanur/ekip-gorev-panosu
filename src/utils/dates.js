// Tarihler veride "2026-12-25" biçiminde. Bu biçimde metin karşılaştırması
// tarih sırasıyla aynı sonucu verir, bu yüzden Date nesnesine çevirmiyoruz.
export function getToday() {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, '0')
  const day = String(now.getDate()).padStart(2, '0')
  return `${now.getFullYear()}-${month}-${day}`
}

// Son tarihi bugün olan görev henüz gecikmiş sayılmaz.
export function isOverdue(task, today = getToday()) {
  if (!task.dueDate || task.status === 'done') return false
  return task.dueDate < today
}

// "2026-12-25" -> "25.12.2026"
export function formatDate(date) {
  return date.split('-').reverse().join('.')
}
