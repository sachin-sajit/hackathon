import React, { useState, useEffect, useRef } from 'react'
import { Send, Volume2, Image, MessageSquare, ShieldAlert, Cpu, CheckCircle } from 'lucide-react'

const TEMPLATE_COMPLAINTS = [
  {
    label: 'Road Connectivity (Tamil)',
    text: 'ஹாம்லெட் A-வில் உள்ள சாலை மிகவும் மோசமாக உள்ளது, மழையினால் பெரிய பள்ளங்கள் ஏற்பட்டு பள்ளி வாகனങ്ങൾ செல்ல முடியவில்லை.',
    lang: 'Tamil',
    theme: 'Road Connectivity',
    village: 'Hamlet A',
    lat: 10.821,
    lon: 76.612,
    dh: 90,
    ig: 85,
    cp: 135000,
    pd: 1.8
  },
  {
    label: 'Water Pipeline (Hindi)',
    text: 'हमारे गांव ब्लॉक C सेंटर के पास मुख्य पानी की पाइपलाइन फट गई है, पिछले 4 दिनों से घरों में पानी नहीं आ रहा है।',
    lang: 'Hindi',
    theme: 'Water Supply',
    village: 'Block C Center',
    lat: 10.852,
    lon: 76.591,
    dh: 80,
    ig: 75,
    cp: 60000,
    pd: 1.4
  },
  {
    label: 'School Upgrades (Malayalam)',
    text: 'വില്ലേജ് E-ലെ ഗവൺമെന്റ് സ്കൂളിൽ കുട്ടികൾക്ക് ഇരിക്കാൻ ബെഞ്ചുകളോ ശരിയായ മേൽക്കൂരയോ ഇല്ല, അറ്റകുറ്റപ്പണികൾ വേണം.',
    lang: 'Malayalam',
    theme: 'School Upgrades',
    village: 'Village E',
    lat: 10.831,
    lon: 76.634,
    dh: 95,
    ig: 90,
    cp: 240000,
    pd: 1.6
  },
  {
    label: 'Vocational Training (English)',
    text: 'Need a skills training center near Block H junction. Many young graduates here are looking for jobs but lack vocational skills.',
    lang: 'English',
    theme: 'Vocational Center',
    village: 'Block H Junction',
    lat: 10.812,
    lon: 76.643,
    dh: 70,
    ig: 65,
    cp: 180000,
    pd: 1.7
  },
  {
    label: 'Custom Grievance (Write Freely)',
    text: '',
    lang: 'English',
    theme: 'General Infrastructure',
    village: 'Zone Alpha',
    lat: 10.815,
    lon: 76.635,
    dh: 50,
    ig: 50,
    cp: 100000,
    pd: 1.2
  }
]

