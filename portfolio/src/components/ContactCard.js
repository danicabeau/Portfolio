import { C,  CONTACT } from '../data/content'
import { Card, Label } from './ui'

export default function ContactCard() {
  return (
    <Card accent={C.mint} style={{ padding:'18px 16px', display:'flex', flexDirection:'column', gap:9 }}>
      <Label color={C.mint}>Contact Me</Label>

      {CONTACT.map(c => (
        <a key={c.label} href={c.href} target="_blank" rel="noreferrer"
          style={{ display:'flex', alignItems:'center', gap:10, padding:'9px 12px', background:C.surf2, border:`2px solid ${C.border}`, borderRadius:10, fontSize:'.74rem', color:C.t2, textDecoration:'none', cursor:'pointer', fontFamily:"'Share Tech Mono',monospace", transition:'all .15s' }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = c.color+'99'; e.currentTarget.style.color = c.color; e.currentTarget.style.background = c.color+'15' }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.color = C.t2; e.currentTarget.style.background = C.surf2 }}>
          <span style={{ fontSize:'1rem', flexShrink:0 }}>{c.icon}</span>
          <span style={{ overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{c.label}</span>
        </a>
      ))}
    </Card>
  )
}
