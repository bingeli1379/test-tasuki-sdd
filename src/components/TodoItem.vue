<script setup lang="ts">
import type { Todo } from '../composables/useTodos'

defineProps<{ todo: Todo }>()
defineEmits<{ toggle: []; remove: [] }>()
</script>

<template>
  <li>
    <label>
      <input type="checkbox" :checked="todo.done" @change="$emit('toggle')" />
      <span :style="{ textDecoration: todo.done ? 'line-through' : 'none' }">{{ todo.title }}</span>
    </label>
    <button type="button" @click="$emit('remove')">×</button>
  </li>
</template>
