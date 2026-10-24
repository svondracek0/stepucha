import type { CSSProperties } from 'react';
import storyPoster from '../../assets/story-tandem.webp';
import { SectionHeading } from '../../components/SectionHeading/SectionHeading';
import { wedding } from '../../content/wedding';
import './Story.css';

export function Story() {
  return (
    <section id="story" className="section topo story" aria-labelledby="story-heading">
      <div className="container">
        <SectionHeading
          id="story-heading"
          eyebrow="Prolog · Jak to začalo"
          title={wedding.story.title}
        />

        <div className="story__grid">
          <div className="story__copy" data-reveal>
            {wedding.story.paragraphs.map((paragraph, index) => (
              <p key={index} className="story__paragraph">
                {paragraph}
              </p>
            ))}
          </div>

          <figure
            className="story__poster print-frame"
            data-reveal
            style={{ '--reveal-delay': '140ms' } as CSSProperties}
          >
            <div className="story__poster-frame">
              <img
                src={storyPoster}
                alt={`${wedding.couple.first} a ${wedding.couple.second} jedou na dvou kolech do kopce ke kapličce a společně sjíždějí z kopce na tandemu`}
                className="story__poster-img"
                loading="lazy"
              />
            </div>
            <figcaption className="story__poster-caption">
              <span>{wedding.location.region}</span>
              <span aria-hidden="true">·</span>
              <span>Dvě kola nahoru, jeden tandem dolů</span>
            </figcaption>
          </figure>
        </div>

        <dl className="story__stats">
          {wedding.story.stats.map((stat, index) => (
            <div
              key={stat.label}
              className="story__stat"
              data-reveal
              style={{ '--reveal-delay': `${index * 90}ms` } as CSSProperties}
            >
              <dt className="story__stat-label">{stat.label}</dt>
              <dd className="story__stat-value">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default Story;
