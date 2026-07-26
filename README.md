# NETRA — Network Enforcement & Threat Recognition Analytics

> **AI-Powered Crime Intelligence & Analytical Platform**  
> Built for the **KSP Datathon 2026** · Powered by Zoho Catalyst

[![KSP Datathon](https://img.shields.io/badge/KSP%20Datathon-2026-blue)](https://github.com/Shikhyy/Netra)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-06B6D4?logo=tailwindcss)](https://tailwindcss.com)

---

## 🎯 Problem Statement

Karnataka State Police maintains extensive crime records (FIRs, offenders, victims), but the current ecosystem suffers from:
- **Data Silos** — records live in independent Excel-based systems
- **No Advanced Analytics** — no AI-driven pattern or network analysis
- **Reactive Policing** — lack of hotspot/predictive tools
- **Fragmented SCRB Reporting** — districts submit independently without integration

## 💡 Solution — NETRA

NETRA converts fragmented FIR-based crime records into a **single geospatial, relational, and predictive intelligence hub** for SCRB and district police.

## ✨ Key Features

| Feature | Description |
|---------|-------------|
| 📊 **Command Center** | Live KPI dashboard with trend charts and alert ticker |
| 🗺️ **Crime Map** | Leaflet.js choropleth map with district drill-down and pulsing hotspot alerts |
| 🕸️ **Network Analysis** | Cytoscape.js force-directed graph — suspects, victims, locations |
| 👤 **Repeat Offenders** | Cross-jurisdiction tracking with MO profiling |
| 🧠 **Predictive Intel** | ML risk scores, anomaly feed, radar charts, and forecasts |
| 📋 **SCRB Reports** | District-level summaries with period and region filters |

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, Tailwind CSS 3 |
| Mapping | Leaflet.js, react-leaflet |
| Charts | Recharts (D3-based) |
| Graph | Cytoscape.js |
| Routing | React Router v6 |
| Deployment | Zoho Catalyst AppSail |
| Backend | Node.js / Python (Catalyst Functions) |
| Database | Catalyst Data Store + Neo4j AuraDB |
| ML/AI | scikit-learn, XGBoost, Isolation Forest, spaCy |

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/Shikhyy/Netra.git
cd Netra

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📁 Project Structure

```
src/
├── components/
│   ├── layout/       # Sidebar, Header, Layout wrapper
│   └── dashboard/    # StatCard, Charts, AlertBanner
├── pages/
│   ├── Dashboard.jsx      # Command Center
│   ├── CrimeMap.jsx       # Geospatial Analysis
│   ├── NetworkAnalysis.jsx # Criminal Graph
│   ├── Offenders.jsx      # Repeat Offender Tracking
│   ├── Predictive.jsx     # ML Intelligence
│   └── Reports.jsx        # SCRB Reporting
├── data/
│   └── mockData.js        # Simulated Karnataka FIR dataset
└── index.css              # Design system & global styles
```

## 🔒 Security & Compliance

- Role-based access control (SCRB HQ / District / Station)
- All data access logged for auditability
- Deployed exclusively on Zoho Catalyst per KSP Datathon guidelines
- Encrypted storage of sensitive victim/offender data

## 📊 Impact Metrics

- ⚡ Reduces repeat offender identification from hours → seconds via graph lookup
- 🎯 Earlier hotspot detection enables proactive patrol deployment
- 📈 Single source of truth replaces fragmented Excel submissions
- 🧠 ML-backed resource allocation using socio-economic correlations

## 🗺️ Roadmap

- [ ] Phase 2: Live CCTNS integration
- [ ] Mobile companion app for field officers
- [ ] Kannada-language NLP for FIR narrative mining
- [ ] CCTV/facial recognition feed integration
- [ ] Full state-wide Karnataka rollout

---

*Built with ❤️ for KSP Datathon 2026 | Karnataka State Police*
