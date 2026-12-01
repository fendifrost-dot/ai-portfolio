import { useEffect, useRef, useState } from "react";
import { badges, themes, tools, type ThemeId, type Tool } from "./data/tools.ts";
import { austinDays, methodSteps, statNote, stats, story, workshop } from "./data/site.ts";
import { videoLine, videos, type VideoEntry } from "./data/videos.ts";
import { useReveal } from "./useReveal.ts";

const links = [
  ["#work", "Work"],
  ["#method", "Method"],
  ["#story", "Story"],
  ["#austin", "Austin"],
  ["#picture", "Picture"],
  ["#contact", "Contact"],
] as const;

function orderedBadges(tool: Tool): Tool["builtWith"] {
  return badges.filter((badge) => tool.builtWith.includes(badge));
}

function AccessLine({ tool }: { tool: Tool }) {
  if (tool.access === "public" && tool.href && tool.linkLabel) {
    return (
      <p className="access">
        <a href={tool.href} target="_blank" rel="noreferrer">
          {tool.linkLabel}
          <span className="sr"> (opens in a new tab)</span>
        </a>
      </p>
    );
  }
  if (tool.access === "private-demo") {
    return <p className="access">Private demo on request</p>;
  }
  if (tool.access === "demo-on-request") {
    return <p className="access">Demo on request</p>;
  }
  return <p className="access">Public site. The organization is not named on this page.</p>;
}

