import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Todo, FilterType } from '@/types/todo'

export const useTodoStore = defineStore('todo', () => {
  // State
  const todos = ref<Todo[]>([])
  const filter = ref<FilterType>('all')

  // LocalStorage 키
  const STORAGE_KEY = 'vue-todos'

  // LocalStorage에서 불러오기
  const loadFromStorage = () => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      todos.value = JSON.parse(stored).map((todo: Todo) => ({
        ...todo,
        createdAt: new Date(todo.createdAt),
      }))
    }
  }

  // LocalStorage에 저장
  const saveToStorage = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos.value))
  }

  // Getters
  const filteredTodos = computed(() => {
    switch (filter.value) {
      case 'active':
        return todos.value.filter(todo => !todo.completed)
      case 'completed':
        return todos.value.filter(todo => todo.completed)
      default:
        return todos.value
    }
  })

  const activeCount = computed(() => todos.value.filter(todo => !todo.completed).length)

  const completedCount = computed(() => todos.value.filter(todo => todo.completed).length)

  // Actions
  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      text: text.trim(),
      completed: false,
      createdAt: new Date(),
    }
    todos.value.push(newTodo)
    saveToStorage()
  }

  const toggleTodo = (id: string) => {
    const todo = todos.value.find(t => t.id === id)
    if (todo) {
      todo.completed = !todo.completed
      saveToStorage()
    }
  }

  const deleteTodo = (id: string) => {
    todos.value = todos.value.filter(t => t.id !== id)
    saveToStorage()
  }

  const updateTodo = (id: string, text: string) => {
    const todo = todos.value.find(t => t.id === id)
    if (todo) {
      todo.text = text.trim()
      saveToStorage()
    }
  }

  const clearCompleted = () => {
    todos.value = todos.value.filter(t => !t.completed)
    saveToStorage()
  }

  const setFilter = (newFilter: FilterType) => {
    filter.value = newFilter
  }

  // 초기화
  loadFromStorage()
  // Dummy 데이터 추가 함수 (개발용)
  const addDummyData = () => {
    const dummyTodos = [
      { text: 'Vue 3 공부하기', completed: true, daysAgo: 5 },
      { text: 'Pinia 상태 관리 마스터하기', completed: true, daysAgo: 4 },
      { text: 'TypeScript 타입 정의 연습', completed: true, daysAgo: 3 },
      { text: 'Tailwind CSS 디자인 작업', completed: false, daysAgo: 2 },
      { text: 'TODO 앱 배포하기', completed: false, daysAgo: 1 },
      { text: '포트폴리오 사이트 만들기', completed: false, daysAgo: 0 },
      { text: 'Git 커밋 메시지 작성법 공부', completed: true, daysAgo: 6 },
      { text: '알고리즘 문제 3개 풀기', completed: false, daysAgo: 0 },
    ]

    dummyTodos.forEach((dummy, index) => {
      const date = new Date()
      date.setDate(date.getDate() - dummy.daysAgo)
      date.setHours(date.getHours() - index)

      const todo: Todo = {
        id: `dummy-${Date.now()}-${index}`,
        text: dummy.text,
        completed: dummy.completed,
        createdAt: date,
      }
      todos.value.push(todo)
    })

    saveToStorage()
  }

  return {
    todos,
    filter,
    filteredTodos,
    activeCount,
    completedCount,
    addTodo,
    toggleTodo,
    deleteTodo,
    updateTodo,
    clearCompleted,
    setFilter,
    addDummyData,
  }
})
