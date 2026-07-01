# Coach Dashboard - 개발 로드맵

## 프로젝트 개요
- **프로젝트명**: 피트니스 코치 전문 앱 (Coach Dashboard)
- **기술 스택**: Next.js 15 + TypeScript + shadcn/ui + Drizzle ORM + SQLite
- **예상 기간**: 6 Sprint (약 12주)
- **팀**: 1인 (풀스택)

---

## 전체 DB 스키마

```sql
-- Users (코치)
CREATE TABLE users (
  id UUID PRIMARY KEY,
  email VARCHAR UNIQUE NOT NULL,
  name VARCHAR NOT NULL,
  password_hash VARCHAR NOT NULL,
  avatar_url VARCHAR,
  subscription_status VARCHAR, -- 'trial' | 'active' | 'cancelled'
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Clients (고객)
CREATE TABLE clients (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR NOT NULL,
  email VARCHAR,
  phone VARCHAR,
  goal VARCHAR,
  height REAL,
  weight REAL,
  status VARCHAR, -- 'active' | 'inactive'
  subscription_plan VARCHAR, -- 'monthly' | 'quarterly' | 'yearly'
  subscription_price INTEGER,
  subscription_start DATE,
  subscription_end DATE,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Workout Sessions
CREATE TABLE workout_sessions (
  id UUID PRIMARY KEY,
  client_id UUID NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
  workout_date DATE NOT NULL,
  exercises JSON, -- [{name, sets, reps, weight, notes}]
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Client Portfolio (Before/After)
CREATE TABLE client_portfolio (
  id UUID PRIMARY KEY,
  client_id UUID NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
  image_url VARCHAR NOT NULL,
  category VARCHAR, -- 'before' | 'after' | 'progress'
  taken_at DATE,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Invoices
CREATE TABLE invoices (
  id UUID PRIMARY KEY,
  client_id UUID NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
  amount INTEGER NOT NULL,
  due_date DATE,
  paid_at DATE,
  status VARCHAR, -- 'unpaid' | 'paid'
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Classes (온라인 클래스)
CREATE TABLE classes (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR NOT NULL,
  scheduled_at TIMESTAMP,
  zoom_link VARCHAR,
  capacity INTEGER,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Class Attendance
CREATE TABLE class_attendance (
  id UUID PRIMARY KEY,
  class_id UUID NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  client_id UUID NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
  attended BOOLEAN DEFAULT FALSE,
  feedback TEXT,
  rating INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 컴포넌트 구조

```
app/
├── layout.tsx                 # 루트 레이아웃
├── page.tsx                   # 로그인 또는 대시보드 (리다이렉트)
├── (auth)/
│   ├── login/
│   │   └── page.tsx          # 로그인 화면
│   └── signup/
│       └── page.tsx          # 회원가입
├── (dashboard)/
│   ├── layout.tsx             # 대시보드 레이아웃 (사이드바, 네비)
│   ├── page.tsx               # 대시보드 메인
│   ├── clients/
│   │   ├── page.tsx           # 고객 목록
│   │   └── [id]/
│   │       ├── page.tsx       # 고객 상세
│   │       ├── workout/
│   │       │   └── page.tsx   # 운동 기록
│   │       └── portfolio/
│   │           └── page.tsx   # Before/After
│   ├── classes/
│   │   ├── page.tsx           # 클래스 목록
│   │   └── [id]/
│   │       └── page.tsx       # 클래스 상세
│   ├── billing/
│   │   └── page.tsx           # 결제 관리
│   └── settings/
│       └── page.tsx           # 설정
└── api/
    ├── auth/
    │   ├── login/
    │   ├── logout/
    │   ├── signup/
    │   └── session/
    ├── clients/
    │   ├── route.ts           # GET/POST /api/clients
    │   └── [id]/
    │       └── route.ts       # GET/PUT/DELETE /api/clients/[id]
    ├── workout-sessions/
    │   ├── route.ts           # GET/POST
    │   └── [id]/route.ts      # GET/PUT/DELETE
    ├── portfolio/
    │   ├── route.ts           # GET/POST
    │   └── [id]/route.ts      # DELETE
    ├── invoices/
    │   ├── route.ts           # GET/POST
    │   └── [id]/route.ts      # GET/PUT
    ├── classes/
    │   ├── route.ts           # GET/POST
    │   └── [id]/route.ts      # GET/PUT/DELETE
    └── stats/
        └── route.ts           # 대시보드 통계

