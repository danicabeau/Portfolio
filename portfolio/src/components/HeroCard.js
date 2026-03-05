import { C, INFO } from '../data/content'
import { Card, Label } from './ui'

export default function HeroCard() {
  return (
    <Card accent={C.yellow} style={{ padding:'28px 32px', display:'flex', flexDirection:'column', gap:14 }}>
      <Label color={C.yellow}>About</Label>

      <h1 style={{ fontFamily:"'Archivo Black',sans-serif", fontSize:'clamp(1.8rem,2.8vw,3rem)', lineHeight:1.0, color:C.t1, letterSpacing:'-0.02em' }}>
        HI! I'M{' '}
        <span style={{ color:C.yDark, borderBottom:`3px solid ${C.yellow}` }}>{INFO.name}</span>
        {' '}✦
      </h1>

      <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
        {INFO.role.split(' & ').map(r => (
          <span key={r} style={{ background:C.yellow+'22', border:`2px solid ${C.yellow}88`, color:C.yDark, borderRadius:8, padding:'4px 12px', fontFamily:"'Archivo Black',sans-serif", fontSize:'.63rem', letterSpacing:'.05em' }}>
            {r}
          </span>
        ))}
      </div>

      <p
        style={{ fontSize:'.9rem', lineHeight:1.8, color:C.t2, borderLeft:`3px solid ${C.yellow}66`, paddingLeft:14 }}dangerouslySetInnerHTML={{ __html: INFO.tagline }}
      />

      <p style={{ fontFamily:"'Share Tech Mono',monospace", fontSize:'.78rem', color:C.t3, fontStyle:'italic', marginTop:'auto' }}>
        {INFO.quote}
      </p>
    </Card>
  )
}
