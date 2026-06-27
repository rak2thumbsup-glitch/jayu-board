"use client";

// [R = Read · 읽기] 글 하나를 자세히 보는 화면 + [D = Delete · 지우기] 버튼
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "../../../lib/supabaseClient";

export default function PostDetailPage({ params }) {
  const router = useRouter();
  const { id } = params;
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadPost() {
      const { data, error } = await supabase
        .from("posts")
        .select("*")
        .eq("id", id)
        .single();

      if (error) {
        setError(error.message);
      } else {
        setPost(data);
      }
      setLoading(false);
    }
    loadPost();
  }, [id]);

  async function handleDelete() {
    // 실수로 지우는 걸 막기 위해 한 번 물어봐요.
    const ok = window.confirm("정말 이 글을 삭제할까요? 되돌릴 수 없어요.");
    if (!ok) return;

    const { error } = await supabase.from("posts").delete().eq("id", id);
    if (error) {
      setError(error.message);
    } else {
      router.push("/");
      router.refresh();
    }
  }

  if (loading) return <div className="notice">불러오는 중…</div>;
  if (error) return <div className="error">{error}</div>;
  if (!post) return <div className="empty">글을 찾을 수 없어요.</div>;

  return (
    <main>
      <Link href="/" className="back-link">
        ← 목록으로
      </Link>
      <article className="post-card">
        <h2>{post.title}</h2>
        <p className="meta">
          {post.author || "익명"} ·{" "}
          {new Date(post.created_at).toLocaleString("ko-KR")}
        </p>
        <div className="body">{post.content}</div>

        <div className="btn-row">
          <Link href={`/posts/${post.id}/edit`} className="btn">
            수정
          </Link>
          <button onClick={handleDelete} className="btn btn-danger">
            삭제
          </button>
        </div>
      </article>
    </main>
  );
}
