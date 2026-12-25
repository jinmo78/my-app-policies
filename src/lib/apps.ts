import fs from "fs";
import path from "path";
import type { Locale } from "@/lib/i18n";

export interface AppFeature {
  title: string;
  desc: string;
}

export interface AppLocaleCopy {
  name: string;
  slogan: string;
  desc: string;
  features: AppFeature[];
  ageNote?: string;
}

export interface AppConfigRaw {
  id: string;
  icon: string;
  glowClass: string;
  name: string;
  slogan: string;
  desc: string;
  features: AppFeature[];
  released?: boolean;
  private?: boolean;
  appStoreUrl?: string;
  playStoreUrl?: string;
  serviceUrl?: string;
  /** 지정하면 소개 페이지 대신 serviceUrl로 바로 이동한다. */
  linkType?: "youtube" | "blog" | "game";
  screenshot?: string;
  operator?: string;
  supportEmail?: string;
  ageNote?: string;
  policies?: boolean;
  en?: Partial<AppLocaleCopy>;
}

export type AppConfig = AppConfigRaw & AppLocaleCopy;

const appsFilePath = path.join(process.cwd(), "content/apps.json");

export function getAllAppsRaw(): AppConfigRaw[] {
  try {
    const fileContents = fs.readFileSync(appsFilePath, "utf8");
    return JSON.parse(fileContents) as AppConfigRaw[];
  } catch (error) {
    console.error("Failed to read apps config:", error);
    return [];
  }
}

export function localizeApp(app: AppConfigRaw, locale: Locale): AppConfig {
  if (locale === "en" && app.en) {
    return {
      ...app,
      name: app.en.name ?? app.name,
      slogan: app.en.slogan ?? app.slogan,
      desc: app.en.desc ?? app.desc,
      features: app.en.features ?? app.features,
      ageNote: app.en.ageNote ?? app.ageNote,
    };
  }
  return {
    ...app,
    name: app.name,
    slogan: app.slogan,
    desc: app.desc,
    features: app.features,
  };
}

const releasedOrder = ["lumi", "my-scrap", "insquare", "frequency"];

// 목록에 없는 앱은 apps.json 순서대로 뒤에 둔다.
function releasedRank(id: string): number {
  const index = releasedOrder.indexOf(id);
  return index === -1 ? releasedOrder.length : index;
}

export function getAllApps(locale: Locale = "ko"): AppConfig[] {
  return getAllAppsRaw()
    .map((app) => localizeApp(app, locale))
    .sort((a, b) => {
      const releasedDiff = Number(!!b.released) - Number(!!a.released);
      if (releasedDiff !== 0) return releasedDiff;
      if (!a.released) return 0;
      return releasedRank(a.id) - releasedRank(b.id);
    });
}

export function getAppLink(app: AppConfig, base: string): { href: string; external: boolean } {
  if (app.linkType && app.serviceUrl) return { href: app.serviceUrl, external: true };
  return { href: `${base}/apps/${app.id}`, external: false };
}

export function getAppById(id: string, locale: Locale = "ko"): AppConfig | undefined {
  const app = getAllAppsRaw().find((item) => item.id === id);
  return app ? localizeApp(app, locale) : undefined;
}
