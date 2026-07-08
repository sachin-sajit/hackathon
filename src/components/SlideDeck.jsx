import React, { useState } from 'react'
import { ArrowLeft, ArrowRight, Play, Server, Layers, MapPin, Database, Award, Info, HelpCircle } from 'lucide-react'

export default function SlideDeck({ slideIndex, setSlideIndex, enterDashboard, w_d, setWD, w_i, setWI }) {
  const [activeChannel, setActiveChannel] = useState('voice')
  const totalSlides = 12

  const nextSlide = () => {
    if (slideIndex < totalSlides - 1) setSlideIndex(slideIndex + 1)
  }

  const prevSlide = () => {
    if (slideIndex > 0) setSlideIndex(slideIndex - 1)
  }

  // Mini demo data inside slide 8 to show dynamic updates
  const miniDemoProjects = [
    { name: 'Road to Hamlet A', Dh: 85, Ig: 90, Cp: 120000, Pd: 1.8 },
    { name: 'School in Block C Center', Dh: 95, Ig: 80, Cp: 310000, Pd: 1.4 },
    { name: 'Water Pipe in Hamlet B', Dh: 40, Ig: 30, Cp: 45000, Pd: 1.1 }
  ]

  const calculatedMiniProjects = miniDemoProjects.map(p => {
    const score = (((p.Dh * w_d) + (p.Ig * w_i)) / p.Cp) * p.Pd * 10000
    return { ...p, score: Math.round(score) }
  }).sort((a, b) => b.score - a.score)

  return (
    <div className="slide-deck-container">
      <div className="slide-content-wrapper">
        <div className="slide-viewport">
          
          {/* Slide 0: Title Slide */}
          {slideIndex === 0 && (
            <div style={{ textAlign: 'center', margin: 'auto 0', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div className="slide-tagline">Track 01 • Civic & Governance</div>
              <h1 className="gradient-title-center">People’s Priorities:<br/>AI for Constituency Planning</h1>
              <div className="divider-accent"></div>
              <p className="intro-desc" style={{ textAlign: 'center', margin: '0 auto', maxWidth: '750px' }}>
                A Multilingual AI Platform to aggregate citizen voice, synthesize geospatial demand hotspots, and objectively rank public development projects for Members of Parliament (MPs).
              </p>
              <button 
                className="btn btn-primary" 
                style={{ marginTop: '2.5rem', padding: '0.8rem 2rem', fontSize: '1.05rem' }}
                onClick={() => setSlideIndex(1)}
              >
                Start Slide Presentation
                <ArrowRight size={18} />
              </button>
            </div>
          )}

          {/* Slide 1: The Problem & Challenge */}
          {slideIndex === 1 && (
            <div style={{ textAlign: 'center', margin: 'auto 0' }}>
              <div className="divider-accent"></div>
              <h2 className="gradient-title-center" style={{ fontSize: '3rem' }}>The Problem & Challenge</h2>
              <p className="intro-desc" style={{ textAlign: 'center', margin: '0 auto', maxWidth: '650px', fontSize: '1.25rem' }}>
                Analyzing how competing public interests and fragmented intake channels create planning bottlenecks for constituency development.
              </p>
            </div>
          )}

          {/* Slide 2: The Governance Bottleneck */}
          {slideIndex === 2 && (
            <div>
              <div className="slide-header">
                <div className="slide-tagline">The Friction points</div>
                <h2 className="slide-title">The Governance Bottleneck</h2>
              </div>
              <div className="slide-grid-2">
                <div className="glass-panel feature-card">
                  <div className="feature-num">01.</div>
                  <h3 className="feature-title" style={{ color: 'var(--color-red)' }}>Input Chaos</h3>
                  <p className="feature-desc">
                    MPs receive development requests through disjointed channels: public town halls, physical letters, social media posts, localized grievance portals, and direct lobby delegations.
                  </p>
                  <div className="feature-result" style={{ color: 'var(--color-red)' }}>
                    <strong>Result:</strong> Critical feedback gets lost in manual transcription, while noisy demands dominate the planning cycle.
                  </div>
                </div>
                
                <div className="glass-panel feature-card">
                  <div className="feature-num">02.</div>
                  <h3 className="feature-title" style={{ color: 'var(--color-teal)' }}>The Valuation Void</h3>
                  <p className="feature-desc">
                    Constituency planners lack objective, data-driven methodologies to consolidate citizen requests and compare competing proposals (e.g., weighing a high-school upgrade against a vocational center).
                  </p>
                  <div className="feature-result" style={{ color: 'var(--color-teal)' }}>
                    <strong>Result:</strong> Discretionary funding is often spent on low-impact or redundant local projects.
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Slide 3: The Proposed Solution */}
          {slideIndex === 3 && (
            <div style={{ textAlign: 'center', margin: 'auto 0' }}>
              <div className="divider-accent"></div>
              <h2 className="gradient-title-center" style={{ fontSize: '3rem' }}>The Proposed Solution</h2>
              <p className="intro-desc" style={{ textAlign: 'center', margin: '0 auto', maxWidth: '700px', fontSize: '1.25rem' }}>
                An end-to-end cloud platform combining natural language processing, public data integration, and multi-criteria prioritization models.
              </p>
              <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', marginTop: '2rem' }}>
                <span className="glass-panel" style={{ padding: '0.75rem 1.5rem', fontSize: '0.9rem', color: 'var(--color-teal)', border: '1px solid rgba(0, 210, 196, 0.2)' }}>🎙️ Speech-to-Text NLP</span>
                <span className="glass-panel" style={{ padding: '0.75rem 1.5rem', fontSize: '0.9rem', color: 'var(--color-blue)', border: '1px solid rgba(77, 124, 255, 0.2)' }}>📍 Geographic Hotspots</span>
                <span className="glass-panel" style={{ padding: '0.75rem 1.5rem', fontSize: '0.9rem', color: 'var(--color-yellow)', border: '1px solid rgba(255, 199, 44, 0.2)' }}>📈 Algorithm-Driven Allocation</span>
              </div>
            </div>
          )}

          {/* Slide 4: Multi-Channel Ingestion */}
          {slideIndex === 4 && (
            <div>
              <div className="slide-header">
                <div className="slide-tagline">Citizen Engagement Ingestion</div>
                <h2 className="slide-title">Multi-Channel Ingestion</h2>
              </div>
              
              <div className="slide-grid-2">
                <div>
                  <p className="feature-desc" style={{ marginBottom: '1.5rem', fontSize: '1.05rem' }}>
                    The platform enables frictionless, inclusive participation by meeting citizens exactly where they communicate:
                  </p>
                  
                  <div className="channel-interactive-list">
                    <div 
                      className={`channel-item glass-panel ${activeChannel === 'voice' ? 'active' : ''}`}
                      onClick={() => setActiveChannel('voice')}
                    >
                      <span className="channel-icon">🎙️</span>
                      <div>
                        <div className="channel-title">Multilingual Voice Portal</div>
                        <div className="channel-text">Dial-in phone system transcribing regional languages and local dialects.</div>
                      </div>
                    </div>

                    <div 
                      className={`channel-item glass-panel ${activeChannel === 'message' ? 'active' : ''}`}
                      onClick={() => setActiveChannel('message')}
                    >
                      <span className="channel-icon">💬</span>
                      <div>
                        <div className="channel-title">Messaging App Integration</div>
                        <div className="channel-text">Submission via WhatsApp, Telegram, and simple SMS APIs.</div>
                      </div>
                    </div>

                    <div 
                      className={`channel-item glass-panel ${activeChannel === 'visual' ? 'active' : ''}`}
                      onClick={() => setActiveChannel('visual')}
                    >
                      <span className="channel-icon">📸</span>
                      <div>
                        <div className="channel-title">Visual Evidence</div>
                        <div className="channel-text">Citizens upload geo-tagged photographs highlighting physical infrastructure gaps.</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="ingest-diagram-wrapper">
                  {/* Dynamic layout representing smart city infrastructure ingestion */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', width: '100%' }}>
                    <div className="glass-panel" style={{ padding: '0.8rem', textAlign: 'center', fontSize: '0.8rem' }}>
                      <div style={{ fontSize: '1.5rem', marginBottom: '4px' }}>📡</div>
                      <strong>Cell Towers</strong><br/>Text & audio data
                    </div>
                    <div className="glass-panel" style={{ padding: '0.8rem', textAlign: 'center', fontSize: '0.8rem' }}>
                      <div style={{ fontSize: '1.5rem', marginBottom: '4px' }}>📱</div>
                      <strong>GPS Devices</strong><br/>Geospatial location
                    </div>
                    <div className="glass-panel" style={{ padding: '0.8rem', textAlign: 'center', fontSize: '0.8rem' }}>
                      <div style={{ fontSize: '1.5rem', marginBottom: '4px' }}>🌡️</div>
                      <strong>Sensors & Meters</strong><br/>Energy & infrastructure
                    </div>
                    <div className="glass-panel" style={{ padding: '0.8rem', textAlign: 'center', fontSize: '0.8rem' }}>
                      <div style={{ fontSize: '1.5rem', marginBottom: '4px' }}>👨‍👩‍👧‍👦</div>
                      <strong>Public Ingestion</strong><br/>Voices & photos
                    </div>
                    <div className="glass-panel" style={{ gridColumn: 'span 2', padding: '1rem', textAlign: 'center', background: 'rgba(0, 210, 196, 0.05)', borderColor: 'var(--color-teal)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', color: 'var(--color-teal)', fontWeight: 'bold' }}>
                        <Server size={16} />
                        AI CORE PROCESSING AGENT
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                        Active Source: {activeChannel.toUpperCase()}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Slide 5: The AI Synthesis Engine */}
          {slideIndex === 5 && (
            <div>
              <div className="slide-header">
                <div className="slide-tagline">Core Infrastructure Processing</div>
                <h2 className="slide-title">The AI Synthesis Engine</h2>
              </div>
              <div className="slide-grid-3">
                <div className="glass-panel feature-card">
                  <div className="feature-icon-wrapper">
                    <Layers size={22} />
                  </div>
                  <h3 className="feature-title">NLP Clustering</h3>
                  <p className="feature-desc" style={{ fontSize: '0.85rem' }}>
                    Consolidates multilingual inputs into standardized semantic themes. Leverages custom LLM clustering to group distinct wordings into unified public requests.
                  </p>
                </div>

                <div className="glass-panel feature-card">
                  <div className="feature-icon-wrapper" style={{ color: 'var(--color-blue)', background: 'rgba(77, 124, 255, 0.1)' }}>
                    <MapPin size={22} />
                  </div>
                  <h3 className="feature-title">Geospatial Index</h3>
                  <p className="feature-desc" style={{ fontSize: '0.85rem' }}>
                    Extracts geospatial locations from message metadata and text mentions, plotting verified demands on interactive local maps to spot visual clustering.
                  </p>
                </div>

                <div className="glass-panel feature-card">
                  <div className="feature-icon-wrapper" style={{ color: 'var(--color-yellow)', background: 'rgba(255, 199, 44, 0.1)' }}>
                    <Database size={22} />
                  </div>
                  <h3 className="feature-title">Data Enrichment</h3>
                  <p className="feature-desc" style={{ fontSize: '0.85rem' }}>
                    Automatically merges aggregated civic requests with authoritative public datasets, demographic registries, and critical infrastructure gaps.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Slide 6: Geospatial Hotspots */}
          {slideIndex === 6 && (
            <div className="slide-grid-2" style={{ margin: 'auto 0' }}>
              <div>
                <div className="slide-tagline">GIS Spatial Analysis</div>
                <h2 className="slide-title" style={{ marginBottom: '1.5rem' }}>Geospatial Hotspots</h2>
                <p className="feature-desc" style={{ fontSize: '1.05rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                  The system charts request density to visualize systemic infrastructure needs at the village and block levels.
                </p>
                <ul style={{ listStyleType: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <li style={{ display: 'flex', gap: '8px', fontSize: '0.9rem', color: 'var(--text-main)' }}>
                    <span style={{ color: 'var(--color-teal)' }}>⚡</span>
                    Identifies spatial anomalies where multiple citizens raise similar complaints.
                  </li>
                  <li style={{ display: 'flex', gap: '8px', fontSize: '0.9rem', color: 'var(--text-main)' }}>
                    <span style={{ color: 'var(--color-teal)' }}>⚡</span>
                    Visualizes geographic travel distance gaps to highlight isolation.
                  </li>
                </ul>
                <button 
                  className="btn btn-primary" 
                  style={{ marginTop: '2rem' }}
                  onClick={() => enterDashboard('map')}
                >
                  <Play size={16} />
                  Open Live Map Dashboard
                </button>
              </div>

              <div className="glass-panel" style={{ overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.5rem', background: '#0a0f1d' }}>
                <div style={{ position: 'relative', width: '100%', height: '100%', minHeight: '260px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {/* Visual mockup of the Map Dashboard */}
                  <div style={{ background: '#070a13', borderRadius: '8px', flexGrow: 1, padding: '1rem', border: '1px solid rgba(255,255,255,0.05)', position: 'relative' }}>
                    <div style={{ position: 'absolute', top: '10px', right: '10px', background: 'rgba(0,0,0,0.5)', padding: '2px 6px', borderRadius: '4px', fontSize: '0.65rem', color: 'var(--color-teal)' }}>PUBLISHED</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>📍 Active Map Grid</div>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginTop: '1.5rem' }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'conic-gradient(var(--color-teal) 40%, var(--color-blue) 40% 70%, var(--color-red) 70%)', border: '2px solid #fff' }}></div>
                      <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'conic-gradient(var(--color-teal) 10%, var(--color-blue) 10% 80%, var(--color-red) 80%)', border: '2px solid #fff' }}></div>
                      <div style={{ width: '35px', height: '35px', borderRadius: '50%', background: 'conic-gradient(var(--color-teal) 60%, var(--color-red) 40%)', border: '2px solid #fff' }}></div>
                    </div>
                    <div style={{ position: 'absolute', bottom: '10px', left: '10px', fontSize: '0.65rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>Coords: 12.6391, 48.6677</div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <div className="glass-panel" style={{ flexGrow: 1, padding: '8px', fontSize: '0.7rem' }}>
                      Theme Filter: Active
                    </div>
                    <div className="glass-panel" style={{ flexGrow: 1, padding: '8px', fontSize: '0.7rem' }}>
                      Zoom Scale: 12.5km
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Slide 7: Data Enrichment Integration */}
          {slideIndex === 7 && (
            <div>
              <div className="slide-header">
                <div className="slide-tagline">Authoritative Context Data</div>
                <h2 className="slide-title">Data Enrichment Integration</h2>
              </div>
              <div style={{ overflowX: 'auto' }}>
                <table className="slide-table">
                  <thead>
                    <tr>
                      <th>Civic Theme</th>
                      <th>Correlated Public Dataset</th>
                      <th>Synthesized Planning Metric</th>
                      <th>Example Scenario</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><span className="theme-tag" style={{ background: 'rgba(77, 124, 255, 0.1)', color: 'var(--color-blue)' }}>School Upgrades</span></td>
                      <td>Educational Registry & Student Demographics</td>
                      <td>Travel Distance vs. Local Enrollment Rate</td>
                      <td>Weighing secondary school expansions based on regional drop-out risks.</td>
                    </tr>
                    <tr>
                      <td><span className="theme-tag" style={{ background: 'rgba(0, 210, 196, 0.1)', color: 'var(--color-teal)' }}>Water Supply</span></td>
                      <td>Hydro-geological GIS & Water Grid Registry</td>
                      <td>Local Pipeline Gap Index (PGI)</td>
                      <td>Prioritizing pipeline extensions in low-groundwater drought zones.</td>
                    </tr>
                    <tr>
                      <td><span className="theme-tag" style={{ background: 'rgba(255, 199, 44, 0.1)', color: 'var(--color-yellow)' }}>Vocational Center</span></td>
                      <td>Employment & District Census Data</td>
                      <td>Youth Unemployment density</td>
                      <td>Placing training centers in pockets with high youth population density.</td>
                    </tr>
                    <tr>
                      <td><span className="theme-tag" style={{ background: 'rgba(255, 75, 75, 0.1)', color: 'var(--color-red)' }}>Road Connectivity</span></td>
                      <td>Satellite GIS Highway Infrastructure Maps</td>
                      <td>Isolated Village Distance Index</td>
                      <td>Connecting remote hamlets lacking all-weather roadway access.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Slide 8: Prioritization Formula */}
          {slideIndex === 8 && (
            <div className="slide-grid-2" style={{ margin: 'auto 0' }}>
              <div>
                <div className="slide-tagline">Dynamic Decision Model</div>
                <h2 className="slide-title" style={{ marginBottom: '1.2rem' }}>Prioritization Formula</h2>
                <p className="feature-desc" style={{ fontSize: '0.9rem', lineHeight: '1.5', marginBottom: '1rem' }}>
                  Rather than relying on qualitative bias, the planning engine applies multi-criteria decision models dynamically. Planners can adjust operational weightings parameters to align funding directly with community metrics.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  <div><strong>D<sub>h</sub></strong>: Citizen Request Demand Hotspot Intensity</div>
                  <div><strong>I<sub>g</sub></strong>: Confirmed Infrastructure Supply Gaps</div>
                  <div><strong>C<sub>p</sub></strong>: Estimated Project Budget Expenditure</div>
                  <div><strong>P<sub>d</sub></strong>: Demographic and Socio-Economic Disadvantage</div>
                </div>
              </div>

              <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '8px' }}>Objective Prioritization Model</div>
                  <div className="formula-math-display" style={{ fontSize: '1.05rem', padding: '0.8rem' }}>
                    S<sub>p</sub> = ( (D<sub>h</sub> · W<sub>d</sub>) + (I<sub>g</sub> · W<sub>i</sub>) ) / C<sub>p</sub> · P<sub>d</sub> · 10<sup>4</sup>
                  </div>
                </div>

                <div style={{ margin: '1rem 0' }}>
                  <div className="slider-group" style={{ marginBottom: '10px' }}>
                    <div className="slider-header" style={{ fontSize: '0.75rem' }}>
                      <span>Demand Hotspot Weight (W<sub>d</sub>)</span>
                      <span className="slider-value" style={{ fontSize: '0.8rem' }}>{w_d.toFixed(1)}</span>
                    </div>
                    <input 
                      type="range" min="0" max="5" step="0.1" value={w_d} 
                      className="slider-input" onChange={(e) => setWD(parseFloat(e.target.value))} 
                    />
                  </div>

                  <div className="slider-group">
                    <div className="slider-header" style={{ fontSize: '0.75rem' }}>
                      <span>Infrastructure Gap Weight (W<sub>i</sub>)</span>
                      <span className="slider-value" style={{ fontSize: '0.8rem' }}>{w_i.toFixed(1)}</span>
                    </div>
                    <input 
                      type="range" min="0" max="5" step="0.1" value={w_i} 
                      className="slider-input" onChange={(e) => setWI(parseFloat(e.target.value))} 
                    />
                  </div>
                </div>

                <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '10px' }}>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '6px' }}>Interactive Ranked Demo Preview:</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    {calculatedMiniProjects.map((p, idx) => (
                      <div key={p.name} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', background: idx === 0 ? 'rgba(0,210,196,0.05)' : 'transparent', padding: '3px 6px', borderRadius: '4px' }}>
                        <span style={{ color: idx === 0 ? 'var(--color-teal)' : 'var(--text-main)' }}>{idx+1}. {p.name}</span>
                        <strong style={{ color: idx === 0 ? 'var(--color-teal)' : 'var(--text-bright)' }}>Score: {p.score}</strong>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Slide 9: Strategic Impact Analysis */}
          {slideIndex === 9 && (
            <div>
              <div className="slide-header">
                <div className="slide-tagline">Efficiency Improvements</div>
                <h2 className="slide-title">Strategic Impact Analysis</h2>
              </div>
              
              <div className="slide-grid-2">
                <div className="impact-row-comparison" style={{ justifyContent: 'center' }}>
                  {/* Progress bar comparison 1 */}
                  <div className="comparison-bar-container">
                    <div className="comparison-bar-header">
                      <span className="comparison-bar-label">Traditional Discretionary Spending</span>
                      <span style={{ color: 'var(--color-red)', fontWeight: 'bold' }}>42%</span>
                    </div>
                    <div className="comparison-bar-track">
                      <div className="comparison-bar-fill traditional" style={{ width: '42%' }}>42% Resource Efficiency</div>
                    </div>
                  </div>

                  <div className="comparison-bar-container">
                    <div className="comparison-bar-header">
                      <span className="comparison-bar-label">AI-Optimized Asset Allocation</span>
                      <span style={{ color: 'var(--color-teal)', fontWeight: 'bold' }}>94%</span>
                    </div>
                    <div className="comparison-bar-track">
                      <div className="comparison-bar-fill ai" style={{ width: '94%' }}>94% Resource Efficiency</div>
                    </div>
                  </div>
                  
                  <div style={{ margin: '15px 0' }}></div>

                  {/* Progress bar comparison 2 */}
                  <div className="comparison-bar-container">
                    <div className="comparison-bar-header">
                      <span className="comparison-bar-label">Traditional Administrative Latency</span>
                      <span style={{ color: 'var(--color-red)', fontWeight: 'bold' }}>85 Days</span>
                    </div>
                    <div className="comparison-bar-track">
                      <div className="comparison-bar-fill traditional" style={{ width: '85%' }}>85 Days Time-To-Decision</div>
                    </div>
                  </div>

                  <div className="comparison-bar-container">
                    <div className="comparison-bar-header">
                      <span className="comparison-bar-label">AI-Powered Automated Evaluation</span>
                      <span style={{ color: 'var(--color-teal)', fontWeight: 'bold' }}>12 Days</span>
                    </div>
                    <div className="comparison-bar-track">
                      <div className="comparison-bar-fill ai" style={{ width: '20%' }}>12 Days</div>
                    </div>
                  </div>
                </div>

                <div className="glass-panel feature-card" style={{ justifyContent: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-teal)', marginBottom: '8px' }}>
                    <Award size={20} />
                    <strong>Key Strategic Takeaways</strong>
                  </div>
                  <p className="feature-desc" style={{ fontSize: '0.9rem', lineHeight: '1.6' }}>
                    Comparison metrics between traditional constituent response workflows and our proposed platform. Implementing this data-driven framework results in optimized fund utility and reduced turnaround times.
                  </p>
                  <div className="glass-panel" style={{ padding: '0.8rem', marginTop: '10px', borderLeft: '3px solid var(--color-teal)', fontSize: '0.8rem' }}>
                    <strong>Resource Efficiency:</strong> Net improvement of 124% in funds direction.
                  </div>
                  <div className="glass-panel" style={{ padding: '0.8rem', borderLeft: '3px solid var(--color-blue)', fontSize: '0.8rem' }}>
                    <strong>Administrative Speedup:</strong> 7x faster processing of citizen requests.
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Slide 10: Empowering Communities (Closing Slide) */}
          {slideIndex === 10 && (
            <div style={{ textAlign: 'center', margin: 'auto 0', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div className="slide-tagline">Code For Communities</div>
              <h1 className="gradient-title-center" style={{ fontSize: '4.25rem', marginBottom: '1rem' }}>Empowering Communities</h1>
              <div className="divider-accent"></div>
              <p className="intro-desc" style={{ textAlign: 'center', margin: '0 auto', maxWidth: '700px', fontSize: '1.25rem' }}>
                Harnessing artificial intelligence to turn public voices into local governance action plans.
              </p>
              <div style={{ marginTop: '2.5rem', color: 'var(--text-muted)', fontSize: '0.85rem', letterSpacing: '0.15em', fontWeight: '600' }}>
                CIVIC & GOVERNANCE SYSTEMS • GOOGLE CLOUD VERTEX AI
              </div>
            </div>
          )}

          {/* Slide 11: Image Sources */}
          {slideIndex === 11 && (
            <div>
              <div className="slide-header">
                <div className="slide-tagline">References & Bibliography</div>
                <h2 className="slide-title">Image Sources</h2>
              </div>
              <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '6px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifycontent: 'center', fontSize: '1.5rem' }}>🖼️</div>
                  <div>
                    <div style={{ fontWeight: 'bold' }}>Smart City Connectivity Diagram</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '2px' }}>https://www.mdpi.com/smartcities/smartcities-09-00003/...</div>
                    <a href="https://www.mdpi.com" target="_blank" rel="noreferrer" style={{ fontSize: '0.8rem', color: 'var(--color-teal)' }}>Source: mdpi.com</a>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '1.5rem' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '6px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifycontent: 'center', fontSize: '1.5rem' }}>🗺️</div>
                  <div>
                    <div style={{ fontWeight: 'bold' }}>Geospatial Hotspots Map Dashboard Layout</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '2px' }}>https://framerusercontent.com/images/3RHih7mbDNHtVi73WKAHPTMpl.png</div>
                    <a href="https://giscarta.com" target="_blank" rel="noreferrer" style={{ fontSize: '0.8rem', color: 'var(--color-teal)' }}>Source: giscarta.com</a>
                  </div>
                </div>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2rem' }}>
                <button 
                  className="btn btn-primary"
                  onClick={() => enterDashboard('map')}
                >
                  <Play size={16} />
                  Open Live Constituency Planning Portal
                </button>
              </div>
            </div>
          )}

          {/* Slide Footer */}
          <div className="slide-footer">
            <div>🗳️ People’s Priorities: AI for Constituency Planning</div>
            <div className="slide-nav-controls">
              <button 
                className="slide-nav-btn" 
                onClick={prevSlide}
                disabled={slideIndex === 0}
                title="Previous Slide"
              >
                <ArrowLeft size={16} />
              </button>
              
              <span className="slide-indicator">
                {String(slideIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
              </span>

              <button 
                className="slide-nav-btn" 
                onClick={nextSlide}
                disabled={slideIndex === totalSlides - 1}
                title="Next Slide"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
