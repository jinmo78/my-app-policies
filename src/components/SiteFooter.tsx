import { getAllApps } from "@/lib/apps";
import { getDictionary } from "@/lib/dictionary";
import type { Locale } from "@/lib/i18n";

export default function SiteFooter({ lang }: { lang: Locale }) {
  const dict = getDictionary(lang);
  const apps = getAllApps(lang);
  const base = `/${lang}`;
  const email = apps.find((app) => app.supportEmail)?.supportEmail;
  const channels = (type: "blog" | "youtube") => apps.filter((app) => app.linkType === type);

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href={base} className="wordmark">
              John<span>.</span>k
            </a>
            {email && (
              <a href={`mailto:${email}`} className="footer-mail">
                {email}
              </a>
            )}
          </div>
          <nav aria-label={dict.site.footerSections}>
            <h2>{dict.site.footerSections}</h2>
            {(["apps", "games", "content", "about"] as const).map((key) => (
              <a key={key} href={`${base}#${key}`}>
                {dict.site.nav[key]}
              </a>
            ))}
          </nav>
          {(["blog", "youtube"] as const).map((type) => (
            <nav key={type} aria-label={dict.site.channelTypes[type]}>
              <h2>{dict.site.channelTypes[type]}</h2>
              {channels(type).map((app) => (
                <a key={app.id} href={app.serviceUrl} target="_blank" rel="noopener noreferrer">
                  {app.name}
                </a>
              ))}
            </nav>
          ))}
        </div>
        <p className="footer-copy">
          &copy; 2026 John.k. {dict.footer.rights}
        </p>
      </div>
    </footer>
  );
}
