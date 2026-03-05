import { C, MARQUEE_ITEMS } from '../data/content'

const COLORS = [C.yellow, C.mint, C.blue, C.pink]

export default function Marquee() {
  const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]
  return (
    <div style={{ overflow:'hidden', borderTop:`1.5px solid ${C.border}`, borderBottom:`1.5px solid ${C.border}`, background:C.surf2, padding:'8px 0', whiteSpace:'nowrap', margin:'10px 0' }}>
      <span style={{ display:'inline-block', animation:'marquee 24s linear infinite', fontFamily:"'Share Tech Mono',monospace", fontSize:'.7rem', letterSpacing:'.1em', color:C.t2 }}>
        {doubled.map((t, i) => (
          <span key={i} style={{ marginRight:28 }}>
            <span style={{ color: COLORS[i % 4] }}>◆</span> {t}
          </span>
        ))}
      </span>
    </div>
  )
}
