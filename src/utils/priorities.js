export const PRIORITIES = [
  { id: 'high', label: 'Yüksek' },
  { id: 'medium', label: 'Orta' },
  { id: 'low', label: 'Düşük' },
]

export function getPriorityLabel(priority) {
  return PRIORITIES.find((item) => item.id === priority).label
}
