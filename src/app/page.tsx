import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckBox, CheckStatus } from "@/components/grader/Check";
import ClaimLine from "@/components/grader/Claim";
import Rail from "@/components/grader/Rail";
import RunCell from "@/components/grader/RunCell";
import AskLink from "@/components/site/AskLink";
import SiteFooter from "@/components/site/SiteFooter";
import Cover from "@/components/work/Cover";
import { CLUSTERS, CLUSTER_ORDER } from "@/data/clusters";
import { EXPERIENCE } from "@/data/experience";
import { AVAILABILITY_LINE, PROFILE, WINS, formatProof } from "@/data/profile";
import { RUBRIC } from "@/data/rubric";
import { SHOWCASE_TASKS, fullPasses } from "@/data/task-showcase";
import { getProjectsByCluster, projectHref, projects, type Project } from "@/lib/projects";
import { fitItem, fitStyle, type Cols } from "@/lib/fit";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const SELECTED_IDS = [
  "llm-delivery-engine",
  "grading-at-scale",
  "rl-task-hardening",
  "cryptoprism-onchain",
  "timesfm-trading-bot",
  "pratyaksha",
];
const selected = SELECTED_IDS.map((id) => projects.find((p) => p.id === id)).filter((p): p is Project => Boolean(p));
const clusters = CLUSTER_ORDER.map((id) => ({
  meta: CLUSTERS[id],
  projects: getProjectsByCluster(id).filter((p) => !SELECTED_IDS.includes(p.id)),
})).filter((c) => c.projects.length > 0);

/** Project tiles: two across on phones, three on tablets, four on desktop. */
const TILE_COLS: Cols = { sm: 2, md: 3, lg: 4 };

const runs = SHOWCASE_TASKS.flatMap((t) => t.modelScores.map((score, attempt) => ({ key: `${t.id}-${attempt}`, score })));
const passes = SHOWCASE_TASKS.reduce((n, t) => n + fullPasses(t), 0);
const [firstName, lastName] = PROFILE.name.split(" ");
const claim = (id: string) => RUBRIC.find((c) => c.id === id)!;

/** First sentence of a longer description, for one-line rows. */
const firstSentence = (text: string) => text.match(/^.*?[.!?](?=\s+[A-Z]|$)/)?.[0] ?? text;

function Claim({ id }: { id: string }) {
  const n = RUBRIC.findIndex((c) => c.id === id) + 1;
  return (
    <ClaimLine id={id}>
      Check {n} of {RUBRIC.length}: {claim(id).claim.toLowerCase()}
    </ClaimLine>
  );
}

function SectionHead({ id, title, lede }: { id: string; title: string; lede?: string }) {
  return (
    <header className="sec__head">
      <Claim id={id} />
      <h2 className="h2">{title}</h2>
      {lede && <p className="lede">{lede}</p>}
    </header>
  );
}

function Tile({ p }: { p: Project }) {
  const body = (
    <>
      <Cover p={p} width={600} height={400} sizes="(min-width: 1024px) 22vw, 46vw" />
      <span className="tile__text">
        <span className="tile__name">{p.name}</span>
        <span className="tile__stat">
          {p.stat} {p.statLabel}
        </span>
      </span>
    </>
  );
  return p.htmlHref ? (
    <a className="tile" href={p.htmlHref}>
      {body}
    </a>
  ) : (
    <Link className="tile" href={projectHref(p)}>
      {body}
    </Link>
  );
}

