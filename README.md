# 📝 Vue3 Todo List

Vue 3 + Pinia + TypeScript + Tailwind CSS로 제작한 모던한 할 일 관리 애플리케이션입니다.

![Vue3](https://img.shields.io/badge/Vue.js-3.5.22-4FC08D?style=flat-square&logo=vue.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7.1.7-646CFF?style=flat-square&logo=vite&logoColor=white)
![Pinia](https://img.shields.io/badge/Pinia-3.0.3-FFC107?style=flat-square&logo=pinia&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1.16-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)

## ✨ 주요 기능

- ✅ **할 일 관리**: 추가, 수정, 삭제, 완료 처리
- 🔍 **필터링**: 전체 / 진행중 / 완료 필터
- 💾 **자동 저장**: LocalStorage를 활용한 데이터 영구 저장
- 📊 **통계 시각화**: 도넛 차트와 프로그레스 바로 완료율 표시
- 🎨 **미니멀 디자인**: 깔끔하고 현대적인 UI/UX
- 📱 **반응형**: 모바일, 태블릿, 데스크톱 최적화
- ⚡ **실시간 업데이트**: 즉각적인 UI 반영
- 🎭 **부드러운 애니메이션**: Transition 효과 적용

## 🛠️ 기술 스택

### Frontend
- **Vue 3.5.22** - Composition API 활용
- **TypeScript 5.9.3** - 타입 안정성
- **Vite 7.1.7** - 빠른 빌드 도구
- **Pinia 3.0.3** - 상태 관리
- **Tailwind CSS 4.1.16** - 유틸리티 우선 CSS 프레임워크

### Development Tools
- **pnpm** - 고성능 패키지 매니저
- **Prettier** - 코드 포매팅
- **ESLint** - 코드 품질 관리
- **Pretendard** - 한글 폰트

## 📦 설치 및 실행

### 사전 요구사항
- Node.js 18.0.0 이상
- pnpm 8.0.0 이상

### 설치
```bash
# 저장소 클론
git clone https://github.com/your-username/vue-todo-app.git
cd vue-todo-app

# 의존성 설치
pnpm install
```

### 개발 서버 실행
```bash
pnpm dev
```

브라우저에서 `http://localhost:5173` 접속

### 빌드
```bash
# 프로덕션 빌드
pnpm build

# 빌드 미리보기
pnpm preview
```

### 코드 포매팅
```bash
pnpm format
```

## 📁 프로젝트 구조
```
vue-todo-app/
├── src/
│   ├── assets/          # 정적 파일 (스타일, 이미지)
│   ├── components/      # Vue 컴포넌트
│   │   ├── TodoInput.vue
│   │   ├── TodoItem.vue
│   │   ├── TodoList.vue
│   │   ├── TodoFilter.vue
│   │   └── TodoChart.vue
│   ├── stores/          # Pinia 스토어
│   │   └── todoStore.ts
│   ├── types/           # TypeScript 타입 정의
│   │   └── todo.ts
│   ├── App.vue          # 메인 앱 컴포넌트
│   └── main.ts          # 앱 진입점
├── public/              # 공개 정적 파일
├── index.html           # HTML 템플릿
├── vite.config.ts       # Vite 설정
├── tsconfig.json        # TypeScript 설정
├── tailwind.config.js   # Tailwind 설정
├── postcss.config.js    # PostCSS 설정
├── .prettierrc          # Prettier 설정
└── package.json         # 프로젝트 메타데이터
```

## 🎯 주요 컴포넌트

### TodoStore (Pinia)
```typescript
- State: todos, filter
- Getters: filteredTodos, activeCount, completedCount
- Actions: addTodo, toggleTodo, deleteTodo, updateTodo, clearCompleted
```

### 컴포넌트 구성
- **TodoInput**: 할 일 입력 폼 (유효성 검사 포함)
- **TodoItem**: 개별 할 일 아이템 (체크, 수정, 삭제)
- **TodoList**: 할 일 목록 + 트랜지션 효과
- **TodoFilter**: 필터 버튼 + 완료 항목 삭제
- **TodoChart**: 도넛 차트 + 프로그레스 바

## 💡 주요 기능 설명

### LocalStorage 연동
- 모든 할 일이 LocalStorage에 자동 저장
- 페이지 새로고침 시 데이터 유지
- JSON 직렬화/역직렬화 처리

### 더미 데이터
- "샘플 데이터 추가" 버튼으로 테스트 데이터 생성
- 다양한 완료 상태와 날짜 포함

### 통계 시각화
- SVG 기반 도넛 차트
- 실시간 완료율 계산
- CSS transition으로 부드러운 애니메이션

## 🎨 디자인 시스템

### 컬러 팔레트
- Primary: Indigo (#6366f1)
- Background: Gray-50 (#f9fafb)
- Border: Gray-200 (#e5e7eb)
- Text: Gray-900 (#111827)

### 타이포그래피
- Font Family: Pretendard Variable
- Heading: 2xl (24px)
- Body: sm (14px)
- Caption: xs (12px)

## 📱 반응형 브레이크포인트

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🚀 성능 최적화

- Vite의 빠른 HMR (Hot Module Replacement)
- Lazy Loading 적용
- Tree Shaking으로 번들 크기 최소화
- Tailwind CSS Purge로 미사용 스타일 제거

## 📝 타입 안정성

TypeScript를 사용하여 컴파일 타임에 오류 감지:
```typescript
interface Todo {
  id: string
  text: string
  completed: boolean
  createdAt: Date
}

type FilterType = 'all' | 'active' | 'completed'
```

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 라이선스

MIT License - 자유롭게 사용, 수정, 배포 가능합니다.

## 👤 작성자

**Your Name**
- GitHub: [@your-username](https://github.com/your-username)
- Email: your.email@example.com

## 🙏 감사의 말

- [Vue.js](https://vuejs.org/) - Progressive JavaScript Framework
- [Vite](https://vitejs.dev/) - Next Generation Frontend Tooling
- [Pinia](https://pinia.vuejs.org/) - The Vue Store
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS Framework
- [Pretendard](https://github.com/orioncactus/pretendard) - 한글 폰트

---

⭐ 이 프로젝트가 도움이 되었다면 Star를 눌러주세요!
