import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getAllApps, getAppById } from "@/lib/apps";
import { getDictionary } from "@/lib/dictionary";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import Image from "next/image";
import { artwork } from "@/lib/portfolio";
import { Tags } from "@/components/Portfolio";

type Props = {
  params: Promise<{ lang: string; appId: string }>;
};

export async function generateStaticParams() {
  const apps = getAllApps("ko");
  return locales.flatMap((lang) =>
    apps.map((app) => ({
      lang,
      appId: app.id,
    }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang: langParam, appId } = await params;
  if (!isLocale(langParam)) return { title: "App Not Found" };
  const lang = langParam as Locale;
  const dict = getDictionary(lang);
  const app = getAppById(appId, lang);
  if (!app) return { title: "App Not Found" };
  return {
    openGraph: { title: app.name, description: app.desc },
    title: `${app.name} - ${dict.app.officialIntro}`,
    description: `${app.name} (${app.slogan}): ${app.desc}`,
  };
}

export default async function AppPage({ params }: Props) {
  const { lang: langParam, appId } = await params;
  if (!isLocale(langParam)) notFound();
  const lang = langParam as Locale;
  const dict = getDictionary(lang);
  const app = getAppById(appId, lang);
  const base = `/${lang}`;

  if (!app) notFound();

  const shots = artwork(app);
  const links = [
    [app.serviceUrl, app.linkType ? dict.home[app.linkType] : dict.app.serviceBtn],
    [app.appStoreUrl, dict.app.appStore],
    [app.playStoreUrl, dict.app.playStore],
  ];
  const art = shots.length ? shots.map(src =>
    <Image key={src} src={src} width={560} height={1060} sizes="(max-width: 700px) 75vw, 460px"
      alt={dict.app.previewAlt.replace("{name}", app.name)}/>
  ) : <span aria-hidden="true">{app.icon}</span>;

  return (
    <main id="main" className="container detail">
      <a className="back-btn" href={base + "#all"}>← {dict.site.all}</a>
      <section className="overview">
        <div>
          <Tags app={app} dict={dict}/>
          <h1>{app.name}</h1>
          <h2>{app.slogan}</h2>
          <p>{app.desc}</p>
          <div className="actions">
            {links.map(([href,label]) => href &&
              <a key={href} href={href} className="btn" target="_blank" rel="noopener noreferrer">{label} ↗</a>
            )}
          </div>
        </div>
        {app.screenshot && app.serviceUrl
          ? <a className="preview" href={app.serviceUrl} target="_blank" rel="noopener noreferrer">{art}</a>
          : <div className={"preview " + app.id}>{art}</div>}
      </section>
      <section className="block">
        <h2>{dict.app.featuresTitle}</h2>
        <div className="features">
          {app.features.map((feature, index) =>
            <article key={feature.title}>
              <small>0{index + 1}</small>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </article>
          )}
        </div>
      </section>
      {app.policies !== false && <section className="block">
        <h2>{dict.app.policyTitle}</h2>
        <p>{dict.app.policyDesc}</p>
        <div className="actions">
          <a className="btn" href={base + "/apps/" + app.id + "/privacy"}>{dict.app.privacyBtn} →</a>
          <a className="btn" href={base + "/apps/" + app.id + "/terms"}>{dict.app.termsBtn} →</a>
        </div>
      </section>}
      {(app.operator || app.supportEmail || app.ageNote) && <section className="block">
        <h2>{dict.app.supportTitle}</h2>
        {app.operator && <p>{dict.app.operatorLabel} · {app.operator}</p>}
        {app.supportEmail && <p>{dict.app.emailLabel} · <a href={"mailto:" + app.supportEmail}>{app.supportEmail}</a></p>}
        {app.ageNote && <p>{app.ageNote}</p>}
      </section>}
    </main>
  );
}
