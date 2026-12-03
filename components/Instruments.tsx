import { instruments } from '@/lib/content';

export default function Instruments({
  heading = 'One player, twenty voices',
  intro = 'It began with drums at three. A decade on, Shaan moves between the kit, the keys, six strings and the studio with the same fluency — writing and performing every part of his records himself.',
}: {
  heading?: string;
  intro?: string;
}) {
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
            <h2 className="h2 display">{heading}</h2>
            <p>{intro}</p>
          </div>
        </div>
        <div className="inst-bento rv">
          {instruments.map((it) => (
            <div className="inst-cell" tabIndex={0} key={it.name}>
              <span className="inst-idx">{it.idx}</span>
              <div className="inst-name">{it.name}</div>
              <div className="inst-sub">{it.sub}</div>
              <p className="inst-tip">{it.tip}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
