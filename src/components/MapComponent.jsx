import React, { useEffect, useRef } from 'react'
import L from 'leaflet'

export default function MapComponent({ 
  projects, 
  themeFilter, 
  selectedProject, 
  setSelectedProjectId,
  w_d,
  w_i
}) {
  const mapRef = useRef(null)
  const mapInstance = useRef(null)
  const markersGroupRef = useRef(null)

  // Initialize leaflet map
  useEffect(() => {
    if (!mapInstance.current && mapRef.current) {
      // Initialize map, centering near Palakkad block district coordinate center
      mapInstance.current = L.map(mapRef.current, {
        center: [10.815, 76.635],
        zoom: 12,
        zoomControl: true,
        attributionControl: false // clean layout
      })

      // Add CartoDB Dark Matter tile layer
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        maxZoom: 18,
        minZoom: 10
      }).addTo(mapInstance.current)

      // Create a layer group to hold pins dynamically
      markersGroupRef.current = L.layerGroup().addTo(mapInstance.current)
    }

    // Cleanup map on unmount
    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove()
        mapInstance.current = null
      }
    }
  }, [])

  // Sync markers when projects, filter, or weights change
  useEffect(() => {
    if (!mapInstance.current || !markersGroupRef.current) return

    // Clear old markers
    markersGroupRef.current.clearLayers()

    // Match colors to themes
    const themeColors = {
      'Road Connectivity': '#ff4b4b', // Red
      'Water Supply': '#00d2c4', // Teal
      'School Upgrades': '#4d7cff', // Blue
      'Vocational Center': '#ffc72c' // Yellow
    }

    // Filter projects based on sidebar selection
    const filtered = projects.filter(p => !themeFilter || p.Civic_Theme === themeFilter)

    // Get min and max scores to scale areas dynamically
    const scores = filtered.map(p => p.Priority_Score)
    const minScore = scores.length > 0 ? Math.min(...scores) : 0
    const maxScore = scores.length > 0 ? Math.max(...scores) : 100
    const scoreRange = maxScore - minScore

    filtered.forEach(p => {
      // Calculate dynamic radius (which is the width/height diameter in pixels).
      // Min size 16px (area = 256), max size 38px (area = 1444).
      // To make the visual circle area scale linearly with the score, we scale the square of the diameter:
      const score = p.Priority_Score
      const minArea = 256
      const maxArea = 1444
      const targetArea = scoreRange > 0
        ? minArea + ((score - minScore) / scoreRange) * (maxArea - minArea)
        : (minArea + maxArea) / 2
      const radius = Math.max(16, Math.min(38, Math.round(Math.sqrt(targetArea))))
      const themeColor = themeColors[p.Civic_Theme] || '#ffffff'

      // Calculate the exact ratio of citizen request Demand vs Supply Gap dynamically
      const totalMetric = p.D_h + p.I_g
      const demandRatio = totalMetric > 0 ? (p.D_h / totalMetric) * 100 : 50
      const demandPercent = Math.round(demandRatio)

      // We render a neat glowing pie chart representing the request ratio
      // E.g. we use CSS conic-gradient to create a partial pie slice or simply a solid glowing circle
      const customIcon = L.divIcon({
        className: 'custom-map-marker',
        html: `
          <div class="marker-glyph" style="
            width: ${radius}px; 
            height: ${radius}px; 
            background: conic-gradient(${themeColor} 0% ${demandPercent}%, rgba(10,15,30,0.8) ${demandPercent}% 100%);
            border: 2px solid ${themeColor};
            box-shadow: 0 0 10px ${themeColor}aa;
            color: ${themeColor};
          "></div>
        `,
        iconSize: [radius, radius],
        iconAnchor: [radius / 2, radius / 2]
      })

      const marker = L.marker([p.Lat, p.Lon], { icon: customIcon })

      // Create high-fidelity popup layout matching the themes
      const costLakh = (p.C_p / 100000).toFixed(1)
      const isSelected = selectedProject && selectedProject.id === p.id
      
      const popupHTML = `
        <div style="min-width: 170px;">
          <div class="map-popup-title" style="border-bottom: 1px solid ${themeColor}55">
            <span>📍 ${p.Village}</span>
          </div>
          <div class="map-popup-detail">
            <strong>Civic Theme:</strong> <span style="color: ${themeColor}">${p.Civic_Theme}</span><br/>
            <strong>Demand (Dh):</strong> ${p.D_h}%<br/>
            <strong>Supply Gap (Ig):</strong> ${p.I_g}%<br/>
            <strong>Est. Cost (Cp):</strong> ₹${costLakh} Lakh<br/>
            <strong>Disadvantage Index (Pd):</strong> ${p.P_d.toFixed(1)}x
          </div>
          <div class="map-popup-score" style="border: 1px solid ${themeColor}aa; color: ${themeColor}; background: ${themeColor}12">
            Priority Score (Sp): ${score}
          </div>
        </div>
      `
      marker.bindPopup(popupHTML)

      // On marker selection, update state
      marker.on('click', () => {
        setSelectedProjectId(p.id)
      })

      marker.addTo(markersGroupRef.current)

      // Open popup automatically if selected in other tabs
      if (isSelected) {
        marker.openPopup()
      }
    })
  }, [projects, themeFilter, selectedProject, setSelectedProjectId, w_d, w_i])

  // Center on focused project when it changes
  useEffect(() => {
    if (selectedProject && mapInstance.current) {
      mapInstance.current.setView([selectedProject.Lat, selectedProject.Lon], 13, {
        animate: true,
        duration: 0.75
      })
    }
  }, [selectedProject])

  return (
    <div className="map-view-container">
      <div className="map-wrapper" ref={mapRef}></div>
      
      {/* Map Legend Overlay */}
      <div className="glass-panel" style={{
        position: 'absolute',
        bottom: '16px',
        left: '16px',
        padding: '0.8rem 1.2rem',
        zIndex: 500,
        pointerEvents: 'none',
        display: 'flex',
        flexDirection: 'column',
        gap: '6px',
        fontSize: '0.75rem',
        background: 'rgba(7, 10, 19, 0.85)'
      }}>
        <div style={{ fontWeight: 'bold', color: '#fff', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '4px', marginBottom: '4px' }}>
          Civic Theme Legend
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ff4b4b' }}></span>
          <span>Road Connectivity</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#00d2c4' }}></span>
          <span>Water Supply</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#4d7cff' }}></span>
          <span>School Upgrades</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ffc72c' }}></span>
          <span>Vocational Center</span>
        </div>
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', marginTop: '4px', paddingTop: '4px', color: 'var(--text-muted)', fontSize: '0.65rem' }}>
          * Circle area scales with Priority Score
        </div>
      </div>
    </div>
  )
}
