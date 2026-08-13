import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BadgeCheck, Clock, Sparkles, X } from "lucide-react";
import { MENTORS } from "../data/mentors";
import { rankMentors } from "../lib/matching";
import { useApp } from "../context/AppContext";
import type { MatchResult } from "../types";

export function Mentors() {
  const { state, hasRequested, requestMentorship, showToast } = useApp();
  const ranked = useMemo(
    () => rankMentors(state.profile, MENTORS),
    [state.profile],
  );
  const [active, setActive] = useState<MatchResult | null>(null);
  const [note, setNote] = useState("");

  const send = () => {
    if (!active) return;
    if (!note.trim()) {
      showToast("Write a short note so the request has a reason.");
      return;
    }
    requestMentorship(active.mentor.id, note.trim());
    showToast(`Mentorship request saved for ${active.mentor.name}.`);
    setNote("");
    setActive(null);
  };

  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <div className="max-w-2xl">
        <p className="eyebrow">Mentor matching</p>
        <h1 className="font-display mt-2 text-4xl text-navy md:text-5xl">
          Recommended for {state.profile.name.split(" ")[0]}.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">
          Scores are a simple overlap of your skills, interests, projects, and
          guidance needs with each fictional mentor. Every card is a demo
          profile — not a real person or university affiliation.
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {ranked.map((item, index) => {
          const requested = hasRequested(item.mentor.id);
          return (
            <motion.article
              key={item.mentor.id}
              className="card overflow-hidden"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04 }}
            >
              <div className="grid sm:grid-cols-[148px_1fr]">
                <img
                  src={item.mentor.image}
                  alt={item.mentor.name}
                  className="h-full max-h-64 w-full object-cover sm:max-h-none"
                />
                <div className="p-5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="demo-ribbon">Demo profile</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-navy px-2.5 py-0.5 text-[11px] font-bold text-gold-soft">
                      <Sparkles size={11} />
                      {item.score}% match
                    </span>
                  </div>
                  <h2 className="font-display mt-3 text-2xl text-navy">
                    {item.mentor.name}
                  </h2>
                  <p className="text-sm font-medium text-indigo">
                    {item.mentor.focus}
                  </p>
                  <p className="mt-1 flex items-center gap-1 text-xs text-ink-soft">
                    <BadgeCheck size={13} className="text-violet" />
                    Verified mentor · demo badge
                  </p>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink-soft">
                    {item.mentor.bio}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.mentor.expertise.slice(0, 4).map((skill) => (
                      <span key={skill} className="chip">
                        {skill}
                      </span>
                    ))}
                  </div>
                  {item.reasons.length ? (
                    <p className="mt-3 text-xs text-ink-soft">
                      Matched on {item.reasons.join(", ")}.
                    </p>
                  ) : null}
                  <div className="mt-5 flex flex-wrap gap-2">
                    <button
                      type="button"
                      className="btn-ghost"
                      onClick={() => {
                        setActive(item);
                        setNote("");
                      }}
                    >
                      View profile
                    </button>
                    <button
                      type="button"
                      disabled={requested}
                      className={requested ? "btn-gold opacity-80" : "btn-primary"}
                      onClick={() => {
                        setActive(item);
                        setNote(
                          `Hi ${item.mentor.name.split(" ")[0]}, I am working on ${state.profile.interests[0] ?? "independent projects"} and would value guidance on ${state.profile.guidanceNeeds[0] ?? "next steps"}.`,
                        );
                      }}
                    >
                      {requested ? "Request sent" : "Request Mentorship"}
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      <AnimatePresence>
        {active ? (
          <motion.div
            className="fixed inset-0 z-50 grid place-items-end bg-navy/40 p-0 sm:place-items-center sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              className="card max-h-[92vh] w-full max-w-xl overflow-y-auto p-6"
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 24, opacity: 0 }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="demo-ribbon">Demo profile</span>
                  <h2 className="font-display mt-2 text-3xl text-navy">
                    {active.mentor.name}
                  </h2>
                  <p className="text-sm text-indigo">{active.mentor.focus}</p>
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
              <div className="mt-4 flex items-center gap-4">
                <img
                  src={active.mentor.image}
                  alt=""
                  className="h-20 w-20 rounded-2xl object-cover"
                />
                <div className="text-sm text-ink-soft">
                  <p className="flex items-center gap-1 font-semibold text-navy">
                    <Sparkles size={14} className="text-violet" />
                    {active.score}% match
                  </p>
                  <p className="mt-1 flex items-center gap-1">
                    <Clock size={13} />
                    {active.mentor.availability}
                  </p>
                  <p>{active.mentor.yearsExperience} years · fictional tenure</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                {active.mentor.bio}
              </p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-ink-soft">
                Expertise
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {active.mentor.expertise.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-ink-soft">
                Helps with
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {active.mentor.helpsWith.map((item) => (
                  <span key={item} className="chip chip-gold">
                    {item}
                  </span>
                ))}
              </div>

              {hasRequested(active.mentor.id) ? (
                <p className="mt-6 rounded-2xl bg-paper-2 px-4 py-3 text-sm text-ink-soft">
                  Request already saved on this device. In a real product this
                  would notify the mentor. Here it only updates your growth path.
                </p>
              ) : (
                <div className="mt-6">
                  <label className="mb-2 block text-sm font-semibold">
                    What do you want help with?
                  </label>
                  <textarea
                    className="field min-h-28"
                    value={note}
                    onChange={(event) => setNote(event.target.value)}
                    placeholder="A short, specific ask."
                  />
                  <button
                    type="button"
                    className="btn-primary mt-3"
                    onClick={send}
                  >
                    Request Mentorship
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
