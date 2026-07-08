import streamlit as st
import pandas as pd
import numpy as np
import plotly.express as px
import plotly.graph_objects as go

# --- PAGE CONFIGURATION ---
st.set_page_config(
    page_title="People's Priorities AI Platform",
    page_icon="🗳️",
    layout="wide",
    initial_sidebar_state="expanded"
)

# --- CUSTOM CSS FOR THE SYSTEM THEME ---
st.markdown("""
    <style>
    .main { background-color: #0b131f; color: #ffffff; }
    div[data-testid="stMetricValue"] { color: #00d2c4; }
    </style>
    """, unsafe_allow_html=True)

# --- MOCK CONSTITUENCY DATA ---
@st.cache_data
def load_mock_data():
    # Villages within a representative district block layout in Palakkad
    data = {
        'Village': [
            'Hamlet A', 
            'Hamlet B', 
            'Block C Center', 
            'Village D', 
            'Village E',
            'Hamlet F (Valley Path)',
            'Village G (Hill Sector)',
            'Block H Junction'
        ],
        'Lat': [10.82, 10.79, 10.85, 10.80, 10.83, 10.84, 10.78, 10.81],
        'Lon': [76.61, 76.65, 76.59, 76.68, 76.63, 76.66, 76.60, 76.64],
        'Civic_Theme': [
            'Road Connectivity', 
            'Water Supply', 
            'School Upgrades', 
            'Vocational Center', 
            'Water Supply',
            'Road Connectivity',
            'School Upgrades',
            'Vocational Center'
        ],
        'D_h': [85, 40, 95, 60, 70, 75, 55, 80],        # Demand Hotspot Intensity
        'I_g': [90, 30, 80, 45, 75, 85, 65, 70],        # Supply Gaps Index
        'C_p': [120000, 45000, 310000, 180000, 95000, 145000, 220000, 260000], # Estimated Cost (INR)
        'P_d': [1.8, 1.1, 1.4, 1.2, 1.6, 1.5, 1.3, 1.7]     # Disadvantage Multiplier
    }
    return pd.DataFrame(data)

df = load_mock_data()

# --- HEADER SECTION ---
st.title("🗳️ People's Priorities: AI for Constituency Planning")
st.caption("Civic & Governance Systems • Powered by Python & Decision Optimization")
st.markdown("---")

# --- SIDEBAR: OPERATIONAL WEIGHTING CONTROLS ---
st.sidebar.header("⚙️ Priority Formula Tuning")
st.sidebar.markdown("Adjust formula parameter weights dynamically to re-rank projects based on current civic funding focus.")

# Sliding Weights
w_d = st.sidebar.slider("Demand Hotspot Weight ($W_d$)", 0.0, 5.0, 1.5, 0.1)
w_i = st.sidebar.slider("Infrastructure Gap Weight ($W_i$)", 0.0, 5.0, 2.0, 0.1)

st.sidebar.markdown("---")
st.sidebar.info("""
**Prioritization Formula Applied:**
$$S_p = \\frac{(D_h \\cdot W_d) + (I_g \\cdot W_i)}{C_p} \\cdot P_d \\cdot 10^4$$
*Multiplied by $10^4$ scaling factor for readable integer scoring.*
""")

# --- ENGINE CALCULATION ---
# Applying the Multi-Criteria Prioritization Formula
df['Priority_Score'] = (
    ((df['D_h'] * w_d) + (df['I_g'] * w_i)) / df['C_p']
) * df['P_d'] * 10000
df['Priority_Score'] = df['Priority_Score'].round(0).astype(int)

# Sort by calculated priority rank
df_ranked = df.sort_values(by='Priority_Score', ascending=False).reset_index(drop=True)

# --- MAIN DASHBOARD LAYOUT ---
col1, col2 = st.columns([3, 2])

with col1:
    st.subheader("📍 Geospatial Demand Hotspots & Anomaly Map")
    # Mapping request density using the dynamic calculated priority score as size scaling
    fig_map = px.scatter_mapbox(
        df_ranked, 
        lat="Lat", 
        lon="Lon", 
        hover_name="Village", 
        hover_data=["Civic_Theme", "Priority_Score"],
        color="Civic_Theme", 
        size="Priority_Score",
        size_max=35, 
        zoom=11, 
        mapbox_style="carto-darkmatter"
    )
    fig_map.update_layout(margin={"r":0,"t":0,"l":0,"b":0}, showlegend=True)
    st.plotly_chart(fig_map, use_container_width=True)

with col2:
    st.subheader("📊 Strategic Impact Analysis Dashboard")
    
    # Comparison Chart metrics
    metrics = ['Resource Efficiency', 'Administrative Latency (Days)']
    traditional = [42, 85]
    ai_optimized = [94, 12]
    
    fig_metrics = go.Figure()
    fig_metrics.add_trace(go.Bar(
        y=metrics, x=traditional, name='Traditional Workflow',
        orientation='h', marker_color='#ff4b4b'
    ))
    fig_metrics.add_trace(go.Bar(
        y=metrics, x=ai_optimized, name='AI Platform (Optimized)',
        orientation='h', marker_color='#00d2c4'
    ))
    
    fig_metrics.update_layout(
        barmode='group', 
        height=320, 
        margin={"r":0,"t":20,"l":0,"b":0},
        legend=dict(orientation="h", yanchor="bottom", y=1.02, xanchor="right", x=1)
    )
    st.plotly_chart(fig_metrics, use_container_width=True)

st.markdown("---")

# --- RANKED OBJECTIVE PROJECTS TABLE ---
st.subheader("📋 Ranked Public Development Proposals Matrix")
st.markdown("Automated algorithmic sorting removing individual qualitative bias.")

# Pretty format columns for UI rendering
df_display = df_ranked.copy()
df_display['C_p'] = df_display['C_p'].apply(lambda x: f"₹{x:,}")
df_display = df_display.rename(columns={
    'D_h': 'Demand Hotspot (Dh)',
    'I_g': 'Supply Gap (Ig)',
    'C_p': 'Estimated Cost (Cp)',
    'P_d': 'Disadvantage Index (Pd)',
    'Priority_Score': 'Calculated Score (Sp)'
})

st.dataframe(
    df_display[['Village', 'Civic_Theme', 'Demand Hotspot (Dh)', 'Supply Gap (Ig)', 'Estimated Cost (Cp)', 'Disadvantage Index (Pd)', 'Calculated Score (Sp)']],
    use_container_width=True
)
