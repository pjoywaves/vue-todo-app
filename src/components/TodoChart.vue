<template>
  <div class="bg-gray-50 rounded-xl p-6 border border-gray-200">
    <h3 class="text-sm font-semibold text-gray-700 mb-4">완료 현황</h3>

    <div class="flex items-center gap-6">
      <!-- 도넛 차트 -->
      <div class="relative w-32 h-32 flex-shrink-0">
        <svg class="w-full h-full -rotate-90" viewBox="0 0 100 100">
          <!-- 배경 원 -->
          <circle cx="50" cy="50" r="40" fill="none" stroke="#e5e7eb" stroke-width="12" />
          <!-- 진행 원 -->
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke="#6366f1"
            stroke-width="12"
            :stroke-dasharray="`${progressCircle} ${totalCircle}`"
            stroke-linecap="round"
            class="transition-all duration-500"
          />
        </svg>
        <!-- 중앙 텍스트 -->
        <div class="absolute inset-0 flex items-center justify-center">
          <div class="text-center">
            <p class="text-2xl font-bold text-gray-800">{{ completionRate }}%</p>
            <p class="text-xs text-gray-500">완료율</p>
          </div>
        </div>
      </div>

      <!-- 통계 -->
      <div class="flex-1 space-y-3">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2">
            <div class="w-3 h-3 bg-indigo-500 rounded-full"></div>
            <span class="text-sm text-gray-600">완료</span>
          </div>
          <span class="text-sm font-semibold text-gray-800">{{ completedCount }}개</span>
        </div>

        <div class="flex items-center justify-between">
          <div class="flex items-center gap-2">
            <div class="w-3 h-3 bg-gray-300 rounded-full"></div>
            <span class="text-sm text-gray-600">진행중</span>
          </div>
          <span class="text-sm font-semibold text-gray-800">{{ activeCount }}개</span>
        </div>

        <div class="pt-2 border-t border-gray-200">
          <div class="flex items-center justify-between">
            <span class="text-sm text-gray-600">전체</span>
            <span class="text-sm font-bold text-gray-800">{{ totalCount }}개</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 프로그레스 바 -->
    <div class="mt-4">
      <div class="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          class="h-full bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-full transition-all duration-500"
          :style="{ width: `${completionRate}%` }"
        ></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useTodoStore } from '@/stores/todoStore'

const todoStore = useTodoStore()

const totalCount = computed(() => todoStore.todos.length)
const completedCount = computed(() => todoStore.completedCount)
const activeCount = computed(() => todoStore.activeCount)

const completionRate = computed(() => {
  if (totalCount.value === 0) return 0
  return Math.round((completedCount.value / totalCount.value) * 100)
})

// 도넛 차트 계산
const circumference = 2 * Math.PI * 40 // r=40
const totalCircle = computed(() => circumference)
const progressCircle = computed(() => {
  return (completionRate.value / 100) * circumference
})
</script>
