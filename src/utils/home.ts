import type { CollectionEntry } from "astro:content";
import type { CarouselSlide } from "@/components/FeatureCarousel.astro";
import { optimizePostImagePath } from "@/utils/images";
import { shouldShowPost } from "@/utils/markdown";
import { getSeriesList, seriesHref } from "@/utils/series";

type PostEntry = CollectionEntry<"posts">;

// frontmatter 날짜는 UTC 자정으로 들어오므로 UTC 기준으로 찍어야 하루 밀리지 않는다.
function formatDot(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, "0");
  const d = String(date.getUTCDate()).padStart(2, "0");
  return `${y}.${m}.${d}`;
}

// image 필드가 비어 있거나 [[cover.png]] 형태인 경우를 정리한다.
function cleanImage(raw: unknown): string | null {
  let value = Array.isArray(raw) ? raw[0] : raw;
  if (typeof value !== "string") return null;
  value = value.trim();
  if (!value) return null;
  if (value.startsWith("[[") && value.endsWith("]]")) value = value.slice(2, -2);
  return value;
}

/**
 * 홈 상단 캐러셀에 올릴 "최근 등록된 글" 슬라이드.
 *
 * 시리즈 편들은 날짜가 몰려 있어서 그대로 최신순으로 자르면 한 시리즈가
 * 캐러셀을 다 차지한다. 그래서 시리즈는 한 장(시리즈 랜딩 페이지)으로 접고,
 * 마지막 편 날짜를 그 시리즈의 등록일로 본다. 시리즈에 속하지 않은 단편 글은
 * 각자 한 장씩 차지한다.
 */
export function getLatestCarouselSlides(
  allPosts: PostEntry[],
  isDev: boolean,
  limit: number
): CarouselSlide[] {
  const series = getSeriesList(allPosts, isDev);
  const memberIds = new Set(series.flatMap((s) => s.members.map((m) => m.id)));
  const seriesDirs = series.map((s) => `${s.slug}/`);

  const items: Array<{ date: Date; slide: CarouselSlide }> = [];

  for (const s of series) {
    // 시리즈 제목은 길어서 그라디언트 위 큰 글자로는 첫 편의 첫 태그를 쓴다
    const seriesTag = s.members.find((m) => m.data.tags?.length)?.data.tags?.[0];
    items.push({
      date: s.latest,
      slide: {
        href: seriesHref(s.slug),
        eyebrow: `시리즈 · ${s.count}개 글 · ${formatDot(s.latest)}`,
        title: s.title,
        summary: s.summary,
        imageUrl: s.imageUrl,
        imageAlt: s.imageAlt,
        fallbackLabel: seriesTag ? `#${seriesTag}` : undefined,
      },
    });
  }

  const standalone = allPosts.filter(
    (p) =>
      shouldShowPost(p as any, isDev) &&
      !memberIds.has(p.id) &&
      // 숨겨진(draft) 편도 시리즈 폴더 안에 있으면 단편으로 새어 나오지 않게 막는다
      !seriesDirs.some((dir) => p.id.startsWith(dir))
  );

  for (const post of standalone) {
    const image = cleanImage(post.data.image);
    const firstTag = post.data.tags?.[0];
    items.push({
      date: post.data.date,
      slide: {
        href: `/posts/${post.id}`,
        eyebrow: firstTag ? `${firstTag} · ${formatDot(post.data.date)}` : formatDot(post.data.date),
        title: post.data.title,
        summary: post.data.description ?? undefined,
        imageUrl: image ? optimizePostImagePath(image, undefined, post.id) : null,
        imageAlt: post.data.imageAlt || post.data.title,
        fallbackLabel: firstTag ? `#${firstTag}` : undefined,
      },
    });
  }

  return items
    .sort((a, b) => b.date.getTime() - a.date.getTime())
    .slice(0, limit)
    .map((i) => i.slide);
}
