import { C, INFO } from '../data/content'
import { Card } from './ui'

export default function AvatarCard() {
  return (
    <Card accent={C.pink} style={{ padding:'18px 16px', display:'flex', flexDirection:'column', gap:12 }}>
      <div style={{ fontFamily:"'Archivo Black',sans-serif", fontSize:'1.1rem', color:C.t1, letterSpacing:'.02em' }}>
        IT'S ME!
      </div>

      <div style={{ border:`2px solid ${C.border}`, borderRadius:14, overflow:'hidden', aspectRatio:'1/1', background:`linear-gradient(135deg,${C.surf2},${C.surface})`, display:'flex', alignItems:'center', justifyContent:'center' }}>
        {INFO.avatar
          ? <img src={INFO.avatar} alt="avatar" style={{ width:'100%', height:'100%', objectFit:'cover' }} />
          : <div style={{ fontSize:'3.5rem', animation:'wiggle 3s ease-in-out infinite' }}>🐱</div>
        }
      </div>

      <p style={{ fontSize:'.7rem', lineHeight:1.75, color:C.t3, fontFamily:"'Share Tech Mono',monospace" }}>
        {INFO.bio}
      </p>

      <div style={{ marginTop:'auto', display:'flex', flexDirection:'column', gap:5 }}>
        <span style={{ background:C.mint+'18', border:`2px solid ${C.mint}88`, color:C.mint, borderRadius:7, padding:'3px 10px', fontFamily:"'Archivo Black',sans-serif", fontSize:'.6rem' }}>
          📍 {INFO.location}
        </span>
        <span style={{ background:C.yellow+'18', border:`2px solid ${C.yellow}88`, color:C.yDark, borderRadius:7, padding:'3px 10px', fontFamily:"'Archivo Black',sans-serif", fontSize:'.6rem' }}>
          🟢 Open to work
        </span>
      </div>
    </Card>
  )
}
