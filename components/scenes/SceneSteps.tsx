type Step = { title: string; body: string; chips?: readonly string[] };

// Day sections sit on cream/sand; night ones on the dusk/night surfaces.
// Night: green text uses green-bright (AA on night surfaces), body uses
// night-muted.
const tones = {
  day: { label: "text-ink-muted", num: "text-green-deep", dash: "bg-gold", title: "text-ink", body: "text-ink-muted" },
  night: {
    label: "text-night-muted",
    num: "text-green-bright",
    dash: "bg-night-gold",
    title: "text-night-text",
    body: "text-night-muted",
  },
} as const;

/**
 * The readable text of a scene: always real DOM text, in reading order,
 * never hidden. On desktop GSAP dims the inactive steps (data-step).
 */
export function SceneSteps({
  steps,
  numbered = false,
  label,
  tone = "day",
}: {
  steps: readonly Step[];
  numbered?: boolean;
  /** Small word before the number, e.g. "Stop". */
  label?: string;
  tone?: keyof typeof tones;
}) {
  const t = tones[tone];
  return (
    <ol className="mt-10 space-y-7 md:mt-12 md:space-y-8 short:mt-7 short:space-y-5">
      {steps.map((step, i) => (
        <li key={step.title} data-step="" className="flex gap-5">
          {numbered ? (
            <span className="mt-1 flex w-12 shrink-0 flex-col items-start">
              {label ? <span className={`caps ${t.label}`}>{label}</span> : null}
              <span className={`font-display text-[2.25rem] leading-none font-semibold short:text-[1.8rem] ${t.num}`}>
                {String(i + 1).padStart(2, "0")}
              </span>
            </span>
          ) : (
            <span aria-hidden="true" className={`mt-3 h-px w-8 shrink-0 ${t.dash}`} />
          )}
          <div>
            <h3 className={`font-display text-[1.75rem] leading-[1.05] font-semibold tracking-[-0.005em] ${t.title} uppercase md:text-[2rem] short:text-[1.55rem]`}>
              {step.title}
            </h3>
            <p className={`mt-2 max-w-[30rem] text-body leading-relaxed short:mt-1 short:text-small ${t.body}`}>{step.body}</p>
            {step.chips ? (
              <ul className="mt-3 flex flex-wrap gap-2">
                {step.chips.map((chip) => (
                  <li key={chip} className="caps rounded-full bg-green-soft px-3 py-1.5 text-green-deep">
                    {chip}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
