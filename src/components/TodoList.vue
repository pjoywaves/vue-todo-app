<template>
  <div class="space-y-3">
    <TransitionGroup name="list">
      <TodoItem v-for="todo in todos" :key="todo.id" :todo="todo" />
    </TransitionGroup>

    <div v-if="todos.length === 0" class="text-center py-12 text-gray-400">
      <p class="text-6xl mb-4">📋</p>
      <p class="text-lg">{{ emptyMessage }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useTodoStore } from '@/stores/todoStore'
import TodoItem from './TodoItem.vue'

const todoStore = useTodoStore()

const todos = computed(() => todoStore.filteredTodos)

const emptyMessage = computed(() => {
  switch (todoStore.filter) {
    case 'active':
      return '활성 할 일이 없어요! 🎉'
    case 'completed':
      return '완료한 할 일이 없어요!'
    default:
      return '할 일을 추가해보세요!'
  }
})
</script>

<style scoped>
.list-enter-active,
.list-leave-active {
  transition: all 0.3s ease;
}

.list-enter-from {
  opacity: 0;
  transform: translateY(-10px);
}

.list-leave-to {
  opacity: 0;
  transform: translateX(30px);
}

.list-move {
  transition: transform 0.3s ease;
}
</style>
