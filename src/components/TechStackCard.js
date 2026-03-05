import { C, SKILLS } from '../data/content'
import { Card, Label, Chip } from './ui'

export default function TechStackCard() {
  return (
    <Card accent={C.yellow} style={{ padding:'18px', display:'flex', flexDirection:'column', gap:14 }}>
      <Label color={C.yellow}>Tech Stack</Label>

      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
        {Object.entries(SKILLS).map(([cat, { items, color }]) => (
          <div key={cat}>
            <div style={{ fontFamily:"'Share Tech Mono',monospace", fontSize:'.58rem', letterSpacing:'.12em', color:color+'99', marginBottom:7, textTransform:'uppercase' }}>
              {cat}
            </div>
            <div style={{ display:'flex', flexWrap:'wrap', gap:5 }}>
              {items.map(it => <Chip key={it} color={color}>{it}</Chip>)}
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
