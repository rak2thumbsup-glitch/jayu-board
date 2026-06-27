"use client";

// [U = Update · 고치기] 이미 쓴 글을 수정하는 화면이에요.
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "../../../../lib/supabaseClient";

export default function EditPostPage({ params }) {
  const router = useRouter();
  const { id } = params;
  const [author, setAuthor] = useState("");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // 기존 내용을 먼저 불러와 칸에 채워 넣어요.
  useEffect(() => {
    async function loadPost() {
      const { data, error } = await supabase
        .from("posts")
        .select("*")
        .eq("id", id)
        .single();

      if (error) {
        setError(error.message);
      } else if (data) {
        setAuthor(data.author || "");
        setTitle(data.title || "");
        setContent(data.content || "");
      }
      setLoading(false);
    }
    loadPost();
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) {
      setError("제목을 입력해 주세요.");
      return;
    }
    setSaving(true);
    setError("");

    // 해당 글의 내용을 새 값으로 바꿔요.
    const { error } = await supabase
      .from("posts")
      .update({
        author: author.trim() || "익명",
        title: title.trim(),
        content: content.trim(),
      })
      .eq("id", id);

    if (error) {
      setError(error.message);
      setSaving(false);
    } else {
      router.push(`/posts/${id}`);
      router.refresh();
    }
  }

  if (loading) return <div className="notice">불러오는 중…</div>;

  return (
    <main>
      <Link href={`/posts/${id}`} className="back-link">
        ← 글로 돌아가기
      </Link>
      <div className="header">
        <h1>글 수정</h1>
      </div>

      {error && <div className="error">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="field">
          <label>이름</label>
          <input value={author} onChange={(e) => setAuthor(e.target.value)} />
        </div>
        <div className="field">
          <label>제목</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} />
        </div>
        <div className="field">
          <label>내용</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        </div>
        <div className="btn-row">
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? "저장 중…" : "수정 완료"}
          </button>
          <Link href={`/posts/${id}`} className="btn">
            취소
          </Link>
        </div>
      </form>
    </main>
  );
}
