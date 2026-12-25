import type { AppConfig } from "@/lib/apps";

/**
 * content/apps.json은 그대로 두고, 화면에 필요한 분류와 이미지만 여기에서 정한다.
 * 여기에 없는 앱도 "tools" 분류와 아이콘으로 표시되므로 목록에서 빠지지 않는다.
 */
export type Category = "apps" | "web" | "games" | "tools";
export const categories: Category[] = ["apps", "web", "games", "tools"];

/** 상단 메뉴에서 활성으로 표시할 구역 */
export type NavKey = "home" | "apps" | "games" | "content" | "about";

export interface Shot {
  src: string;
  width: number;
  height: number;
}

const categoryById: Record<string, Category> = {
  lumi: "apps",
  "my-scrap": "apps",
  insquare: "apps",
  "health-coach": "apps",
  "jeongsan-calculator": "web",
  neunggok5: "web",
  "my-stocks": "web",
  "exercise-log": "web",
  gumson95: "web",
  "three-kingdoms": "games",
  "marble-runner-3d": "games",
  "stat-eleven": "games",
  "woorimal-dalin": "games",
  "shooter-1941": "games",
  stairking: "games",
  "issue-blog": "tools",
  "tech-blog-studio": "tools",
  "music-video-studio": "tools",
  "night-margin": "tools",
  frequency: "tools",
};

const shot = (name: string, width: number, height: number): Shot => ({
  src: `/work/${name}.webp`,
  width,
  height,
});
const videos = (name: string) => [1, 2, 3].map((n) => shot(`yt-${name}-${n}`, 960, 540));

/** 실제 서비스 화면, 영상 썸네일, 블로그 대표 이미지만 넣는다. */
const shotsById: Record<string, Shot[]> = {
  lumi: [shot("lumi-scene", 560, 1134), shot("lumi-home", 560, 1134)],
  insquare: [shot("insquare-room", 560, 1005), shot("insquare-login", 560, 983)],
  "my-scrap": [shot("scrap-folders", 560, 996), shot("scrap-ocr", 560, 983)],
  "woorimal-dalin": [{ src: "/apps/woorimal-dalin.png", width: 840, height: 1800 }],
  neunggok5: [shot("neunggok5", 1280, 800)],
  "my-stocks": [shot("my-stocks", 488, 975)],
  "exercise-log": [shot("exercise-log", 488, 975)],
  "three-kingdoms": [shot("three-kingdoms", 880, 1000)],
  "marble-runner-3d": [shot("marble-runner-3d", 1280, 800)],
  "stat-eleven": [shot("stat-eleven", 1280, 800)],
  frequency: videos("freq"),
  "music-video-studio": videos("letter"),
  "night-margin": [1, 2, 3].map((n) => shot(`yt-night-${n}`, 404, 720)),
  "issue-blog": [shot("blog-uncletrue", 560, 560)],
  "tech-blog-studio": [shot("blog-truelab", 256, 256)],
};

const avatarById: Record<string, Shot> = {
  frequency: shot("av-freq", 240, 240),
  "music-video-studio": shot("av-letter", 240, 240),
  "night-margin": shot("av-night", 240, 240),
};

export const featuredIds = ["lumi", "insquare", "my-scrap", "woorimal-dalin"];

export function getCategory(app: AppConfig): Category {
  return categoryById[app.id] ?? (app.linkType === "game" ? "games" : "tools");
}

export function getShots(id: string): Shot[] {
  return shotsById[id] ?? [];
}

export function getAvatar(id: string): Shot | undefined {
  return avatarById[id];
}

export function getStatus(app: AppConfig): "released" | "private" | "comingSoon" {
  if (app.released) return "released";
  return app.private ? "private" : "comingSoon";
}

/** 스토어 주소가 있는 플랫폼만 표시한다. */
export function getPlatforms(app: AppConfig): string[] {
  return [app.appStoreUrl && "iOS", app.playStoreUrl && "Android"].filter(
    (value): value is string => Boolean(value)
  );
}

export function getNavKey(app: AppConfig): NavKey {
  const category = getCategory(app);
  if (category === "games") return "games";
  return category === "tools" ? "content" : "apps";
}
