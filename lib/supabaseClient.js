// Supabase(온라인 창고)와 연결해주는 코드예요.
// 실제 주소와 열쇠(키)는 .env.local 파일과 Vercel 환경변수에서 가져옵니다.
// 이 파일에는 비밀 값을 직접 적지 않아요!
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
