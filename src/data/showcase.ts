// 홈 "서비스 & 프로젝트" 섹션에 올라가는 카드 목록.
// 순서대로 그려진다. 켜고 끄는 건 src/config.ts 의 homeOptions.showcase.enabled.
//
// 커버 이미지: public/showcase/ 아래에 넣고 image 에 "/showcase/<파일명>" 으로 적는다.
// 비워 두면 이름이 들어간 그라디언트 커버가 대신 그려진다. 권장 비율은 16:9 (예: 1280x720).
// 커버 대신 로고(정사각형, 워드마크)만 있다면 image 대신 logo 에 적는다. 커버 높이에 꽉 차게 가운데 놓인다.
// logoBackground 에 로고 바탕색을 적으면 커버 전체가 그 색으로 칠해져 로고가 커버를 채운 것처럼 보인다.
// 다크 모드용 로고와 바탕색이 따로 있으면 logoDark / logoBackgroundDark 에 적는다.

export interface ShowcaseItem {
  id: string;
  name: string;
  kind: "서비스" | "오픈소스";
  description: string; // 카드에 두 줄까지 보인다
  href: string; // 카드 전체가 이 주소로 새 탭에서 열린다
  linkLabel: string; // 카드 하단 링크 문구
  stack: string[];
  image?: string; // 16:9 커버. 카드 폭에 맞춰 잘라 채운다
  logo?: string; // 정사각형 로고나 워드마크. image 가 없을 때 커버 가운데에 높이를 꽉 채워 놓인다
  logoDark?: string; // 다크 모드에서 쓸 로고. 없으면 logo 를 그대로 쓴다
  logoBackground?: string; // 로고 바탕색 (CSS 색). 없으면 테마 그라디언트
  logoBackgroundDark?: string; // 다크 모드 바탕색. 없으면 logoBackground
  imageAlt?: string;
  // 블로그 안의 관련 글(시리즈 등). 있으면 카드 하단에 내부 링크로 붙는다.
  related?: { label: string; href: string };
}

export const showcaseItems: ShowcaseItem[] = [
  {
    id: "nklcbdt",
    name: "NKLCBDT.ai",
    kind: "서비스",
    description: "네카라쿠배당토 개발자 채용 공고를 한곳에 모아 실시간으로 확인하고 필터링하는 채용 정보 서비스",
    href: "https://nklcbdt-iota.vercel.app",
    linkLabel: "서비스 바로가기",
    stack: ["Kotlin", "Spring Boot", "Next.js", "PostgreSQL"],
    // nklcbdt 저장소 frontend/public/images 의 nklcbdt-lettermark.svg / nklcbdt-lettermark-neg.svg (부제 없는 글자만) 와
    // 그 앱의 라이트/다크 --background 색을 그대로 가져왔다.
    logo: "/showcase/nklcbdt.svg",
    logoDark: "/showcase/nklcbdt-dark.svg",
    logoBackground: "oklch(0.985 0.002 260)",
    logoBackgroundDark: "oklch(0.16 0.008 260)",
    imageAlt: "NKLCBDT 워드마크",
  },
  {
    id: "graphin",
    name: "graphin",
    kind: "오픈소스",
    description: "AI 코딩 에이전트를 위한 로컬 코드베이스 탐색 MCP 서버. grep 대신 검색 → 그래프 → 코드 슬라이스 3단계로 토큰을 아낀다",
    href: "https://github.com/Salvia95/graphin",
    linkLabel: "GitHub",
    stack: ["Go", "tree-sitter", "ONNX", "MCP"],
    related: { label: "측정기 시리즈", href: "/posts/series/graphin-measurement" },
  },
  {
    id: "oxygen-pi-system",
    name: "Oxygen Pi System",
    kind: "오픈소스",
    description: "작은 모델과 적은 예산으로 동작하는 Windows용 경량 코딩 에이전트. 오픈소스 pi를 작은 모델에 맞게 보정한 폐쇄망용 배포판",
    href: "https://github.com/Salvia95/oxygen-pi-system",
    linkLabel: "GitHub",
    stack: ["TypeScript", "pi", "vLLM", "Windows"],
    logo: "/showcase/oxygen-pi-system.svg",
    logoBackground: "#101B15", // 로고 SVG 의 바탕색과 같게
    imageAlt: "Oxygen Pi System 로고",
  },
  {
    id: "cozy-framework",
    name: "Cozy Framework",
    kind: "오픈소스",
    description: "폐쇄망 Windows PC에서 도는 사내 업무 도구를 위한 경량 프레임워크. 앱 하나가 실행 파일 하나로 배포되고 브라우저로 쓴다",
    href: "https://github.com/Salvia95/cozy-framework",
    linkLabel: "GitHub",
    stack: ["Spring Boot", "htmx", "MyBatis", "SQLite"],
    // cozy-framework 에는 워드마크 파일이 따로 없다. cozy-workbench 의 workbench-nav.html 에
    // 인라인으로 들어 있는 "Cozy Workbench" 워드마크에서 "Cozy" 글자만 떼어 흰색으로 칠했고,
    // 바탕은 cozy-ui favicon.svg 의 브랜드 파랑이다.
    logo: "/showcase/cozy-framework.svg",
    logoBackground: "#066fd1",
    imageAlt: "Cozy 워드마크",
  },
];
