import React, { useState } from 'react'
import { Award, Zap, Clock, ShieldAlert, BarChart3 } from 'lucide-react'
import { BarChart, Bar, Cell, XAxis, YAxis, ResponsiveContainer, Tooltip, Legend } from 'recharts'

export default function ImpactAnalysis({ totalProjects, totalCost }) {
  const [constituencyBudget, setConstituencyBudget] = useState(10000000) // Default ₹1 Crore (100 Lakhs)

  const formatCostLakh = (val) => {
    return `₹${(val / 100000).toFixed(0)} Lakh`
  }

  // Interactive budget efficiency calculation
  const traditionalEffective = constituencyBudget * 0.42
  const aiEffective = constituencyBudget * 0.94
  const netSavings = aiEffective - traditionalEffective

  const efficiencyData = [
    {
      name: 'Resource Efficiency (%)',
      Traditional: 42,
      AI_Optimized: 94
    }
  ]

  const latencyData = [
    {
      name: 'Decision Latency (Days)',
      Traditional: 85,
      AI_Optimized: 12
    }
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Upper Metrics Grid */}
      <div className="impact-grid">
        {/* Resource Efficiency Card */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-teal)', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
            <Award size={18} />
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: '#fff', fontSize: '0.95rem' }}>Resource Efficiency</h3>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
            Optimizes fund utility by directing capital strictly to verified High-Need and High-Disadvantage sectors rather than subjective lobby allocations.
          </p>

          <div style={{ height: '140px', width: '100%', fontSize: '0.8rem', marginTop: '8px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={efficiencyData} barGap={12} margin={{ top: 5, right: 10, left: -25, bottom: 5 }}>
                <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={10} tickLine={false} />
                <YAxis stroke="var(--text-muted)" fontSize={10} tickLine={false} domain={[0, 100]} />
                <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '6px' }} />
                <Legend iconSize={10} verticalAlign="top" height={36} />
                <Bar dataKey="Traditional" name="Traditional (42%)" fill="var(--color-red)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="AI_Optimized" name="AI Platform (94%)" fill="var(--color-teal)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Time-To-Decision Card */}
        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-blue)', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
            <Clock size={18} />
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: '#fff', fontSize: '0.95rem' }}>Administrative Latency</h3>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
            Automated multi-channel ingestion, translation, clustering, and scoring slashes decision cycles from months to days.
          </p>

          <div style={{ height: '140px', width: '100%', fontSize: '0.8rem', marginTop: '8px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={latencyData} barGap={12} margin={{ top: 5, right: 10, left: -25, bottom: 5 }}>
                <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={10} tickLine={false} />
                <YAxis stroke="var(--text-muted)" fontSize={10} tickLine={false} domain={[0, 100]} />
                <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '6px' }} />
                <Legend iconSize={10} verticalAlign="top" height={36} />
                <Bar dataKey="Traditional" name="Traditional (85 Days)" fill="var(--color-red)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="AI_Optimized" name="AI Platform (12 Days)" fill="var(--color-blue)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Interactive Budget Simulator Panel */}
      <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
          <Zap size={18} style={{ color: 'var(--color-yellow)' }} />
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: '#fff', fontSize: '0.95rem' }}>
            Live Fund Allocation Simulator
          </h3>
        </div>
        
        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>
          Input your constituency's annual discretionary funding budget to calculate the simulated optimization dividend of switching from discretionary subjective spending to AI-guided allocations.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '2rem', alignItems: 'center', marginTop: '0.5rem' }}>
          <div className="slider-group">
            <div className="slider-header">
              <span>Constituency Annual Budget (INR)</span>
              <span className="slider-value" style={{ color: 'var(--color-yellow)' }}>{formatCostLakh(constituencyBudget)}</span>
            </div>
            <input 
              type="range" 
              min="1000000" // 10 Lakhs
              max="50000000" // 5 Crores (500 Lakhs)
              step="500000"
              value={constituencyBudget} 
              className="slider-input" 
              onChange={(e) => setConstituencyBudget(parseInt(e.target.value))} 
              style={{ background: 'var(--bg-tertiary)' }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div className="glass-panel" style={{ padding: '0.6rem 1rem', display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
              <span>Traditional Utility:</span>
              <strong style={{ color: 'var(--color-red)' }}>{formatCostLakh(traditionalEffective)}</strong>
            </div>
            <div className="glass-panel" style={{ padding: '0.6rem 1rem', display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem' }}>
              <span>AI-Optimized Utility:</span>
              <strong style={{ color: 'var(--color-teal)' }}>{formatCostLakh(aiEffective)}</strong>
            </div>
            <div className="glass-panel" style={{ padding: '0.6rem 1rem', display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', background: 'rgba(255, 199, 44, 0.05)', borderColor: 'var(--color-yellow)' }}>
              <span>Redirected to High-Needs:</span>
              <strong style={{ color: 'var(--color-yellow)' }}>{formatCostLakh(netSavings)}</strong>
            </div>
          </div>
        </div>
      </div>

    </div>
  )
}
