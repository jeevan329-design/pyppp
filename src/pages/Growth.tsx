import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Check, Circle, CircleDot } from "lucide-react";
import { useApp } from "../context/AppContext";
import { buildGrowth } from "../lib/growth";
import { MENTORS } from "../data/mentors";

const ARC = [
  { label: "Talent", copy: "The work you already do." },
  { label: "Mentor", copy: "A person who can name the next step." },
  { label: "Guidance", copy: "Critique, methods, a shortlist." },
  { label: "Opportunity", copy: "A door that fits the work." },
  { label: "Growth", copy: "A path you can point to." },
];

const LINKS: Record<string, string> = {
  profile: "/profile",
  project: "/profile",
  mentor: "/mentors",
  research: "/opportunities",
  portfolio: "/profile",
  apply: "/opportunities",
};

export function Growth() {
  const { state } = useApp();
  const { steps, percent, completedCount } = buildGrowth(state);
  const requested = state.mentorshipRequests
    .map((item) => MENTORS.find((mentor) => mentor.id === item.mentorId))
    .filter(Boolean);

  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <div className="grid items-end gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="eyebrow">My Growth Path</p>
          <h1 className="font-display mt-2 text-4xl text-navy md:text-5xl">
            From talent to a pathway you can walk.
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft">
            A visual record of what you have completed in this prototype. It is
            a compass, not a promise — finishing a step does not admit you
            anywhere.
          </p>
        </div>
        <div className="card p-5 lg:col-span-5">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-ink-soft">Path complete</p>
            <p className="font-display text-4xl text-navy">{percent}%</p>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-paper-2">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-indigo to-violet"
              initial={{ width: 0 }}
              animate={{ width: `${percent}%` }}
              transition={{ duration: 0.7 }}
            />
          </div>
          <p className="mt-2 text-xs text-ink-soft">
            {completedCount} of {steps.length} steps on this device
          </p>
        </div>
      </div>

      <div className="mt-10 overflow-hidden rounded-[2rem]">
        <img
          src="/images/growth-path.jpg"
          alt="A luminous pathway rising toward a constellation"
          className="aspect-[21/8] w-full object-cover"
        />
      </div>

      <section className="mt-12">
        <p className="eyebrow">The arc</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-5">
          {ARC.map((node, index) => (
            <div key={node.label} className="relative">
              <div className="card p-4">
                <p className="font-display text-2xl text-navy">{node.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                  {node.copy}
                </p>
              </div>
              {index < ARC.length - 1 ? (
                <div className="absolute top-1/2 -right-2 hidden h-px w-4 bg-gold sm:block" />
              ) : null}
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <p className="eyebrow">Your steps</p>
        <ol className="mt-6 space-y-4">
          {steps.map((step, index) => {
            const Icon =
              step.state === "complete"
                ? Check
                : step.state === "current"
                  ? CircleDot
                  : Circle;
            return (
              <motion.li
                key={step.id}
                className="card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.04 }}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${
                      step.state === "complete"
                        ? "bg-gold-soft text-navy"
                        : step.state === "current"
                          ? "bg-navy text-gold-soft"
                          : "bg-paper-2 text-ink-soft"
                    }`}
                  >
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-ink-soft">
                      Step {index + 1} ·{" "}
                      {step.state === "complete"
                        ? "Complete"
                        : step.state === "current"
                          ? "Current"
                          : "Upcoming"}
                    </p>
                    <h2 className="font-display text-2xl text-navy">
                      {step.label}{" "}
                      <span className="text-ink-soft">
                        {step.state === "complete"
                          ? "✓"
                          : step.state === "current"
                            ? "●"
                            : "○"}
                      </span>
                    </h2>
                    <p className="mt-1 text-sm text-ink-soft">{step.detail}</p>
                  </div>
                </div>
                <Link to={LINKS[step.id]} className="btn-secondary shrink-0">
                  {step.state === "complete" ? "Review" : "Continue"}
                  <ArrowRight size={14} />
                </Link>
              </motion.li>
            );
          })}
        </ol>
      </section>

      {requested.length ? (
        <section className="mt-12 card p-6">
          <p className="eyebrow">Mentors you’ve asked</p>
          <div className="mt-4 flex flex-wrap gap-4">
            {requested.map((mentor) =>
              mentor ? (
                <div key={mentor.id} className="flex items-center gap-3">
                  <img
                    src={mentor.image}
                    alt=""
                    className="h-12 w-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-semibold">{mentor.name}</p>
                    <p className="text-xs text-ink-soft">Request saved locally</p>
                  </div>
                </div>
              ) : null,
            )}
          </div>
        </section>
      ) : null}
    </div>
  );
}
