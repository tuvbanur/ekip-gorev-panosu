import { describe, expect, test } from 'vitest'
import { moveTask, toggleSubtask } from './taskUpdates.js'

function createTasks(status, isDone) {
  return [
    { id: 1, status, subtasks: [{ id: 11, title: 'Test et', isDone }] },
    { id: 2, status: 'todo', subtasks: [] },
  ]
}

describe('görev taşıma', () => {
  test('yalnızca seçilen görevin durumu değişir', () => {
    const result = moveTask(createTasks('todo', false), 1, 'in_progress')
    expect(result[0].status).toBe('in_progress')
    expect(result[1].status).toBe('todo')
  })

  test('kurala uymayan taşıma görevi değiştirmez', () => {
    const result = moveTask(createTasks('in_progress', false), 1, 'done')
    expect(result[0].status).toBe('in_progress')
  })
})

describe('alt görev işaretleme', () => {
  test('alt görev işaretlenir ve işareti kaldırılabilir', () => {
    const checked = toggleSubtask(createTasks('todo', false), 1, 11)
    expect(checked[0].subtasks[0].isDone).toBe(true)

    const unchecked = toggleSubtask(checked, 1, 11)
    expect(unchecked[0].subtasks[0].isDone).toBe(false)
  })

  test('Done durumundaki görevin alt görevi geri açılamaz', () => {
    const result = toggleSubtask(createTasks('done', true), 1, 11)
    expect(result[0].subtasks[0].isDone).toBe(true)
  })
})