export default function Home() {
  return (
    <>
      <div className="graded">
        <Rail />
        <div>
          <main id="main-content" tabIndex={-1}>
            <section id="role" className="hero on-field">
              <div className="hero__top">
                <p className="hero__proof">
                  {formatProof(PROFILE.proofs[0])} {PROFILE.proofs[0].label}. {passes} of {runs.length} frontier-model runs passed my
                  hardest tasks.
                </p>
                <Image
                  className="hero__photo"
                  src="/images/profile.jpg"
                  alt="Portrait of Yogesh Sahu"
                  width={480}
                  height={480}
                  sizes="(min-width: 1024px) 240px, 64px"
                  loading="eager"
                />
              </div>
              <h1 className="hero__name">
                <span>{firstName}</span> <span>{lastName}</span>
              </h1>
              <div className="hero__intro">
                <p className="hero__role">{PROFILE.tagline}</p>
                <p className="hero__opener">{PROFILE.opener}</p>
              </div>
              <div className="hero__foot">
                <div className="hero__cta">
                  <AskLink ask="email" from="home_hero" className="btn">
                    Email me
                    <span className="btn__arrow" aria-hidden="true">
                      &rarr;
                    </span>
                  </AskLink>
                  <AskLink ask="resume" from="home_hero" className="btn btn--ghost">
                    Download resume (PDF)
                  </AskLink>
                </div>
                <p className="avail">
                  <span className="avail__dot" aria-hidden="true" />
                  {AVAILABILITY_LINE}
                </p>
              </div>
              <ul className="hero__facts">
                {WINS.map((win) => (
                  <li key={win.label}>
                    <span className="check fact" data-check-timed data-live data-state="pass">
                      <CheckBox />
                      <span className="fact__value">{win.value}</span>
                      <span className="fact__text">
                        <span className="fact__label">{win.label}</span>
                        <span className="fact__org">{win.org}</span>
                      </span>
                      <CheckStatus state="pass" />
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <section id="work" className="sec work">
              <SectionHead id="work" title="Selected work" />
              <div className="work__body">
                <ul className="index" data-stagger>
                  {selected.map((p) => (
                    <li key={p.id}>
                      <Link className="row" href={projectHref(p)}>
                        <span className="row__title">
                          <span className="check rowcheck" aria-hidden="true">
                            <CheckBox />
                          </span>
                          {p.name}
                        </span>
                        <span className="row__outcome">{firstSentence(p.description)}</span>
                        <span className="row__stat">
                          <b>{p.stat}</b>
                          <span>{p.statLabel}</span>
                        </span>
                        <span className="row__preview" aria-hidden="true">
                          {p.thumb && <Image src={p.thumb} alt="" width={600} height={400} sizes="320px" loading="lazy" />}
                          <b>{p.stat}</b>
                          <span>{p.statLabel}</span>
                          <i>{p.tags.join(", ")}</i>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="work__more">
                <Link className="btn btn--ghost" href="/work">
                  All case studies
                  <span className="btn__arrow" aria-hidden="true">
                    &rarr;
                  </span>
                </Link>
              </p>
            </section>

            <section id="runs" className="sec runs on-field">
              <div className="runs__body">
                <div className="runs__copy">
                  <Claim id="runs" />
                  <h2 className="h2">
                    {SHOWCASE_TASKS.length === 10 ? "Ten" : SHOWCASE_TASKS.length} tasks built to be hard. A frontier model fully passed{" "}
                    {passes} of {runs.length} runs.
                  </h2>
                  <Link className="btn" href="/work/tasks">
                    See ten delivered tasks
                    <span className="btn__arrow" aria-hidden="true">
                      &rarr;
                    </span>
                  </Link>
                </div>
                <div className="runs__grid">
                  <ul className="cells" data-stagger="0.018" aria-label={`${runs.length} runs, ${passes} full pass`}>
                    {runs.map((r) => (
                      <RunCell key={r.key} score={r.score} />
                    ))}
                  </ul>
                  <p className="runs__legend">
                    <span>One box per run. The fill is the score.</span>
                    <span className="mono">pass = 1.0 exactly</span>
                  </p>
                </div>
              </div>
            </section>

            <section id="experience" className="sec">
              <SectionHead id="experience" title="Experience" lede={`${PROFILE.howIThink} ${PROFILE.beforeTuring}`} />
              <ol className="log" data-stagger>
                {EXPERIENCE.map((e) => (
                  <li key={`${e.company}-${e.period}`} className="log__row">
                    <span className="log__when mono">{e.period.replace(" - ", " to ")}</span>
                    <p className="log__what">
                      {e.role} <span>at {e.company}</span>
                    </p>
                    <p className="log__line">{firstSentence(e.desc)}</p>
                  </li>
                ))}
              </ol>
            </section>

            <section id="projects" className="sec">
              <SectionHead id="projects" title="Projects" />
              {clusters.map(({ meta, projects: list }) => (
                <div key={meta.id} className="cluster">
                  <h3 className="h3 cluster__name">{meta.name}</h3>
                  <ul className="fit" style={fitStyle(TILE_COLS)} data-stagger>
                    {list.map((p, i) => (
                      <li key={p.id} {...fitItem(TILE_COLS, list.length, i)}>
                        <Tile p={p} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          </main>
          <SiteFooter full />
        </div>
      </div>
    </>
  );
}
