import React from 'react'
import MapComponent from './MapComponent'
import FormulaTuner from './FormulaTuner'
import ProposalsTable from './ProposalsTable'
import IngestionSimulator from './IngestionSimulator'
import ImpactAnalysis from './ImpactAnalysis'
import { Map, ListOrdered, FileSpreadsheet, Activity, Sliders, Database, Thermometer } from 'lucide-react'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts'

export default function Dashboard({ 
  projects, 
  selectedProject, 
  setSelectedProjectId, 
  w_d, 
  setWD, 
  w_i, 
  setWI, 
  dashboardTab, 
  setDashboardTab, 
  themeFilter, 
  setThemeFilter,
  addProject 
}) {

  // Calculate statistics for the right panel charts
  const statsByTheme = React.useMemo(() => {
    const counts = {}
    // Ensure base themes exist even if count is 0
    const baseThemes = ['Road Connectivity', 'Water Supply', 'School Upgrades', 'Vocational Center']
    baseThemes.forEach(t => { counts[t] = 0 })

    projects.forEach(p => {
      counts[p.Civic_Theme] = (counts[p.Civic_Theme] || 0) + 1
    })
    return Object.keys(counts).map(theme => ({
      name: theme.split(' ')[0], // short name
      count: counts[theme],
      fullTheme: theme
    }))
  }, [projects])

  const statsByVillage = React.useMemo(() => {
    return projects.slice(0, 5).map(p => ({
      name: p.Village.split(' ')[0],
      score: p.Priority_Score
    }))
  }, [projects])

  // Chart data for daily trend (simulated request volume over the past 5 weeks)
  const historicalTrendData = [
    { week: 'Wk 1', count: 12 },
    { week: 'Wk 2', count: 18 },
    { week: 'Wk 3', count: 15 },
    { week: 'Wk 4', count: 24 },
    { week: 'Wk 5', count: projects.length } // link to actual size
  ]

  const totalBudgetCost = React.useMemo(() => {
    return projects.reduce((sum, p) => sum + p.C_p, 0)
  }, [projects])

  const avgPriorityScore = React.useMemo(() => {
    if (!projects.length) return 0
    const sum = projects.reduce((s, p) => s + p.Priority_Score, 0)
    return Math.round(sum / projects.length)
  }, [projects])

  const themeColors = React.useMemo(() => {
    const colors = {
      'Road Connectivity': '#ff4b4b', // Red
      'Water Supply': '#00d2c4', // Teal
      'School Upgrades': '#4d7cff', // Blue
      'Vocational Center': '#ffc72c', // Yellow
      'Building Infrastructure': '#d383fc', // Purple
      'General Infrastructure': '#10b981' // Green
    }
    projects.forEach(p => {
      if (!colors[p.Civic_Theme]) {
        colors[p.Civic_Theme] = '#10b981' // Default fallback color
      }
    })
    return colors
  }, [projects])

  return (
    <div className="dashboard-grid">
      {/* LEFT NAVIGATION SIDEBAR */}
      <aside className="dashboard-sidebar">
        <div className="sidebar-menu">
          <div className="sidebar-menu-title">Main Portal</div>
          
          <div 
            className={`sidebar-link ${dashboardTab === 'map' ? 'active' : ''}`}
            onClick={() => setDashboardTab('map')}
          >
            <Map size={16} />
            Constituency Map
          </div>

          <div 
            className={`sidebar-link ${dashboardTab === 'matrix' ? 'active' : ''}`}
            onClick={() => setDashboardTab('matrix')}
          >
            <ListOrdered size={16} />
            Ranked Proposals
          </div>

          <div 
            className={`sidebar-link ${dashboardTab === 'simulator' ? 'active' : ''}`}
            onClick={() => setDashboardTab('simulator')}
          >
            <Activity size={16} />
            Ingestion Sandbox
          </div>

          <div 
            className={`sidebar-link ${dashboardTab === 'impact' ? 'active' : ''}`}
            onClick={() => setDashboardTab('impact')}
          >
            <FileSpreadsheet size={16} />
            Strategic Impact
          </div>
          
          <div className="sidebar-menu-title" style={{ marginTop: '20px' }}>Parameters</div>
          <div className="glass-panel" style={{ padding: '8px', pointerEvents: 'none' }}>
            <FormulaTuner w_d={w_d} setWD={setWD} w_i={w_i} setWI={setWI} miniMode={true} />
          </div>
        </div>

        {/* System Health / API Connections info card */}
        <div className="glass-panel" style={{ padding: '0.8rem', fontSize: '0.75rem' }}>
          <div style={{ fontWeight: 'bold', color: 'var(--text-bright)', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
            <Database size={12} />
            INGESTION GATEWAY
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2px' }}>
            <span>WhatsApp API:</span>
            <span style={{ color: 'var(--color-green)' }}>ONLINE</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2px' }}>
            <span>Voice Portal:</span>
            <span style={{ color: 'var(--color-green)' }}>ONLINE</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span>Public DB:</span>
            <span style={{ color: 'var(--color-green)' }}>SYNCD</span>
          </div>
        </div>
      </aside>

      {/* CORE WORKSPACE PANEL AND RIGHT ANALYTICS SIDEBAR */}
      <div className="dashboard-main-content" style={{ gridTemplateColumns: (dashboardTab === 'map' || dashboardTab === 'matrix') ? '1fr 340px' : '1fr' }}>
        
        {/* CENTER VIEWPORT AREA */}
        <main className="dashboard-viewport">
          
          {/* Dashboard Summary Statistics Cards */}
          <div className="stats-row">
            <div className="glass-panel stat-card">
              <div className="stat-card-icon" style={{ background: 'rgba(0, 210, 196, 0.1)', color: 'var(--color-teal)' }}>🗳️</div>
              <div className="stat-card-content">
                <span className="stat-card-label">Active Requests</span>
                <span className="stat-card-value">{projects.length} Proposals</span>
              </div>
            </div>

            <div className="glass-panel stat-card">
              <div className="stat-card-icon" style={{ background: 'rgba(77, 124, 255, 0.1)', color: 'var(--color-blue)' }}>📋</div>
              <div className="stat-card-content">
                <span className="stat-card-label">Avg Priority Score</span>
                <span className="stat-card-value">{avgPriorityScore} Pts</span>
              </div>
            </div>

            <div className="glass-panel stat-card">
              <div className="stat-card-icon" style={{ background: 'rgba(255, 199, 44, 0.1)', color: 'var(--color-yellow)' }}>💰</div>
              <div className="stat-card-content">
                <span className="stat-card-label">Total Est. Cost</span>
                <span className="stat-card-value">₹{(totalBudgetCost / 100000).toFixed(1)} Lakh</span>
              </div>
            </div>

            <div className="glass-panel stat-card">
              <div className="stat-card-icon" style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--color-green)' }}>🚀</div>
              <div className="stat-card-content">
                <span className="stat-card-label">Model Status</span>
                <span className="stat-card-value">Vertex AI Active</span>
              </div>
            </div>
          </div>

          {/* ACTIVE CONTENT VIEW */}
          {dashboardTab === 'map' && (
            <MapComponent 
              projects={projects} 
              themeFilter={themeFilter}
              selectedProject={selectedProject}
              setSelectedProjectId={setSelectedProjectId}
              w_d={w_d}
              w_i={w_i}
              themeColors={themeColors}
            />
          )}

          {dashboardTab === 'matrix' && (
            <ProposalsTable 
              projects={projects} 
              themeFilter={themeFilter}
              selectedProjectId={selectedProject ? selectedProject.id : null}
              setSelectedProjectId={setSelectedProjectId}
              w_d={w_d}
              w_i={w_i}
              setWD={setWD}
              setWI={setWI}
            />
          )}

          {dashboardTab === 'simulator' && (
            <IngestionSimulator 
              addProject={addProject} 
              themeColors={themeColors}
              w_d={w_d}
              w_i={w_i}
            />
          )}

          {dashboardTab === 'impact' && (
            <ImpactAnalysis 
              totalProjects={projects.length}
              totalCost={totalBudgetCost}
            />
          )}

        </main>

        {/* RIGHT ANALYTICS SIDEBAR (Only visible in Map/Matrix views, mirroring PDF Page 7) */}
        {(dashboardTab === 'map' || dashboardTab === 'matrix') && (
          <aside className="dashboard-right-panel">
            <div className="right-panel-header">
              <h3 className="right-panel-title">Geospatial Analytics</h3>
              <p className="right-panel-subtitle">Regional demographic & request charts</p>
            </div>

            {/* Ingestion Theme Filters */}
            <div className="glass-panel panel-card">
              <div className="panel-card-title">
                <span>Filter Civic Theme</span>
                {themeFilter && (
                  <span 
                    style={{ fontSize: '0.7rem', color: 'var(--color-red)', cursor: 'pointer' }}
                    onClick={() => setThemeFilter(null)}
                  >
                    Clear Filter
                  </span>
                )}
              </div>
              <div className="theme-filter-grid">
                {Object.keys(themeColors).map((theme) => {
                  const isActive = themeFilter === theme
                  const countObj = statsByTheme.find(t => t.fullTheme === theme)
                  const count = countObj ? countObj.count : 0
                  
                  return (
                    <div 
                      key={theme}
                      className={`theme-filter-pill ${isActive ? 'active' : ''}`}
                      style={{ color: themeColors[theme] }}
                      onClick={() => setThemeFilter(isActive ? null : theme)}
                    >
                      <span style={{ fontSize: '0.65rem', background: themeColors[theme], width: '8px', height: '8px', borderRadius: '50%', display: 'inline-block' }}></span>
                      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{theme.split(' ')[0]} ({count})</span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Regional Requests distribution bar chart (Ditto layout item 'Countries') */}
            <div className="glass-panel panel-card">
              <div className="panel-card-title">
                <span>Top Request Priorities</span>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Locations</span>
              </div>
              <div style={{ height: '140px', width: '100%', fontSize: '0.75rem' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={statsByVillage} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                    <XAxis dataKey="name" stroke="var(--text-muted)" fontSize={9} tickLine={false} />
                    <YAxis stroke="var(--text-muted)" fontSize={9} tickLine={false} />
                    <Tooltip 
                      contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '6px' }}
                      labelStyle={{ color: 'var(--text-bright)', fontWeight: 'bold' }}
                    />
                    <Bar dataKey="score" fill="var(--color-teal)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Ingestion rate line chart over time (Ditto layout item 'Students') */}
            <div className="glass-panel panel-card">
              <div className="panel-card-title">
                <span>Ingestion Frequency</span>
                <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Trend Line</span>
              </div>
              <div style={{ height: '120px', width: '100%', fontSize: '0.75rem' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={historicalTrendData} margin={{ top: 5, right: 10, left: -25, bottom: 5 }}>
                    <XAxis dataKey="week" stroke="var(--text-muted)" fontSize={9} tickLine={false} />
                    <YAxis stroke="var(--text-muted)" fontSize={9} tickLine={false} />
                    <Tooltip 
                      contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '6px' }}
                    />
                    <Line type="monotone" dataKey="count" stroke="var(--color-blue)" strokeWidth={2} dot={{ fill: 'var(--color-blue)' }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Coordinate readout */}
            <div className="glass-panel" style={{ padding: '0.8rem', fontSize: '0.75rem', fontFamily: 'var(--font-mono)' }}>
              <div style={{ color: 'var(--text-muted)', marginBottom: '4px' }}>FOCUS COORDINATES</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-bright)' }}>
                <span>LAT: {selectedProject ? selectedProject.Lat.toFixed(4) : '10.8200'}</span>
                <span>LON: {selectedProject ? selectedProject.Lon.toFixed(4) : '76.6100'}</span>
              </div>
              {selectedProject && (
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', marginTop: '8px', paddingTop: '6px', color: 'var(--color-teal)' }}>
                  Focused: {selectedProject.Village} ({selectedProject.Civic_Theme})
                </div>
              )}
            </div>
          </aside>
        )}

      </div>
    </div>
  )
}
