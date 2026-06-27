# 자유 게시판 📝

Next.js + Supabase로 만든 첫 게시판이에요. 글쓰기·읽기·수정·삭제(CRUD)가 됩니다.

## 무엇으로 만들었나요?

- **Next.js** — 화면(웹페이지)
- **Supabase** — 글이 저장되는 온라인 창고(데이터베이스)
- **GitHub** — 코드 보관 저장소
- **Vercel** — 인터넷에 공개(배포)

## CRUD = 게시판의 4가지 핵심 동작

| 글자 | 뜻 | 게시판에서 | 파일 |
|---|---|---|---|
| **C**reate | 만들기 | 새 글 쓰기 | `app/new/page.jsx` |
| **R**ead | 읽기 | 목록·글 보기 | `app/page.jsx`, `app/posts/[id]/page.jsx` |
| **U**pdate | 고치기 | 글 수정 | `app/posts/[id]/edit/page.jsx` |
| **D**elete | 지우기 | 글 삭제 | `app/posts/[id]/page.jsx` 의 삭제 버튼 |

## 처음 실행하려면

1. `supabase_setup.sql` 의 내용을 Supabase의 SQL Editor에 붙여넣고 실행 (테이블 생성)
2. `.env.local` 파일에 Supabase 주소와 키 입력 (`.env.local.example` 참고)
3. 터미널에서:
   ```
   npm install
   npm run dev
   ```
4. 브라우저에서 http://localhost:3000 열기

## 환경변수 (비밀 값)

- `NEXT_PUBLIC_SUPABASE_URL` — Supabase 프로젝트 URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase anon public 키

> ⚠️ `.env.local` 파일은 `.gitignore`에 들어 있어 GitHub에 올라가지 않아요. 키는 Vercel 설정에 따로 넣습니다.
