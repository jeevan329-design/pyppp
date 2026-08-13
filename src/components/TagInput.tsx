import { useState, type KeyboardEvent } from "react";
import { Plus, X } from "lucide-react";

interface TagInputProps {
  label: string;
  hint?: string;
  values: string[];
  suggestions?: string[];
  onChange: (next: string[]) => void;
  placeholder?: string;
}

export function TagInput({
  label,
  hint,
  values,
  suggestions = [],
  onChange,
  placeholder = "Type and press Enter",
}: TagInputProps) {
  const [draft, setDraft] = useState("");

  const add = (raw: string) => {
    const value = raw.trim();
    if (!value) return;
    if (values.some((item) => item.toLowerCase() === value.toLowerCase())) {
      setDraft("");
      return;
    }
    onChange([...values, value]);
    setDraft("");
  };

  const onKey = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault();
      add(draft);
    } else if (event.key === "Backspace" && !draft && values.length) {
      onChange(values.slice(0, -1));
    }
  };

  const unused = suggestions.filter(
    (item) => !values.some((value) => value.toLowerCase() === item.toLowerCase()),
  );

  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <label className="text-sm font-semibold text-ink">{label}</label>
        {hint ? <span className="text-xs text-ink-soft">{hint}</span> : null}
      </div>
      <div className="flex min-h-12 flex-wrap items-center gap-2 rounded-2xl border border-line bg-white px-3 py-2 focus-within:border-violet focus-within:shadow-[0_0_0_4px_rgba(109,94,252,0.12)]">
        {values.map((value) => (
          <button
            key={value}
            type="button"
            className="chip"
            onClick={() => onChange(values.filter((item) => item !== value))}
          >
            {value}
            <X size={12} />
          </button>
        ))}
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={onKey}
          onBlur={() => add(draft)}
          placeholder={values.length ? "" : placeholder}
          className="min-w-32 flex-1 bg-transparent py-1 text-sm outline-none placeholder:text-ink-soft/70"
        />
      </div>
      {unused.length ? (
        <div className="mt-2 flex flex-wrap gap-1.5">
          {unused.slice(0, 8).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => add(item)}
              className="inline-flex items-center gap-1 rounded-full border border-dashed border-line px-2.5 py-1 text-[11px] font-medium text-ink-soft hover:border-violet hover:text-indigo"
            >
              <Plus size={10} />
              {item}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
