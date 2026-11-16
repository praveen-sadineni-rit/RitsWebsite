"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AtsIcloudWordmark } from "@/components/AtsIcloudWordmark";

/**
 * "AtsIcloud: one platform from requisition to payroll" — bespoke dark article in the RITS
 * navy+gold palette (green/red kept for ready / blocked states). All styles scoped under `.atsp`.
 */

const BORDER = "rgba(255,255,255,.08)";
const CARD = "#0f2044";
const MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";

const STAGES = [
  { n: "1", title: "Requisition", desc: "A job is created by hand, from a pasted job description or from an email, given a code such as RITS-November-1004, and routed for approval along the reporting chain." },
  { n: "2", title: "Sourcing", desc: "Candidates come in from the career site, job boards such as Dice, LinkedIn and GitHub searches, a resume folder or mailbox, or the Chrome extension." },
  { n: "3", title: "Submission", desc: "Before a profile reaches a client, the submission rules check what it must carry for that work authorization, engagement type and client: a resume, ID, visa evidence, a signed Right to Represent." },
  { n: "4", title: "Interview and offer", desc: "Interviews are scheduled with calendar and video links; the offer letter goes out for signature from a company template." },
  { n: "5", title: "Onboarding", desc: "The placement opens an onboarding pack built from the checklist for that engagement: W2, C2C, 1099 or referral. The new hire uploads or signs each document from a secure link." },
  { n: "6", title: "Ready to join", desc: "Once every required document is in, the consultant is billable, and the system refuses to bill before that." },
  { n: "7", title: "Timesheets, invoicing and vendor pay", desc: "Approved hours flow into invoices at the agreed rate; vendor payables are tracked against the same placement." },
];

const FIVE_TOOLS = ["Sourcing tool", "ATS", "Email for onboarding", "eSignature service", "Spreadsheet or accounting"];

const AREAS = [
  ["Jobs", "Requisitions with approval routing, health scores, pay-transparency checks, templates and multi-board posting"],
  ["Applicants and pipeline", "Kanban pipeline per job, resume parsing from PDF and Word, duplicate checks, stage automation"],
  ["Interviews", "Scheduling with calendar invites and video links, reminders, feedback"],
  ["Placements", "The engagement itself: client, vendor, rates, start and end dates"],
  ["eBoarding", "Onboarding packs per engagement type, secure upload links, reminders, progress per new hire"],
  ["Compliance", "Expiring documents, visa and work-authorization tracking, I-9 and E-Verify"],
  ["eSignature", "Templates for offer letters, NDAs, RTRs and agreements; signing in the browser; sealed PDFs"],
  ["Timesheets", "Monthly hours collection and approval, linked to the placement's rate"],
  ["Invoicing", "Invoices, collections, aging, batch email to clients, vendor payables"],
  ["Reports", "Pipeline funnel, sources, recruiter performance, requisition health"],
  ["Team", "Shared inbox, team chat, record sharing, activity"],
];

const COMPLIANCE = [
  ["Submission rules", "For each work authorization, engagement type and client, the company decides what is required, what the recruiter confirms and what is advisory. The Submit button reads the same rules."],
  ["One onboarding checklist", "W2, C2C and 1099 share one list; each document says which engagements need it, and a status or client can be set differently. A required document can be decided per hire, such as an I-797 only for H1B holders."],
  ["I-9 and E-Verify", "Section 1 is completed by the new hire online; the employer side and E-Verify cases are tracked against the onboarding record."],
  ["Audit trail and GDPR", "Every change is logged, and an applicant's personal data can be erased on request across every desktop."],
];

const AI = [
  ["📝", "Job descriptions", "Paste a client's email or notes and get a structured requisition and a polished description to review."],
  ["🎯", "Matching", "Every open job is scored against every applicant on skills and location, with one-click assignment."],
  ["🔎", "Sourcing runs", "LinkedIn and GitHub searches run in the background and bring back candidates to review, not auto-submit."],
  ["🧾", "Boolean strings and shortlists", "Search strings for job boards, and shortlist reports ready to email to the client."],
  ["🔌", "AI agents and connectors", "Admins choose which AI providers the company uses, through the AI Gateway, and can add their own tools through MCP connectors."],
];

