import { describe, expect, it } from 'vitest'
import { useTodos } from './useTodos'

describe('useTodos', () => {
  it('adds a trimmed todo and ignores blank titles', () => {
    const { todos, add } = useTodos()
    add('  buy milk ')
    add('   ')
    expect(todos.value.map((t) => t.title)).toEqual(['buy milk'])
  })

  it('counts the ones not done', () => {
    const { todos, add, toggle, remaining } = useTodos()
    add('a')
    add('b')
    toggle(todos.value[0]!.id)
    expect(remaining.value).toBe(1)
  })

  it('removes by id', () => {
    const { todos, add, remove } = useTodos()
    add('a')
    remove(todos.value[0]!.id)
    expect(todos.value).toEqual([])
  })
})
