import React, { useState, useMemo } from 'react'
import Dashboard from './components/Dashboard'

// Initial representative constituency mock database (with coordinates in Palakkad region)
const INITIAL_PROJECTS = [
  {
    id: 'proj_1',
    Village: 'Hamlet A',
    Lat: 10.82,
    Lon: 76.61,
    Civic_Theme: 'Road Connectivity',
    D_h: 85, // Demand Hotspot Intensity (0-100)
    I_g: 90, // Confirmed Infrastructure Supply Gap (0-100)
    C_p: 120000, // Budget cost in INR
    P_d: 1.8 // Demographic Disadvantage Index (1.0 - 2.0)
  },
  {
    id: 'proj_2',
    Village: 'Hamlet B',
    Lat: 10.79,
    Lon: 76.65,
    Civic_Theme: 'Water Supply',
    D_h: 40,
    I_g: 30,
    C_p: 45000,
    P_d: 1.1
  },
  {
    id: 'proj_3',
    Village: 'Block C Center',
    Lat: 10.85,
    Lon: 76.59,
    Civic_Theme: 'School Upgrades',
    D_h: 95,
    I_g: 80,
    C_p: 310000,
    P_d: 1.4
  },
  {
    id: 'proj_4',
    Village: 'Village D',
    Lat: 10.80,
    Lon: 76.68,
    Civic_Theme: 'Vocational Center',
    D_h: 60,
    I_g: 45,
    C_p: 180000,
    P_d: 1.2
  },
  {
    id: 'proj_5',
    Village: 'Village E',
    Lat: 10.83,
    Lon: 76.63,
    Civic_Theme: 'Water Supply',
    D_h: 70,
    I_g: 75,
    C_p: 95000,
    P_d: 1.6
  },
  {
    id: 'proj_6',
    Village: 'Hamlet F (Valley Path)',
    Lat: 10.84,
    Lon: 76.66,
    Civic_Theme: 'Road Connectivity',
    D_h: 75,
    I_g: 85,
    C_p: 145000,
    P_d: 1.5
  },
  {
    id: 'proj_7',
    Village: 'Village G (Hill Sector)',
    Lat: 10.78,
    Lon: 76.60,
    Civic_Theme: 'School Upgrades',
    D_h: 55,
    I_g: 65,
    C_p: 220000,
    P_d: 1.3
  },
  {
    id: 'proj_8',
    Village: 'Block H Junction',
    Lat: 10.81,
    Lon: 76.64,
    Civic_Theme: 'Vocational Center',
    D_h: 80,
    I_g: 70,
    C_p: 260000,
    P_d: 1.7
  }
]

export default function App() {
  // Scoring parameters (formula weights)
  const [w_d, setWD] = useState(1.5) // Demand weight
  const [w_i, setWI] = useState(2.0) // Gap weight

  // Platform database state (enables simulator to add entries)
  const [projects, setProjects] = useState(INITIAL_PROJECTS)
  const [selectedProjectId, setSelectedProjectId] = useState(null)
  
  // Dashboard internal states
  const [dashboardTab, setDashboardTab] = useState('map') // 'map', 'matrix', 'simulator', 'impact'
  const [themeFilter, setThemeFilter] = useState(null) // filter by Civic_Theme

  // Re-calculate rankings when weights or projects list changes
  const calculatedProjects = useMemo(() => {
    return projects.map((p) => {
      // Prioritization Math: Sp = ((Dh * Wd) + (Ig * Wi)) / Cp * Pd * 10000
      const numerator = (p.D_h * w_d) + (p.I_g * w_i)
      const baseScore = numerator / p.C_p
      const finalScore = baseScore * p.P_d * 10000
      return {
        ...p,
        Priority_Score: Math.round(finalScore)
      }
    }).sort((a, b) => b.Priority_Score - a.Priority_Score)
  }, [projects, w_d, w_i])

  const selectedProject = useMemo(() => {
    return calculatedProjects.find((p) => p.id === selectedProjectId) || null
  }, [calculatedProjects, selectedProjectId])

  const addSimulatedProject = (newProj) => {
    const newId = `proj_${Date.now()}`
    setProjects((prev) => [
      ...prev,
      {
        ...newProj,
        id: newId
      }
    ])
    // Auto-focus on the newly added proposal
    setSelectedProjectId(newId)
  }

  return (
    <div className="app-container">
      {/* Platform Navigation Bar */}
      <nav className="navbar">
        <div className="logo-section">
          <div className="logo-icon">🗳️</div>
          <div className="logo-text" style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '1.15rem', fontWeight: 800, color: '#fff' }}>People's Priorities</span>
            <span style={{ fontSize: '0.7rem', color: 'var(--color-teal)', fontWeight: 600, letterSpacing: '0.05em' }}>AI CONSTITUENCY PLANNING PLATFORM</span>
          </div>
        </div>

        <div className="nav-controls">
          {/* Status indicators */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginRight: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--color-green)' }}></span>
              Vertex AI Engine: Active
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--color-teal)' }}></span>
              Region: Block Level Palakkad
            </div>
          </div>
        </div>
      </nav>

      <Dashboard 
        projects={calculatedProjects}
        selectedProject={selectedProject}
        setSelectedProjectId={setSelectedProjectId}
        w_d={w_d}
        setWD={setWD}
        w_i={w_i}
        setWI={setWI}
        dashboardTab={dashboardTab}
        setDashboardTab={setDashboardTab}
        themeFilter={themeFilter}
        setThemeFilter={setThemeFilter}
        addProject={addSimulatedProject}
      />
    </div>
  )
}
