"use client";

import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

interface AccordionSectionProps {
  title: string;
  icon?: ReactNode;
  defaultOpen?: boolean;
  children: ReactNode;
  badge?: string;
}

export function AccordionSection({
  title,
  icon,
  defaultOpen = false,
  children,
  badge,
}: AccordionSectionProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-border last:border-0">
      <button
        className="vf-accordion-trigger justify-between"
        onClick={() => setOpen(o => !o)}
      >
        <span className="flex items-center gap-2">
          {icon && <span className="text-muted-foreground">{icon}</span>}
          {title}
          {badge && (
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
              {badge}
            </span>
          )}
        </span>
        <ChevronDown
          size={12}
          className="text-muted-foreground transition-transform duration-200"
          style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
        />
      </button>
      {open && (
        <div className="px-4 pb-4 space-y-3">{children}</div>
      )}
    </div>
  );
}

interface FieldRowProps {
  label: string;
  children: ReactNode;
  hint?: string;
}

export function FieldRow({ label, children, hint }: FieldRowProps) {
  return (
    <div>
      <label className="vf-label">{label}</label>
      {children}
      {hint && <p className="text-[11px] text-muted-foreground mt-1">{hint}</p>}
    </div>
  );
}

interface ToggleRowProps {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  desc?: string;
}

export function ToggleRow({ label, checked, onChange, desc }: ToggleRowProps) {
  return (
    <div className="flex items-center justify-between gap-3 py-0.5">
      <div className="min-w-0">
        <span className="text-xs font-medium">{label}</span>
        {desc && <p className="text-[11px] text-muted-foreground truncate">{desc}</p>}
      </div>
      <label className="vf-toggle shrink-0">
        <input
          type="checkbox"
          checked={checked}
          onChange={e => onChange(e.target.checked)}
        />
        <div className="vf-toggle-track" />
      </label>
    </div>
  );
}

interface SliderRowProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (v: number) => void;
}

export function SliderRow({ label, value, min, max, step = 1, unit = "", onChange }: SliderRowProps) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <label className="vf-label mb-0">{label}</label>
        <span className="text-xs text-muted-foreground font-mono">
          {value}{unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        className="w-full"
        onChange={e => onChange(Number(e.target.value))}
      />
    </div>
  );
}

interface ColorFieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  hint?: string;
}

export function ColorField({ label, value, onChange, hint }: ColorFieldProps) {
  // Extract hex from rgba/hex
  const getHex = (v: string) => {
    if (v.startsWith("#")) return v.slice(0, 7);
    const m = v.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (m) {
      const r = parseInt(m[1]).toString(16).padStart(2, "0");
      const g = parseInt(m[2]).toString(16).padStart(2, "0");
      const b = parseInt(m[3]).toString(16).padStart(2, "0");
      return `#${r}${g}${b}`;
    }
    return "#000000";
  };

  return (
    <div>
      <label className="vf-label">{label}</label>
      <div className="flex items-center gap-2">
        <input
          type="color"
          value={getHex(value)}
          onChange={e => onChange(e.target.value)}
          className="w-8 h-8 rounded border border-border cursor-pointer bg-transparent p-0.5"
          title={label}
        />
        <input
          type="text"
          value={value}
          onChange={e => onChange(e.target.value)}
          className="vf-input flex-1 font-mono text-xs"
          placeholder="#000000 or rgba(...)"
          spellCheck={false}
        />
      </div>
      {hint && <p className="text-[11px] text-muted-foreground mt-1">{hint}</p>}
    </div>
  );
}

interface SelectFieldProps {
  label: string;
  value: string;
  options: { value: string; label: string }[];
  onChange: (v: string) => void;
}

export function SelectField({ label, value, options, onChange }: SelectFieldProps) {
  return (
    <div>
      <label className="vf-label">{label}</label>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className="vf-input"
      >
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  );
}

interface TextFieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  mono?: boolean;
}

export function TextField({ label, value, onChange, placeholder, mono }: TextFieldProps) {
  return (
    <div>
      <label className="vf-label">{label}</label>
      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className={`vf-input${mono ? " font-mono text-xs" : ""}`}
      />
    </div>
  );
}
