import React from 'react'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <div className="container">
      <div className="header-hero">
        <div className="brand">PM</div>
        <div className="hero-text">
          <h1>Packing & Moving you with care</h1>
          <p>We provide professional packing and moving services — intercity, intracity, household shifting, office relocation and more.</p>
          <div style={{marginTop:12}}>
            <Link to="/services" style={{textDecoration:'none'}}><button style={{padding:'8px 14px', borderRadius:10, background:'linear-gradient(90deg,#6C5CE7,#00B894)', color:'#fff', border:'none', fontWeight:700}}>Explore Services</button></Link>
          </div>
        </div>
      </div>

      <section style={{marginTop:20}}>
        <h2 style={{margin:0}}>What we offer</h2>
        <p style={{color:'#555'}}>Quality packing, secure transport and careful delivery. Below are some of our core services.</p>

        <div className="services-grid">
          <div className="service-card">
            <div className="service-title">Intercity Service</div>
            <div className="service-desc">Long-distance relocation across cities. We provide full packing, transit insurance options and scheduled deliveries.</div>
          </div>
          <div className="service-card">
            <div className="service-title">Intracity Service</div>
            <div className="service-desc">Local moves within the same city with quick turnaround, flexible time slots and last-mile support.</div>
          </div>
          <div className="service-card">
            <div className="service-title">Household Shifting</div>
            <div className="service-desc">Careful disassembly, padded packing, and reassembly at the new home. Value-added fragile-item handling.</div>
          </div>
          <div className="service-card">
            <div className="service-title">Office Relocation</div>
            <div className="service-desc">Minimal downtime moves with labeled crates, IT equipment handling and floor-to-floor coordination.</div>
          </div>
        </div>
      </section>

      <div className="footer">
        <p>Reliable movers with coverage across major routes. Get a free estimate from our queries page.</p>
      </div>
    </div>
  )
}
