import Image from "next/image";
import type { AppConfig } from "@/lib/apps";
import type { Dictionary } from "@/lib/dictionary";
import { artwork, category, featured, status } from "@/lib/portfolio";
import ProjectFilter from "./ProjectFilter";

type Props = {apps: AppConfig[]; base: string; dict: Dictionary};

export function Hero({site}: {site: Dictionary["site"]}) {
  return <section className="hero" id="home">
    <div>
      <p className="eyebrow">{site.role}</p>
      <h1>{site.title.map(line => <span key={line}>{line} </span>)}</h1>
      <p className="intro">{site.intro}</p>
      <p className="bio">{site.bio}</p>
      <div className="actions">
        <a className="btn primary" href="#projects">{site.explore} <span aria-hidden="true">↓</span></a>
        <a className="btn" href="#about">{site.about} <span aria-hidden="true">↗</span></a>
      </div>
    </div>
    <figure aria-hidden="true">
      <Image src="/form.webp" width={1200} height={1184} alt="" preload unoptimized/>
      <i/><i/><i/><i/>
      <figcaption>{site.figure}</figcaption>
    </figure>
  </section>;
}

export function Tags({app, dict}: {app: AppConfig; dict: Dictionary}) {
  const state = status(app);
  return <div className="tags">
    {dict.site.categories[category(app.id)]}
    <span className={state}>{dict.home[state]}</span>
  </div>;
}

export function Featured({apps, base, dict}: Props) {
  return <section className="block" id="projects">
    <div className="heading">
      <h2>{dict.site.featured}</h2>
      <a href="#all">{dict.site.view} <span>↘</span></a>
    </div>
    <div className="bento">
      {featured.map(id => {
        const app = apps.find(a => a.id === id);
        if (!app) return null;
        return <a key={id} href={base + "/apps/" + id} className={"tile " + id}>
          <Tags app={app} dict={dict}/>
          <h3>{app.name}</h3>
          <p>{app.slogan}</p>
          <span className="round" aria-hidden="true">↗</span>
          <div className="phones">
            {artwork(app).slice(0,id === "lumi" ? 2 : 1).map(src =>
              <Image key={src} src={src} alt="" width={560} height={1100} sizes="(max-width: 700px) 45vw, 260px" />
            )}
          </div>
        </a>;
      })}
    </div>
  </section>;
}

export function Projects({apps, base, dict}: Props) {
  const items = apps.map(app => {
    const image = artwork(app)[0];
    const card = <article>
      {image ? <Image width={74} height={74} src={image} alt=""/> : <div className="icon" aria-hidden="true">{app.icon}</div>}
      <div>
        <Tags app={app} dict={dict}/>
        <h3><a href={base + "/apps/" + app.id}>{app.name}</a></h3>
        <p>{app.slogan}</p>
      </div>
      {app.serviceUrl && <a className="out" href={app.serviceUrl} target="_blank" rel="noopener noreferrer"
        aria-label={app.name + " · " + (app.linkType ? dict.home[app.linkType] : dict.app.serviceBtn)}>↗</a>}
    </article>;
    return {id:app.id, group:category(app.id), card};
  });
  return <section id="all" data-nav="projects" className="block">
    <h2>{dict.site.all} <sup>{apps.length}</sup></h2>
    <ProjectFilter labels={dict.site.categories} title={dict.site.filter} items={items}/>
  </section>;
}

export function Channels({apps, dict}: Props) {
  return <section id="content" className="block">
    <h2>{dict.site.channels}</h2>
    <div className="channels">
      {(["youtube", "blog", "creative"] as const).map(group =>
        <div key={group}>
          <h3>{dict.site[group]}</h3>
          {apps.filter(app => app.id === "music-video-studio" ? group === "creative" : app.linkType === group).map(app =>
            <a key={app.id} href={app.serviceUrl} target="_blank" rel="noopener noreferrer">
              <Image src={artwork(app)[0]} alt="" width={72} height={72}/>
              <div><strong>{app.name}</strong><p>{app.slogan}</p></div>
              <span>↗</span>
            </a>
          )}
        </div>
      )}
    </div>
  </section>;
}

export function About({site}: {site: Dictionary["site"]}) {
  return <section id="about" className="block">
    <h2>{site.about}</h2>
    <div>
      <p>{site.statement}</p>
      <ul>{site.stack.map(item => <li key={item}>{item}</li>)}</ul>
    </div>
  </section>;
}
