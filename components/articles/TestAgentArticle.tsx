"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

/**
 * "From Requirement to Proof: Inside RITS's AI Test Agent" — bespoke dark article in the
 * RITS navy+gold palette (green/amber/red kept for pass / needs-a-person / fail states).
 * All styles scoped under `.tagent`.
 */

const BORDER = "rgba(255,255,255,.08)";
const CARD = "#0f2044";
const MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

const STEPS = [
  { n: "01", title: "Explore & requirements", short: "Requirements", desc: "Reads the requirement and any attached document, or explores the website, then writes clear user stories with numbered, testable acceptance criteria.", out: "User stories + acceptance criteria" },
  { n: "02", title: "Test plan", short: "Test plan", desc: "Before a single case is written, it produces one plan: objective, scope and out-of-scope, approach, test types, environment, entry and exit criteria, and risks.", out: "One plan, linked to the story" },
  { n: "03", title: "Test data", short: "Test data", desc: "Prepares valid, invalid, boundary and edge values for every field it found, each with the expected outcome and the reason it matters.", out: "Values with expected results" },
  { n: "04", title: "Test cases", short: "Test cases", desc: "Writes the cases for each requirement, following the plan, and turns every row of test data into its own data-driven case, so each value gets its own pass or fail.", out: "Sub-tasks under the plan" },
  { n: "05", title: "Execute", short: "Execute", desc: "Runs the automated checks on the live application and records the result of every case. Cases that would submit a form or sign in are marked for a person to run.", out: "Results + bugs in Jira" },
];

const STARTS = [
  { icon: "🌐", tag: "Start from a URL", title: "A web address", desc: "Type an application's URL into the Live Demo Control Center. The agent explores the site the way a tester would, opening its main pages, menus and dialogs, and writes its own requirements from what it finds." },
  { icon: "🎫", tag: "Start from Jira", title: "A Jira story or task", desc: "Raise a requirement in Jira as you normally would. Attach a Word document with the detailed requirements and an Excel sheet with test data if you have them. Within a minute the agent picks it up on its own." },
];

const TEMPLATE_COLS = ["ID", "Requirement", "Field", "Page", "Kind", "Value", "Expected", "Source"];
const TEMPLATE_ROWS = [
  ["TD-01", "REQ-2", "Email", "Sign-in", "valid", "name+tag@example.com", "accepted", "AI"],
  ["TD-02", "REQ-2", "Email", "Sign-in", "invalid", "name@@example", "rejected", "AI"],
  ["TD-03", "REQ-4", "ZIP code", "Address", "edge", "02134", "accepted", "Client"],
  ["TD-04", "REQ-4", "Date of birth", "Profile", "boundary", "02/29/2024", "accepted", "AI"],
  ["TD-05", "REQ-5", "Full name", "Profile", "boundary", "255 characters", "accepted", "Client"],
];
const KIND_COLOR: Record<string, string> = { valid: "#34d399", invalid: "#f87171", boundary: "#F3C34E", edge: "#86A8CE" };

const TRACE = [
  { label: "Requirement", sub: "the story", color: "#E8B53D", indent: 0 },
  { label: "Test plan", sub: "linked to the requirement", color: "#F3C34E", indent: 1 },
  { label: "Test case · sub-task", sub: "steps, expected result, test data", color: "#86A8CE", indent: 2, result: "passed", rc: "#34d399" },
  { label: "Test case · sub-task", sub: "one per data value", color: "#86A8CE", indent: 2, result: "failed", rc: "#f87171" },
  { label: "Test case · sub-task", sub: "would submit a form", color: "#86A8CE", indent: 2, result: "needs a person", rc: "#fbbf24" },
  { label: "Bug", sub: "linked to the requirement and the failing case", color: "#f87171", indent: 1 },
];

const SAFE_DOES = ["Loads pages and follows links", "Opens dialogs and menus", "Types into fields to see how the page reacts", "Paces its requests"];
const SAFE_NEVER = ["Submits a form, buys or orders", "Deletes or sends anything", "Signs in or out", "Tries to solve a CAPTCHA"];

