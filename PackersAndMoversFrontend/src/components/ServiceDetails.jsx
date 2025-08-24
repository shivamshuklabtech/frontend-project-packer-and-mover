import React from 'react'
import { useParams, Link } from 'react-router-dom'

const services = {
  intercity: { title: 'Intercity Service', details: 'Our intercity service includes full packing, secure loading, GPS-enabled trucks, optional transit insurance, and scheduled delivery windows. We partner with regional transport hubs to ensure timely delivery. Ideal for moves across cities and states.' },
  intracity: { title: 'Intracity Service', details: 'Intracity service is optimized for quick moves, loading/unloading within the same city, and last-mile handling. We provide same-day or next-day slots depending on availability. Perfect for apartment or local house moves.' },
  household: { title: 'Household Shifting', details: 'Includes careful disassembly of furniture, padded wrapping of fragile items, and reassembly at destination. Optional full-pack service available.' },
  office: { title: 'Office Relocation', details: 'We coordinate floor plans, IT equipment handling, and phased moves to reduce downtime. Secure asset tagging and inventory support included.' }
}

export default function ServiceDetails(){
  const { id } = useParams()
  const s = services[id] || { title: 'Not found', details: 'Service not found.' }
  return (
    <div className="container">
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <h2>{s.title}</h2>
        <Link to="/services"><button style={{padding:'8px 12px', borderRadius:10, border:'none', background:'#eee'}}>Back</button></Link>
      </div>
      <div className="service-card" style={{marginTop:10}}>
        <p style={{color:'#333'}}>{s.details}</p>
        <div style={{marginTop:12}}>
          <strong>Included:</strong>
          <ul>
            <li>Packing with high-quality materials</li>
            <li>Loading and transportation</li>
            <li>Transit tracking</li>
            <li>Unpacking and light reassembly</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
