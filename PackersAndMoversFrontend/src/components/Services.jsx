import React from 'react'
import { Link } from 'react-router-dom'

const services = [
  { id: 'intercity', title: 'Intercity Service', summary: 'Long-distance moves across cities with transit insurance and tracking.', details: 'Our intercity service includes full packing, secure loading, GPS-enabled trucks, optional transit insurance, and scheduled delivery windows. We partner with regional transport hubs to ensure timely delivery.'},
  { id: 'intracity', title: 'Intracity Service', summary: 'Quick local moves within city limits, flexible scheduling.', details: 'Intracity service is optimized for quick moves, loading/unloading within the same city, and last-mile handling. We provide same-day or next-day slots depending on availability.'},
  { id: 'household', title: 'Household Shifting', summary: 'Home moves with fragile-item care and reassembly.', details: 'Includes careful disassembly of furniture, padded wrapping of fragile items, and reassembly at destination. Optional full-pack service available.'},
  { id: 'office', title: 'Office Relocation', summary: 'Low-downtime office moves with labeled crates and IT support.', details: 'We coordinate floor plans, IT equipment handling, and phased moves to reduce downtime. Secure asset tagging and inventory support included.'}
]

export default function Services(){
  return (
    <div className="container">
      <h2>Our Services</h2>
      <p style={{color:'#555'}}>Click a service to learn more.</p>
      <div className="services-grid">
        {services.map(s => (
          <Link to={'/services/'+s.id} key={s.id} style={{textDecoration:'none'}}>
            <div className="service-card">
              <div className="service-title">{s.title}</div>
              <div className="service-desc">{s.summary}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
