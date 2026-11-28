import profile from '../data/profile.json';
import scenes from '../data/scenes.json';
import { STATION_RANGES, TRAVEL_SHARE, scrollToStation } from '../state/journey.js';

// All journey text is real DOM, laid over the canvas. Each scene's copy block is
// placed where the camera settles at its station and stays pinned while it holds.
// Positions are fractions of the journey's scroll length (see --journey-scroll).
const pos = (from, to) => ({ '--from': from, '--span': to - from });

export function Hero() {
  const [, heroEnd] = STATION_RANGES[0];
  return (
    <header className="hero" style={pos(0, heroEnd)}>
      <div className="hero__inner">
        <h1 className="hero__name">{profile.displayName}</h1>
        <p className="hero__title">{profile.title}</p>
        <p className="hero__tagline">{profile.tagline}</p>
        <div className="hero__actions">
          <button type="button" className="btn btn--primary" onClick={() => scrollToStation(1)}>
            {profile.hero.primaryCta}
          </button>
          <a className="btn btn--ghost" href={profile.resumeUrl} download>
            {profile.hero.secondaryCta}
          </a>
        </div>
        <p className="hero__hint" aria-hidden="true">{profile.hero.scrollHint}</p>
      </div>
    </header>
  );
}

export function SceneCopy() {
  if (!scenes.length) return null;
  return (
    <section className="journey-copy" aria-labelledby="journey-heading">
      <h2 id="journey-heading" className="visually-hidden">
        {profile.journeyIntro.overline}: {profile.journeyIntro.heading}
      </h2>
      {scenes.map((scene) => {
        const [a, b] = scene.range;
        const settle = a + (b - a) * TRAVEL_SHARE;
        return (
          <article key={scene.slug} id={`stage-${scene.step}`} className="stage" style={pos(settle, b)}>
            <div className="stage__card">
              <p className="stage__step">{scene.step}</p>
              <h3 className="stage__heading">{scene.heading}</h3>
              <p className="stage__copy">{scene.copy}</p>
              {scene.detail.length > 0 && (
                <ul className="stage__detail">
                  {scene.detail.map((d) => <li key={d}>{d}</li>)}
                </ul>
              )}
            </div>
          </article>
        );
      })}
    </section>
  );
}
