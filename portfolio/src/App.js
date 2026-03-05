import { C, INFO } from './data/content'
import Marquee       from './components/Marquee'
import PhotoCard     from './components/PhotoCard'
import HeroCard      from './components/HeroCard'
import AvatarCard    from './components/AvatarCard'
import ContactCard   from './components/ContactCard'
import ProjectCard   from './components/ProjectCard'
import TechStackCard from './components/TechStackCard'

export default function App() {
  return (
    <div style={{ background:C.bg, minHeight:'100vh', padding:'clamp(10px,1.8vw,20px)', fontFamily:"'DM Sans',sans-serif" }}>

      {/* NAV */}
      <header style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'2px 4px', marginBottom:4 }}>
        <div style={{ display:'flex', alignItems:'center', gap:8 }}>
          <span style={{ background:C.yellow, border:`2.5px solid ${C.yDark}`, borderRadius:8, width:30, height:30, display:'flex', alignItems:'center', justifyContent:'center', fontFamily:"'Archivo Black',sans-serif", fontSize:'.75rem', color:C.t1, boxShadow:`2px 2px 0 ${C.yDark}`, flexShrink:0 }}>
            {INFO.initials}
          </span>
          <span style={{ fontFamily:"'Archivo Black',sans-serif", fontSize:'.95rem', color:C.yDark }}>
            {INFO.siteName}
          </span>
        </div>
        <nav style={{ display:'flex', gap:22 }}>
          {['ABOUT','WORK','CONTACT'].map(l => (
            <button key={l} className="nav-lnk">{l}</button>
          ))}
        </nav>
      </header>

      {/* MARQUEE */}
      <Marquee />

      {/* BENTO GRID */}
      <div className="bento" style={{
        display:'grid', gap:12,
        gridTemplateColumns:'195px 1fr 190px',
        gridTemplateRows:'auto auto',
        gridTemplateAreas:`"photo hero avatar" "contact project techstack"`,
      }}>
        <div style={{ gridArea:'photo' }}>     <PhotoCard />     </div>
        <div style={{ gridArea:'hero' }}>      <HeroCard />      </div>
        <div style={{ gridArea:'avatar' }}>    <AvatarCard />    </div>
        <div style={{ gridArea:'contact' }}>   <ContactCard />   </div>
        <div style={{ gridArea:'project' }}>   <ProjectCard />   </div>
        <div style={{ gridArea:'techstack' }}> <TechStackCard /> </div>
      </div>

      {/* FOOTER */}
      <footer style={{ marginTop:12, padding:'8px 4px', display:'flex', justifyContent:'space-between', alignItems:'center', borderTop:`1px solid ${C.border}` }}>
        <span style={{ fontFamily:"'Share Tech Mono',monospace", fontSize:'.58rem', color:C.t3 }}>© {new Date().getFullYear()} {INFO.name}</span>
        <div style={{ display:'flex', gap:6 }}>
          {[C.yellow,C.mint,C.blue,C.pink].map(c=>(
            <span key={c} style={{ width:6, height:6, borderRadius:'50%', background:c, opacity:.7 }} />
          ))}
        </div>
        <span style={{ fontFamily:"'Share Tech Mono',monospace", fontSize:'.58rem', color:C.t3 }}>NO GAME ◆ NO LIFE</span>
      </footer>
    </div>
  )
}
