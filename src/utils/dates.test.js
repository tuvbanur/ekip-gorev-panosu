import { describe, expect, test } from 'vitest'
import { isOverdue } from './dates.js'

const today = '2026-12-25'

describe('geciken görev', () => {
  test('son tarihi geçmiş ve bitmemiş görev gecikmiştir', () => {
    expect(isOverdue({ status: 'todo', dueDate: '2026-12-24' }, today)).toBe(true)
  })

  test('son tarihi bugün olan görev gecikmiş sayılmaz', () => {
    expect(isOverdue({ status: 'todo', dueDate: '2026-12-25' }, today)).toBe(false)
  })

  test('Done durumundaki görev gecikmiş sayılmaz', () => {
    expect(isOverdue({ status: 'done', dueDate: '2026-12-01' }, today)).toBe(false)
  })

  test('son tarihi olmayan görev gecikmiş sayılmaz', () => {
    expect(isOverdue({ status: 'todo', dueDate: null }, today)).toBe(false)
  })
})
