"use client";

// [C = Create · 만들기] 새 글을 쓰는 화면이에요.
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { supabase } from "../../lib/supabaseClient";

export default function NewPostPage() {
  const router = useRouter();
  const [author, setAuthor] = useState("");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) {
      setError("제목을 입력해 주세요.");
      return;
    }
    setSaving(true);
    setError("");

    // posts 창고에 새 글을 한 줄 추가해요.
    const { error } = await supabase.from("posts").insert({
      author: author.trim() || "익명",
      title: title.trim(),
      content: content.trim(),
    });

    if (error) {
      setError(error.message);
      setSaving(false);
    } else {
      // 다 쓰면 목록으로 돌아가요.
      router.push("/");
      router.refresh();
    }
  }

  return (
    <main>
      <Link href="/" className="back-link">
        ← 목록으로
      </Link>
      <div className="header">
        <h1>글쓰기</h1>
      </div>

      {error && <div className="error">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="field">
          <label>이름 (안 적으면 '익명')</label>
          <input
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="익명"
          />
        </div>
        <div className="field">
          <label>제목</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="제목을 입력하세요"
          />
        </div>
        <div className="field">
          <label>내용</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="내용을 입력하세요"
          />
        </div>
        <div className="btn-row">
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? "저장 중…" : "등록하기"}
          </button>
          <Link href="/" className="btn">
            취소
          </Link>
        </div>
      </form>
    </main>
  );
}
