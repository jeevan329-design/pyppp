import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Menu, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useApp } from "../context/AppContext";

const LINKS = [
  { to: "/profile", label: "Profile" },
  { to: "/opportunities", label: "Opportunity Hub" },
  { to: "/mentors", label: "Mentors" },
  { to: "/growth", label: "Growth Path" },
];

export function Layout() {
  const { toast } = useApp();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const isHome = location.pathname === "/";

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header
        className={`sticky top-0 z-40 border-b ${
          isHome
            ? "border-transparent bg-paper/80 backdrop-blur-md"
            : "border-line/70 bg-paper/90 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 place-items-center rounded-xl bg-navy text-[11px] font-bold tracking-tight text-gold-soft">
              GS
            </span>
            <span className="font-display text-xl tracking-tight text-navy">
              GuruSphere
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `rounded-full px-3.5 py-2 text-[13px] font-semibold transition ${
                    isActive
                      ? "bg-navy text-paper"
                      : "text-ink-soft hover:bg-white hover:text-navy"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-2 md:flex">
            <span className="demo-ribbon">
              <Sparkles size={10} />
              Demo
            </span>
            <Link to="/become-a-mentor" className="btn-ghost">
              Become a mentor
            </Link>
          </div>

          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-line bg-white md:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-label="Toggle menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        <AnimatePresence>
          {open ? (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-line bg-paper md:hidden"
            >
              <div className="flex flex-col gap-1 px-5 py-4">
                {LINKS.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `rounded-xl px-3 py-2.5 text-sm font-semibold ${
                        isActive ? "bg-navy text-paper" : "text-ink"
                      }`
                    }
                  >
                    {link.label}
                  </NavLink>
                ))}
                <Link
                  to="/become-a-mentor"
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm font-semibold text-indigo"
                >
                  Become a mentor
                </Link>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>

      <main>
        <Outlet />
      </main>

      <footer className="mt-20 border-t border-line bg-[#efe9db]">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-3xl text-navy">GuruSphere</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ink-soft">
              A demonstration platform for matching talent with guidance. Not a
              university, employer, or admissions service.
            </p>
          </div>
          <div className="md:col-span-3">
            <p className="eyebrow">Explore</p>
            <div className="mt-3 flex flex-col gap-2 text-sm">
              <Link to="/profile" className="hover:text-indigo">
                Student profile
              </Link>
              <Link to="/opportunities" className="hover:text-indigo">
                Opportunity Hub
              </Link>
              <Link to="/mentors" className="hover:text-indigo">
                Mentor matching
              </Link>
              <Link to="/growth" className="hover:text-indigo">
                Growth path
              </Link>
            </div>
          </div>
          <div className="md:col-span-4">
            <p className="eyebrow">Please note</p>
            <p className="mt-3 text-sm leading-relaxed text-ink-soft">
              Mentors, hosts, and listings in this prototype are fictional demo
              data. GuruSphere does not partner with real universities or
              professors, and does not guarantee admission, funding, or
              employment.
            </p>
          </div>
        </div>
        <div className="border-t border-line/80 px-5 py-4 text-center text-xs text-ink-soft">
          © {new Date().getFullYear()} GuruSphere · Educational prototype
        </div>
      </footer>

      <AnimatePresence>
        {toast ? (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 20, opacity: 0 }}
            className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-navy px-5 py-3 text-sm font-medium text-paper shadow-xl"
          >
            {toast.message}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
