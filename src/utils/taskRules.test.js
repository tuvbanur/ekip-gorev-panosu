import { describe, expect, test } from 'vitest'
import { getMoveError } from './taskRules.js'

function createTask(status, subtasks = []) {
  return { id: 1, title: 'Örnek görev', status, subtasks }
}

describe('görev taşıma kuralları', () => {
  test('görev bir sonraki sütuna taşınabilir', () => {
    expect(getMoveError(createTask('todo'), 'in_progress')).toBeNull()
    expect(getMoveError(createTask('in_progress'), 'done')).toBeNull()
  })

  test('To Do durumundaki görev doğrudan Done yapılamaz', () => {
    expect(getMoveError(createTask('todo'), 'done')).not.toBeNull()
  })

  test('görev geri taşınamaz', () => {
    expect(getMoveError(createTask('in_progress'), 'todo')).not.toBeNull()
    expect(getMoveError(createTask('done'), 'in_progress')).not.toBeNull()
  })

  test('tamamlanmamış alt görevi olan görev Done yapılamaz', () => {
    const task = createTask('in_progress', [
      { id: 1, title: 'Geliştir', isDone: true },
      { id: 2, title: 'Test et', isDone: false },
    ])
    expect(getMoveError(task, 'done')).toBe('1 alt görev tamamlanmadı.')
  })

  test('bütün alt görevleri biten görev Done yapılabilir', () => {
    const task = createTask('in_progress', [
      { id: 1, title: 'Geliştir', isDone: true },
    ])
    expect(getMoveError(task, 'done')).toBeNull()
  })
})
