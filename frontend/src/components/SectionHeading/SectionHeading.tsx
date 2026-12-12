import './SectionHeading.css';

type SectionHeadingProps = {
  id: string;
  eyebrow?: string;
  title: string;
  lead?: string;
  tone?: 'light' | 'dark';
  align?: 'left' | 'center';
};

/** Optional eyebrow + h2 + optional lead. `id` goes on the h2 for aria-labelledby. */
export function SectionHeading({ id, eyebrow, title, lead, tone = 'light', align = 'center' }: SectionHeadingProps) {
  return (
    <header className={`section-heading section-heading--${tone} section-heading--${align}`} data-reveal>
      {eyebrow && (
        <p className="section-heading__eyebrow">
          <svg className="section-heading__floret" viewBox="0 0 28 20" aria-hidden="true" focusable="false">
            <path
              d="M2 14 C7 6, 13 6, 14 13 C9 15, 5 15, 2 14 Z M26 14 C21 6, 15 6, 14 13 C19 15, 23 15, 26 14 Z"
              fill="var(--c-grass-green)"
            />
            <circle
              cx="14"
              cy="7"
              r="4.5"
              fill="var(--c-flower-cream)"
              stroke="var(--c-border)"
              strokeWidth="0.7"
            />
            <circle cx="14" cy="7" r="2" fill="var(--c-flower-pollen)" />
          </svg>
          {eyebrow}
        </p>
      )}
      <h2 id={id} className="section-heading__title">
        {title}
      </h2>
      {lead && <p className="section-heading__lead">{lead}</p>}
    </header>
  );
}

export default SectionHeading;