lib/
├── db/
│   ├── index.ts               # Drizzle 초기화
│   ├── schema.ts              # DB 스키마 (Drizzle)
│   └── seed.ts                # Seed 데이터
├── auth/
│   ├── middleware.ts          # 인증 미들웨어
│   └── utils.ts               # 헬퍼
├── repository/
│   ├── clients.ts             # Client Repository
│   ├── workouts.ts            # Workout Repository
│   ├── portfolio.ts           # Portfolio Repository
│   ├── invoices.ts            # Invoice Repository
│   └── classes.ts             # Class Repository
├── types.ts                   # TS 타입 정의
└── utils.ts                   # 유틸

components/
├── auth/
│   ├── LoginForm.tsx
│   └── SignupForm.tsx
├── dashboard/
│   ├── StatsCard.tsx
│   ├── RecentActivity.tsx
│   └── WeeklySchedule.tsx
├── clients/
│   ├── ClientList.tsx
│   ├── ClientCard.tsx
│   ├── ClientForm.tsx
│   └── ClientFilter.tsx
├── workout/
│   ├── WorkoutForm.tsx
│   ├── WorkoutList.tsx
│   └── ExerciseInput.tsx
├── portfolio/
│   ├── PortfolioGallery.tsx
│   ├── ImageUpload.tsx
│   └── ImageCard.tsx
├── classes/
│   ├── ClassList.tsx
│   ├── ClassForm.tsx
│   └── ClassCard.tsx
├── billing/
│   ├── SubscriptionInfo.tsx
│   ├── InvoiceList.tsx
│   └── PaymentForm.tsx
├── common/
│   ├── Navbar.tsx
│   ├── Sidebar.tsx
│   ├── Button.tsx
│   ├── LoadingSpinner.tsx
│   ├── ErrorMessage.tsx
│   └── EmptyState.tsx
└── layout/
    ├── DashboardLayout.tsx
    └── AuthLayout.tsx
