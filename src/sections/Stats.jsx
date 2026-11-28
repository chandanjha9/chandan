import profile from '../data/profile.json';

// Phase 1: static render of the stats so there is DOM content after the journey
// (proves the canvas unmounts). Animated counters arrive in phase 5.
export default function Stats() {
  if (!profile.stats.length) return null;
  return (
    <section id="stats" className="section" aria-labelledby="stats-heading">
      <h2 id="stats-heading" className="section__heading">{profile.sectionHeadings.stats}</h2>
      <ul className="stats">
        {profile.stats.map((s) => (
          <li key={s.label} className="stats__item">
            <span className="stats__value">{s.value}</span>
            <span className="stats__label">{s.unit ? `${s.unit} ${s.label}` : s.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
