# 피트니스 코치 전문 앱 (Coach Dashboard) - PRD

## 1. 개요

**프로덕트명**: 피트니스 코치 전문 앱 (Coach Dashboard)  
**타겟 사용자**: 개인 피트니스 코치, 요가 강사, 필라테스 스튜디오 운영자, 개인 트레이닝센터  
**카테고리**: Vertical SaaS / Fitness & Wellness  
**가격 모델**: $20-30/월 (저가 모델)  
**핵심 차별점**: 피트니스 코치 맞춤형 UX, 저가, 고객 앱 포함, 모바일 중심

---

## 2. 페르소나 및 사용자 스토리

### 페르소나 1: 박준호 (개인 피트니스 코치)
- 나이: 35세
- 경험: 개인 트레이닝 5년
- 과제: 고객 20-30명의 운동 기록, 진행도, 결제를 엑셀과 Kakao Talk으로 관리 중
- 기대: 간단하면서도 전문적인 도구로 운동 프로그램 관리, 결제 자동화, 고객 만족도 향상
- 기술 수준: 중간 (기본 스마트폰 앱 사용 가능)

### 페르소나 2: 김은희 (필라테스 스튜디오 운영자)
- 나이: 40세
- 경험: 스튜디오 운영 3년
- 과제: 그룹 클래스, 개인 트레이닝, 결제 관리가 분산됨
- 기대: 스케줄링, 결제, 고객 관리를 한 곳에서 처리
- 기술 수준: 초급-중급 (직관적 인터페이스 필요)

### 페르소나 3: 이서윤 (온라인 요가 강사)
- 나이: 28세
- 경험: 온라인 요가 2년
- 과제: Zoom 링크 관리, 구독자별 맞춤 프로그램 제공, 자동화된 리마인더 필요
- 기대: Zoom 통합, 구독 관리, 자동화된 수강생 소통
- 기술 수준: 높음 (온라인 도구 이용 경험 풍부)

---

## 3. 통증과 기회

### 주요 통증점
1. **산재된 데이터 관리**: 고객 정보, 운동 기록, 결제를 여러 도구(Kakao Talk, 엑셀, 구글 캘린더)에서 관리
2. **수작업 결제**: 송금 요청, 미납금 추적이 수동
3. **진행도 추적 복잡**: 고객별 목표, 성과, 피드백이 정리되지 않음
4. **고객 소통 어려움**: 스케줄 변경, 운동 팁, 리마인더를 개별 연락
5. **수익성 분석 불가**: 어떤 고객이 가장 수익성 높은지, 이탈률이 몇 %인지 파악 어려움

### 시장 기회
- 웰니스 산업 성장 (연 15-20%)
- 개인 코치 수 증가 (독립 피트니스 전문가 선호도 높음)
- 온라인 피트니스 트렌드 지속
- 마이크로-SaaS에서 15-30% 연간 성장률

---

## 4. 핵심 기능 (MoSCoW)

### MUST HAVE (필수)
1. **고객별 운동 프로그램 및 진행도 관리** (Killer Feature)
   - 고객 생성, 목표 설정, 주간 운동 계획 작성
   - 운동 로그 기록 (운동명, 세트, 무게, 반복)
   - 진행도 차트 (무게 증가, 운동량 추이)
   - 한국어 UI

2. **고객 포트폴리오 (Before/After 사진)**
   - 사진 업로드, 날짜 기록
   - 타임라인 뷰
   - 개인정보 보호

3. **간단한 결제 및 구독 관리** (Stripe 통합)
   - 월간/분기/연간 결제 옵션
   - 자동 인보이싱
   - 미납금 추적
   - 구독 취소 관리

4. **고객 리스트 및 검색/필터**
   - 활성/비활성 고객 필터
   - 이름, 목표, 구독 상태로 검색
   - 빠른 고객 선택

5. **대시보드** (요약 통계)
   - 총 고객 수, 활성 고객 수
   - 월간 매출, 구독 갱신율
   - 이번 주 스케줄 요약

6. **한국어 UI**
   - 모든 버튼, 레이블, 메시지 한국어
   - 날짜 형식: YYYY.MM.DD
   - 통화 형식: ₩

