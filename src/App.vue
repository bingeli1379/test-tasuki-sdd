<script setup lang="ts">
import { ref } from 'vue'
import TodoItem from './components/TodoItem.vue'
import { useTodos } from './composables/useTodos'

const { todos, add, toggle, remove, remaining } = useTodos()
const draft = ref('')

function submit() {
  add(draft.value)
  draft.value = ''
}
</script>

<template>
  <main>
    <h1>Todos</h1>
    <form @submit.prevent="submit">
      <input v-model="draft" placeholder="What needs doing?" />
      <button type="submit">Add</button>
    </form>
    <ul>
      <TodoItem
        v-for="todo in todos"
        :key="todo.id"
        :todo="todo"
        @toggle="toggle(todo.id)"
        @remove="remove(todo.id)"
      />
    </ul>
    <p>{{ remaining }} left</p>
  </main>
</template>
