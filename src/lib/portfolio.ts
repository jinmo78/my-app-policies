import type { AppConfig } from "./apps";

const groups = {
  apps: ["lumi", "insquare", "my-scrap", "health-coach"],
  web: ["neunggok5", "my-stocks", "exercise-log", "gumson95", "jeongsan-calculator"],
  games: ["woorimal-dalin", "shooter-1941", "stairking", "three-kingdoms", "marble-runner-3d", "stat-eleven"],
  tools: ["issue-blog", "tech-blog-studio", "music-video-studio"],
  experiments: ["frequency", "night-margin"],
};

export type Category = keyof typeof groups;
export const categories = Object.keys(groups) as Category[];
export function category(id: string) {
  return categories.find(key => groups[key].includes(id)) ?? "experiments";
}

export function status(app: AppConfig) {
  return app.released ? "released" : app.private ? "private" : "comingSoon";
}

export const featured = ["lumi", "insquare", "my-scrap"];
const images: Record<string, string[]> = {
  lumi: ["lumi-scene", "lumi-home"],
  insquare: ["insquare-login", "insquare-room"],
  "my-scrap": ["scrap-folders", "scrap-ocr"],
  "neunggok5": ["neunggok5"],
  "exercise-log": ["exercise-log"],
  "my-stocks": ["my-stocks"],
  "three-kingdoms": ["three-kingdoms"],
  "stat-eleven": ["stat-eleven"],
  "marble-runner-3d": ["marble-runner-3d"],
  "issue-blog": ["blog-uncletrue"],
  "tech-blog-studio": ["blog-truelab"],
  frequency: ["yt-freq-1"],
  "night-margin": ["yt-night-1"],
  "music-video-studio": ["yt-letter-1"],
};
export function artwork(app: AppConfig) {
  if (app.screenshot) return [app.screenshot];
  const names = images[app.id] ?? [];
  return names.map(name => `/work/${name}.webp`);
}
