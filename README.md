# 🗳️ People's Priorities: AI-Driven Constituency Planning Platform

An interactive decision-support and data synthesis platform designed to help Members of Parliament (MPs) and regional planners aggregate public requests, visualize geographic needs, and objectively prioritize community development projects.

The application translates unstructured public complaints (via WhatsApp, voice messages, or photos) into structured, geospatially tagged data, running them through a multi-criteria prioritization model to optimize constituency budget allocation.

🔗 **Live Production Link:** [https://hackathon-liart-chi.vercel.app](https://hackathon-liart-chi.vercel.app)

---

## 🚀 Key Features

### 1. Geospatial Demand Hotspots Map
A dark-themed interactive map (using Leaflet and CartoDB Dark Matter tiles) that plots citizen requests across local blocks:
* **Visual Area Sizing:** Marker visual circle areas scale dynamically and strictly proportionally to their priority score ($S_p$), avoiding linear-radius visual distortion.
* **Interactive Pie Chart Markers:** Every marker is rendered as a custom pie chart showing the exact ratio of citizen demand intensity versus existing infrastructure supply gaps.
* **Detailed Popups:** Clicking pins displays regional indicators, estimated budgets, and demographic indices.

### 2. Live Priority Formula Tuner
Planners can drag coefficients to match changing constituency needs in real-time, instantly re-ranking development proposals:
* **Demand Hotspot Weight ($W_d$):** Controls focus on the sheer volume of incoming citizen requests.
* **Infrastructure Supply Gap Weight ($W_i$):** Controls focus on existing shortages (e.g., local pipeline gap indices).

$$S_p = \frac{(D_h \cdot W_d) + (I_g \cdot W_i)}{C_p} \cdot P_d \cdot 10^4$$

### 3. Dynamic Multilingual Ingestion Sandbox
A simulated processing pipeline that demonstrates how citizen submissions flow into the database:
* **Write Freely:** Type any complaint or grievance in English, Tamil, Hindi, or Malayalam.
* **Auto-Classification:** The AI parses text keywords (e.g., "road", "pothole", "school", "water", "skills") to automatically detect the language, extract coordinates/locations, categorize the theme, and estimate score variables.
* **Add Live to Map:** Once processed, users can inject the dynamically parsed grievance directly into the live planning matrix.

### 4. Strategic Impact & Fund Allocation Simulator
* Visualizes turnaround improvements (reducing latency from 85 days to 12 days) and resource efficiency gains.
* An interactive slider lets planners adjust annual discretionary budgets and calculates the net capital redirected to high-need areas.

---

## 🛠️ Project Setup & Installation

The workspace contains two implementations of the constituency planning engine:

### 1. React Web App (Vite)
This is the primary user interface deployed to production.

```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev

# 3. Build for production
npm run build
```

The web server will run on `http://localhost:3000` (or the next available port).

### 2. Streamlit Dashboard (Python)
A lightweight alternative implementation in Python.

```bash
# 1. Install Streamlit and dependencies
pip install streamlit pandas numpy plotly

# 2. Run the Streamlit server
streamlit run app.py
```

---

## 📂 Repository Structure

* `src/components/MapComponent.jsx` - Dynamic Leaflet mapping engine with proportional area markers and pie-segment gradients.
* `src/components/IngestionSimulator.jsx` - Natural language parser, dynamic keyword extractor, and log console.
* `src/components/ProposalsTable.jsx` - Proposals matrix showing prioritized rankings.
* `src/components/ImpactAnalysis.jsx` - Recharts comparison bars and discretionary budget simulator.
* `src/App.jsx` - Application core and prioritization algorithm logic.
* `app.py` - Python/Streamlit implementation of the prioritization engine.
* `vite.config.js` - Vite configurations serving port 3000.
