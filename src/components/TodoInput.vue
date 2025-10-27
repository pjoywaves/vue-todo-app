<template>
  <form @submit.prevent="handleSubmit" class="mb-6">
    <div class="flex gap-2">
      <input
        v-model="inputText"
        type="text"
        placeholder="할 일을 입력하세요..."
        class="flex-1 px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-indigo-500 transition-colors"
        :class="{ 'border-red-400': error }"
      />
      <button
        type="submit"
        class="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        :disabled="!inputText.trim()"
      >
        추가
      </button>
    </div>
    <p v-if="error" class="text-red-500 text-sm mt-2">{{ error }}</p>
  </form>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useTodoStore } from '@/stores/todoStore'

const todoStore = useTodoStore()
const inputText = ref('')
const error = ref('')

const handleSubmit = () => {
  const text = inputText.value.trim()

  if (!text) {
    error.value = '할 일을 입력해주세요!'
    return
  }

  if (text.length > 100) {
    error.value = '100자 이내로 입력해주세요!'
    return
  }

  todoStore.addTodo(text)
  inputText.value = ''
  error.value = ''
}
</script>
