import { useState } from 'react'
import { C } from '../data/content'

export function Label({ children, color }) {
  return (
    <div style={{ display:'flex', alignItems:'center', gap:7, fontFamily:"'Archivo Black',sans-serif", fontSize:'.58rem', letterSpacing:'.18em', color:C.t3, textTransform:'uppercase', marginBottom:10 }}>
      <span style={{ width:6, height:6, borderRadius:'50%', background:color, flexShrink:0 }} />
      {children}
    </div>
  )
}

export function Chip({ children, color }) {
  const [h, setH] = useState(false)
  return (
    <span
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{ display:'inline-block', background: h ? color+'33' : color+'18', border:`2px solid ${color}99`, color, borderRadius:7, padding:'3px 10px', fontFamily:"'Archivo Black',sans-serif", fontSize:'.62rem', letterSpacing:'.03em', transition:'all .12s', transform: h ? 'scale(1.06)' : 'scale(1)', cursor:'default' }}>
      {children}
    </span>
  )
}

export function TabBtn({ label, active, color, dark, onClick }) {
  const [p, setP] = useState(false)
  return (
    <button
      onClick={onClick}
      onMouseDown={() => setP(true)}
      onMouseUp={() => setP(false)}
      onMouseLeave={() => setP(false)}
      style={{ background: active ? color+'33' : 'transparent', border:`2.5px solid ${active ? color : C.border}`, borderRadius:9, padding:'6px 15px', fontFamily:"'Archivo Black',sans-serif", fontSize:'.72rem', cursor:'pointer', color: active ? dark : C.t3, boxShadow: p ? `1px 1px 0 ${C.shadow}` : active ? `3px 3px 0 ${color}55` : 'none', transform: p ? 'translate(2px,2px)' : 'none', transition:'all .1s', whiteSpace:'nowrap' }}>
      {label}
    </button>
  )
}

export function Card({ children, accent, style = {} }) {
  const [h, setH] = useState(false)
  return (
    <div
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{ border:`2.5px solid ${h ? accent+'99' : C.border}`, borderRadius:20, background:C.surface, padding:'20px', height:'100%', boxShadow: h ? `4px 4px 0 ${accent}44` : `4px 4px 0 ${C.shadow}`, transition:'border-color .2s, box-shadow .2s, transform .2s', transform: h ? 'translate(-2px,-2px)' : 'none', ...style }}>
      {children}
    </div>
  )
}
