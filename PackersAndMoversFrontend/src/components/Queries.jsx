import React, { useState, useEffect } from 'react'

export default function Queries(){
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [message, setMessage] = useState('')
  const [saved, setSaved] = useState([])
  const [status, setStatus] = useState('')

  useEffect(()=>{
    const q = JSON.parse(localStorage.getItem('pm_queries') || '[]')
    setSaved(q)
  }, [])

  const submit = (e) => {
    e.preventDefault()
    if(!name || !phone || !message) { setStatus('Please fill all fields'); return }
    const entry = { id: Date.now(), name, phone, message, created: new Date().toISOString() }
    const next = [entry, ...saved]
    localStorage.setItem('pm_queries', JSON.stringify(next))
    setSaved(next)
    setName(''); setPhone(''); setMessage(''); setStatus('Query submitted — we will contact you!')
  }

  const clearAll = () => {
    localStorage.removeItem('pm_queries'); setSaved([]); setStatus('All queries cleared.')
  }

  return (
    <div className="container">
      <h2>Queries & Estimates</h2>
      <p style={{color:'#555'}}>Ask for a free estimate or ask questions. We will respond within 24 hours.</p>

      <div className="queries-form">
        <form onSubmit={submit}>
          <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:10}}>
            <input placeholder="Your name" value={name} onChange={e=>setName(e.target.value)} style={{padding:10, borderRadius:8, border:'1px solid #eee'}} />
            <input placeholder="Phone or email" value={phone} onChange={e=>setPhone(e.target.value)} style={{padding:10, borderRadius:8, border:'1px solid #eee'}} />
          </div>
          <div style={{marginTop:10}}>
            <textarea placeholder="Tell us about your move (size, from-to, dates)" value={message} onChange={e=>setMessage(e.target.value)} style={{width:'100%', minHeight:110, padding:10, borderRadius:8, border:'1px solid #eee'}} />
          </div>
          <div style={{marginTop:10, display:'flex', gap:8}}>
            <button type="submit" style={{padding:'10px 14px', borderRadius:10, border:'none', background:'linear-gradient(90deg,#6C5CE7,#00B894)', color:'#fff'}}>Request Estimate</button>
            <button type="button" onClick={clearAll} style={{padding:'10px 14px', borderRadius:10}}>Clear all</button>
          </div>
          {status && <div style={{marginTop:10, color:'#1b5e20'}}>{status}</div>}
        </form>
      </div>

      <div style={{marginTop:18}}>
        <h3>Saved Queries</h3>
        {saved.length===0 && <p style={{color:'#777'}}>No queries yet.</p>}
        {saved.map(q => (
          <div className="query-item" key={q.id}>
            <div style={{display:'flex', justifyContent:'space-between'}}><strong>{q.name}</strong><span style={{fontSize:12, color:'#666'}}>{new Date(q.created).toLocaleString()}</span></div>
            <div style={{color:'#333', marginTop:6}}>{q.message}</div>
            <div style={{marginTop:6, fontSize:13, color:'#555'}}>Contact: {q.phone}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
