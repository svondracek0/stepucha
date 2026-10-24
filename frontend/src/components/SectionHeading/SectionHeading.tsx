import './SectionHeading.css';

type SectionHeadingProps = {
  id: string;
  eyebrow: string;
  title: string;
  lead?: string;
  tone?: 'light' | 'dark';
  align?: 'left' | 'center';
};

/** Eyebrow + h2 + optional lead. `id` goes on the h2 for aria-labelledby. */
export function SectionHeading({ id, eyebrow, title, lead, tone = 'light', align = 'center' }: SectionHeadingProps) {
  return (
    <header className={`section-heading section-heading--${tone} section-heading--${align}`} data-reveal>
      <p className="section-heading__eyebrow">
        <span className="section-heading__bar" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 id={id} className="section-heading__title">
        {title}
      </h2>
      {lead && <p className="section-heading__lead">{lead}</p>}
    </header>
  );
}

export default SectionHeading;