### SHOULD HAVE (중요)
7. **온라인 클래스 스케줄링 및 Zoom 통합**
   - 클래스 생성 및 타이밍 설정
   - Zoom 링크 자동 생성/관리
   - 참석자 리마인더 (이메일/Kakao)

8. **고객 피드백 및 간단한 리뷰**
   - 코치 평가 (1-5별)
   - 진행도 만족도 피드백
   - 간단한 텍스트 노트

9. **모바일 반응형**
   - 태블릿/스마트폰 최적화
   - 터치 친화적 UI

### COULD HAVE (선택)
10. **고객 앱** (별도 모바일 앱 - MVP에서는 제외, 웹 우선)
11. **AI 기반 프로그램 추천** (초기 버전에서는 제외)
12. **Kakao Pay 결제** (Stripe만 지원)

### WON'T HAVE (스코프 외)
- 영상 배포 플랫폼
- 워크아웃 생성 AI
- SNS 연동

---

## 5. 경쟁 분석

| 기능 | Coach Dashboard | TrainHeroic | Fitbod | 일반 CRM |
|------|-----------------|------------|--------|---------|
| 운동 기록 및 추적 | ✅ | ✅✅ | ✅✅ | ❌ |
| 코치 대상 기능 | ✅✅ | ⚠️ | ❌ | ❌ |
| 결제 자동화 | ✅ | ✅ | ❌ | ❌ |
| Zoom 통합 | ✅ | ❌ | ❌ | ❌ |
| Before/After 관리 | ✅ | ⚠️ | ⚠️ | ❌ |
| 가격 | $20-30/월 | $150-300/월 | $10/월 (B2C) | $50+/월 |
| 코치 맞춤형 UX | ✅✅ | ⚠️ | ❌ | ❌ |
| 한국어 지원 | ✅✅ | ❌ | ❌ | ⚠️ |

**차별화 전략**:
1. **가격**: TrainHeroic 대비 80% 저렴
2. **사용성**: 코치 워크플로우 최적화, 직관적 UI
3. **한국어**: 완벽한 한국어 인터페이스
4. **올인원**: 결제, 스케줄, 고객 관리를 한 곳에

---

## 6. 데이터 모델

### 핵심 Entity

#### User (코치)
```
id: uuid
email: string (unique)
name: string
password_hash: string
avatar_url?: string
subscription_status: 'trial' | 'active' | 'cancelled'
created_at: timestamp
```

#### Client (고객)
```
id: uuid
user_id: uuid (FK)
name: string
email?: string
phone?: string
goal: string (예: "체중 감량", "근력 증가")
height?: number (cm)
weight?: number (kg)
status: 'active' | 'inactive'
subscription_plan: 'monthly' | 'quarterly' | 'yearly'
subscription_price: number (₩)
subscription_start: date
subscription_end: date
notes?: text
created_at: timestamp
```

#### WorkoutSession (운동 세션)
```
id: uuid
client_id: uuid (FK)
workout_date: date
exercises: json (array of {name, sets, reps, weight, notes})
notes?: text
created_at: timestamp
```

#### ClientPortfolio (사진)
```
id: uuid
client_id: uuid (FK)
image_url: string
category: 'before' | 'after' | 'progress'
taken_at: date
notes?: string
created_at: timestamp
```

#### Invoice (인보이스)
```
id: uuid
client_id: uuid (FK)
amount: number
due_date: date
paid_at?: date
status: 'unpaid' | 'paid'
created_at: timestamp
```

#### Class (온라인 클래스)
```
id: uuid
user_id: uuid (FK)
title: string
scheduled_at: datetime
zoom_link?: string
capacity?: number
description?: text
created_at: timestamp
```

#### ClassAttendance (클래스 참석)
```
id: uuid
class_id: uuid (FK)
client_id: uuid (FK)
attended: boolean
feedback?: text
rating?: number
```

---

## 7. 화면 목록 (6개 이상)

### 1. 로그인 화면 (Login)
- 이메일, 비밀번호 입력
- "회원가입" 링크
- "비밀번호 재설정" 링크
- 에러 메시지 표시