const WHY = [
  { icon: "⏱️", title: "Testing starts with the requirement", desc: "Not after the build. A plan, data and cases exist minutes after a story is raised." },
  { icon: "🔗", title: "Nothing is lost between tools", desc: "Requirement, plan, cases, results and bugs are linked in Jira, ready for audits, release sign-off and sprint reviews." },
  { icon: "📊", title: "Business knowledge is used, not replaced", desc: "Clients bring their own test data in a familiar Excel template; the AI fills the gaps and handles the volume." },
  { icon: "🧭", title: "Results come with meaning", desc: "Instead of a wall of red and green, each requirement gets a risk level and a plain-language recommendation." },
  { icon: "🙋", title: "People stay in control", desc: "The agent does the repeatable, read-only work. Anything that changes data waits for a person." },
];

/* Hero: the five steps run on a loop while Jira fills up beside them. */
function PipelineHero() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setStep(STEPS.length); return; }
    const t = setInterval(() => setStep((s) => (s + 1) % (STEPS.length + 2)), 1300);
    return () => clearInterval(t);
  }, []);
  const feed = ["Story picked up", "Test plan linked", "Test data prepared", "Cases added as sub-tasks", "Results labelled · bugs raised"];
  return (
    <div className="rounded-2xl overflow-hidden text-left" style={{ background: "rgba(255,255,255,.03)", border: `1px solid ${BORDER}` }}>
      <div className="flex items-center gap-2 px-5 py-3" style={{ borderBottom: `1px solid ${BORDER}`, background: "rgba(255,255,255,.03)" }}>
        <span className="tagent-pulse w-2 h-2 rounded-full" style={{ background: "#E8B53D" }} />
        <span className="text-white/45" style={{ fontFamily: MONO, fontSize: ".74rem" }}>live demo · requirement → proof</span>
      </div>
      <div className="grid sm:grid-cols-2">
        <div className="p-5 space-y-2.5" style={{ borderRight: `1px solid ${BORDER}` }}>
          {STEPS.map((s, i) => {
            const done = i < step, cur = i === step;
            return (
              <div key={s.n} className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-lg flex items-center justify-center text-[11px] font-black flex-shrink-0 transition-all duration-500"
                  style={{ background: done || cur ? "rgba(232,181,61,.16)" : "rgba(255,255,255,.04)", border: `1px solid ${done || cur ? "#E8B53D" : BORDER}`, color: done || cur ? "#F3C34E" : "rgba(255,255,255,.25)", boxShadow: cur ? "0 0 14px rgba(232,181,61,.35)" : "none" }}>
                  {done ? "✓" : i + 1}
                </span>
                <span className="text-sm transition-colors duration-500" style={{ color: done || cur ? "#fff" : "rgba(255,255,255,.3)", fontWeight: cur ? 700 : 500 }}>{s.short}</span>
                {cur && <span className="tagent-pulse ml-auto text-[10px] text-white/40" style={{ fontFamily: MONO }}>working…</span>}
              </div>
            );
          })}
        </div>
        <div className="p-5">
          <div className="text-[.68rem] font-bold uppercase tracking-wider text-white/40 mb-3">Jira</div>
          <div className="space-y-2" style={{ fontFamily: MONO, fontSize: ".74rem" }}>
            {feed.map((f, i) => (
              <div key={f} className="flex items-center gap-2 transition-opacity duration-500" style={{ opacity: i < step ? 1 : 0.18, color: i < step ? "#86efac" : "rgba(255,255,255,.5)" }}>
                <span>{i < step ? "●" : "○"}</span>{f}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* AUTO ON / AUTO OFF — the reader can flip it. */
function AutoToggle() {
  const [auto, setAuto] = useState(true);
  return (
    <div className="tagent-reveal rounded-2xl p-7 mt-8" style={{ background: CARD, border: `1px solid ${BORDER}` }}>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <div>
          <div className="text-[.7rem] font-extrabold uppercase tracking-widest text-white/40 mb-1">Teams choose how execution starts</div>
          <div className="font-extrabold text-white text-lg">{auto ? "AUTO ON" : "AUTO OFF"}</div>
        </div>
        <button type="button" role="switch" aria-checked={auto} aria-label="Toggle automatic execution" onClick={() => setAuto((a) => !a)}
          className="relative rounded-full transition-colors duration-300" style={{ width: 64, height: 34, background: auto ? "#E8B53D" : "rgba(255,255,255,.14)" }}>
          <span className="absolute top-1 rounded-full bg-white transition-all duration-300" style={{ width: 26, height: 26, left: auto ? 34 : 4 }} />
        </button>
      </div>
      <p className="text-white/60" style={{ fontSize: ".92rem", lineHeight: 1.75, minHeight: "3.4em" }}>
        {auto
          ? "Tests run by themselves as soon as the cases are ready, and again whenever new test data arrives."
          : "Nothing runs until someone presses Run tests."}
      </p>
      <p className="text-white/40 mt-2" style={{ fontSize: ".82rem" }}>Either way, teams can test with the AI&apos;s data, their own data, or both.</p>
    </div>
  );
}

export default function TestAgentArticle() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("tagent-vis"); obs.unobserve(e.target); } }),
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".tagent-reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <main className="tagent min-h-screen flex flex-col" style={{ background: "#0a1628", color: "#fff" }}>
      <style>{`
        @keyframes tagent-pulse { 0%,100% { opacity:1; } 50% { opacity:.45; } }
        .tagent-reveal { opacity:0; transform:translateY(28px); transition:opacity .7s ease, transform .7s ease; }
        .tagent-reveal.tagent-vis { opacity:1; transform:translateY(0); }
        .tagent-d1 { transition-delay:.1s; } .tagent-d2 { transition-delay:.2s; } .tagent-d3 { transition-delay:.3s; } .tagent-d4 { transition-delay:.4s; }
        .tagent-pulse { animation: tagent-pulse 2.2s ease-in-out infinite; }
        .tagent-scroll { scrollbar-width: thin; scrollbar-color: rgba(232,181,61,.4) transparent; }
        @media (prefers-reduced-motion: reduce) { .tagent-reveal,.tagent-pulse { animation:none !important; transition:none !important; opacity:1 !important; transform:none !important; } }
      `}</style>

      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden px-6 pt-24 pb-20" style={{ background: "radial-gradient(ellipse at 25% 15%, rgba(232,181,61,.14) 0%, transparent 55%), radial-gradient(ellipse at 80% 85%, rgba(94,130,174,.1) 0%, transparent 50%), #0a1628" }}>
        <div aria-hidden className="absolute inset-0" style={{ backgroundImage: "linear-gradient(rgba(232,181,61,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(232,181,61,.05) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        <div className="relative max-w-5xl mx-auto grid lg:grid-cols-[1.1fr_1fr] gap-12 items-center">
          <div>
            <Link href="/insights" className="inline-flex items-center gap-1.5 text-white/50 hover:text-white text-xs font-semibold mb-6 transition-colors">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M19 12H5M11 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              All insights
            </Link>
            <div className="inline-flex items-center gap-2.5 rounded-full px-5 py-2 mb-6 text-[.8rem] font-bold uppercase tracking-wider" style={{ background: "rgba(232,181,61,.12)", border: "1px solid rgba(232,181,61,.3)", color: "#E8B53D" }}>
              <span className="tagent-pulse w-2 h-2 rounded-full inline-block" style={{ background: "#E8B53D" }} />
              RITS Software Factory
            </div>
            <h1 className="text-white font-black leading-[1.08]" style={{ fontSize: "clamp(2rem,4.6vw,3.4rem)" }}>
              From requirement<br />to <span style={{ background: "linear-gradient(90deg,#F3C34E,#E8B53D)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>proof.</span>
            </h1>
            <p className="text-white/55 mt-5" style={{ maxWidth: 560, fontSize: "1.08rem", lineHeight: 1.75 }}>
              Inside RITS&apos;s AI Test Agent: it reads a requirement, plans the testing, prepares the data, writes the cases, runs them, and reports every result and defect back into Jira, where the team already works.
            </p>
            <p className="text-white/35 text-xs mt-5">Resource Innovative Technologies · November 2026 · 7 min read</p>
          </div>
          <PipelineHero />
        </div>
      </section>

      {/* THE GAP */}
      <section className="px-6 py-20" style={{ background: "#0d1829" }}>
        <div className="max-w-3xl mx-auto">
          <div className="tagent-reveal">
            <TagentLabel>The gap</TagentLabel>
            <h2 className="text-white font-black mt-2 mb-4" style={{ fontSize: "clamp(1.6rem,3.5vw,2.4rem)" }}>Every software team knows it.</h2>
            <p className="text-white/60 mb-4" style={{ lineHeight: 1.85 }}>
              A requirement is written, code is shipped, and somewhere in between someone has to prove that what was asked for actually works. That proof is usually slow, manual and easy to skip: test plans written after the fact, test cases that drift from the requirement, test data invented on the spot, and defects that arrive in Jira without a clear link back to what they break.
            </p>
            <p className="text-white/80 font-semibold" style={{ lineHeight: 1.85 }}>
              We asked a simple question: what if the proof could start the moment the requirement exists?
            </p>
          </div>
        </div>
      </section>

      {/* TWO STARTING POINTS */}
      <section className="px-6 py-20" style={{ background: "#0a1628" }}>
        <div className="max-w-5xl mx-auto">
          <div className="tagent-reveal text-center mb-12">
            <TagentLabel center>What the agent does</TagentLabel>
            <h2 className="text-white font-black mt-2 mb-3" style={{ fontSize: "clamp(1.6rem,3.5vw,2.4rem)" }}>It starts from either of two places</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {STARTS.map((s, i) => (
              <div key={s.title} className={`tagent-reveal tagent-d${i + 1} rounded-2xl p-8 relative overflow-hidden transition-transform hover:-translate-y-1.5`} style={{ background: CARD, border: `1px solid ${BORDER}` }}>
                <div className="absolute top-0 left-0 right-0" style={{ height: 3, background: i === 0 ? "linear-gradient(90deg,#E8B53D,#B0810E)" : "linear-gradient(90deg,#5E82AE,#86A8CE)" }} />
                <div className="text-3xl mb-4">{s.icon}</div>
                <div className="text-[.7rem] font-extrabold uppercase tracking-widest mb-2" style={{ color: i === 0 ? "#E8B53D" : "#86A8CE" }}>{s.tag}</div>
                <div className="font-extrabold text-white text-lg mb-2.5">{s.title}</div>
                <p className="text-white/55" style={{ fontSize: ".9rem", lineHeight: 1.75 }}>{s.desc}</p>
              </div>
            ))}
          </div>
          <p className="tagent-reveal text-white/55 text-center mx-auto mt-10" style={{ maxWidth: 720, lineHeight: 1.8 }}>
            From there it produces a complete, traceable test cycle: requirements, a test plan, test data, test cases, an execution run and defect reports. Each piece is written to Jira and shown live on a single page, so a client can watch the work happen rather than read about it afterwards.
          </p>
        </div>
      </section>

      {/* FIVE STEPS */}
      <section className="px-6 py-20" style={{ background: "#101d3a" }}>
        <div className="max-w-4xl mx-auto">
          <div className="tagent-reveal text-center mb-12">
            <TagentLabel center>How it works</TagentLabel>
            <h2 className="text-white font-black mt-2 mb-3" style={{ fontSize: "clamp(1.6rem,3.5vw,2.4rem)" }}>Five steps, each building on the last</h2>
          </div>
          <div className="space-y-4">
            {STEPS.map((s, i) => (
              <div key={s.n} className={`tagent-reveal tagent-d${(i % 4) + 1} flex gap-5 rounded-2xl p-6 transition-transform hover:translate-x-1`} style={{ background: "rgba(255,255,255,.04)", border: `1px solid ${BORDER}` }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center font-black flex-shrink-0" style={{ background: "rgba(232,181,61,.12)", border: "1px solid rgba(232,181,61,.35)", color: "#F3C34E" }}>{s.n}</div>
                <div className="min-w-0">
                  <div className="font-extrabold text-white mb-1.5">{s.title}</div>
                  <p className="text-white/55" style={{ fontSize: ".9rem", lineHeight: 1.75 }}>{s.desc}</p>
                  <span className="inline-block mt-3 text-[.7rem] font-bold uppercase tracking-wider px-2.5 py-1 rounded" style={{ background: "rgba(94,130,174,.16)", color: "#86A8CE" }}>→ {s.out}</span>
                </div>
              </div>
            ))}
          </div>
          <AutoToggle />
        </div>
      </section>

      {/* TEST DATA */}
      <section className="px-6 py-20" style={{ background: "#0d1829" }}>
        <div className="max-w-5xl mx-auto">
          <div className="tagent-reveal text-center mb-10">
            <TagentLabel center>Test data</TagentLabel>
            <h2 className="text-white font-black mt-2 mb-3" style={{ fontSize: "clamp(1.6rem,3.5vw,2.4rem)" }}>The AI&apos;s and yours, in one template</h2>
            <p className="text-white/55 mx-auto" style={{ maxWidth: 680, lineHeight: 1.8 }}>
              Good tests depend on good data, and the people who know a business best usually have that data already. So the agent works with one simple Excel template that both it and the client&apos;s team use.
            </p>
          </div>

          <div className="tagent-reveal rounded-2xl overflow-hidden" style={{ background: "rgba(255,255,255,.03)", border: `1px solid ${BORDER}` }}>
            <div className="flex items-center justify-between gap-3 px-5 py-3" style={{ borderBottom: `1px solid ${BORDER}`, background: "rgba(255,255,255,.03)" }}>
              <span className="text-white/45" style={{ fontFamily: MONO, fontSize: ".74rem" }}>test-data-template.xlsx · illustrative rows</span>
              <span className="flex gap-2 flex-wrap justify-end">
                {Object.keys(KIND_COLOR).map((k) => (
                  <span key={k} className="text-[.66rem] font-bold uppercase tracking-wider px-2 py-0.5 rounded" style={{ background: `${KIND_COLOR[k]}1f`, color: KIND_COLOR[k] }}>{k}</span>
                ))}
              </span>
            </div>
            <div className="tagent-scroll overflow-x-auto">
              <table className="w-full text-left" style={{ fontFamily: MONO, fontSize: ".76rem", minWidth: 720 }}>
                <thead>
                  <tr>{TEMPLATE_COLS.map((c) => <th key={c} className="px-4 py-3 font-bold text-white/50 whitespace-nowrap" style={{ borderBottom: `1px solid ${BORDER}` }}>{c}</th>)}</tr>
                </thead>
                <tbody>
                  {TEMPLATE_ROWS.map((r) => (
                    <tr key={r[0]}>
                      {r.map((cell, ci) => (
                        <td key={ci} className="px-4 py-2.5 whitespace-nowrap" style={{ borderBottom: `1px solid ${BORDER}`, color: ci === 4 ? KIND_COLOR[cell] : ci === 7 ? (cell === "AI" ? "#F3C34E" : "#86A8CE") : "rgba(255,255,255,.7)", fontWeight: ci === 4 || ci === 7 ? 700 : 400 }}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-5 py-3 text-white/40" style={{ fontSize: ".76rem" }}>
              Full template: ID, Requirement, Field, Page or screen, Opened by, Kind, Value, Expected, Purpose, Source. Kind and Expected are drop-down lists; only Field and Value are required.
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-5 mt-8">
            {[
              ["📎", "Attached automatically", "The template is attached to every requirement in Jira. A tester fills it in and attaches it back, or uploads it on the page. The agent reads it within about two minutes and rewrites the test cases to use it."],
              ["🤖", "The AI writes its own too", "From plus-addressed and malformed email addresses to leading-zero ZIP codes, leap days and 255-character names."],
              ["🧪", "One value, one result", "Every value becomes its own test case, so a team that brings 88 values of its own gets 88 individual results, not one bundled verdict."],
            ].map(([ic, t, d], i) => (
              <div key={t} className={`tagent-reveal tagent-d${i + 1} rounded-xl p-6`} style={{ background: "rgba(255,255,255,.04)", border: `1px solid ${BORDER}` }}>
                <div className="text-2xl mb-2.5">{ic}</div>
                <div className="font-bold text-white mb-1.5">{t}</div>
                <div className="text-white/50" style={{ fontSize: ".84rem", lineHeight: 1.7 }}>{d}</div>
              </div>
            ))}
          </div>

          <div className="tagent-reveal flex items-start gap-4 rounded-xl px-7 py-5 mt-8" style={{ background: "rgba(16,185,129,.07)", border: "1px solid rgba(16,185,129,.22)" }}>
            <div className="text-2xl flex-shrink-0">🛟</div>
            <div className="text-white/75" style={{ fontSize: ".92rem", lineHeight: 1.7 }}>
              <strong className="text-white">Only safe, made-up values.</strong> Because these are live systems: example.com email addresses, 555 phone numbers, no real people, no card numbers, and no script or SQL strings. Rows that break those rules are skipped and reported back.
            </div>
          </div>
        </div>
      </section>

      {/* TRACEABILITY */}
      <section className="px-6 py-20" style={{ background: "#0a1628" }}>
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-12 items-start">
          <div className="tagent-reveal">
            <TagentLabel>Traceability</TagentLabel>
            <h2 className="text-white font-black mt-2 mb-4" style={{ fontSize: "clamp(1.6rem,3.5vw,2.4rem)" }}>Built into Jira</h2>
            <p className="text-white/55 mb-6" style={{ lineHeight: 1.8 }}>The agent doesn&apos;t keep its own silo. Everything it produces lives in Jira, structured the way QA leads expect.</p>
            <ul className="space-y-3">
              {[
                "After every run, each case is labelled with its result: passed, failed, blocked or needs a person.",
                "Every distinct failure becomes a Jira bug, labelled with the requirement's key so one filter shows every bug against it.",
                "A failure that persists gets a “still failing” note on its existing bug instead of a duplicate; a bug whose cases pass again gets “passed on retest”.",
                "Each requirement gets a run summary with insights: pass rate, risk level, and what the failures mean.",
              ].map((t) => (
                <li key={t} className="flex gap-3 text-white/60" style={{ fontSize: ".9rem", lineHeight: 1.7 }}>
                  <span className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: "#E8B53D" }} />{t}
                </li>
              ))}
            </ul>
          </div>

          <div className="tagent-reveal tagent-d2">
            <div className="rounded-2xl p-6" style={{ background: "rgba(255,255,255,.03)", border: `1px solid ${BORDER}` }}>
              <div className="text-[.68rem] font-bold uppercase tracking-wider text-white/40 mb-4">How it sits in Jira</div>
              <div className="space-y-2">
                {TRACE.map((t, i) => (
                  <div key={i} className="flex items-center gap-3 rounded-lg px-3.5 py-2.5" style={{ marginLeft: t.indent * 22, background: "rgba(255,255,255,.04)", borderLeft: `3px solid ${t.color}` }}>
                    <div className="min-w-0 flex-1">
                      <div className="text-white font-bold" style={{ fontSize: ".84rem" }}>{t.label}</div>
                      <div className="text-white/40" style={{ fontSize: ".72rem" }}>{t.sub}</div>
                    </div>
                    {t.result && <span className="text-[.62rem] font-bold uppercase tracking-wider px-2 py-0.5 rounded whitespace-nowrap" style={{ background: `${t.rc}1f`, color: t.rc }}>{t.result}</span>}
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl p-6 mt-5" style={{ background: CARD, border: `1px solid ${BORDER}` }}>
              <div className="text-[.68rem] font-bold uppercase tracking-wider text-white/40 mb-3">Run summary · insights in plain language</div>
              <div className="space-y-2.5" style={{ fontSize: ".86rem", lineHeight: 1.6 }}>
                <div className="text-white/75"><span style={{ color: "#f87171" }}>●</span> “Validation gap: invalid values were accepted”</div>
                <div className="text-white/75"><span style={{ color: "#fbbf24" }}>●</span> “Too strict: valid values were rejected; real customers could be turned away”</div>
                <div className="text-white/45">…with a recommendation to fix before release or plan the fix.</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SAFE BY DESIGN */}
      <section className="px-6 py-20" style={{ background: "#101d3a" }}>
        <div className="max-w-5xl mx-auto">
          <div className="tagent-reveal text-center mb-12">
            <TagentLabel center>Safe by design</TagentLabel>
            <h2 className="text-white font-black mt-2 mb-3" style={{ fontSize: "clamp(1.6rem,3.5vw,2.4rem)" }}>Read-only, on purpose</h2>
            <p className="text-white/55 mx-auto" style={{ maxWidth: 640 }}>Testing someone&apos;s live website comes with responsibility.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="tagent-reveal tagent-d1 rounded-2xl p-7" style={{ background: "rgba(16,185,129,.06)", border: "1px solid rgba(16,185,129,.22)" }}>
              <div className="text-[.72rem] font-bold uppercase tracking-wider mb-4" style={{ color: "#34d399" }}>What it does</div>
              {SAFE_DOES.map((t) => <div key={t} className="flex gap-2.5 py-1.5 text-white/75" style={{ fontSize: ".9rem" }}><span style={{ color: "#34d399" }}>✓</span>{t}</div>)}
            </div>
            <div className="tagent-reveal tagent-d2 rounded-2xl p-7" style={{ background: "rgba(239,68,68,.06)", border: "1px solid rgba(239,68,68,.2)" }}>
              <div className="text-[.72rem] font-bold uppercase tracking-wider mb-4" style={{ color: "#f87171" }}>What it never does</div>
              {SAFE_NEVER.map((t) => <div key={t} className="flex gap-2.5 py-1.5 text-white/75" style={{ fontSize: ".9rem" }}><span style={{ color: "#f87171" }}>✗</span>{t}</div>)}
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-5 mt-6">
            {[
              ["Needs approval", "Anything that would need those actions is written as a case for a person and marked Needs approval, ready to run on a test account once the owner agrees."],
              ["Stops when refused", "If a site shows a bot check or refuses it, the run stops and the remaining cases are marked blocked."],
              ["Separate workspaces", "Each project's tickets stay on its own Jira site, so a demo for one client never writes into another's workspace."],
            ].map(([t, d], i) => (
              <div key={t} className={`tagent-reveal tagent-d${i + 1} rounded-xl p-6`} style={{ background: "rgba(255,255,255,.04)", border: `1px solid ${BORDER}` }}>
                <div className="font-bold text-white mb-1.5">{t}</div>
                <div className="text-white/50" style={{ fontSize: ".84rem", lineHeight: 1.7 }}>{d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IN PRACTICE */}
      <section className="px-6 py-20" style={{ background: "#0d1829" }}>
        <div className="max-w-5xl mx-auto">
          <div className="tagent-reveal text-center mb-12">
            <TagentLabel center>In practice</TagentLabel>
            <h2 className="text-white font-black mt-2" style={{ fontSize: "clamp(1.6rem,3.5vw,2.4rem)" }}>Two runs, two starting points</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="tagent-reveal tagent-d1 rounded-2xl p-8" style={{ background: CARD, border: `1px solid ${BORDER}` }}>
              <div className="text-[.7rem] font-extrabold uppercase tracking-widest mb-3" style={{ color: "#E8B53D" }}>A public website, from a single URL</div>
              <div className="flex gap-6 mb-5">
                <Stat n="6" l="requirements it wrote" />
                <Stat n="1" l="URL given" />
              </div>
              <p className="text-white/55" style={{ fontSize: ".9rem", lineHeight: 1.8 }}>
                Given nothing but a web address, the agent explored the site&apos;s home page, main navigation and sign-in dialog, and wrote six requirements of its own, from navigation to accessibility and mobile responsiveness. It raised them in Jira with a test plan and their test cases, ran the automated checks, and most passed. It also found a handful of genuine issues worth a conversation: an email field that doesn&apos;t bring up the email keyboard on phones, images without alt text, and pages missing a meta description. Each one arrived in Jira as a bug, tagged to the requirement it affects.
              </p>
            </div>
            <div className="tagent-reveal tagent-d2 rounded-2xl p-8" style={{ background: CARD, border: `1px solid ${BORDER}` }}>
              <div className="text-[.7rem] font-extrabold uppercase tracking-widest mb-3" style={{ color: "#86A8CE" }}>A business application, from a Jira story</div>
              <div className="flex gap-6 mb-5 flex-wrap">
                <Stat n="149" l="test cases" />
                <Stat n="88" l="client values" />
                <Stat n="50" l="AI values" />
                <Stat n="12" l="acceptance criteria" />
              </div>
              <p className="text-white/55" style={{ fontSize: ".9rem", lineHeight: 1.8 }}>
                For a data-entry module of an internal application, the team raised a story with nothing but a title, a Word requirements document and an Excel sheet of 88 test values. The agent read the document and wrote twelve acceptance criteria covering workflow rules, role permissions and field validation, added 50 values of its own, and produced 149 test cases as sub-tasks under the test plan, each one tied to the exact value it checks. With no URL in the story, those cases were prepared for testers to run, with every step and expected result already written.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY IT MATTERS */}
      <section className="px-6 py-20" style={{ background: "#0a1628" }}>
        <div className="max-w-5xl mx-auto">
          <div className="tagent-reveal text-center mb-12">
            <TagentLabel center>Why it matters</TagentLabel>
            <h2 className="text-white font-black mt-2" style={{ fontSize: "clamp(1.6rem,3.5vw,2.4rem)" }}>For delivery teams</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {WHY.map((w, i) => (
              <div key={w.title} className={`tagent-reveal tagent-d${(i % 4) + 1} rounded-xl p-6`} style={{ background: "rgba(255,255,255,.04)", border: `1px solid ${BORDER}` }}>
                <div className="text-2xl mb-2.5">{w.icon}</div>
                <div className="font-bold text-white mb-1.5">{w.title}</div>
                <div className="text-white/50" style={{ fontSize: ".84rem", lineHeight: 1.7 }}>{w.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT'S NEXT / CTA */}
      <section className="relative overflow-hidden text-center px-6 py-24" style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(232,181,61,.12) 0%, transparent 60%), #0d1829" }}>
        <div aria-hidden className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,.04) 1px, transparent 1px)", backgroundSize: "36px 36px" }} />
        <div className="relative max-w-3xl mx-auto">
          <p className="text-[.82rem] font-bold uppercase tracking-widest mb-4" style={{ color: "#E8B53D" }}>What&apos;s next</p>
          <h2 className="text-white font-black mx-auto mb-5" style={{ fontSize: "clamp(1.8rem,4.5vw,2.8rem)", lineHeight: 1.15 }}>
            See it on <span style={{ background: "linear-gradient(90deg,#F3C34E,#E8B53D)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>your own application.</span>
          </h2>
          <p className="text-white/55 mx-auto mb-4" style={{ maxWidth: 640, lineHeight: 1.8 }}>
            The AI Test Agent is one part of the RITS Software Factory, our platform for AI-assisted software delivery, from intake to verified release. We&apos;re now taking it into client environments: connecting it to test accounts so approved cases can run end to end, and extending the same requirement-to-proof flow to APIs and internal applications.
          </p>
          <p className="text-white/75 mx-auto mb-9" style={{ maxWidth: 600, lineHeight: 1.8 }}>
            Give us a URL or a single Jira story, and we&apos;ll show you the live demo: requirements, test plan, test data, test cases and results, built in front of you.
          </p>
          <Link href="/contact" className="btn-primary">
            Book a live demo session
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function TagentLabel({ children, center }: { children: React.ReactNode; center?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 text-[.75rem] font-bold uppercase tracking-widest ${center ? "justify-center" : ""}`} style={{ color: "#E8B53D" }}>
      <span className="inline-block rounded" style={{ width: 18, height: 2, background: "#E8B53D" }} />
      {children}
    </span>
  );
}

function Stat({ n, l }: { n: string; l: string }) {
  return (
    <div>
      <div className="font-black leading-none" style={{ fontSize: "1.9rem", background: "linear-gradient(90deg,#F3C34E,#E8B53D)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{n}</div>
      <div className="text-white/45 mt-1" style={{ fontSize: ".72rem" }}>{l}</div>
    </div>
  );
}
