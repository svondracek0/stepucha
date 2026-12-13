import botanicalChrpa from '../../assets/botanical-chrpa.webp';
import botanicalJahodnik from '../../assets/botanical-jahodnik.webp';
import botanicalKapradi from '../../assets/botanical-kapradi.webp';
import botanicalKopretina from '../../assets/botanical-kopretina.webp';
import botanicalPryskyrnik from '../../assets/botanical-pryskyrnik.webp';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import type { PracticalInfoImage } from '../../content/wedding';
import { wedding } from '../../content/wedding';
import './PracticalInfo.css';

type ResolvedImage = {
  file: string;
  src: string;
  alt: string;
};

type BotanicalVariant = 'kopretina' | 'kapradi' | 'chrpa' | 'jahodnik' | 'pryskyrnik';

type BotanicalAccent = {
  src: string;
  variant: BotanicalVariant;
  side: 'left' | 'right';
};

const TOPIC_BOTANICALS: BotanicalAccent[] = [
  { src: botanicalKapradi, variant: 'kapradi', side: 'left' },
  { src: botanicalJahodnik, variant: 'jahodnik', side: 'right' },
  { src: botanicalKopretina, variant: 'kopretina', side: 'left' },
  { src: botanicalChrpa, variant: 'chrpa', side: 'right' },
  { src: botanicalPryskyrnik, variant: 'pryskyrnik', side: 'left' },
];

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
  tapeStyle: 'scotch' | 'kraft';
  botanical?: BotanicalAccent;
};

function TopicMediaSide({ images, side, tapeStyle, botanical }: MediaSideProps) {
  return (
    <div
      className={`practical-info__media practical-info__media--${side}${
        images.length > 1 ? ' practical-info__media--multi' : ''
      }`}
    >
      {images.map((img) => (
        <figure key={img.file} className="practical-info__figure practical-info__instax">
          <span
            className={`practical-info__tape practical-info__tape--${tapeStyle}`}
            aria-hidden="true"
          />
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
      {botanical && (
        <img
          src={botanical.src}
          alt=""
          aria-hidden="true"
          className={`practical-info__botanical practical-info__botanical--${botanical.variant} practical-info__botanical--${side}`}
        />
      )}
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

            const botanical = TOPIC_BOTANICALS[index % TOPIC_BOTANICALS.length];

            return (
              <li
                key={item.title}
                className={`practical-info__item practical-info__item--${variant} print-frame`}
                data-reveal
              >
                {leftImages.length > 0 && (
                  <TopicMediaSide
                    images={leftImages}
                    side="left"
                    tapeStyle={index % 2 === 0 ? 'scotch' : 'kraft'}
                    botanical={botanical?.side === 'left' ? botanical : undefined}
                  />
                )}

                <div className="practical-info__content">
                  <span className="practical-info__wheel-badge" aria-hidden="true">
                    <span className="practical-info__wheel">
                      <svg
                        className="practical-info__wheel-svg"
                        width="32"
                        height="32"
                        viewBox="0 0 32 32"
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        aria-hidden="true"
                        focusable="false"
                      >
                        <circle cx="16" cy="16" r="13.5" strokeWidth="1.9" />
                        <circle cx="16" cy="16" r="10.8" strokeWidth="0.9" opacity="0.55" />
                        <circle cx="16" cy="16" r="2.2" fill="currentColor" strokeWidth="1" />
                        <path
                          strokeWidth="1.15"
                          d="M16 5.2v8.6M16 18.2v8.6M5.2 16h8.6M18.2 16h8.6M8.4 8.4l6 6M17.6 17.6l6 6M23.6 8.4l-6 6M14.4 17.6l-6 6"
                        />
                      </svg>
                    </span>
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

                {rightImages.length > 0 && (
                  <TopicMediaSide
                    images={rightImages}
                    side="right"
                    tapeStyle={index % 2 === 0 ? 'kraft' : 'scotch'}
                    botanical={botanical?.side === 'right' ? botanical : undefined}
                  />
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

export default PracticalInfo;
