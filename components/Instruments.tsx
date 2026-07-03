import { instruments } from '@/lib/content';

export default function Instruments() {
  return (
    <section id="instruments" className="inst-band">
      <div className="wrap">
        <div className="chapter rv">
          <span className="chapter-n">04</span>
          <span className="chapter-l">Multi-Instrumentalist</span>
        </div>
        <div className="inst-head">
          <div className="inst-big rv">20+</div>
          <div className="inst-copy rv">
            <h2 className="h2 display">
              One player, <em>twenty voices</em>
            </h2>
            <p>
              It began with drums at three. A decade on, Shaan moves between the kit, the keys, six strings and the studio
              with the same fluency — writing and performing every part of his records himself.
            </p>
          </div>
        </div>
        <div className="inst-grid rv">
          {instruments.map((it) => (
            <div className={`inst-cell tip${it.hot ? ' hot' : ''}`} data-tip={it.tip} tabIndex={0} key={it.name}>
              <span className="inst-idx">{it.idx}</span>
              <div className="inst-name">{it.name}</div>
              <div className="inst-sub">{it.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
