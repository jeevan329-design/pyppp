import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext";

export function MentorSignup() {
  const { state, submitMentorInterest, showToast } = useApp();
  const existing = state.mentorInterest;
  const [name, setName] = useState(existing?.name ?? "");
  const [email, setEmail] = useState(existing?.email ?? "");
  const [focus, setFocus] = useState(existing?.focus ?? "");
  const [note, setNote] = useState(existing?.note ?? "");

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !focus.trim()) {
      showToast("Name, email, and focus are required.");
      return;
    }
    submitMentorInterest({
      name: name.trim(),
      email: email.trim(),
      focus: focus.trim(),
      note: note.trim(),
    });
    showToast("Interest saved on this device. No email was sent.");
  };

  return (
    <div className="mx-auto max-w-3xl px-5 py-12">
      <p className="eyebrow">Become a mentor</p>
      <h1 className="font-display mt-2 text-4xl text-navy md:text-5xl">
        Offer time to a student who has the work, not the introduction.
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-ink-soft">
        This form does not create a public mentor listing and does not contact
        anyone. It stores your interest locally so the prototype can remember
        you came through this door. GuruSphere is not recruiting real faculty
        and does not claim university partners.
      </p>

      {existing ? (
        <p className="mt-6 rounded-2xl bg-gold-soft/40 px-4 py-3 text-sm text-navy">
          Interest already saved for {existing.name} on{" "}
          {new Date(existing.date).toLocaleDateString()}. You can update it
          below.
        </p>
      ) : null}

      <form onSubmit={submit} className="card mt-8 space-y-4 p-6">
        <label className="block">
          <span className="mb-2 block text-sm font-semibold">Name</span>
          <input
            className="field"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold">Email</span>
          <input
            type="email"
            className="field"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold">
            What you can help with
          </span>
          <input
            className="field"
            value={focus}
            placeholder="Robotics research methods, scholarship essays…"
            onChange={(event) => setFocus(event.target.value)}
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold">Note</span>
          <textarea
            className="field min-h-28"
            value={note}
            onChange={(event) => setNote(event.target.value)}
          />
        </label>
        <div className="flex flex-wrap gap-3">
          <button type="submit" className="btn-primary">
            Save mentor interest
          </button>
          <Link to="/mentors" className="btn-secondary">
            Browse demo mentors
          </Link>
        </div>
      </form>
    </div>
  );
}