### 2. 대시보드 (Dashboard)
- 총 고객 수, 활성 고객 수
- 월간 매출, 구독 갱신율
- 이번 주 스케줄 (클래스 목록)
- 최근 고객 활동
- 빈 상태 처리: 고객이 없으면 "고객을 추가하세요" 메시지

### 3. 고객 목록 (Clients)
- 활성/비활성 고객 필터
- 이름 검색
- 고객 카드: 이름, 목표, 구독 상태, 마지막 운동 날짜
- "고객 추가" 버튼
- 로딩 상태, 빈 상태 처리

### 4. 고객 상세 (Client Detail)
- 기본 정보: 이름, 이메일, 전화, 목표, 키, 체중
- 편집 버튼
- 구독 정보: 계획, 가격, 갱신일
- 최근 운동 5개
- "운동 기록" 버튼
- Before/After 사진 갤러리
- 피드백 및 메모

### 5. 운동 기록 (Workout Log)
- 고객 선택
- 운동 날짜 선택
- 운동 추가: 운동명, 세트, 반복, 무게
- 운동 삭제
- 노트 입력
- "저장" 버튼
- 유효성 검사

### 6. 고객 포트폴리오 (Portfolio)
- Before/After 사진 업로드
- 사진 날짜, 카테고리
- 타임라인 뷰
- 사진 삭제

### 7. 클래스 스케줄 (Classes)
- 클래스 목록 (날짜순)
- "클래스 생성" 버튼
- 클래스 카드: 제목, 시간, Zoom 링크, 참석자 수
- 클래스 수정/삭제
- Zoom 링크 복사

### 8. 결제 관리 (Billing)
- 활성 구독 목록
- 인보이스 히스토리
- 미납금 목록
- 고객별 매출 합계

### 9. 설정 (Settings)
- 프로필 수정 (이름, 아바타, 이메일)
- 구독 관리
- 구독 취소
- 로그아웃

---

## 8. 한국어 UI 가이드

### 용어 표준화
- "고객" (Client, 약칭 "C")
- "운동" (Workout)
- "세트" (Set)
- "반복" (Reps)
- "무게" (Weight)
- "구독" (Subscription)
- "클래스" (Class)
- "갱신" (Renewal)

### 메시지 스타일
- 버튼: "저장", "취소", "삭제", "추가", "편집", "확인"
- 플레이스홀더: "고객 이름 입력"
- 에러: "필수 항목입니다", "유효한 이메일 주소를 입력하세요"
- 성공: "저장되었습니다", "고객이 추가되었습니다"
- 확인: "정말 삭제하시겠습니까?"

### 날짜/통화 형식
- 날짜: "2026-07-02" (ISO) 또는 "2026.7.2" (표시용)
- 시간: "14:30" (24시간 형식)
- 통화: "₩123,456"

---

## 9. 기술 스택

- **프론트엔드**: Next.js 15 (App Router), TypeScript, shadcn/ui, Tailwind CSS
- **백엔드**: Next.js API Routes
- **데이터베이스**: SQLite (Drizzle ORM)
- **인증**: NextAuth.js v5 (또는 간단한 JWT)
- **결제**: Stripe API
- **파일 스토리지**: Vercel Blob (또는 로컬 파일시스템)
- **배포**: Vercel

---

## 10. 성공 기준

- [x] 6개 이상의 화면 구현
- [x] 한국어 UI 100% 적용
- [x] 대시보드 통계 표시
- [x] 고객 검색/필터
- [x] 운동 기록 기능
- [x] Before/After 사진 업로드
- [x] 구독 관리 기능
- [x] 반응형 디자인
- [x] 빈 상태, 로딩, 에러 처리
- [x] 모든 함수 200줄 이하
- [x] Repository 패턴 적용
- [x] 명시적 에러 처리
- [x] tsc/lint/build 0개 에러

---

## 11. 출시 후 로드맵 (Roadmap에서 정의)

- Sprint 0: 프로젝트 초기화
- Sprint 1: 핵심 CRUD (고객, 운동 기록)
- Sprint 2: 대시보드, 검색/필터
- Sprint 3: 결제 통합
- Sprint 4: 클래스 스케줄링
- Sprint 5: 포트폴리오 관리
- Sprint 6: 폴리시, README, 배포

---
