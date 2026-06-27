-- ============================================
-- 자유 게시판 - Supabase 테이블 만들기
-- 이 내용을 Supabase의 [SQL Editor]에 그대로 붙여넣고 RUN을 누르세요.
-- ============================================

-- 1) 글을 저장할 'posts' 테이블(창고 칸) 만들기
create table if not exists posts (
  id          bigint generated always as identity primary key,  -- 글 번호 (자동 증가)
  author      text default '익명',                               -- 글쓴이
  title       text not null,                                    -- 제목
  content     text,                                             -- 내용
  created_at  timestamptz default now()                         -- 작성 시각
);

-- 2) 보안(RLS) 켜기
alter table posts enable row level security;

-- 3) 로그인 없는 연습용 게시판이라, 누구나 읽고/쓰고/고치고/지울 수 있게 허용해요.
--    (나중에 로그인 기능을 붙이면 이 정책을 더 엄격하게 바꾸면 됩니다.)
create policy "누구나 글 읽기"   on posts for select using (true);
create policy "누구나 글 쓰기"   on posts for insert with check (true);
create policy "누구나 글 수정"   on posts for update using (true) with check (true);
create policy "누구나 글 삭제"   on posts for delete using (true);
