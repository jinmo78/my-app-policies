import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPolicyContent } from "@/lib/markdown";
import { getAllApps, getAppById } from "@/lib/apps";
import { getDictionary, t } from "@/lib/dictionary";
import { isLocale, locales, type Locale } from "@/lib/i18n";

type Props = {
  params: Promise<{ lang: string; appId: string; policyType: string }>;
};

export async function generateStaticParams() {
  const apps = getAllApps("ko");
  const policyTypes = ["privacy", "terms"];
  const paths = [];
  for (const lang of locales) {
    for (const app of apps) {
      if (app.policies === false) continue;
      for (const policyType of policyTypes) {
        paths.push({ lang, appId: app.id, policyType });
      }
    }
  }
  return paths;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang: langParam, appId, policyType } = await params;
  if (!isLocale(langParam)) return {};
  const lang = langParam as Locale;
  const dict = getDictionary(lang);
  const app = getAppById(appId, lang);
  const appName = app ? app.name : appId;
  const typeText =
    policyType === "privacy" ? dict.policy.privacyTitle : dict.policy.termsTitle;

  return {
    title: `${appName} - ${typeText}`,
    description: t(dict.policy.metaDesc, { app: appName, type: typeText }),
  };
}

export default async function PolicyPage({ params }: Props) {
  const { lang: langParam, appId, policyType } = await params;
  if (!isLocale(langParam)) notFound();
  const lang = langParam as Locale;
  const dict = getDictionary(lang);
  const app = getAppById(appId, lang);
  if (app?.policies === false) notFound();
  const data = await getPolicyContent(appId, policyType, lang);

  if (!data) notFound();
  const appName = app ? app.name : appId;
  const base = `/${lang}`;

  const toc = (
    <ol>
      {data.headings.map((heading) => (
        <li key={heading.id}>
          <a href={`#${heading.id}`}>{heading.text}</a>
        </li>
      ))}
    </ol>
  );

  return (
    <main id="main" className="container">
      <Link href={`${base}/apps/${appId}`} className="back-link">
        {t(dict.policy.back, { app: appName })}
      </Link>

      <div className="policy">
        <aside className="policy-side">
          <p>{t(dict.policy.officialDoc, { app: appName })}</p>
          {data.date && (
            <p>
              <time dateTime={data.date.iso}>
                {t(dict.policy[data.date.kind], { date: data.date.text })}
              </time>
            </p>
          )}
          {data.headings.length > 1 && (
            <>
              <nav className="toc" aria-label={dict.site.toc}>
                {toc}
              </nav>
              <details className="toc-mobile">
                <summary>{dict.site.toc}</summary>
                {toc}
              </details>
            </>
          )}
        </aside>
        <article className="prose" dangerouslySetInnerHTML={{ __html: data.contentHtml }} />
      </div>
    </main>
  );
}
