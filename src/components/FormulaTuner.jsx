import React from 'react'
import { Info } from 'lucide-react'

export default function FormulaTuner({ w_d, setWD, w_i, setWI, miniMode = false }) {
  
  if (miniMode) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <div className="slider-group">
          <div className="slider-header" style={{ fontSize: '0.75rem' }}>
            <span>Demand Weight (W<sub>d</sub>)</span>
            <span className="slider-value" style={{ color: 'var(--color-teal)' }}>{w_d.toFixed(1)}</span>
          </div>
          <input 
            type="range" 
            min="0" 
            max="5" 
            step="0.1" 
            value={w_d} 
            className="slider-input" 
            onChange={(e) => setWD(parseFloat(e.target.value))} 
          />
        </div>

        <div className="slider-group">
          <div className="slider-header" style={{ fontSize: '0.75rem' }}>
            <span>Infra Gap Weight (W<sub>i</sub>)</span>
            <span className="slider-value" style={{ color: 'var(--color-blue)' }}>{w_i.toFixed(1)}</span>
          </div>
          <input 
            type="range" 
            min="0" 
            max="5" 
            step="0.1" 
            value={w_i} 
            className="slider-input" 
            onChange={(e) => setWI(parseFloat(e.target.value))} 
          />
        </div>
      </div>
    )
  }

  return (
    <div className="glass-panel tuner-container">
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>
        <Sliders size={18} style={{ color: 'var(--color-teal)' }} />
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem', color: '#fff' }}>Priority Formula Tuner</h3>
      </div>
      
      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
        Adjust formula weights to tune model coefficients. This re-prioritizes the district development projects on the fly.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', margin: '8px 0' }}>
        <div className="slider-group">
          <div className="slider-header">
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              Demand Hotspot (W<sub>d</sub>)
              <span title="Controls emphasis on quantity of individual citizen requests" style={{ cursor: 'help', color: 'var(--text-muted)', fontSize: '0.7rem' }}><Info size={12} /></span>
            </span>
            <span className="slider-value" style={{ color: 'var(--color-teal)' }}>{w_d.toFixed(1)}</span>
          </div>
          <input 
            type="range" 
            min="0" 
            max="5" 
            step="0.1" 
            value={w_d} 
            className="slider-input" 
            onChange={(e) => setWD(parseFloat(e.target.value))} 
          />
        </div>

        <div className="slider-group">
          <div className="slider-header">
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              Supply Gap (W<sub>i</sub>)
              <span title="Controls emphasis on existing infrastructure shortages (PGI index)" style={{ cursor: 'help', color: 'var(--text-muted)', fontSize: '0.7rem' }}><Info size={12} /></span>
            </span>
            <span className="slider-value" style={{ color: 'var(--color-blue)' }}>{w_i.toFixed(1)}</span>
          </div>
          <input 
            type="range" 
            min="0" 
            max="5" 
            step="0.1" 
            value={w_i} 
            className="slider-input" 
            onChange={(e) => setWI(parseFloat(e.target.value))} 
          />
        </div>
      </div>

      <div style={{ background: 'rgba(0,0,0,0.2)', padding: '10px', borderRadius: '6px', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
        <div style={{ fontWeight: 'bold', color: 'var(--text-main)', marginBottom: '4px' }}>Formula Legend:</div>
        <strong>D<sub>h</sub></strong>: Demand Hotspot | <strong>I<sub>g</sub></strong>: Supply Gap<br/>
        <strong>C<sub>p</sub></strong>: Budget Cost | <strong>P<sub>d</sub></strong>: Disadvantage Multiplier
      </div>
    </div>
  )
}
import { Sliders } from 'lucide-react'