export default function IngestionSimulator({ addProject, themeColors, w_d, w_i }) {
  const [channel, setChannel] = useState('message') // 'message', 'voice', 'visual'
  const [inputText, setInputText] = useState(TEMPLATE_COMPLAINTS[0].text)
  const [selectedTemplateIdx, setSelectedTemplateIdx] = useState(0)
  const [extractedProject, setExtractedProject] = useState(null)
  
  // Pipeline simulation stages: idle -> nlp -> geo -> enrich -> formula -> finished
  const [stage, setStage] = useState('idle')
  const [consoleLogs, setConsoleLogs] = useState([])
  const consoleEndRef = useRef(null)

  // Sync templates selection with inputs
  const handleTemplateChange = (e) => {
    const idx = parseInt(e.target.value)
    setSelectedTemplateIdx(idx)
    setInputText(TEMPLATE_COMPLAINTS[idx].text)
  }

  // Scroll terminal logs to bottom automatically
  useEffect(() => {
    if (consoleEndRef.current) {
      consoleEndRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }, [consoleLogs])

  const runSimulation = () => {
    if (!inputText.trim()) return

    setStage('nlp')
    setConsoleLogs([])

    // Log printer helper
    const log = (msg, type = 'normal') => {
      setConsoleLogs(prev => [...prev, { text: msg, type, timestamp: new Date().toLocaleTimeString() }])
    }

    // --- Dynamic AI Extraction Engine ---
    const text = inputText.toLowerCase();

    // 1. Language Detection
    let detectedLang = 'English';
    if (/[\u0b80-\u0bff]/.test(inputText)) {
      detectedLang = 'Tamil';
    } else if (/[\u0900-\u097f]/.test(inputText)) {
      detectedLang = 'Hindi';
    } else if (/[\u0d00-\u0d7f]/.test(inputText)) {
      detectedLang = 'Malayalam';
    }

    // 2. Keyword Classification for Civic Themes
    let extractedTheme = 'General Infrastructure';
    if (/road|highway|pothole|street|bridge|path|சாலை|வழி|தெരു|பாதை|سड़क|मार्ग|पुल|रोड|റോഡ്|വഴി|പാലം/i.test(text)) {
      extractedTheme = 'Road Connectivity';
    } else if (/water|pipeline|well|drought|drinking|tap|pipe|குдиநீர்|தண்ணீர்|கிணறு|குழாய்|पानी|जल|नल|कुआं|വെള്ളം|കുടിവെള്ളം|കിണർ/i.test(text)) {
      extractedTheme = 'Water Supply';
    } else if (/school|bench|teacher|education|student|class|classroom|பள்ளி|மாணவர்|ஆசிரியர்|கல்வி|स्कूल|शिक्षा|छात्र|पाठशाला|സ്കൂൾ|പഠനം|കുട്ടികൾ/i.test(text)) {
      extractedTheme = 'School Upgrades';
    } else if (/vocational|skills|job|training|employment|career|வேலை|தொழில்|பയிற்சி|काम|नौकरी|रोजगार|कौशल|തൊഴിൽ|പരിശീലനം|ജോലി/i.test(text)) {
      extractedTheme = 'Vocational Center';
    } else if (/building|damage|roof|wall|collapse|structure|roofing|கட்டிடம்|சேதம்|சுவர்|கூரை|भवन|इमारत|दीवार|छत|നശിച്ച|കെട്ടിടം|മേൽക്കൂര/i.test(text)) {
      extractedTheme = 'Building Infrastructure';
    }

    // 3. Extract Village Name
    let extractedVillage = '';
    const villageMatches = [
      'Hamlet A', 'Hamlet B', 'Block C Center', 'Village D', 'Village E',
      'Hamlet F (Valley Path)', 'Village G (Hill Sector)', 'Block H Junction'
    ];
    for (const v of villageMatches) {
      if (text.includes(v.toLowerCase()) || text.includes(v.split(' ')[0].toLowerCase())) {
        extractedVillage = v;
        break;
      }
    }

    if (!extractedVillage) {
      const randomChar = String.fromCharCode(65 + Math.floor(Math.random() * 26));
      if (detectedLang === 'Tamil') {
        extractedVillage = `வட்டம் ${randomChar} (Dynamic)`;
      } else if (detectedLang === 'Hindi') {
        extractedVillage = `क्षेत्र ${randomChar} (Dynamic)`;
      } else if (detectedLang === 'Malayalam') {
        extractedVillage = `മേഖല ${randomChar} (Dynamic)`;
      } else {
        extractedVillage = `Zone ${randomChar} (Dynamic)`;
      }
    }

    // 4. Resolve Coordinates
    let lat = 10.815;
    let lon = 76.635;
    const knownCoords = {
      'Hamlet A': { lat: 10.82, lon: 76.61 },
      'Hamlet B': { lat: 10.79, lon: 76.65 },
      'Block C Center': { lat: 10.85, lon: 76.59 },
      'Village D': { lat: 10.80, lon: 76.68 },
      'Village E': { lat: 10.83, lon: 76.63 },
      'Hamlet F (Valley Path)': { lat: 10.84, lon: 76.66 },
      'Village G (Hill Sector)': { lat: 10.78, lon: 76.60 },
      'Block H Junction': { lat: 10.81, lon: 76.64 }
    };
    if (knownCoords[extractedVillage]) {
      lat = knownCoords[extractedVillage].lat;
      lon = knownCoords[extractedVillage].lon;
    } else {
      lat = parseFloat((10.815 + (Math.random() - 0.5) * 0.08).toFixed(4));
      lon = parseFloat((76.635 + (Math.random() - 0.5) * 0.08).toFixed(4));
    }

    // 5. Parameter Generation (urgency, severity, costs)
    const isUrgent = /urgent|emergency|critical|immediate|plight|worst|badly|சேதம்|பாதிப்பு|ஆபத்து|खतरा|तुरंत|അടിയന്തിരം|ദുരിതം/i.test(text);
    const dh = isUrgent ? Math.floor(Math.random() * 16) + 80 : Math.floor(Math.random() * 31) + 50; // 80-95 for urgent, 50-80 otherwise
    const ig = Math.floor(Math.random() * 31) + 60; // 60-90
    const cp = Math.floor(Math.random() * 51) * 5000 + 50000; // ₹50,000 to ₹300,000
    const pd = parseFloat((Math.random() * 0.8 + 1.1).toFixed(1)); // 1.1 - 1.9

    // Set extracted project state for ingestion
    const targetProject = {
      village: extractedVillage,
      lat,
      lon,
      theme: extractedTheme,
      dh,
      ig,
      cp,
      pd
    };
    setExtractedProject(targetProject);

    // Step 1: NLP Clustering
    setTimeout(() => {
      log(`[AI-NLP Gateway] Received payload from client ${channel.toUpperCase()}`, 'info')
      log(`[AI-NLP Gateway] Detecting input language dialect...`)
      setTimeout(() => {
        log(`[AI-NLP Gateway] Language classified: ${detectedLang}`, 'info')
        log(`[AI-NLP Gateway] Running translation, syntax normalizer & entity extraction...`)
        setTimeout(() => {
          log(`[AI-NLP Gateway] Consolidated text theme mapping: "${extractedTheme}"`, 'success')
          
          // Step 2: Geospatial Index
          setStage('geo')
          setTimeout(() => {
            log(`[AI-Geo Indexer] Parsing geolocation metadata and spatial text references...`)
            log(`[AI-Geo Indexer] Matching entity: "${extractedVillage}"`)
            setTimeout(() => {
              log(`[AI-Geo Indexer] Successfully indexed coordinates: Lat ${lat}, Lon ${lon}`, 'success')
              
              // Step 3: Data Enrichment
              setStage('enrich')
              setTimeout(() => {
                log(`[AI-Enrichment] Fetching authoritative GIS datasets for: ${extractedTheme}...`)
                log(`[AI-Enrichment] Pulling demographic index & census records...`)
                setTimeout(() => {
                  log(`[AI-Enrichment] Correlated public datasets loaded: P<sub>d</sub> Disadvantage index = ${pd}x`, 'info')
                  log(`[AI-Enrichment] Assessed supply gaps index: I<sub>g</sub> = ${ig}%`, 'info')
                  
                  // Step 4: Priority calculations
                  setStage('formula')
                  setTimeout(() => {
                    const finalScore = (((dh * w_d) + (ig * w_i)) / cp) * pd * 10000
                    const scoreRounded = Math.round(finalScore)
                    
                    log(`[Decision Engine] Initializing optimization formula metrics:`)
                    log(`[Decision Engine] Score variables applied: Dh=${dh}, Ig=${ig}, Cp=₹${cp.toLocaleString()}, Pd=${pd}`)
                    log(`[Decision Engine] Calculated Priority Rank Score: Sp = ${scoreRounded}`, 'success')
                    log(`[Decision Engine] Queue insertion status: READY TO COMPILE.`, 'info')
                    
                    setStage('finished')
                  }, 8000 * 0.15)
                }, 8000 * 0.15)
              }, 8000 * 0.15)
            }, 8000 * 0.15)
          }, 8000 * 0.15)
        }, 8000 * 0.15)
      }, 8000 * 0.15)
    }, 100)
  }

  const handleAddProject = () => {
    if (!extractedProject) return
    const calculatedProject = {
      Village: extractedProject.village,
      Lat: extractedProject.lat,
      Lon: extractedProject.lon,
      Civic_Theme: extractedProject.theme,
      D_h: extractedProject.dh,
      I_g: extractedProject.ig,
      C_p: extractedProject.cp,
      P_d: extractedProject.pd
    }

    addProject(calculatedProject)
    setStage('idle')
    setConsoleLogs([])
    alert(`Successfully registered new proposal in ${extractedProject.village} to live platform database. Check Ranked Proposals or Map!`)
    setExtractedProject(null)
  }

  return (
    <div className="simulator-container">
      
      {/* SIMULATOR SETUP PANEL */}
      <div className="simulator-controls">
        <div className="glass-panel simulator-form">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
            <Cpu size={16} style={{ color: 'var(--color-teal)' }} />
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: '#fff', fontSize: '0.9rem' }}>Ingestion Config</h3>
          </div>

          {/* Ingestion Channels Selectors */}
          <div className="simulator-field">
            <span className="simulator-label">Ingestion Channel</span>
            <div className="channel-radio-group">
              <div 
                className={`channel-radio-card ${channel === 'message' ? 'active' : ''}`}
                onClick={() => setChannel('message')}
              >
                <MessageSquare size={16} />
                <span style={{ fontSize: '0.7rem' }}>WhatsApp</span>
              </div>
              <div 
                className={`channel-radio-card ${channel === 'voice' ? 'active' : ''}`}
                onClick={() => setChannel('voice')}
              >
                <Volume2 size={16} />
                <span style={{ fontSize: '0.7rem' }}>Voice Portal</span>
              </div>
              <div 
                className={`channel-radio-card ${channel === 'visual' ? 'active' : ''}`}
                onClick={() => setChannel('visual')}
              >
                <Image size={16} />
                <span style={{ fontSize: '0.7rem' }}>Visual</span>
              </div>
            </div>
          </div>

          {/* Preset Templates Selector */}
          <div className="simulator-field">
            <span className="simulator-label">Select Template Input</span>
            <select 
              className="simulator-select" 
              value={selectedTemplateIdx} 
              onChange={handleTemplateChange}
              disabled={stage !== 'idle' && stage !== 'finished'}
            >
              {TEMPLATE_COMPLAINTS.map((t, idx) => (
                <option key={t.label} value={idx}>{t.label}</option>
              ))}
            </select>
          </div>

          {/* Text/Voice complaint preview box */}
          <div className="simulator-field">
            <span className="simulator-label">Raw Request Payload</span>
            <textarea 
              className="simulator-textarea" 
              rows="4" 
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              disabled={stage !== 'idle' && stage !== 'finished'}
            />
          </div>

          <div style={{ display: 'flex', gap: '10px', marginTop: '5px' }}>
            <button 
              className="btn btn-primary" 
              style={{ flexGrow: 1, padding: '10px' }}
              onClick={runSimulation}
              disabled={stage !== 'idle'}
            >
              <Send size={14} />
              Process Ingestion
            </button>
            {(stage !== 'idle') && (
              <button 
                className="btn btn-secondary" 
                onClick={() => { setStage('idle'); setConsoleLogs([]) }}
                style={{ padding: '10px' }}
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Dynamic State panel during processing */}
        {stage !== 'idle' && (
          <div className="glass-panel" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#fff', textTransform: 'uppercase' }}>Ingestion Steps</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.75rem' }}>
              <div style={{ color: (stage === 'nlp' || stage === 'geo' || stage === 'enrich' || stage === 'formula' || stage === 'finished') ? 'var(--color-teal)' : 'var(--text-muted)' }}>
                {stage === 'finished' ? '✅' : (stage === 'nlp' ? '⚙️' : '•')} 1. NLP Theme Parsing
              </div>
              <div style={{ color: (stage === 'geo' || stage === 'enrich' || stage === 'formula' || stage === 'finished') ? 'var(--color-teal)' : 'var(--text-muted)' }}>
                {stage === 'finished' ? '✅' : (stage === 'geo' ? '⚙️' : '•')} 2. Geospatial Tagging
              </div>
              <div style={{ color: (stage === 'enrich' || stage === 'formula' || stage === 'finished') ? 'var(--color-teal)' : 'var(--text-muted)' }}>
                {stage === 'finished' ? '✅' : (stage === 'enrich' ? '⚙️' : '•')} 3. Context Data Enrichment
              </div>
              <div style={{ color: (stage === 'formula' || stage === 'finished') ? 'var(--color-teal)' : 'var(--text-muted)' }}>
                {stage === 'finished' ? '✅' : (stage === 'formula' ? '⚙️' : '•')} 4. Prioritization Scoring
              </div>
            </div>
          </div>
        )}
      </div>

      {/* TERMINAL / LOG CONSOLE */}
      <div className="simulator-console">
        <div className="console-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: stage === 'idle' ? 'var(--text-muted)' : (stage === 'finished' ? 'var(--color-green)' : 'var(--color-yellow)'), display: 'inline-block' }}></span>
            <span>AI Aggregation Ingestion Log</span>
          </div>
          <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>Vertex AI SDK v4.12</span>
        </div>

        <div style={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: '6px', overflowY: 'auto' }}>
          {consoleLogs.map((logItem, index) => (
            <div key={index} className="console-line">
              <span className="console-prompt">&gt;</span>
              <span 
                style={{ 
                  color: logItem.type === 'info' ? 'var(--color-blue)' : 
                         (logItem.type === 'success' ? '#10b981' : 
                          (logItem.type === 'warning' ? 'var(--color-yellow)' : '#d1d5db'))
                }}
                dangerouslySetInnerHTML={{ __html: logItem.text }}
              />
            </div>
          ))}
          
          {stage === 'finished' && (
            <div style={{ marginTop: '1.5rem', padding: '1rem', border: '1px solid var(--color-green)', background: 'rgba(16, 185, 129, 0.05)', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#10b981', fontWeight: 'bold', fontSize: '0.9rem' }}>
                <CheckCircle size={16} />
                Ingestion Completed Successfully
              </div>
              <p style={{ color: 'var(--text-main)', fontSize: '0.8rem', lineHeight: '1.4' }}>
                The AI platform successfully extracted key metrics and resolved coordinates for this request. You can now inject it directly into the active database.
              </p>
              <button 
                className="btn btn-primary" 
                style={{ alignSelf: 'flex-start', marginTop: '4px', background: 'var(--color-green)', border: 'none' }}
                onClick={handleAddProject}
              >
                Inject Into Active System
              </button>
            </div>
          )}

          {consoleLogs.length === 0 && (
            <div style={{ color: 'rgba(16, 185, 129, 0.3)', margin: 'auto', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
              <div style={{ fontSize: '2.5rem' }}>⚙️</div>
              <div>System Ready. Configure the payload and click "Process Ingestion" to launch processing logs.</div>
            </div>
          )}
          <div ref={consoleEndRef}></div>
        </div>
      </div>

    </div>
  )
}
