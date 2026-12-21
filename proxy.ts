import { NextResponse, type NextRequest } from "next/server";
import { publishedGuides } from "./app/published-guides";

const slugs = new Set(Object.values(publishedGuides));

export const config = {
  matcher: ["/champions/:slug", "/en/champions/:slug"],
};

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const slug = url.pathname.split("/").at(-1) ?? "";
  if (slugs.has(slug)) return NextResponse.next();

  // 정적 페이지가 스트리밍되기 전에 없는 공략을 404 경로로 보낸다.
  url.pathname = url.pathname.startsWith("/en/") ? "/en/404" : "/404";
  return NextResponse.rewrite(url, { status: 404 });
}