function Film({ entry, eager = false }: { entry: VideoEntry; eager?: boolean }) {
  const frame = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(eager);

  useEffect(() => {
    if (eager) return;
    const node = frame.current;
    if (!node || !("IntersectionObserver" in window)) {
      setReady(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((item) => item.isIntersecting)) {
          setReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [eager]);

  return (
    <div className={entry.frame === "portrait" ? "frame-9" : "frame-16"} ref={frame}>
      <video
        controls
        playsInline
        preload={eager ? "metadata" : "none"}
        poster={entry.poster}
        src={ready ? entry.src : undefined}
        aria-label={`${entry.title}. ${entry.kicker}`}
      />
    </div>
  );
}

export function Portfolio() {
  useReveal();
  const [theme, setTheme] = useState<ThemeId | "all">("all");
  const visibleThemes = themes.filter((item) => theme === "all" || item.id === theme);
  const ticker = [
    "Boltz Automotive",
    "Continuum Capital",
    "Be More Modest",
    "Runway Music",
    "Chicago",
    "Austin",
  ];

  return (
    <>
      <a className="skip" href="#work">
        Skip to the work
      </a>
      <header className="topbar">
        <a className="mark" href="#top">
          <b>FF</b>
          <span>Fendi Frost</span>
        </a>
        <nav aria-label="Page">
          {links.map(([href, label]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
      </header>
      <main id="top">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-grid">
            <div>
              <p className="eyebrow">OpenAI OpenWorks · Austin</p>
              <h1 id="hero-title">
                Terrence
                <br />
                Cleveland
                <span className="name">Fendi Frost</span>
              </h1>
              <p className="dek">
                An independent artist, producer, and owner in Chicago and Austin. He runs an auto
                shop, a credit and capital practice, a clothing line, and a music career. He builds
                the working software those businesses use, with AI, and he can sit with another
                owner and teach them the same loop.
              </p>
              <div className="cta-row">
                <a className="btn solid" href="#work">
                  See the {tools.length} tools
                </a>
                <a className="btn ghost" href="#story">
                  The garage story
                </a>
              </div>
            </div>
            <figure className="portrait">
              <img
                src="/images/hero-portrait.svg"
                width={800}
                height={1000}
                alt="Portrait slot for Terrence Cleveland. A photograph has not been placed yet."
              />
              <figcaption>
                <span>Chicago</span>
                <span>Austin</span>
              </figcaption>
            </figure>
          </div>
          <div className="marquee" aria-hidden="true">
            <div className="marquee-track">
              {[0, 1].map((copy) => (
                <span key={copy}>
                  {ticker.map((item) => (
                    <span key={`${copy}-${item}`}>
                      {item} <span className="dot"> · </span>
                    </span>
                  ))}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="work" aria-labelledby="work-title">
          <div className="wrap">
            <div className="section-head reveal">
              <h2 id="work-title">The work</h2>
              <p>
                {tools.length} working tools and sites. Each one is described from the record of
                what it does. Where a measured result was never written down, the card says what the
                tool does, and it does not invent a number.
              </p>
            </div>
            <ul className="filters">
              <li>
                <button
                  type="button"
                  aria-pressed={theme === "all"}
                  onClick={() => setTheme("all")}
                >
                  All · {tools.length}
                </button>
              </li>
              {themes.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-pressed={theme === item.id}
                    onClick={() => setTheme(item.id)}
                  >
                    {item.title}
                  </button>
                </li>
              ))}
            </ul>
            {visibleThemes.map((item) => {
              const group = tools.filter((tool) => tool.theme === item.id);
              return (
                <div className="chapter" key={item.id} id={`theme-${item.id}`}>
                  <div className="chapter-kicker">
                    <em>{item.index}</em>
                    <div>
                      <h3 className="theme-title">{item.title}</h3>
                      <p className="lede">{item.lede}</p>
                    </div>
                  </div>
                  {group.map((tool) => (
                    <article className="tool" key={tool.id} id={tool.id}>
                      <img src={`/images/tools/${tool.id}.svg`} width={800} height={500} alt="" />
                      <div>
                        <h3>{tool.name}</h3>
                        <div className="tool-grid">
                          <div>
                            <h4>The problem</h4>
                            <p>{tool.problem}</p>
                          </div>
                          <div>
                            <h4>What it does</h4>
                            <p>{tool.does}</p>
                          </div>
                          <div className="span-2">
                            <h4>Key features</h4>
                            <ul>
                              {tool.features.map((feature) => (
                                <li key={feature}>{feature}</li>
                              ))}
                            </ul>
                            <h4>Built with</h4>
                            <ul className="badges">
                              {orderedBadges(tool).map((badge) => (
                                <li key={badge}>{badge}</li>
                              ))}
                            </ul>
                            <AccessLine tool={tool} />
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              );
            })}
          </div>
        </section>

        <section id="method" aria-labelledby="method-title">
          <div className="wrap reveal">
            <div className="section-head">
              <h2 id="method-title">How I build with AI</h2>
              <p>
                The same four moves, whether the job is a text at the garage or a dispute deadline.
                Plan it in words. Get a screen. Make the rules strict. Then let an agent run the
                repeatable part, with a person on approve.
              </p>
            </div>
            <div className="split">
              <div className="steps">
                {methodSteps.map((step) => (
                  <article className="step" key={step.index}>
                    <em>{step.index}</em>
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </article>
                ))}
              </div>
              <figure className="side-figure">
                <img
                  src="/images/section-method.svg"
                  width={1600}
                  height={1000}
                  alt="Image slot for the build method. A graphic has not been placed yet."
                />
                <figcaption>Slot · method</figcaption>
              </figure>
            </div>
            <div className="stats">
              {stats.map((stat) => (
                <p className="stat" key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </p>
              ))}
            </div>
            <p className="note">{statNote}</p>
          </div>
        </section>

        <section id="story" aria-labelledby="story-title">
          <div className="wrap reveal">
            <div className="split">
              <div className="story-copy">
                <p className="eyebrow">{story.kicker}</p>
                <h2 id="story-title">{story.title}</h2>
                <p className="pull">{story.lede}</p>
                <div className="columns">
                  <div className="panel">
                    <h3>Before</h3>
                    <p>{story.before}</p>
                  </div>
                  <div className="panel">
                    <h3>What the desk does</h3>
                    <p>{story.after}</p>
                  </div>
                </div>
                <div className="columns">
                  <div className="panel">
                    <h3>What changed</h3>
                    <p>{story.change}</p>
                  </div>
                  <div className="panel">
                    <h3>What he would teach</h3>
                    <p>{story.teach}</p>
                  </div>
                </div>
              </div>
              <figure className="side-figure">
                <img
                  src="/images/section-story.svg"
                  width={1600}
                  height={1200}
                  alt="Image slot for the auto shop story. A photograph has not been placed yet."
                />
                <figcaption>Slot · Boltz Automotive</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section id="austin" aria-labelledby="austin-title">
          <div className="wrap reveal">
            <div className="section-head">
              <h2 id="austin-title">What I would do for Austin small businesses</h2>
              <p>
                OpenWorks is four days a month with the owner, plus one workshop. This is how I
                would spend those four days.
              </p>
            </div>
            <div className="split">
              <div>
                <div className="days">
                  {austinDays.map((day) => (
                    <article className="day" key={day.day}>
                      <p className="when">{day.day}</p>
                      <h3>{day.title}</h3>
                      <p>{day.body}</p>
                    </article>
                  ))}
                </div>
                <aside className="workshop">
                  <h3>{workshop.title}</h3>
                  <p>{workshop.body}</p>
                </aside>
              </div>
              <figure className="side-figure">
                <img
                  src="/images/section-austin.svg"
                  width={1600}
                  height={1100}
                  alt="Image slot for the Austin workshop. A photograph has not been placed yet."
                />
                <figcaption>Slot · Austin</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section id="picture" aria-labelledby="picture-title">
          <div className="wrap reveal">
            <div className="section-head">
              <h2 id="picture-title">Real takes</h2>
              <p>{videoLine}</p>
            </div>
            {videos
              .filter((entry) => entry.role === "lead")
              .map((entry) => (
                <article className="film-lead" key={entry.id}>
                  <Film entry={entry} eager />
                  <div className="video-copy">
                    <p className="eyebrow">{entry.kicker}</p>
                    <h3>{entry.title}</h3>
                    <p>{entry.caption}</p>
                    <p className="reel-jump">
                      <a className="btn ghost" href="#capabilities-reel">
                        Watch the 1-minute reel
                      </a>
                    </p>
                  </div>
                </article>
              ))}
            <div className="film-row">
              {videos
                .filter((entry) => entry.role === "piece")
                .map((entry) => (
                  <article key={entry.id}>
                    <Film entry={entry} />
                    <div className="video-copy">
                      <p className="eyebrow">{entry.kicker}</p>
                      <h3>{entry.title}</h3>
                      <p>{entry.caption}</p>
                    </div>
                  </article>
                ))}
            </div>
            {videos
              .filter((entry) => entry.role === "reel")
              .map((entry) => (
                <article className="film-reel" id="capabilities-reel" key={entry.id}>
                  <Film entry={entry} />
                  <div className="video-copy">
                    <p className="eyebrow">{entry.kicker}</p>
                    <h3>{entry.title}</h3>
                    <p>{entry.caption}</p>
                  </div>
                </article>
              ))}
          </div>
        </section>
      </main>
      <footer className="site-footer" id="contact">
        <div className="wrap">
          <div>
            <p className="eyebrow">Contact</p>
            <p>
              <a href="https://instagram.com/fendi_frost" target="_blank" rel="noreferrer">
                Instagram @fendi_frost
                <span className="sr"> (opens in a new tab)</span>
              </a>
            </p>
            <p>
              <a href="https://fendifrost.com" target="_blank" rel="noreferrer">
                fendifrost.com
                <span className="sr"> (opens in a new tab)</span>
              </a>
            </p>
          </div>
          <p>Terrence Cleveland · Fendi Frost · Chicago and Austin</p>
        </div>
      </footer>
    </>
  );
}
