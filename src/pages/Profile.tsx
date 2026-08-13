import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Plus, Save, Trash2, Undo2 } from "lucide-react";
import { useApp } from "../context/AppContext";
import { TagInput } from "../components/TagInput";
import {
  SUGGESTED_GOALS,
  SUGGESTED_GUIDANCE,
  SUGGESTED_INTERESTS,
  SUGGESTED_SKILLS,
  SUGGESTED_SUBJECTS,
} from "../data/defaults";
import { emptyState } from "../lib/storage";
import type { Project } from "../types";

function newProject(): Project {
  return {
    id: `p-${Date.now()}`,
    title: "",
    description: "",
    tags: [],
    year: String(new Date().getFullYear()),
  };
}

export function Profile() {
  const { state, setProfile, showToast, resetDemo } = useApp();
  const navigate = useNavigate();
  const [draft, setDraft] = useState(state.profile);
  const dirty = useMemo(
    () => JSON.stringify(draft) !== JSON.stringify(state.profile),
    [draft, state.profile],
  );

  const save = () => {
    if (!draft.name.trim()) {
      showToast("Add a name before saving.");
      return;
    }
    setProfile(draft);
    showToast("Profile saved on this device.");
  };

  const reset = () => {
    resetDemo();
    setDraft(emptyState().profile);
    showToast("Demo profile restored.");
  };

  const patchProject = (id: string, patch: Partial<Project>) => {
    setDraft({
      ...draft,
      projects: draft.projects.map((item) =>
        item.id === id ? { ...item, ...patch } : item,
      ),
    });
  };

  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Student profile</p>
          <h1 className="font-display mt-2 text-4xl text-navy md:text-5xl">
            Show the work, not the network.
          </h1>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-soft">
            Fields below drive mentor matching and the Opportunity Hub. Saved
            locally in your browser. Prefilled with a robotics and Python demo.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={reset} className="btn-ghost">
            <Undo2 size={15} />
            Reset demo
          </button>
          <button type="button" onClick={save} className="btn-primary">
            <Save size={15} />
            {dirty ? "Save profile" : "Saved"}
          </button>
        </div>
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        <motion.aside
          className="card h-fit p-6 lg:col-span-4"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <img
            src={draft.avatar}
            alt={draft.name}
            className="aspect-square w-full rounded-2xl object-cover"
          />
          <h2 className="font-display mt-5 text-3xl text-navy">{draft.name}</h2>
          <p className="mt-1 text-sm text-ink-soft">{draft.headline}</p>
          <p className="mt-4 flex items-center gap-1.5 text-xs text-ink-soft">
            <MapPin size={13} />
            {draft.location}
          </p>
          <p className="mt-1 text-xs text-ink-soft">
            {draft.school} · {draft.year}
          </p>
          <div className="mt-5 flex flex-wrap gap-1.5">
            {draft.interests.map((item) => (
              <span key={item} className="chip">
                {item}
              </span>
            ))}
          </div>
          <div className="mt-6 grid grid-cols-3 gap-2 text-center">
            {[
              [draft.skills.length, "Skills"],
              [draft.projects.length, "Projects"],
              [draft.guidanceNeeds.length, "Asks"],
            ].map(([n, label]) => (
              <div key={String(label)} className="rounded-2xl bg-paper-2/60 py-3">
                <p className="font-display text-2xl text-navy">{n}</p>
                <p className="text-[11px] text-ink-soft">{label}</p>
              </div>
            ))}
          </div>
          <button
            type="button"
            className="btn-secondary mt-6 w-full"
            onClick={() => {
              if (!draft.name.trim()) {
                showToast("Add a name before matching.");
                return;
              }
              setProfile(draft);
              navigate("/mentors");
            }}
          >
            See mentor matches
          </button>
        </motion.aside>

        <div className="space-y-6 lg:col-span-8">
          <section className="card p-6">
            <h3 className="font-display text-2xl text-navy">Basics</h3>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Field
                label="Name"
                value={draft.name}
                onChange={(value) => setDraft({ ...draft, name: value })}
              />
              <Field
                label="Headline"
                value={draft.headline}
                onChange={(value) => setDraft({ ...draft, headline: value })}
              />
              <Field
                label="Location"
                value={draft.location}
                onChange={(value) => setDraft({ ...draft, location: value })}
              />
              <Field
                label="School or context"
                value={draft.school}
                onChange={(value) => setDraft({ ...draft, school: value })}
              />
              <Field
                label="Year"
                value={draft.year}
                onChange={(value) => setDraft({ ...draft, year: value })}
              />
            </div>
            <div className="mt-4">
              <label className="mb-2 block text-sm font-semibold">
                Why you’re here
              </label>
              <textarea
                className="field min-h-28 resize-y"
                value={draft.bio}
                onChange={(event) =>
                  setDraft({ ...draft, bio: event.target.value })
                }
              />
            </div>
          </section>

          <section className="card space-y-6 p-6">
            <h3 className="font-display text-2xl text-navy">
              Skills, interests, and asks
            </h3>
            <TagInput
              label="Interests"
              values={draft.interests}
              suggestions={SUGGESTED_INTERESTS}
              onChange={(interests) => setDraft({ ...draft, interests })}
            />
            <TagInput
              label="Skills"
              values={draft.skills}
              suggestions={SUGGESTED_SKILLS}
              onChange={(skills) => setDraft({ ...draft, skills })}
            />
            <TagInput
              label="Subjects"
              values={draft.subjects}
              suggestions={SUGGESTED_SUBJECTS}
              onChange={(subjects) => setDraft({ ...draft, subjects })}
            />
            <TagInput
              label="Career goals"
              values={draft.careerGoals}
              suggestions={SUGGESTED_GOALS}
              onChange={(careerGoals) => setDraft({ ...draft, careerGoals })}
            />
            <TagInput
              label="Where you need guidance"
              hint="Used to match mentors"
              values={draft.guidanceNeeds}
              suggestions={SUGGESTED_GUIDANCE}
              onChange={(guidanceNeeds) => setDraft({ ...draft, guidanceNeeds })}
            />
          </section>

          <section className="card p-6">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-display text-2xl text-navy">Projects</h3>
              <button
                type="button"
                className="btn-ghost"
                onClick={() =>
                  setDraft({
                    ...draft,
                    projects: [newProject(), ...draft.projects],
                  })
                }
              >
                <Plus size={14} />
                Add project
              </button>
            </div>
            <div className="mt-5 space-y-4">
              {draft.projects.length === 0 ? (
                <p className="rounded-2xl bg-paper-2/70 px-4 py-6 text-sm text-ink-soft">
                  Add one project so mentors can see what you already make.
                </p>
              ) : null}
              {draft.projects.map((project) => (
                <div
                  key={project.id}
                  className="rounded-2xl border border-line bg-white p-4"
                >
                  <div className="grid gap-3 sm:grid-cols-5">
                    <div className="sm:col-span-4">
                      <Field
                        label="Title"
                        value={project.title}
                        onChange={(title) => patchProject(project.id, { title })}
                      />
                    </div>
                    <Field
                      label="Year"
                      value={project.year}
                      onChange={(year) => patchProject(project.id, { year })}
                    />
                  </div>
                  <div className="mt-3">
                    <label className="mb-2 block text-sm font-semibold">
                      What you built
                    </label>
                    <textarea
                      className="field min-h-20 resize-y"
                      value={project.description}
                      onChange={(event) =>
                        patchProject(project.id, {
                          description: event.target.value,
                        })
                      }
                    />
                  </div>
                  <div className="mt-3">
                    <TagInput
                      label="Tags"
                      values={project.tags}
                      suggestions={["Python", "Robotics", "Arduino", "CAD"]}
                      onChange={(tags) => patchProject(project.id, { tags })}
                    />
                  </div>
                  <button
                    type="button"
                    className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-red-700"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        projects: draft.projects.filter(
                          (item) => item.id !== project.id,
                        ),
                      })
                    }
                  >
                    <Trash2 size={12} />
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold">{label}</span>
      <input
        className="field"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}
