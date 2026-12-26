import { describe, expect, test } from 'vitest'
import { createTask, validateNewTask } from './newTask.js'

const today = '2026-12-25'
const validForm = {
  title: 'Giriş ekranını düzelt',
  assigneeId: '2',
  priority: 'high',
  dueDate: '2026-12-30',
}

describe('yeni görev formu', () => {
  test('doğru doldurulan formda hata olmaz', () => {
    expect(validateNewTask(validForm, today)).toEqual({})
  })

  test('yalnızca boşluktan oluşan başlık kabul edilmez', () => {
    const errors = validateNewTask({ ...validForm, title: '   ' }, today)
    expect(errors.title).toBeDefined()
  })

  test('atanan kişi zorunludur', () => {
    const errors = validateNewTask({ ...validForm, assigneeId: '' }, today)
    expect(errors.assigneeId).toBeDefined()
  })

  test('son tarih boş bırakılabilir ama geçmişte olamaz', () => {
    const empty = validateNewTask({ ...validForm, dueDate: '' }, today)
    const past = validateNewTask({ ...validForm, dueDate: '2026-12-24' }, today)
    expect(empty.dueDate).toBeUndefined()
    expect(past.dueDate).toBeDefined()
  })

  test('yeni görev To Do durumunda ve benzersiz id ile başlar', () => {
    const task = createTask({ ...validForm, dueDate: '' }, [{ id: 4 }, { id: 9 }])
    expect(task).toEqual({
      id: 10,
      title: 'Giriş ekranını düzelt',
      assigneeId: 2,
      priority: 'high',
      dueDate: null,
      status: 'todo',
      subtasks: [],
    })
  })
})
