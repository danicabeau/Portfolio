import { useState } from 'react'
import { C, PROJECTS } from '../data/content'
import { Card, Label, Chip, TabBtn } from './ui'

export default function ProjectCard() {
  const [active, setActive] = useState(0)
  const p = PROJECTS[active]

  return (
    <Card accent={C.blue} style={{ padding:'22px 24px', display:'flex', flexDirection:'column', gap:14 }}>
      <Label color={C.blue}>Featured Project</Label>

      <h2 style={{ fontFamily:"'Archivo Black',sans-serif", fontSize:'1.9rem', color:C.t1, letterSpacing:'-0.01em' }}>
        PROJECT
      </h2>

      {/* tab switcher */}
      <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>
        {PROJECTS.map((proj, i) => (
          <TabBtn
            key={proj.id}
            label={proj.title}
            active={active === i}
            color={proj.color}
            dark={proj.dark}
            onClick={() => setActive(i)}
          />
        ))}
      </div>

      {/* project details */}
      <div style={{ flex:1, background:C.surf2, border:`2px solid ${p.color}44`, borderRadius:14, padding:'16px 18px', display:'flex', flexDirection:'column', gap:12, transition:'border-color .2s' }}>
        <p style={{ fontSize:'.88rem', lineHeight:1.8, color:C.t2 }}>{p.desc}</p>

        <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
          {p.tags.map(t => <Chip key={t} color={p.color}>{t}</Chip>)}
        </div>

        <div style={{ marginTop:'auto', display:'flex', gap:14 }}>
          {p.repo && (
            <a href={p.repo} target="_blank" rel="noreferrer"
              style={{ fontFamily:"'Share Tech Mono',monospace", fontSize:'.68rem', color:C.t3, textDecoration:'none', transition:'color .15s' }}
              onMouseEnter={e => e.target.style.color = p.color}
              onMouseLeave={e => e.target.style.color = C.t3}>
              🐙 View on GitHub →
            </a>
          )}
          {p.demo && (
            <a href={p.demo} target="_blank" rel="noreferrer"
              style={{ fontFamily:"'Share Tech Mono',monospace", fontSize:'.68rem', color:C.t3, textDecoration:'none', transition:'color .15s' }}
              onMouseEnter={e => e.target.style.color = p.color}
              onMouseLeave={e => e.target.style.color = C.t3}>
              🚀 Live Demo →
            </a>
          )}
        </div>
      </div>
    </Card>
  )
}
