import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Bookmark, BookmarkCheck, Calendar, Sparkles, X } from "lucide-react";
import { OPPORTUNITIES, OPPORTUNITY_LABELS } from "../data/opportunities";
import { rankOpportunities } from "../lib/matching";
import { useApp } from "../context/AppContext";
import type { Opportunity, OpportunityType } from "../types";

const FILTERS: { id: "all" | OpportunityType; label: string }[] = [
  { id: "all", label: "All" },
  { id: "research", label: "Research" },
  { id: "scholarship", label: "Scholarships" },
  { id: "competition", label: "Competitions" },
  { id: "project", label: "Projects" },
  { id: "mentorship", label: "Mentorship" },
];

export function Opportunities() {
  const { state, actionFor, applyToOpportunity, toggleSaveOpportunity, showToast } =
    useApp();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]["id"]>("all");
  const [active, setActive] = useState<Opportunity | null>(null);
  const [note, setNote] = useState("");

  const ranked = useMemo(
    () => rankOpportunities(state.profile, OPPORTUNITIES),
    [state.profile],
  );

  const visible = ranked.filter((item) =>
    filter === "all" ? true : item.opportunity.type === filter,
  );

  const apply = () => {
    if (!active) return;
    applyToOpportunity(active.id, note.trim() || undefined);
    showToast(`Demo application saved for ${active.title}.`);
    setActive(null);
    setNote("");
  };

  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <div className="max-w-2xl">
        <p className="eyebrow">Opportunity Hub</p>
        <h1 className="font-display mt-2 text-4xl text-navy md:text-5xl">
          Listings ranked against your work.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">
          Every card is a labeled DEMO opportunity — fictional hosts, fictional
          deadlines. Applications stay on this device and move your growth path
          forward. Nothing is submitted anywhere.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {FILTERS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setFilter(item.id)}
            className={`rounded-full px-4 py-2 text-sm font-semibold ${
              filter === item.id
                ? "bg-navy text-paper"
                : "bg-white text-ink-soft hover:text-navy"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {visible.map((item, index) => {
          const action = actionFor(item.opportunity.id);
          const recommended = item.score >= 70;
          return (
            <motion.article
              key={item.opportunity.id}
              className="card flex flex-col p-6"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.03 }}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="demo-ribbon">Demo opportunity</span>
                <span className="chip">{OPPORTUNITY_LABELS[item.opportunity.type]}</span>
                {recommended ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo">
                    <Sparkles size={12} />
                    Recommended for you
                  </span>
                ) : null}
              </div>
              <h2 className="font-display mt-3 text-2xl text-navy">
                {item.opportunity.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {item.opportunity.summary}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {item.opportunity.tags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>
              <p className="mt-4 flex items-center gap-1.5 text-xs text-ink-soft">
                <Calendar size={13} />
                {item.opportunity.deadline} · {item.opportunity.effort}
              </p>
              {item.reasons.length ? (
                <p className="mt-2 text-xs text-ink-soft">
                  Fits {item.reasons.join(", ")}.
                </p>
              ) : null}
              <div className="mt-5 flex flex-wrap gap-2">
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => {
                    setActive(item.opportunity);
                    setNote("");
                  }}
                >
                  {action?.status === "applied" ? "View application" : "Review & apply"}
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  disabled={action?.status === "applied"}
                  onClick={() => {
                    toggleSaveOpportunity(item.opportunity.id);
                    showToast(
                      action?.status === "saved"
                        ? "Removed from saved."
                        : "Saved on this device.",
                    );
                  }}
                >
                  {action?.status === "saved" || action?.status === "applied" ? (
                    <BookmarkCheck size={15} />
                  ) : (
                    <Bookmark size={15} />
                  )}
                  {action?.status === "applied"
                    ? "Applied"
                    : action?.status === "saved"
                      ? "Saved"
                      : "Save"}
                </button>
              </div>
            </motion.article>
          );
        })}
      </div>

      <AnimatePresence>
        {active ? (
          <motion.div
            className="fixed inset-0 z-50 grid place-items-end bg-navy/40 sm:place-items-center sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              className="card max-h-[92vh] w-full max-w-xl overflow-y-auto p-6"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 20, opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="demo-ribbon">Demo opportunity</span>
                  <h2 className="font-display mt-2 text-3xl text-navy">
                    {active.title}
                  </h2>
                  <p className="text-sm text-indigo">
                    {OPPORTUNITY_LABELS[active.type]} · {active.host}
                  </p>
                </div>
                <button
                  type="button"
                  className="grid h-9 w-9 place-items-center rounded-full bg-paper-2"
                  onClick={() => setActive(null)}
                  aria-label="Close"
                >
                  <X size={16} />
                </button>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                {active.description}
              </p>
              <dl className="mt-5 grid gap-3 text-sm sm:grid-cols-2">
                <div className="rounded-2xl bg-paper-2/70 p-3">
                  <dt className="text-xs uppercase tracking-wider text-ink-soft">
                    Deadline
                  </dt>
                  <dd className="mt-1 font-semibold">{active.deadline}</dd>
                </div>
                <div className="rounded-2xl bg-paper-2/70 p-3">
                  <dt className="text-xs uppercase tracking-wider text-ink-soft">
                    Effort
                  </dt>
                  <dd className="mt-1 font-semibold">{active.effort}</dd>
                </div>
                <div className="rounded-2xl bg-paper-2/70 p-3 sm:col-span-2">
                  <dt className="text-xs uppercase tracking-wider text-ink-soft">
                    Eligibility
                  </dt>
                  <dd className="mt-1 font-semibold">{active.eligibility}</dd>
                </div>
              </dl>

              {actionFor(active.id)?.status === "applied" ? (
                <p className="mt-6 rounded-2xl bg-paper-2 px-4 py-3 text-sm text-ink-soft">
                  Demo application already stored locally
                  {actionFor(active.id)?.note
                    ? ` — “${actionFor(active.id)?.note}”`
                    : "."}
                </p>
              ) : (
                <div className="mt-6">
                  <label className="mb-2 block text-sm font-semibold">
                    Short note for the demo application
                  </label>
                  <textarea
                    className="field min-h-24"
                    value={note}
                    onChange={(event) => setNote(event.target.value)}
                    placeholder="Why this listing fits the work you are already doing."
                  />
                  <button type="button" className="btn-primary mt-3" onClick={apply}>
                    Submit demo application
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
