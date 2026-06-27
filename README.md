# 자유 게시판 📝

Next.js + Supabase로 만든 첫 게시판이에요.
글쓰기·읽기·수정·삭제(**CRUD**)가 되는 기본 게시판이고, 인터넷에 배포까지 마쳤습니다.

> 🌐 **실제 사이트**: https://jayu-board.vercel.app/

비개발자가 **코드 → 데이터베이스 → GitHub → 배포**까지 한 바퀴를 직접 경험해본 학습 프로젝트입니다.

---

## 🧩 무엇으로 만들었나요?

| 도구 | 역할 | 쉬운 비유 |
|---|---|---|
| **Next.js** | 화면(웹페이지) 만들기 | 가게의 인테리어·진열대 |
| **Supabase** | 글을 저장하는 데이터베이스 | 물건을 보관하는 창고 |
| **GitHub** | 코드 보관 저장소 | 온라인 사물함 |
| **Vercel** | 인터넷에 공개(배포) | 가게를 길거리에 여는 것 |

---

## 🔤 CRUD = 게시판의 4가지 핵심 동작

게시판은 결국 이 4가지가 전부예요.

| 글자 | 뜻 | 게시판에서 | 코드 위치 |
|---|---|---|---|
| **C**reate | 만들기 | 새 글 쓰기 | `app/new/page.jsx` |
| **R**ead | 읽기 | 목록 보기 / 글 열어보기 | `app/page.jsx`, `app/posts/[id]/page.jsx` |
| **U**pdate | 고치기 | 글 수정 | `app/posts/[id]/edit/page.jsx` |
| **D**elete | 지우기 | 글 삭제 | `app/posts/[id]/page.jsx` 의 삭제 버튼 |

---

## 📁 폴더 구조

```
.
├─ app/
│  ├─ page.jsx              # 글 목록 (R)
│  ├─ new/page.jsx          # 글쓰기 (C)
│  ├─ posts/[id]/page.jsx   # 글 보기 (R) + 삭제 (D)
│  ├─ posts/[id]/edit/      # 글 수정 (U)
│  ├─ layout.jsx            # 전체 공통 틀
│  └─ globals.css           # 디자인(스타일)
├─ lib/supabaseClient.js    # Supabase(창고) 연결
├─ supabase_setup.sql       # 창고에 'posts' 테이블 만드는 SQL
└─ .env.local              # 비밀 키 (GitHub에 안 올라감)
```

---

## 🛠 내 컴퓨터에서 실행해보려면

1. **창고 만들기** — Supabase에서 `supabase_setup.sql` 내용을 SQL Editor에 붙여넣고 실행
2. **열쇠 넣기** — `.env.local` 파일을 만들고 아래처럼 채우기 (`.env.local.example` 참고)
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://여러분의주소.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=여러분의_anon_public_키
   ```
3. **실행**
   ```bash
   npm install
   npm run dev
   ```
4. 브라우저에서 http://localhost:3000 열기

---

## 🚀 배포 (이미 되어 있음)

GitHub에 코드를 올리면(`git push`) Vercel이 **자동으로** 새 버전을 인터넷에 띄웁니다.
따로 배포 버튼을 누를 필요가 없어요.

```
코드 수정 → git push → (1~2분 후) https://jayu-board.vercel.app/ 에 자동 반영
```

Vercel에는 위 두 개의 환경변수(`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`)가 설정되어 있습니다.

---

## ⚠️ 참고 (보안)

- `.env.local` 은 `.gitignore`에 들어 있어 **GitHub에 올라가지 않습니다.** 키는 Vercel 설정에 따로 넣었어요.
- 이 게시판은 **로그인이 없는 연습용**이라, 누구나 모든 글을 수정·삭제할 수 있습니다.
  진짜 서비스로 쓰려면 로그인(Supabase Auth)을 붙이고 권한(RLS) 정책을 더 엄격하게 바꾸면 됩니다.

---

## 🌱 다음에 해보면 좋은 것

- 💬 댓글 기능
- 🔐 로그인 (내 글만 수정·삭제)
- 🎨 디자인 다듬기 / 다크모드
- 📄 글이 많아지면 페이지 나누기