```

---

## Sprint 계획

### Sprint 0: 프로젝트 초기화 (1-2일)
**목표**: 프로젝트 생성, DB 설정, 기본 인증 구현

**작업**:
- [x] Next.js 15 프로젝트 생성 (TypeScript, Tailwind, App Router)
- [x] shadcn/ui 설치 및 기본 컴포넌트 추가
- [x] Drizzle ORM + SQLite 설정
- [x] DB 스키마 정의
- [x] Seed 데이터 생성 (테스트용)
- [x] NextAuth.js 기본 설정 (또는 간단한 JWT)
- [x] 로그인/회원가입 페이지 기본 UI
- [x] 미들웨어 설정 (인증 확인)

**완료 기준**:
- [x] `npm run build` 성공
- [x] `npx tsc --noEmit` 0개 에러
- [x] `npm run lint` 0개 에러

---

### Sprint 1: 고객 관리 CRUD (2-3일)
**목표**: 고객 추가, 조회, 수정, 삭제 기능

**작업**:
- [x] Client Repository 패턴 구현
- [x] API 엔드포인트 (POST, GET, PUT, DELETE /api/clients)
- [x] 고객 목록 화면 (clients/page.tsx)
- [x] 고객 추가 모달/페이지
- [x] 고객 상세 페이지 (clients/[id]/page.tsx)
- [x] 고객 편집 기능
- [x] 고객 삭제 확인 대화
- [x] 한국어 UI (모든 버튼, 레이블)
- [x] 에러 처리 (명시적, 사용자 친화적 메시지)
- [x] 로딩 상태
- [x] 빈 상태 처리

**완료 기준**:
- [x] 고객 목록에서 추가/편집/삭제 가능
- [x] 고객 상세 페이지 정상 작동
- [x] 한국어 UI 100%
- [x] 빌드 성공, 테스트 통과

---

### Sprint 2: 대시보드 & 검색/필터 (2일)
**목표**: 대시보드 통계, 고객 검색/필터

**작업**:
- [x] 대시보드 메인 페이지 (page.tsx)
- [x] 통계 카드 컴포넌트 (총 고객, 활성 고객, 월간 매출, 갱신율)
- [x] 최근 활동 섹션
- [x] 이번 주 스케줄 요약
- [x] 고객 목록에 검색 기능
- [x] 고객 목록에 필터 (활성/비활성)
- [x] 대시보드 빈 상태 처리
- [x] 반응형 디자인 (모바일/태블릿/데스크톱)

**완료 기준**:
- [x] 대시보드 통계 표시
- [x] 검색/필터 정상 작동
- [x] 반응형 UI

---

### Sprint 3: 운동 기록 기능 (2-3일)
**목소**: 운동 세션 CRUD, 운동 진행도 추적

**작업**:
- [x] Workout Repository 구현
- [x] API 엔드포인트 (POST, GET, PUT, DELETE /api/workout-sessions)
- [x] 운동 기록 페이지 (clients/[id]/workout/page.tsx)
- [x] 운동 추가 폼 (운동명, 세트, 반복, 무게)
- [x] 운동 리스트 (날짜순, 최근순)
- [x] 운동 수정/삭제
- [x] 운동 진행도 차트 (무게 추이, 운동량 추이)
- [x] 유효성 검사
- [x] 에러 처리

**완료 기준**:
- [x] 운동 CRUD 정상
- [x] 진행도 차트 표시
- [x] 한국어 UI

---

### Sprint 4: Before/After 포트폴리오 (1-2일)
**목표**: 사진 업로드, 타임라인 뷰

**작업**:
- [x] Portfolio Repository 구현
- [x] API 엔드포인트 (POST, GET, DELETE /api/portfolio)
- [x] 이미지 업로드 컴포넌트
- [x] 포트폴리오 갤러리 페이지 (clients/[id]/portfolio/page.tsx)
- [x] 사진 카테고리 (before, after, progress)
- [x] 타임라인 뷰
- [x] 사진 삭제
- [x] 파일 저장소 설정 (로컬 또는 Vercel Blob)

**완료 기준**:
- [x] 이미지 업로드/삭제 정상
- [x] 갤러리 표시 정상

---

### Sprint 5: 클래스 스케줄링 & 결제 (2-3일)
**목표**: 온라인 클래스 관리, 구독 및 인보이스 관리

**작업**:
- [x] Class & Invoice Repository 구현
- [x] API 엔드포인트 (POST, GET, PUT, DELETE)
- [x] 클래스 목록 페이지 (classes/page.tsx)
- [x] 클래스 생성/수정/삭제
- [x] Zoom 링크 관리
- [x] 결제 관리 페이지 (billing/page.tsx)
- [x] 활성 구독 표시
- [x] 인보이스 히스토리
- [x] 미납금 목록
- [x] Stripe 연동 (선택, MVP에서는 DB만)
- [x] 한국어 UI

**완료 기준**:
- [x] 클래스 CRUD 정상
- [x] 구독 정보 표시
- [x] 인보이스 관리

---

### Sprint 6: 설정, 폴리시, 배포 (2일)
**목표**: 설정 페이지, README, 배포 준비

**작업**:
- [x] 설정 페이지 (settings/page.tsx)
- [x] 프로필 수정
- [x] 비밀번호 변경
- [x] 구독 관리
- [x] 로그아웃
- [x] README.md 작성
- [x] .gitignore 확인
- [x] 에러 경계 (Error Boundary)
- [x] Silent failure 제거
- [x] 함수 분할 (200줄 이하)
- [x] 최종 QA 및 테스트
- [x] 빌드 최적화

**완료 기준**:
- [x] `npm run build` 성공
- [x] `npx tsc --noEmit` 0개 에러
- [x] `npm run lint` 0개 에러
- [x] README.md 완성
- [x] GitHub push 성공

---

## 주요 기술 결정사항

### 1. 인증
- **선택**: NextAuth.js v5 (또는 간단한 JWT)
- **이유**: Next.js와 통합 잘 되고, 세션 관리 간단

### 2. 데이터베이스
- **선택**: SQLite (Drizzle ORM)
- **이유**: 경량, 배포 간단, MVP에 적합

### 3. 파일 저장소
- **선택**: 로컬 파일시스템 (또는 Vercel Blob)
- **이유**: MVP에서는 로컬로 충분, 나중에 확장 가능

### 4. UI 컴포넌트
- **선택**: shadcn/ui + Tailwind CSS
- **이유**: 깔끔한 디자인, 커스터마이징 쉬움, 한국어 지원 가능

### 5. API 패턴
- **선택**: Repository 패턴 + API Routes
- **이유**: 비즈니스 로직 분리, 테스트 용이

---

## 위험 및 완화 전략

| 위험 | 완화 전략 |
|------|---------|
| 인증 구현 복잡도 | NextAuth.js 사용 또는 간단한 JWT 구현 |
| 파일 저장소 선택 | 로컬에서 시작, Blob 마이그레이션은 나중에 |
| Stripe 통합 | MVP에서는 DB만, 나중에 통합 |
| 시간 부족 | COULD, WON'T HAVE 기능은 제외 |

---

## 성공 기준

- [x] 6개 이상의 화면 구현 (9개 계획)
- [x] 한국어 UI 100%
- [x] 대시보드 + 검색/필터 + 운동 기록 + Before/After
- [x] 모든 함수 200줄 이하
- [x] Repository 패턴 적용
- [x] 명시적 에러 처리
- [x] 빈 상태/로딩/에러 상태 처리
- [x] 반응형 디자인
- [x] tsc/lint/build 0개 에러
- [x] GitHub push 성공
- [x] README.md 완성

---
