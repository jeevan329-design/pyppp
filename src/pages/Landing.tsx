import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Compass,
  GraduationCap,
  Route,
  Sparkles,
  Users,
} from "lucide-react";

const fade = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};

const STEPS = [
  {
    icon: GraduationCap,
    title: "Show your work",
    copy: "A profile that starts with projects and questions — not a family name.",
  },
  {
    icon: Users,
    title: "Meet a mentor",
    copy: "Simple matching on skills and goals. Every mentor here is a labeled demo.",
  },
  {
    icon: Compass,
    title: "Get guidance",
    copy: "Ask for research methods, a portfolio critique, or a competition shortlist.",
  },
  {
    icon: Route,
    title: "Find a door",
    copy: "Scholarships, studios, and contests ranked against what you already care about.",
  },
];

export function Landing() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-10 md:grid-cols-12 md:pb-24 md:pt-16">
          <motion.div
            className="md:col-span-6"
            initial="hidden"
            animate="show"
            variants={fade}
          >
            <p className="eyebrow flex items-center gap-2">
              <Sparkles size={13} />
              Opportunity, without the private introduction
            </p>
            <h1 className="font-display mt-4 text-[2.7rem] leading-[1.05] text-navy sm:text-6xl">
              Talent shouldn’t depend on connections.
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-ink-soft sm:text-lg">
              Connect with mentors, discover opportunities, and turn your
              potential into a pathway.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/profile" className="btn-primary">
                Explore as Student
                <ArrowRight size={16} />
              </Link>
              <Link to="/become-a-mentor" className="btn-secondary">
                Become a Mentor
              </Link>
            </div>
            <p className="mt-6 max-w-md text-xs leading-relaxed text-ink-soft">
              This is a working prototype. Profiles, mentors, and listings are
              fictional demo data saved on your device.
            </p>
          </motion.div>

          <motion.div
            className="relative md:col-span-6"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div className="relative overflow-hidden rounded-[2rem] border border-white/40 shadow-[0_30px_80px_-30px_rgba(28,24,64,0.55)]">
              <img
                src="/images/hero-constellation.jpg"
                alt="A constellation of connected spheres representing mentors and students"
                className="aspect-[16/11] w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/80 to-transparent p-5">
                <p className="font-display text-xl text-paper">
                  Talent → Mentor → Guidance → Opportunity → Growth
                </p>
              </div>
            </div>
            <div className="absolute -bottom-5 -left-3 hidden rounded-2xl bg-card px-4 py-3 shadow-lg sm:block">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-soft">
                Demo match
              </p>
              <p className="text-sm font-semibold text-navy">
                Dr. Maya Sharma · 94%
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="border-y border-line bg-[#f3eee3]">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-12 md:py-20">
          <div className="md:col-span-5">
            <p className="eyebrow">The opportunity gap</p>
            <h2 className="font-display mt-3 text-4xl leading-tight text-navy md:text-5xl">
              Ability is common. Introductions are not.
            </h2>
          </div>
          <div className="md:col-span-7">
            <p className="text-base leading-relaxed text-ink-soft">
              Many students build remarkable things with public lectures, leftover
              parts, and late nights. What they often lack is a person who can
              name the next step — a lab to write to, a contest worth entering, a
              way to describe the work. Networks compound quietly. GuruSphere is
              a prototype for making that first introduction depend on the work
              itself.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                ["Talent", "Distributed everywhere."],
                ["Access", "Still clustered."],
                ["This demo", "Matches on the work."],
              ].map(([title, copy]) => (
                <div key={title} className="rounded-2xl bg-white/70 p-4">
                  <p className="font-display text-2xl text-navy">{title}</p>
                  <p className="mt-1 text-sm text-ink-soft">{copy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-6xl px-5 pb-16">
          <div className="overflow-hidden rounded-[2rem]">
            <img
              src="/images/gap-students.jpg"
              alt="Students collaborating on a robotics project"
              className="aspect-[21/9] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="max-w-xl">
          <p className="eyebrow">How the prototype works</p>
          <h2 className="font-display mt-3 text-4xl text-navy md:text-5xl">
            A short path from what you can do to who can help.
          </h2>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-4">
          {STEPS.map((step, index) => (
            <motion.div
              key={step.title}
              className="card p-6"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ delay: index * 0.06 }}
            >
              <div className="grid h-10 w-10 place-items-center rounded-2xl bg-navy text-gold-soft">
                <step.icon size={18} />
              </div>
              <p className="mt-5 font-display text-2xl text-navy">{step.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {step.copy}
              </p>
              <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
                0{index + 1}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-navy text-paper">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-20 md:grid-cols-2">
          <div>
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-gold-soft">
              Start with the demo student
            </p>
            <h2 className="font-display mt-3 text-4xl leading-tight md:text-5xl">
              Priya builds robots. She does not have a lab to walk into.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-paper/75">
              The default profile is a first-year student teaching herself Python
              and robotics. Open it, edit it, and watch mentor matches and
              opportunities rearrange around the work.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/profile" className="btn-gold">
                Open student profile
              </Link>
              <Link
                to="/mentors"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-paper hover:bg-white/5"
              >
                See mentor matches
              </Link>
            </div>
          </div>
          <div className="relative">
            <img
              src="/images/students/priya-mehta.jpg"
              alt="Illustrated portrait of demo student Priya Mehta"
              className="mx-auto w-72 rounded-[2rem] border border-white/10 object-cover shadow-2xl"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
