<template>
  <div class="h-screen flex flex-col bg-gray-50">
    <!-- 헤더 -->
    <header class="bg-white border-b border-gray-200 flex-shrink-0">
      <div class="max-w-7xl mx-auto px-6 py-6">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-2xl font-bold text-gray-900">Todo List</h1>
            <p class="text-sm text-gray-500 mt-1">Vue3 + Pinia + TypeScript</p>
          </div>
          <button
            @click="handleAddDummy"
            class="px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
          >
            샘플 데이터 추가
          </button>
        </div>
      </div>
    </header>

    <!-- 메인 컨텐츠 (스크롤 가능) -->
    <main class="flex-1 overflow-y-auto">
      <div class="max-w-7xl mx-auto px-6 py-8 h-full">
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
          <!-- 왼쪽: TODO 리스트 -->
          <div class="lg:col-span-2 space-y-6">
            <div
              class="bg-white rounded-xl shadow-sm border border-gray-200 p-6 h-full flex flex-col"
            >
              <TodoInput />
              <div class="flex-1 overflow-y-auto mb-4">
                <TodoList />
              </div>
              <TodoFilter />
            </div>
          </div>

          <!-- 오른쪽: 차트 & 통계 -->
          <div class="space-y-6">
            <TodoChart />

            <!-- 추가 통계 카드 -->
            <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 class="text-sm font-semibold text-gray-700 mb-4">오늘의 목표</h3>
              <div class="space-y-3">
                <div class="flex items-center justify-between text-sm">
                  <span class="text-gray-600">완료한 작업</span>
                  <span class="font-semibold text-indigo-600">{{ todayCompleted }}개</span>
                </div>
                <div class="flex items-center justify-between text-sm">
                  <span class="text-gray-600">남은 작업</span>
                  <span class="font-semibold text-gray-800">{{ todoStore.activeCount }}개</span>
                </div>
              </div>
            </div>

            <!-- 빠른 액션 카드 -->
            <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 class="text-sm font-semibold text-gray-700 mb-4">빠른 액션</h3>
              <div class="space-y-2">
                <button
                  @click="todoStore.setFilter('active')"
                  class="w-full px-4 py-2 text-sm text-left bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  진행중인 작업 보기 ({{ todoStore.activeCount }})
                </button>
                <button
                  @click="todoStore.setFilter('completed')"
                  class="w-full px-4 py-2 text-sm text-left bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  완료된 작업 보기 ({{ todoStore.completedCount }})
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>

    <!-- 푸터 -->
    <footer class="bg-white border-t border-gray-200 flex-shrink-0">
      <div class="max-w-7xl mx-auto px-6 py-4">
        <div class="flex items-center justify-between text-sm text-gray-500">
          <p>© 2025 Todo App. Vue3 Portfolio Project.</p>
          <div class="flex gap-4">
            <span>전체 {{ todoStore.todos.length }}개</span>
            <span>•</span>
            <span>완료율 {{ completionRate }}%</span>
          </div>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useTodoStore } from '@/stores/todoStore'
import TodoInput from '@/components/TodoInput.vue'
import TodoList from '@/components/TodoList.vue'
import TodoFilter from '@/components/TodoFilter.vue'
import TodoChart from '@/components/TodoChart.vue'

const todoStore = useTodoStore()

const completionRate = computed(() => {
  if (todoStore.todos.length === 0) return 0
  return Math.round((todoStore.completedCount / todoStore.todos.length) * 100)
})

const todayCompleted = computed(() => {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return todoStore.todos.filter(todo => {
    const todoDate = new Date(todo.createdAt)
    todoDate.setHours(0, 0, 0, 0)
    return todo.completed && todoDate.getTime() === today.getTime()
  }).length
})

const handleAddDummy = () => {
  if (todoStore.todos.length > 0) {
    if (!confirm('기존 데이터가 있습니다. 샘플 데이터를 추가하시겠습니까?')) {
      return
    }
  }
  todoStore.addDummyData()
}
</script>
