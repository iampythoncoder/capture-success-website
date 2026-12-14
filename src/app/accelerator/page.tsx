import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PartnerWall from "@/components/PartnerWall";
import Reveal from "@/components/Reveal";
import WeekRail from "@/components/WeekRail";
import {
  ACCELERATOR,
  SUMMER_2027,
  BENEFITS,
  FAQ,
  OPEN_NIGHTS,
  SESSIONS,
  SITE,
  WEEKS,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Student Accelerator",
  description: `The Fall 2026 cohort ran ${ACCELERATOR.rangeLabel} at ${ACCELERATOR.venue.name} — 25+ student founders over six Mondays. Next: a three-week mini accelerator in Summer 2027, backed by a $5,000 NC IDEA ENGAGE grant.`,
};

const FACTS = [
  ["Dates", ACCELERATOR.rangeLabel],
  ["Sessions", `Six Mondays · ${ACCELERATOR.time}`],
  ["Eligibility", ACCELERATOR.grades],
  ["Venue", `${ACCELERATOR.venue.name}, ${ACCELERATOR.venue.building}`],
  ["Cost", "Free"],
  ["Closing night", ACCELERATOR.pitch],
];

export default function AcceleratorPage() {
  return (
    <>
      <section className="shell grid items-center gap-12 pt-12 pb-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <Reveal>
          <span className="pill">
            <span className="dot" />
            {ACCELERATOR.cohort} · program complete
          </span>
          <h1 className="t-hero mt-5 max-w-[15ch]">
            Six weeks to turn your idea into a real startup.
          </h1>
          <p className="t-lead prose-w mt-5">
            A free, in-person program for student founders in grades 9 and up.
            Come solo and we will match you with a team, or bring your own. From
            Chapel Hill to RTP, we plug student teams straight into the Triangle
            startup scene.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={SUMMER_2027.interest} className="btn btn-primary">
              Get notified for Summer 2027
            </a>
            <Link href="#weeks" className="btn btn-outline">
              See the six weeks
            </Link>
          </div>
        </Reveal>

        <Reveal delay={90}>
          <div className="card p-6">
            <p className="t-kicker">Fall 2026 cohort</p>
            <p className="t-h3 mt-3" style={{ color: "var(--color-blue)" }}>
              Complete — 25+ founders, six Mondays
            </p>
            <dl className="rows mt-6">
              {FACTS.map(([k, v]) => (
                <div
                  key={k}
                  className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3"
                >
                  <dt className="soft text-[14px]">{k}</dt>
                  <dd className="text-right text-[14.5px] font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
            <a
              href={ACCELERATOR.venue.maps}
              target="_blank"
              rel="noopener noreferrer"
              className="lnk mt-4 text-[14.5px]"
            >
              {ACCELERATOR.venue.street}, {ACCELERATOR.venue.city}{" "}
              <span aria-hidden>↗</span>
            </a>
          </div>
        </Reveal>
      </section>

      {/* ── Sessions ──────────────────────────────────────────────────── */}
      <section className="shell pb-20">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="t-kicker">The Fall 2026 sessions</p>
              <h2 className="t-h2 mt-2">Six Mondays, as they happened</h2>
            </div>
            <p className="soft max-w-[32ch] text-[14.5px]">
              {ACCELERATOR.venue.name}, {ACCELERATOR.venue.building}
            </p>
          </div>
          <p className="t-lead prose-w mt-4">
            Not a gallery — every frame from every session, in order.
          </p>
        </Reveal>

        {[...SESSIONS].reverse().map((session) => (
          <div key={session.n} className="mt-12 border-t pt-10 first:border-t-0 first:pt-0">
            <Reveal>
              <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1">
                <p className="t-num text-[15px]" style={{ color: "var(--color-blue)" }}>
                  {String(session.n).padStart(2, "0")}
                </p>
                <h3 className="t-h3 text-[20px]">{session.title}</h3>
                <p className="soft text-[14px]">{session.date}</p>
              </div>
              <p className="t-lead prose-w mt-3 text-[16px]">{session.blurb}</p>
            </Reveal>

            {/* Masonry: every frame keeps its own ratio, so nothing is cropped. */}
            <div className="mt-7 gap-4 [column-count:1] sm:[column-count:2] lg:[column-count:3]">
              {session.shots.map((shot, i) => (
                <Reveal key={shot.src} delay={(i % 3) * 60} className="mb-4 break-inside-avoid">
                  <figure>
                    <div
                      className="relative w-full overflow-hidden rounded-[14px]"
                      style={{ aspectRatio: shot.aspect }}
                    >
                      <Image
                        src={shot.src}
                        alt={shot.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 48vw, 32vw"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="soft mt-2 text-[13px]">{shot.caption}</figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="shell pb-20">
        <Reveal>
          <PartnerWall
            heading="The room we put you in"
            blurb="Six weeks inside the Triangle startup scene, with the organizations that actually build here."
          />
        </Reveal>
      </section>

      <section id="weeks" className="on-navy scroll-mt-24">
        <div className="shell py-20">
          <Reveal>
            <p className="t-kicker" style={{ color: "var(--color-brand)" }}>
              The programme
            </p>
            <h2 className="t-h2 mt-2">Six weeks. Real deadlines.</h2>
            <p
              className="mt-3 max-w-[54ch] text-[17px]"
              style={{ color: "rgba(255,255,255,.75)" }}
            >
              Define the problem, test the demand, build the product, make the
              business work, tell the story.
            </p>
          </Reveal>
          <div className="mt-8">
            <WeekRail />
          </div>
        </div>
      </section>

      {/* ── Open nights ───────────────────────────────────────────────── */}
      <section className="shell py-20">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="t-kicker">Open nights</p>
              <h2 className="t-h2 mt-2 max-w-[20ch]">
                Two of the six were open to the Triangle
              </h2>
            </div>
            <p className="soft max-w-[30ch] text-[14.5px]">
              Free to attend · {ACCELERATOR.venue.name},{" "}
              {ACCELERATOR.venue.building}
            </p>
          </div>
          <p className="t-lead prose-w mt-4">
            You did not have to be in the cohort to come to these — the
            Triangle registered on Luma and showed up.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {OPEN_NIGHTS.map((night, i) => (
            <Reveal key={night.href} delay={i * 80} className="h-full">
              <article className="card flex h-full flex-col p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <p className="t-kicker">
                    Week {night.week} · {night.dateLabel}
                  </p>
                  <p className="soft text-[13px]">{night.time}</p>
                </div>
                <h3 className="t-h3 mt-2 text-[21px]">{night.title}</h3>
                <p className="muted mt-3 max-w-[52ch] text-[15px]">
                  {night.blurb}
                </p>

                <div className="mt-5">
                  <p className="t-kicker">{night.rosterLabel}</p>
                  <ul className="mt-2 space-y-1">
                    {night.roster.map((person) => (
                      <li
                        key={person}
                        className="muted flex gap-2.5 text-[14.5px]"
                      >
                        <span className="dot mt-[9px]" />
                        <span>{person}</span>
                      </li>
                    ))}
                  </ul>
                  {night.note && (
                    <p className="soft mt-2 text-[13.5px]">{night.note}</p>
                  )}
                </div>

                <p className="muted mt-5 max-w-[52ch] text-[14.5px]">
                  {night.audience}
                </p>

                <div className="mt-auto pt-6">
                  <a
                    href={night.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary btn-sm"
                  >
                    Register on Luma
                  </a>
                  <p className="soft mt-2 text-[13px]">{night.doors}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell py-20">
        <Reveal>
          <p className="t-kicker">What participants get</p>
          <h2 className="t-h2 mt-2">Support tied to the work</h2>
        </Reveal>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((b, i) => (
            <Reveal key={b.n} delay={(i % 4) * 60}>
              <div className="card h-full p-5">
                <p className="t-num text-[15px]" style={{ color: "var(--color-blue)" }}>
                  {b.n}
                </p>
                <p className="t-h3 mt-3 text-[16px]">{b.title}</p>
                <p className="muted mt-2 text-[14.5px]">{b.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="shell pb-20">
        <div className="tile grid gap-10 p-8 lg:grid-cols-[0.9fr_1.1fr] lg:p-12">
          <Reveal>
            <p className="t-kicker">Next up</p>
            <h2 className="t-h2 mt-2 max-w-[16ch]">
              Summer 2027: a three-week mini accelerator.
            </h2>
            <a href={SUMMER_2027.interest} className="btn btn-primary mt-6">
              Get notified
            </a>
            <p className="soft mt-3 text-[14px]">
              One email when dates and applications open — nothing else.
            </p>
          </Reveal>
          <Reveal delay={80}>
            <div className="rows">
              {[
                {
                  n: "01",
                  title: "A shorter build",
                  body: "Three weeks instead of six, sized to fit around summer plans — same problem-to-pitch arc as the fall.",
                },
                {
                  n: "02",
                  title: "Backed by NC IDEA",
                  body: `The NC IDEA Foundation approved a ${SUMMER_2027.grant} to support the Summer 2027 program.`,
                },
                {
                  n: "03",
                  title: "Dates announced soon",
                  body: "We are locking the venue and schedule now. Join the interest list and you will hear first.",
                },
              ].map((h) => (
                <div key={h.n} className="flex gap-4 py-4 first:pt-0">
                  <span
                    className="t-num shrink-0 text-[15px]"
                    style={{ color: "var(--color-blue)" }}
                  >
                    {h.n}
                  </span>
                  <div>
                    <p className="t-h3 text-[16px]">{h.title}</p>
                    <p className="muted mt-1 text-[14.5px]">{h.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="shell pb-20">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <p className="t-kicker">Questions</p>
            <h2 className="t-h2 mt-2">Before you apply</h2>
            <p className="muted mt-4 max-w-[30ch] text-[15px]">
              Still unsure? Email{" "}
              <a href={`mailto:${SITE.email}`} className="lnk">
                {SITE.email}
              </a>
            </p>
          </Reveal>
          <Reveal delay={70}>
            <div className="card divide-y overflow-hidden">
              {FAQ.map((f) => (
                <details key={f.q} className="group px-5 py-4">
                  <summary className="t-h3 flex cursor-pointer list-none items-start justify-between gap-6 text-[16px]">
                    {f.q}
                    <span
                      aria-hidden
                      className="mt-0.5 shrink-0 transition-transform duration-200 group-open:rotate-45"
                      style={{ color: "var(--color-blue)" }}
                    >
                      +
                    </span>
                  </summary>
                  <p className="muted mt-2 max-w-[62ch] text-[15px]">{f.a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="shell pb-4">
        <Reveal>
          <div className="on-blue grid items-center gap-8 rounded-[18px] p-8 lg:grid-cols-[1.1fr_0.9fr] lg:p-12">
            <div>
              <p className="text-[26px] font-extrabold leading-tight tracking-[-0.03em]">
                Build with us next summer.
              </p>
              <p className="mt-3 text-[16px]" style={{ color: "rgba(255,255,255,.85)" }}>
                Three weeks · free · backed by a {SUMMER_2027.grant}. Dates and
                applications announced soon.
              </p>
              <a href={SUMMER_2027.interest} className="btn btn-white mt-6">
                Get notified
              </a>
            </div>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[14px]">
              <Image
                src={SESSIONS[1].shots[3].src}
                alt={SESSIONS[1].shots[3].alt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
