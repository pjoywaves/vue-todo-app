<template>
  <div
    class="flex items-center justify-between flex-wrap gap-4 mt-6 pt-6 border-t-2 border-gray-200"
  >
    <!-- 필터 버튼 -->
    <div class="flex gap-2">
      <button
        v-for="filterOption in filters"
        :key="filterOption.value"
        @click="setFilter(filterOption.value)"
        class="px-4 py-2 rounded-lg font-medium transition-all"
        :class="
          currentFilter === filterOption.value
            ? 'bg-indigo-600 text-white'
            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
        "
      >
        {{ filterOption.label }}
      </button>
    </div>

    <!-- 완료 항목 삭제 -->
    <button
      v-if="todoStore.completedCount > 0"
      @click="clearCompleted"
      class="px-4 py-2 text-sm text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg transition-colors"
    >
      완료 항목 삭제 ({{ todoStore.completedCount }})
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useTodoStore } from '@/stores/todoStore'
import type { FilterType } from '@/types/todo'

const todoStore = useTodoStore()

const filters = [
  { value: 'all' as FilterType, label: '전체' },
  { value: 'active' as FilterType, label: '진행중' },
  { value: 'completed' as FilterType, label: '완료' },
]

const currentFilter = computed(() => todoStore.filter)

const setFilter = (filter: FilterType) => {
  todoStore.setFilter(filter)
}

const clearCompleted = () => {
  if (confirm('완료된 항목을 모두 삭제하시겠습니까?')) {
    todoStore.clearCompleted()
  }
}
</script>
