import { computed, ref } from 'vue'

export interface Todo {
  id: number
  title: string
  done: boolean
}

export function useTodos() {
  const todos = ref<Todo[]>([])
  let nextId = 1

  function add(title: string) {
    const trimmed = title.trim()
    if (trimmed === '') return
    todos.value.push({ id: nextId++, title: trimmed, done: false })
  }

  function toggle(id: number) {
    const todo = todos.value.find((t) => t.id === id)
    if (todo) todo.done = !todo.done
  }

  function remove(id: number) {
    todos.value = todos.value.filter((t) => t.id !== id)
  }

  const remaining = computed(() => todos.value.filter((t) => !t.done).length)

  return { todos, add, toggle, remove, remaining }
}
