"use client";

// [R = Read · 읽기] 글 목록을 보여주는 첫 화면이에요.
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../lib/supabaseClient";

export default function HomePage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadPosts() {
      // posts 창고에서 글을 최신순으로 가져와요.
      const { data, error } = await supabase
        .from("posts")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        setError(error.message);
      } else {
        setPosts(data || []);
      }
      setLoading(false);
    }
    loadPosts();
  }, []);

  return (
    <main>
      <div className="header">
        <h1>
          <Link href="/">자유 게시판</Link>
        </h1>
        <Link href="/new" className="btn btn-primary">
          글쓰기
        </Link>
      </div>

      {error && (
        <div className="error">
          글을 불러오지 못했어요: {error}
          <br />
          (Supabase 연결이나 테이블 설정을 확인해 주세요)
        </div>
      )}

      {loading ? (
        <div className="notice">불러오는 중…</div>
      ) : posts.length === 0 ? (
        <div className="empty">
          아직 글이 없어요. <br />
          오른쪽 위 <b>글쓰기</b> 버튼으로 첫 글을 남겨보세요! ✍️
        </div>
      ) : (
        <ul className="post-list">
          {posts.map((post) => (
            <li key={post.id} className="post-item">
              <Link href={`/posts/${post.id}`}>
                <p className="title">{post.title}</p>
                <p className="meta">
                  {post.author || "익명"} ·{" "}
                  {new Date(post.created_at).toLocaleString("ko-KR")}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
