"use client";

export function SectionHeader({ eyebrow, title }) {
  return (
    <div className="mb-5">
      {eyebrow ? <p className="text-sm text-neutral-500">{eyebrow}</p> : null}
      <h2 className="text-2xl font-medium text-neutral-950">{title}</h2>
    </div>
  );
}
