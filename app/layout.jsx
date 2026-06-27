import "./globals.css";

// 브라우저 탭에 보이는 제목과 설명이에요.
export const metadata = {
  title: "자유 게시판",
  description: "Next.js와 Supabase로 만든 첫 게시판",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>
        <div className="container">{children}</div>
      </body>
    </html>
  );
}
