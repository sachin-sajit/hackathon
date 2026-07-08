import React from 'react'
import { Sliders, Eye } from 'lucide-react'

export default function ProposalsTable({ 
  projects, 
  themeFilter, 
  selectedProjectId, 
  setSelectedProjectId,
  w_d,
  setWD,
  w_i,
  setWI
}) {

  // Filter projects by theme if filter is active
  const filteredProjects = React.useMemo(() => {
    return projects.filter(p => !themeFilter || p.Civic_Theme === themeFilter)
  }, [projects, themeFilter])

  // Format currency in Indian Rupees style (Lakh / Crore or comma separation)
  const formatCost = (value) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value)
  }

  const getThemeTagStyle = (theme) => {
    switch (theme) {
      case 'Road Connectivity':
        return { background: 'rgba(255, 75, 75, 0.1)', color: '#ff4b4b', border: '1px solid rgba(255, 75, 75, 0.2)' }
      case 'Water Supply':
        return { background: 'rgba(0, 210, 196, 0.1)', color: '#00d2c4', border: '1px solid rgba(0, 210, 196, 0.2)' }
      case 'School Upgrades':
        return { background: 'rgba(77, 124, 255, 0.1)', color: '#4d7cff', border: '1px solid rgba(77, 124, 255, 0.2)' }
      case 'Vocational Center':
        return { background: 'rgba(255, 199, 44, 0.1)', color: '#ffc72c', border: '1px solid rgba(255, 199, 44, 0.2)' }
      default:
        return { background: 'rgba(255,255,255,0.05)', color: '#ffffff' }
    }
  }

  return (
    <div className="glass-panel matrix-container" style={{ padding: '1.25rem' }}>
      
      {/* Horizontal Slider Bar */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr', gap: '20px', alignItems: 'center', background: 'rgba(255,255,255,0.02)', padding: '1rem', borderRadius: '8px', border: '1px solid var(--border-color)', marginBottom: '0.5rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 'bold', fontSize: '0.85rem', color: '#fff' }}>
            <Sliders size={16} style={{ color: 'var(--color-teal)' }} />
            Dynamic Rankings Adjuster
          </div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '2px' }}>
            Slide to adjust weighting parameters and re-calculate priority scores in real-time.
          </div>
        </div>

        <div className="slider-group">
          <div className="slider-header" style={{ fontSize: '0.75rem' }}>
            <span>Demand Weight (W<sub>d</sub>)</span>
            <span className="slider-value" style={{ color: 'var(--color-teal)' }}>{w_d.toFixed(1)}</span>
          </div>
          <input 
            type="range" min="0" max="5" step="0.1" value={w_d} 
            className="slider-input" onChange={(e) => setWD(parseFloat(e.target.value))} 
          />
        </div>

        <div className="slider-group">
          <div className="slider-header" style={{ fontSize: '0.75rem' }}>
            <span>Infrastructure Gap Weight (W<sub>i</sub>)</span>
            <span className="slider-value" style={{ color: 'var(--color-blue)' }}>{w_i.toFixed(1)}</span>
          </div>
          <input 
            type="range" min="0" max="5" step="0.1" value={w_i} 
            className="slider-input" onChange={(e) => setWI(parseFloat(e.target.value))} 
          />
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: '#fff', fontSize: '1.1rem' }}>
            Ranked Public Development Proposals Matrix
          </h3>
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '2px' }}>
            Objective algorithmic sorting removing qualitative and administrative bias.
          </p>
        </div>
        {themeFilter && (
          <span className="glass-panel" style={{ padding: '4px 10px', fontSize: '0.75rem', color: 'var(--color-teal)', borderColor: 'var(--color-teal)' }}>
            Filtered: {themeFilter}
          </span>
        )}
      </div>

      {/* Proposals Matrix Table */}
      <div className="table-wrapper">
        <table className="matrix-table">
          <thead>
            <tr>
              <th style={{ width: '60px', textAlign: 'center' }}>Rank</th>
              <th>Village / Block</th>
              <th>Civic Theme</th>
              <th style={{ textAlign: 'right' }}>Demand (D<sub>h</sub>)</th>
              <th style={{ textAlign: 'right' }}>Supply Gap (I<sub>g</sub>)</th>
              <th style={{ textAlign: 'right' }}>Est. Cost (C<sub>p</sub>)</th>
              <th style={{ textAlign: 'right' }}>Disadvantage (P<sub>d</sub>)</th>
              <th style={{ textAlign: 'right', color: 'var(--color-teal)' }}>Priority Score (S<sub>p</sub>)</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {filteredProjects.map((p, index) => {
              const isSelected = selectedProjectId === p.id
              return (
                <tr 
                  key={p.id} 
                  className={isSelected ? 'selected' : ''}
                  onClick={() => setSelectedProjectId(p.id)}
                >
                  <td style={{ textAlign: 'center' }}>
                    <span className={`rank-badge ${index < 3 ? 'rank-badge-top' : 'rank-badge-normal'}`}>
                      {index + 1}
                    </span>
                  </td>
                  <td style={{ fontWeight: '600', color: isSelected ? 'var(--color-teal)' : '#fff' }}>
                    {p.Village}
                  </td>
                  <td>
                    <span 
                      className="theme-tag" 
                      style={getThemeTagStyle(p.Civic_Theme)}
                    >
                      {p.Civic_Theme}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)' }}>{p.D_h}%</td>
                  <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)' }}>{p.I_g}%</td>
                  <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)' }}>{formatCost(p.C_p)}</td>
                  <td style={{ textAlign: 'right', fontFamily: 'var(--font-mono)' }}>{p.P_d.toFixed(1)}x</td>
                  <td style={{ textAlign: 'right', fontWeight: 'bold', fontFamily: 'var(--font-mono)', color: 'var(--color-teal)' }}>
                    {p.Priority_Score}
                  </td>
                  <td style={{ textAlign: 'center', width: '40px' }}>
                    <Eye size={14} style={{ color: isSelected ? 'var(--color-teal)' : 'var(--text-muted)' }} />
                  </td>
                </tr>
              )
            })}
            {filteredProjects.length === 0 && (
              <tr>
                <td colSpan="9" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                  No proposals found matching the selected filter.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--text-muted)', borderTop: '1px solid var(--border-color)', paddingTop: '10px' }}>
        <span>* Metric scores represent normalized calculations.</span>
        <span>Showing {filteredProjects.length} of {projects.length} proposals</span>
      </div>

    </div>
  )
}
