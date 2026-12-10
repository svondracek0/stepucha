import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import type { PracticalInfoImage } from '../../content/wedding';
import { wedding } from '../../content/wedding';
import './PracticalInfo.css';

type ResolvedImage = {
  file: string;
  src: string;
  alt: string;
};

const practicalImageModules = import.meta.glob<string>(
  '../../assets/practical/*.{jpg,jpeg,png,webp}',
  { eager: true, import: 'default' },
);

const practicalImageByFile: Record<string, string> = {};
for (const [modulePath, assetUrl] of Object.entries(practicalImageModules)) {
  const fileName = modulePath.split('/').pop();
  if (fileName) {
    practicalImageByFile[fileName] = assetUrl;
  }
}

function resolveTopicImages(images?: PracticalInfoImage[]): ResolvedImage[] {
  if (!images?.length) return [];
  const resolved: ResolvedImage[] = [];
  for (const img of images) {
    const src = practicalImageByFile[img.file];
    if (src) {
      resolved.push({ file: img.file, src, alt: img.alt });
    }
  }
  return resolved;
}

type MediaSideProps = {
  images: ResolvedImage[];
  side: 'left' | 'right';
};

function TopicMediaSide({ images, side }: MediaSideProps) {
  return (
    <div
      className={`practical-info__media practical-info__media--${side}${
        images.length > 1 ? ' practical-info__media--multi' : ''
      }`}
    >
      {images.map((img) => (
        <figure key={img.file} className="practical-info__figure practical-info__instax">
          <span className="practical-info__photo-window">
            <img
              src={img.src}
              alt={img.alt}
              className="practical-info__img"
              loading="lazy"
            />
          </span>
        </figure>
      ))}
    </div>
  );
}

export function PracticalInfo() {
  const { practicalInfo } = wedding;

  return (
    <section
      id="practical-info"
      className="section practical-info"
      aria-labelledby="practical-info-heading"
    >
      <div className="container practical-info__container">
        <SectionHeading
          id="practical-info-heading"
          eyebrow="Svatební tahák"
          title="Praktické informace"
          lead={practicalInfo.intro}
        />

        <ol className="practical-info__list">
          {practicalInfo.items.map((item, index) => {
            const resolved = resolveTopicImages(item.images);
            let leftImages: ResolvedImage[] = [];
            let rightImages: ResolvedImage[] = [];

            if (resolved.length === 1) {
              if (Math.floor(index / 2) % 2 === 0) {
                rightImages = resolved;
              } else {
                leftImages = resolved;
              }
            } else if (resolved.length >= 2) {
              const splitIndex = Math.floor(resolved.length / 2);
              leftImages = resolved.slice(0, splitIndex);
              rightImages = resolved.slice(splitIndex);
            }

            const variant =
              leftImages.length && rightImages.length
                ? 'both'
                : leftImages.length
                  ? 'left'
                  : rightImages.length
                    ? 'right'
                    : 'none';

            return (
              <li
                key={item.title}
                className={`practical-info__item practical-info__item--${variant} print-frame`}
                data-reveal
              >
                {leftImages.length > 0 && <TopicMediaSide images={leftImages} side="left" />}

                <div className="practical-info__content">
                  <span className="practical-info__number" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="practical-info__title">{item.title}</h3>
                  <p className="practical-info__text">{item.text}</p>
                  {item.link && (
                    <a
                      id="practical-info-rsvp-link"
                      className="btn btn--ghost practical-info__link"
                      href={item.link.href}
                    >
                      {item.link.label}
                    </a>
                  )}
                </div>

                {rightImages.length > 0 && <TopicMediaSide images={rightImages} side="right" />}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export default PracticalInfo;