const DOORS = [
  { surface: "Desktop app (Windows)", who: "Recruiters, onboarding, finance", what: "Daily work across every module; updates itself when a new release is published", color: "#E8B53D" },
  { surface: "Admin portal (web)", who: "Owners and admins", what: "Users and roles, company profile, every company-wide setting, the Workflow Studio, approvals", color: "#86A8CE" },
  { surface: "Candidate portal and signing pages (web)", who: "New hires, candidates, client contacts", what: "Uploading documents, I-9 Section 1, signing offers and agreements, timesheets", color: "#F3C34E" },
];

const START = [
  "An admin sets up the company in the admin portal: name, logo, colours and short code.",
  "They add the team, or let colleagues sign in with Microsoft and join as recruiters.",
  "Each person installs the desktop app from the download link in their welcome email.",
  "The admin loads the standard onboarding lists and submission rules, then adjusts them in the Workflow Studio.",
];

/* Hero: one record card; only the stage moves. */
function OneRecordHero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((x) => (x + 1) % STAGES.length), 1700);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="rounded-2xl overflow-hidden text-left" style={{ background: "rgba(255,255,255,.03)", border: `1px solid ${BORDER}` }}>
      <div className="flex items-center gap-2 px-5 py-3" style={{ borderBottom: `1px solid ${BORDER}`, background: "rgba(255,255,255,.03)" }}>
        <span className="atsp-pulse w-2 h-2 rounded-full" style={{ background: "#E8B53D" }} />
        <span className="text-white/45" style={{ fontFamily: MONO, fontSize: ".74rem" }}>one record · requisition → payroll</span>
      </div>
      <div className="p-5">
        <div className="rounded-xl p-4 mb-4" style={{ background: CARD, border: `1px solid ${BORDER}` }}>
          <div className="flex items-center justify-between gap-3 mb-2">
            <span className="text-white font-bold" style={{ fontSize: ".9rem" }}>RITS-November-1004</span>
            <span className="text-[.64rem] font-bold uppercase tracking-wider px-2 py-0.5 rounded transition-colors" style={{ background: "rgba(232,181,61,.16)", color: "#F3C34E" }}>{STAGES[i].title}</span>
          </div>
          <div className="text-white/45" style={{ fontFamily: MONO, fontSize: ".72rem", lineHeight: 1.7 }}>
            one consultant · one requisition · one placement<br />same records at every stage
          </div>
        </div>
        <div className="flex gap-1.5">
          {STAGES.map((s, k) => (
            <div key={s.n} className="flex-1 rounded-full transition-all duration-500" style={{ height: 6, background: k <= i ? "#E8B53D" : "rgba(255,255,255,.1)" }} />
          ))}
        </div>
        <div className="flex justify-between mt-2 text-white/35" style={{ fontSize: ".68rem" }}>
          <span>Requisition</span><span>Payroll</span>
        </div>
      </div>
    </div>
  );
}

/* Billing gate: billable only when every required document is in. */
const GATE_DOCS = ["Signed offer letter", "I-9 Section 1", "NDA", "Agreement"];
function BillingGate() {
  const [got, setGot] = useState<boolean[]>([true, true, false, false]);
  const ready = got.every(Boolean);
  return (
    <div className="atsp-reveal rounded-2xl p-7" style={{ background: CARD, border: `1px solid ${ready ? "rgba(16,185,129,.4)" : BORDER}` }}>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-1">
        <div className="font-extrabold text-white text-lg">Billing gate</div>
        <span className="text-[.7rem] font-bold uppercase tracking-wider px-2.5 py-1 rounded" style={ready ? { background: "rgba(16,185,129,.15)", color: "#34d399" } : { background: "rgba(239,68,68,.12)", color: "#f87171" }}>
          {ready ? "Billable" : "Not billable yet"}
        </span>
      </div>
      <p className="text-white/55 mb-5" style={{ fontSize: ".9rem", lineHeight: 1.7 }}>A consultant cannot be billed until every required onboarding document is received. Tick them off to see the gate open.</p>
      <div className="grid sm:grid-cols-2 gap-2.5">
        {GATE_DOCS.map((d, k) => (
          <button key={d} type="button" aria-pressed={got[k]} onClick={() => setGot((g) => g.map((v, j) => (j === k ? !v : v)))}
            className="flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-left transition-colors" style={{ background: "rgba(255,255,255,.04)", border: `1px solid ${got[k] ? "rgba(16,185,129,.35)" : BORDER}` }}>
            <span className="w-5 h-5 rounded flex items-center justify-center text-[11px] font-black flex-shrink-0" style={got[k] ? { background: "rgba(16,185,129,.2)", color: "#34d399" } : { background: "rgba(255,255,255,.06)", color: "transparent" }}>✓</span>
            <span className="text-white/80" style={{ fontSize: ".86rem" }}>{d}</span>
            <span className="ml-auto text-white/35" style={{ fontSize: ".7rem" }}>{got[k] ? "received" : "missing"}</span>
          </button>
        ))}
      </div>
      <p className="text-white/35 mt-4" style={{ fontSize: ".74rem" }}>Illustrative checklist. The real list comes from the company&apos;s onboarding checklist for that engagement type.</p>
    </div>
  );
}

