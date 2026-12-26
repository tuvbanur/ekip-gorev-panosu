import { describe, expect, test } from 'vitest'
import { EMPTY_FILTERS, UNASSIGNED, filterTasks } from './filterTasks.js'

const tasks = [
  { id: 1, title: 'İlan listesi: testlerini yaz', assigneeId: 1, priority: 'high' },
  { id: 2, title: 'API hatasını düzelt', assigneeId: 2, priority: 'high' },
  { id: 3, title: 'İlan detayı: metinleri güncelle', assigneeId: null, priority: 'low' },
]

function getIds(filters) {
  return filterTasks(tasks, { ...EMPTY_FILTERS, ...filters }).map((task) => task.id)
}

describe('arama ve filtre', () => {
  test('filtre yokken bütün görevler görünür', () => {
    expect(getIds({})).toEqual([1, 2, 3])
  })

  test('arama Türkçe büyük/küçük harfe takılmaz', () => {
    expect(getIds({ search: 'ilan' })).toEqual([1, 3])
    expect(getIds({ search: ' api ' })).toEqual([2])
  })

  test('arama, kişi ve öncelik birlikte çalışır', () => {
    expect(getIds({ priority: 'high' })).toEqual([1, 2])
    expect(getIds({ priority: 'high', assigneeId: '1' })).toEqual([1])
    expect(getIds({ priority: 'high', assigneeId: '1', search: 'api' })).toEqual([])
  })

  test('atanmamış görevler seçilebilir', () => {
    expect(getIds({ assigneeId: UNASSIGNED })).toEqual([3])
  })
})
