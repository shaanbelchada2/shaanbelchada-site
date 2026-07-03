import { pillars, genreTags } from '@/lib/content';

export default function Identity() {
  return (
    <section id="identity">
      <div className="wrap">
        <div className="chapter rv">
          <span className="chapter-n">05</span>
          <span className="chapter-l">Artistic Identity</span>
        </div>
        <h2 className="h2 display rv">
          Three worlds, <em>one complete artist</em>
        </h2>

        <div className="pillars">
          {pillars.map((p) => (
            <div className="pillar rv" key={p.t}>
              <div className="pillar-n">{p.n}</div>
              <div className="pillar-t">{p.t}</div>
              <div className="pillar-s">{p.s}</div>
              <p>{p.p}</p>
            </div>
          ))}
        </div>

        <div className="gtags rv">
          {genreTags.map((g) => (
            <span className={`gtag${g.hot ? ' hot' : ''}`} key={g.t}>
              {g.t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