export default function AtsIcloudPlatformArticle() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("atsp-vis"); obs.unobserve(e.target); } }),
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    document.querySelectorAll(".atsp-reveal").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <main className="atsp min-h-screen flex flex-col" style={{ background: "#0a1628", color: "#fff" }}>
      <style>{`
        @keyframes atsp-pulse { 0%,100% { opacity:1; } 50% { opacity:.45; } }
        .atsp-reveal { opacity:0; transform:translateY(28px); transition:opacity .7s ease, transform .7s ease; }
        .atsp-reveal.atsp-vis { opacity:1; transform:translateY(0); }
        .atsp-d1 { transition-delay:.1s; } .atsp-d2 { transition-delay:.2s; } .atsp-d3 { transition-delay:.3s; } .atsp-d4 { transition-delay:.4s; }
        .atsp-pulse { animation: atsp-pulse 2.2s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .atsp-reveal,.atsp-pulse { animation:none !important; transition:none !important; opacity:1 !important; transform:none !important; } }
      `}</style>

      <Navbar />

      {/* HERO */}
      <section className="relative overflow-hidden px-6 pt-24 pb-20" style={{ background: "radial-gradient(ellipse at 25% 15%, rgba(232,181,61,.14) 0%, transparent 55%), radial-gradient(ellipse at 80% 85%, rgba(94,130,174,.1) 0%, transparent 50%), #0a1628" }}>
        <div aria-hidden className="absolute inset-0" style={{ backgroundImage: "linear-gradient(rgba(232,181,61,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(232,181,61,.05) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        <div className="relative max-w-5xl mx-auto grid lg:grid-cols-[1.1fr_1fr] gap-12 items-center">
          <div>
            <Link href="/insights" className="flex w-fit items-center gap-1.5 text-white/50 hover:text-white text-xs font-semibold mb-6 transition-colors">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M19 12H5M11 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              All insights
            </Link>
            <div className="inline-flex items-center gap-2.5 rounded-full px-5 py-2 mb-6 text-[.8rem] font-bold uppercase tracking-wider" style={{ background: "rgba(232,181,61,.12)", border: "1px solid rgba(232,181,61,.3)", color: "#E8B53D" }}>
              <span className="atsp-pulse w-2 h-2 rounded-full inline-block" style={{ background: "#E8B53D" }} />
              RITS Product · AI | ATS | Desktop Cloud
            </div>
            <h1 className="text-white font-black leading-[1.1]" style={{ fontSize: "clamp(1.9rem,4.2vw,3.1rem)" }}>
              <AtsIcloudWordmark accent="#F3C34E" />: one platform from requisition to <span style={{ background: "linear-gradient(90deg,#F3C34E,#E8B53D)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>payroll.</span>
            </h1>
            <p className="text-white/55 mt-5" style={{ maxWidth: 560, fontSize: "1.05rem", lineHeight: 1.75 }}>
              An applicant tracking and staffing platform that carries a placement from the first requisition to the last invoice in one system. Recruiting, onboarding, compliance, eSignature, timesheets and invoicing share the same records, so nothing is retyped between steps and nothing is lost in a hand-off.
            </p>
            <p className="text-white/35 text-xs mt-5">Resource Innovative Technologies · November 15, 2026 · 6 min read</p>
          </div>
          <OneRecordHero />
        </div>
      </section>

      {/* THE PROBLEM */}
      <section className="px-6 py-20" style={{ background: "#0d1829" }}>
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="atsp-reveal">
            <AtspLabel>The problem</AtspLabel>
            <h2 className="text-white font-black mt-2 mb-4" style={{ fontSize: "clamp(1.6rem,3.5vw,2.4rem)" }}>A placement crosses five tools</h2>
            <p className="text-white/60 mb-4" style={{ lineHeight: 1.85 }}>
              A typical staffing desk sources in one tool, tracks candidates in an ATS, chases onboarding papers by email, signs offers in an eSignature service and bills from a spreadsheet or accounting package. Every hand-off retypes the same person, job and rate, and every retype is a chance to bill the wrong rate or onboard someone with a missing form.
            </p>
            <p className="text-white/80" style={{ lineHeight: 1.85 }}>
              AtsIcloud starts from the opposite assumption: one consultant, one requisition and one placement are the same records from the first submission to the last invoice. The recruiter, the onboarding team and finance all work on them, each with the view and permissions their role needs.
            </p>
          </div>
          <div className="atsp-reveal atsp-d2 grid gap-4">
            <div className="rounded-2xl p-6" style={{ background: "rgba(239,68,68,.05)", border: "1px solid rgba(239,68,68,.18)" }}>
              <div className="text-[.7rem] font-bold uppercase tracking-wider mb-3" style={{ color: "#f87171" }}>Five tools</div>
              <div className="flex flex-wrap items-center gap-2">
                {FIVE_TOOLS.map((t, k) => (
                  <span key={t} className="flex items-center gap-2">
                    <span className="rounded-lg px-3 py-1.5 text-white/70" style={{ background: "rgba(255,255,255,.05)", border: `1px solid ${BORDER}`, fontSize: ".8rem" }}>{t}</span>
                    {k < FIVE_TOOLS.length - 1 && <span style={{ color: "#f87171", fontSize: ".7rem", fontFamily: MONO }}>retype →</span>}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-2xl p-6" style={{ background: "rgba(16,185,129,.06)", border: "1px solid rgba(16,185,129,.22)" }}>
              <div className="text-[.7rem] font-bold uppercase tracking-wider mb-3" style={{ color: "#34d399" }}>One record</div>
              <div className="rounded-lg px-4 py-3 text-white/85 font-semibold" style={{ background: "rgba(255,255,255,.05)", border: `1px solid ${BORDER}`, fontSize: ".9rem" }}>
                Consultant · Requisition · Placement
                <div className="text-white/40 font-normal mt-1" style={{ fontSize: ".78rem" }}>Recruiter, onboarding and finance, each with their own view</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEVEN STAGES */}
      <section className="px-6 py-20" style={{ background: "#0a1628" }}>
        <div className="max-w-4xl mx-auto">
          <div className="atsp-reveal text-center mb-12">
            <AtspLabel center>One record, requisition to payroll</AtspLabel>
            <h2 className="text-white font-black mt-2 mb-3" style={{ fontSize: "clamp(1.6rem,3.5vw,2.4rem)" }}>A step never starts from a blank form</h2>
            <p className="text-white/55 mx-auto" style={{ maxWidth: 560 }}>Each stage hands its data to the next.</p>
          </div>
          <div className="space-y-4">
            {STAGES.map((s, i) => (
              <div key={s.n} className={`atsp-reveal atsp-d${(i % 4) + 1} flex gap-5 rounded-2xl p-6 transition-transform hover:translate-x-1`} style={{ background: "rgba(255,255,255,.04)", border: `1px solid ${s.n === "6" ? "rgba(16,185,129,.3)" : BORDER}` }}>
                <div className="w-11 h-11 rounded-xl flex items-center justify-center font-black flex-shrink-0" style={{ background: "rgba(232,181,61,.12)", border: "1px solid rgba(232,181,61,.35)", color: "#F3C34E" }}>{s.n}</div>
                <div>
                  <div className="font-extrabold text-white mb-1.5">{s.title}</div>
                  <p className="text-white/55" style={{ fontSize: ".9rem", lineHeight: 1.75 }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT'S INSIDE */}
      <section className="px-6 py-20" style={{ background: "#101d3a" }}>
        <div className="max-w-5xl mx-auto">
          <div className="atsp-reveal text-center mb-12">
            <AtspLabel center>What&apos;s inside</AtspLabel>
            <h2 className="text-white font-black mt-2 mb-3" style={{ fontSize: "clamp(1.6rem,3.5vw,2.4rem)" }}>Eleven working areas, one data model</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {AREAS.map(([t, d], i) => (
              <div key={t} className={`atsp-reveal atsp-d${(i % 4) + 1} rounded-xl p-5`} style={{ background: "rgba(255,255,255,.04)", border: `1px solid ${BORDER}` }}>
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="text-[.68rem] font-black" style={{ color: "#E8B53D", fontFamily: MONO }}>{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-bold text-white">{t}</span>
                </div>
                <div className="text-white/50" style={{ fontSize: ".82rem", lineHeight: 1.65 }}>{d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPLIANCE */}
      <section className="px-6 py-20" style={{ background: "#0d1829" }}>
        <div className="max-w-5xl mx-auto">
          <div className="atsp-reveal text-center mb-12">
            <AtspLabel center>Compliance</AtspLabel>
            <h2 className="text-white font-black mt-2 mb-3" style={{ fontSize: "clamp(1.6rem,3.5vw,2.4rem)" }}>Built in, not bolted on</h2>
            <p className="text-white/55 mx-auto" style={{ maxWidth: 640 }}>The rules a staffing firm lives by are settings the system enforces, not notes in a binder.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-5 mb-6">
            {COMPLIANCE.map(([t, d], i) => (
              <div key={t} className={`atsp-reveal atsp-d${(i % 4) + 1} flex gap-4 rounded-2xl p-6`} style={{ background: "rgba(255,255,255,.04)", border: `1px solid ${BORDER}` }}>
                <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 font-black" style={{ border: "2px solid #10b981", background: "rgba(16,185,129,.15)", color: "#34d399" }}>✓</div>
                <div>
                  <div className="font-extrabold text-white mb-1.5">{t}</div>
                  <div className="text-white/50" style={{ fontSize: ".86rem", lineHeight: 1.7 }}>{d}</div>
                </div>
              </div>
            ))}
          </div>
          <BillingGate />
          <p className="atsp-reveal text-white/40 text-center mt-6" style={{ fontSize: ".82rem" }}>Templates are working documents, not legal advice, and AtsIcloud says so on every one.</p>
        </div>
      </section>

      {/* AI */}
      <section className="px-6 py-20" style={{ background: "#0a1628" }}>
        <div className="max-w-5xl mx-auto">
          <div className="atsp-reveal text-center mb-12">
            <AtspLabel center>AI</AtspLabel>
            <h2 className="text-white font-black mt-2 mb-3" style={{ fontSize: "clamp(1.6rem,3.5vw,2.4rem)" }}>Where it saves a recruiter&apos;s hour</h2>
            <p className="text-white/55 mx-auto" style={{ maxWidth: 600 }}>AI in AtsIcloud does the reading and drafting, and a person makes the call.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {AI.map(([ic, t, d], i) => (
              <div key={t} className={`atsp-reveal atsp-d${(i % 4) + 1} rounded-xl p-6`} style={{ background: "rgba(255,255,255,.04)", border: `1px solid ${BORDER}` }}>
                <div className="text-2xl mb-2.5">{ic}</div>
                <div className="font-bold text-white mb-1.5">{t}</div>
                <div className="text-white/50" style={{ fontSize: ".84rem", lineHeight: 1.7 }}>{d}</div>
              </div>
            ))}
            <div className="atsp-reveal atsp-d2 rounded-xl p-6 flex items-center" style={{ background: "rgba(232,181,61,.07)", border: "1px solid rgba(232,181,61,.25)" }}>
              <p className="text-white/80" style={{ fontSize: ".9rem", lineHeight: 1.7 }}>If the AI connection drops, the app says so and every manual path keeps working.</p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT RUNS */}
      <section className="px-6 py-20" style={{ background: "#101d3a" }}>
        <div className="max-w-5xl mx-auto">
          <div className="atsp-reveal text-center mb-12">
            <AtspLabel center>How it runs</AtspLabel>
            <h2 className="text-white font-black mt-2 mb-3" style={{ fontSize: "clamp(1.6rem,3.5vw,2.4rem)" }}>Three front doors, one company database</h2>
            <p className="text-white/55 mx-auto" style={{ maxWidth: 660, lineHeight: 1.8 }}>The database lives in the cloud; each desktop also keeps a local copy, so it keeps working offline and syncs when it reconnects.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-5 mb-6">
            {DOORS.map((d, i) => (
              <div key={d.surface} className={`atsp-reveal atsp-d${i + 1} rounded-2xl p-7 relative overflow-hidden`} style={{ background: CARD, border: `1px solid ${BORDER}` }}>
                <div className="absolute top-0 left-0 right-0" style={{ height: 3, background: d.color }} />
                <div className="font-extrabold text-white mb-1">{d.surface}</div>
                <div className="text-[.72rem] font-bold uppercase tracking-wider mb-3" style={{ color: d.color }}>{d.who}</div>
                <div className="text-white/55" style={{ fontSize: ".86rem", lineHeight: 1.7 }}>{d.what}</div>
              </div>
            ))}
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              ["Sign-in", "People sign in with their company Microsoft 365 account or an AtsIcloud password; the admin portal adds and deactivates them."],
              ["Sixteen roles", "From Recruiter to Owner, and a person can hold several. A permissions matrix sets what each role can see, edit and delete, module by module, and the database enforces it, not just the menu."],
              ["One setup, every desktop", "A rule changed in the admin portal reaches every desktop on its next sync, and the desktop shows it as managed by the company."],
            ].map(([t, d], i) => (
              <div key={t} className={`atsp-reveal atsp-d${i + 1} rounded-xl p-6`} style={{ background: "rgba(255,255,255,.04)", border: `1px solid ${BORDER}` }}>
                <div className="font-bold text-white mb-1.5">{t}</div>
                <div className="text-white/50" style={{ fontSize: ".84rem", lineHeight: 1.7 }}>{d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHO + START */}
      <section className="px-6 py-20" style={{ background: "#0d1829" }}>
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-12 items-start">
          <div className="atsp-reveal">
            <AtspLabel>Who it&apos;s for</AtspLabel>
            <h2 className="text-white font-black mt-2 mb-4" style={{ fontSize: "clamp(1.6rem,3.5vw,2.2rem)" }}>IT staffing and consulting firms</h2>
            <p className="text-white/60 mb-4" style={{ lineHeight: 1.85 }}>
              AtsIcloud is built for firms that place W2, C2C and 1099 consultants with US clients, often through vendors, and that want recruiting and back office in one place.
            </p>
            <p className="text-white/80" style={{ lineHeight: 1.85 }}>
              It was built inside a working staffing firm, Resource Innovative Technologies, and its rules come from that desk.
            </p>
          </div>
          <div className="atsp-reveal atsp-d2 rounded-2xl p-7" style={{ background: CARD, border: `1px solid ${BORDER}` }}>
            <div className="text-[.7rem] font-extrabold uppercase tracking-widest text-white/40 mb-4">Getting started takes four steps</div>
            <ol className="space-y-3.5">
              {START.map((t, i) => (
                <li key={t} className="flex gap-3.5">
                  <span className="w-7 h-7 rounded-full flex items-center justify-center text-[.74rem] font-black flex-shrink-0" style={{ background: "#E8B53D", color: "#0f2447" }}>{i + 1}</span>
                  <span className="text-white/70" style={{ fontSize: ".9rem", lineHeight: 1.7 }}>{t}</span>
                </li>
              ))}
            </ol>
            <p className="text-white/45 mt-5 pt-4" style={{ fontSize: ".84rem", borderTop: `1px solid ${BORDER}` }}>Existing candidates, jobs and clients come in from a CSV export of another ATS.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden text-center px-6 py-24" style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(232,181,61,.12) 0%, transparent 60%), #0a1628" }}>
        <div aria-hidden className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,.04) 1px, transparent 1px)", backgroundSize: "36px 36px" }} />
        <div className="relative max-w-3xl mx-auto">
          <p className="text-[.82rem] font-bold uppercase tracking-widest mb-4" style={{ color: "#E8B53D" }}>See it for yourself</p>
          <h2 className="text-white font-black mx-auto mb-5" style={{ fontSize: "clamp(1.8rem,4.5vw,2.8rem)", lineHeight: 1.15 }}>
            One system, from the first requisition to <span style={{ background: "linear-gradient(90deg,#F3C34E,#E8B53D)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>the last invoice.</span>
          </h2>
          <p className="text-white/55 mx-auto mb-9" style={{ maxWidth: 560, lineHeight: 1.8 }}>Take a closer look at the product, or talk to the RITS team about bringing it to your desk.</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/products/atsicloud" className="btn-primary">
              Explore AtsIcloud
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Link>
            <Link href="/contact" className="btn-outline-white">Talk to RITS</Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

function AtspLabel({ children, center }: { children: React.ReactNode; center?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2 text-[.75rem] font-bold uppercase tracking-widest ${center ? "justify-center" : ""}`} style={{ color: "#E8B53D" }}>
      <span className="inline-block rounded" style={{ width: 18, height: 2, background: "#E8B53D" }} />
      {children}
    </span>
  );
}
