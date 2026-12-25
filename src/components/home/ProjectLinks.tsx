import Link from "next/link";
import { getAppLink, type AppConfig } from "@/lib/apps";
import type { Dictionary } from "@/lib/dictionary";

type Props = { app: AppConfig; base: string; dict: Dictionary };

/** 카드 전체를 덮는 기본 링크. 외부로 바로 가는 항목은 새 탭으로 연다. */
export function PrimaryLink({ app, base, dict }: Props) {
  const link = getAppLink(app, base);
  if (!link.external) {
    return (
      <Link href={link.href} className="stretched">
        {app.name}
      </Link>
    );
  }
  return (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className="stretched">
      {app.name}
      <span className="sr-only"> ({dict.site.newTab})</span>
    </a>
  );
}

/** 기본 링크와 다른 쪽(소개 페이지 또는 서비스)으로 가는 보조 링크 */
export function SecondaryLink({ app, base, dict }: Props) {
  if (getAppLink(app, base).external) {
    return (
      <Link href={`${base}/apps/${app.id}`} className="text-link">
        {dict.site.details}
        <span className="sr-only"> {app.name}</span>
      </Link>
    );
  }
  if (!app.serviceUrl) return null;
  return (
    <a href={app.serviceUrl} target="_blank" rel="noopener noreferrer" className="text-link">
      {dict.app.serviceBtn}
      <span className="sr-only">
        {" "}
        {app.name}, {dict.site.newTab}
      </span>
    </a>
  );
}
