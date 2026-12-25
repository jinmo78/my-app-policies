import { getAllApps, getAppLink } from "@/lib/apps";
import { getDictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/i18n";

export default function Footer({lang}: {lang: Locale}) {
  const apps = getAllApps(lang);
  const email = apps.find(app => app.supportEmail)?.supportEmail;
  const dict = getDictionary(lang);
  return <footer className="container">
    <details>
      <summary>{dict.footer.apps}</summary>
      <div className="footerLinks">{apps.map(app => {
        const link = getAppLink(app, "/" + lang);
        return <a key={app.id} href={link.href} target={link.external ? "_blank" : undefined} rel="noopener noreferrer">{app.name}</a>;
      })}</div>
    </details>
    <div className="bottom">
      <span>© 2026 <strong>John.k</strong> {dict.footer.rights}</span>
      <a href={"mailto:" + email}>{email}</a>
      <a href="#top">{dict.site.top} ↑</a>
    </div>
  </footer>;
}
