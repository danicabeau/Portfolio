import { useState } from 'react'
import { C, INFO } from '../data/content'

export default function PhotoCard() {
  const [h, setH] = useState(false)
  return (
    <a
      href="https://drive.google.com/file/d/13WyqsRIK59qH4vGOTX0UiMCTbue1gqvm/view?usp=sharing"
      target="_blank"
      rel="noopener noreferrer"
      style={{ display:'block', height:'100%', textDecoration:'none' }}
    >
      <div
        onMouseEnter={() => setH(true)}
        onMouseLeave={() => setH(false)}
        style={{ border:`2.5px solid ${h ? C.yellow+'99' : C.border}`, borderRadius:20, overflow:'hidden', position:'relative', height:'100%', minHeight:230, background:C.surface, boxShadow: h ? `4px 4px 0 ${C.yellow}44` : `4px 4px 0 ${C.shadow}`, transition:'all .2s', transform: h ? 'translate(-2px,-2px)' : 'none', cursor:'pointer' }}>
        {INFO.photo ? (
          <img src={INFO.photo} alt="profile" style={{ width:'100%', height:'100%', objectFit:'cover', objectPosition:'top center' }} />
        ) : (
          <div style={{ width:'100%', height:'100%', background:`linear-gradient(160deg, #ece6d4, #e4ddc8, #ddd5c0)`, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:8 }}>
            <div style={{ fontSize:'4.5rem', animation:'bobble 3s ease-in-out infinite' }}>👾</div>
            <span style={{ fontFamily:"'Share Tech Mono',monospace", fontSize:'.6rem', color:C.t3, letterSpacing:'.12em' }}>TRANSCRIPT HERE</span>
          </div>
        )}
        <div style={{ position:'absolute', top:10, left:10, background:C.yellow, border:`2.5px solid ${C.yDark}`, borderRadius:8, padding:'3px 10px', fontFamily:"'Archivo Black',sans-serif", fontSize:'.58rem', color:C.t1, boxShadow:`2px 2px 0 ${C.yDark}`, letterSpacing:'.06em' }}>
          📜 TRANSCRIPT
        </div>
      </div>
    </a>
  )
}