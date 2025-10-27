<template>
  <div
    class="group flex items-center gap-3 p-4 bg-white border-2 border-gray-200 rounded-lg hover:border-indigo-300 transition-all"
    :class="{ 'opacity-60': todo.completed }"
  >
    <!-- 체크박스 -->
    <button
      @click="toggleTodo"
      class="flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all"
      :class="
        todo.completed
          ? 'bg-indigo-600 border-indigo-600'
          : 'border-gray-300 hover:border-indigo-400'
      "
    >
      <svg
        v-if="todo.completed"
        class="w-4 h-4 text-white"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
      </svg>
    </button>

    <!-- 텍스트 영역 -->
    <div class="flex-1 min-w-0">
      <input
        v-if="isEditing"
        v-model="editText"
        @blur="saveEdit"
        @keyup.enter="saveEdit"
        @keyup.esc="cancelEdit"
        ref="editInput"
        class="w-full px-2 py-1 border-2 border-indigo-400 rounded focus:outline-none"
      />
      <p
        v-else
        @dblclick="startEdit"
        class="cursor-pointer break-words"
        :class="{ 'line-through text-gray-500': todo.completed }"
      >
        {{ todo.text }}
      </p>
      <p class="text-xs text-gray-400 mt-1">
        {{ formatDate(todo.createdAt) }}
      </p>
    </div>

    <!-- 액션 버튼 -->
    <div class="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
      <button
        @click="startEdit"
        class="p-2 text-gray-500 hover:text-indigo-600 transition-colors"
        title="수정"
      >
        ✏️
      </button>
      <button
        @click="deleteTodo"
        class="p-2 text-gray-500 hover:text-red-600 transition-colors"
        title="삭제"
      >
        🗑️
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick } from 'vue'
import { useTodoStore } from '@/stores/todoStore'
import type { Todo } from '@/types/todo'

interface Props {
  todo: Todo
}

const props = defineProps<Props>()
const todoStore = useTodoStore()

const isEditing = ref(false)
const editText = ref('')
const editInput = ref<HTMLInputElement | null>(null)

const toggleTodo = () => {
  todoStore.toggleTodo(props.todo.id)
}

const deleteTodo = () => {
  if (confirm('정말 삭제하시겠습니까?')) {
    todoStore.deleteTodo(props.todo.id)
  }
}

const startEdit = () => {
  if (props.todo.completed) return
  isEditing.value = true
  editText.value = props.todo.text
  nextTick(() => {
    editInput.value?.focus()
  })
}

const saveEdit = () => {
  if (editText.value.trim() && editText.value !== props.todo.text) {
    todoStore.updateTodo(props.todo.id, editText.value)
  }
  isEditing.value = false
}

const cancelEdit = () => {
  isEditing.value = false
  editText.value = props.todo.text
}

const formatDate = (date: Date) => {
  const now = new Date()
  const diff = now.getTime() - new Date(date).getTime()
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)

  if (minutes < 1) return '방금 전'
  if (minutes < 60) return `${minutes}분 전`
  if (hours < 24) return `${hours}시간 전`
  if (days < 7) return `${days}일 전`

  return new Date(date).toLocaleDateString('ko-KR')
}
</script>
