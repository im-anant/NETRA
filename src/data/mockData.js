// NETRA Mock Data — Karnataka State Police FIR Dataset
// Simulated data aligned with the FIR Entity-Relationship schema

export const DISTRICTS = [
  { id: 'BLR', name: 'Bengaluru Urban', lat: 12.9716, lng: 77.5946, population: 12500000 },
  { id: 'MYS', name: 'Mysuru', lat: 12.2958, lng: 76.6394, population: 3100000 },
  { id: 'HUB', name: 'Hubballi-Dharwad', lat: 15.3647, lng: 75.124, population: 2400000 },
  { id: 'MNG', name: 'Mangaluru', lat: 12.9141, lng: 74.856, population: 2100000 },
  { id: 'KLB', name: 'Kalaburagi', lat: 17.3297, lng: 76.8343, population: 2700000 },
  { id: 'BLR_R', name: 'Bengaluru Rural', lat: 13.2098, lng: 77.4972, population: 990000 },
  { id: 'TUM', name: 'Tumakuru', lat: 13.3409, lng: 77.1012, population: 2700000 },
  { id: 'SHM', name: 'Shivamogga', lat: 13.9299, lng: 75.5681, population: 1760000 },
  { id: 'BGK', name: 'Bagalkot', lat: 16.1691, lng: 75.6615, population: 1900000 },
  { id: 'DVN', name: 'Davanagere', lat: 14.4644, lng: 75.9218, population: 2000000 },
  { id: 'HAV', name: 'Haveri', lat: 14.7942, lng: 75.4002, population: 1600000 },
  { id: 'UDU', name: 'Udupi', lat: 13.3409, lng: 74.7421, population: 1180000 },
];

export const CRIME_TYPES = [
  'Theft', 'Assault', 'Robbery', 'Burglary', 'Fraud', 
  'Murder', 'Kidnapping', 'Drug Offense', 'Cybercrime', 'Domestic Violence'
];

export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Monthly crime trend data (2024-2025)
export const monthlyTrends = [
  { month: 'Jan 24', total: 1842, solved: 1124, hotspots: 12 },
  { month: 'Feb 24', total: 1654, solved: 1043, hotspots: 10 },
  { month: 'Mar 24', total: 1923, solved: 1189, hotspots: 14 },
  { month: 'Apr 24', total: 2102, solved: 1287, hotspots: 17 },
  { month: 'May 24', total: 2234, solved: 1345, hotspots: 19 },
  { month: 'Jun 24', total: 2087, solved: 1298, hotspots: 16 },
  { month: 'Jul 24', total: 1978, solved: 1201, hotspots: 15 },
  { month: 'Aug 24', total: 2341, solved: 1432, hotspots: 21 },
  { month: 'Sep 24', total: 2189, solved: 1356, hotspots: 18 },
  { month: 'Oct 24', total: 2056, solved: 1278, hotspots: 16 },
  { month: 'Nov 24', total: 1934, solved: 1198, hotspots: 14 },
  { month: 'Dec 24', total: 2298, solved: 1389, hotspots: 20 },
  { month: 'Jan 25', total: 2134, solved: 1312, hotspots: 17 },
  { month: 'Feb 25', total: 1987, solved: 1243, hotspots: 15 },
  { month: 'Mar 25', total: 2367, solved: 1467, hotspots: 22 },
  { month: 'Apr 25', total: 2489, solved: 1534, hotspots: 24 },
  { month: 'May 25', total: 2612, solved: 1598, hotspots: 26 },
  { month: 'Jun 25', total: 2456, solved: 1512, hotspots: 23 },
  { month: 'Jul 25', total: 2389, solved: 1467, hotspots: 21 },
];

// Crime by type
export const crimeByType = [
  { name: 'Theft', value: 4821, color: '#ef4444', yoy: +12 },
  { name: 'Assault', value: 3234, color: '#f97316', yoy: -3 },
  { name: 'Robbery', value: 1876, color: '#eab308', yoy: +8 },
  { name: 'Cybercrime', value: 2567, color: '#8b5cf6', yoy: +34 },
  { name: 'Fraud', value: 2109, color: '#06b6d4', yoy: +21 },
  { name: 'Burglary', value: 1543, color: '#ec4899', yoy: -7 },
  { name: 'Drug Offense', value: 1298, color: '#10b981', yoy: +5 },
  { name: 'Domestic Violence', value: 987, color: '#f43f5e', yoy: +2 },
  { name: 'Murder', value: 234, color: '#dc2626', yoy: -11 },
  { name: 'Kidnapping', value: 156, color: '#7c3aed', yoy: -4 },
];

// District crime density
export const districtData = [
  { id: 'BLR', name: 'Bengaluru Urban', incidents: 7821, riskScore: 92, hotspots: 18, solved: 4923 },
  { id: 'MYS', name: 'Mysuru', incidents: 2134, riskScore: 64, hotspots: 7, solved: 1467 },
  { id: 'HUB', name: 'Hubballi-Dharwad', incidents: 1876, riskScore: 71, hotspots: 9, solved: 1234 },
  { id: 'MNG', name: 'Mangaluru', incidents: 1543, riskScore: 58, hotspots: 6, solved: 1089 },
  { id: 'KLB', name: 'Kalaburagi', incidents: 1932, riskScore: 78, hotspots: 11, solved: 1298 },
  { id: 'BLR_R', name: 'Bengaluru Rural', incidents: 876, riskScore: 45, hotspots: 4, solved: 612 },
  { id: 'TUM', name: 'Tumakuru', incidents: 1123, riskScore: 52, hotspots: 5, solved: 789 },
  { id: 'SHM', name: 'Shivamogga', incidents: 987, riskScore: 49, hotspots: 4, solved: 698 },
  { id: 'BGK', name: 'Bagalkot', incidents: 1234, riskScore: 61, hotspots: 6, solved: 867 },
  { id: 'DVN', name: 'Davanagere', incidents: 1098, riskScore: 55, hotspots: 5, solved: 767 },
  { id: 'HAV', name: 'Haveri', incidents: 765, riskScore: 42, hotspots: 3, solved: 534 },
  { id: 'UDU', name: 'Udupi', incidents: 612, riskScore: 38, hotspots: 2, solved: 445 },
];

// Hotspot alerts
export const hotspotAlerts = [
  {
    id: 1,
    location: 'Whitefield, Bengaluru',
    lat: 12.9698,
    lng: 77.7499,
    category: 'Cybercrime',
    severity: 'critical',
    spike: '+287%',
    since: '72h',
    incidents: 34,
  },
  {
    id: 2,
    location: 'KR Market, Bengaluru',
    lat: 12.9622,
    lng: 77.5763,
    category: 'Theft',
    severity: 'high',
    spike: '+145%',
    since: '48h',
    incidents: 21,
  },
  {
    id: 3,
    location: 'Hubballi Old Town',
    lat: 15.3647,
    lng: 75.124,
    category: 'Robbery',
    severity: 'high',
    spike: '+112%',
    since: '24h',
    incidents: 14,
  },
  {
    id: 4,
    location: 'Kalaburagi City',
    lat: 17.3297,
    lng: 76.8343,
    category: 'Drug Offense',
    severity: 'medium',
    spike: '+78%',
    since: '7d',
    incidents: 18,
  },
  {
    id: 5,
    location: 'Mysuru Ring Road',
    lat: 12.2958,
    lng: 76.6394,
    category: 'Assault',
    severity: 'medium',
    spike: '+62%',
    since: '5d',
    incidents: 9,
  },
];

// Repeat offenders
export const repeatOffenders = [
  {
    id: 'OFF001',
    name: 'Raju M.',
    age: 34,
    districts: ['Bengaluru Urban', 'Bengaluru Rural', 'Tumakuru'],
    crimeTypes: ['Theft', 'Robbery'],
    incidents: 7,
    lastSeen: '2025-07-18',
    status: 'wanted',
    riskLevel: 'high',
    modus: 'Two-wheeler snatch, operates at night near commercial areas',
    photo: null,
  },
  {
    id: 'OFF002',
    name: 'Shivaraj K.',
    age: 28,
    districts: ['Mysuru', 'Mandya', 'Hubballi-Dharwad'],
    crimeTypes: ['Fraud', 'Cybercrime'],
    incidents: 12,
    lastSeen: '2025-07-22',
    status: 'active',
    riskLevel: 'critical',
    modus: 'Online fraud via fake investment schemes targeting elderly',
    photo: null,
  },
  {
    id: 'OFF003',
    name: 'Manjunath B.',
    age: 41,
    districts: ['Kalaburagi', 'Bidar', 'Yadgir'],
    crimeTypes: ['Drug Offense', 'Assault'],
    incidents: 9,
    lastSeen: '2025-07-20',
    status: 'custody',
    riskLevel: 'high',
    modus: 'Drug supply network; recruits minors as couriers',
    photo: null,
  },
  {
    id: 'OFF004',
    name: 'Imran P.',
    age: 25,
    districts: ['Mangaluru', 'Udupi', 'Dakshina Kannada'],
    crimeTypes: ['Burglary', 'Theft'],
    incidents: 5,
    lastSeen: '2025-07-15',
    status: 'active',
    riskLevel: 'medium',
    modus: 'Breaks into residential properties during festivals/holidays',
    photo: null,
  },
  {
    id: 'OFF005',
    name: 'Lakshmi D.',
    age: 37,
    districts: ['Bengaluru Urban', 'Mysuru'],
    crimeTypes: ['Fraud', 'Theft'],
    incidents: 8,
    lastSeen: '2025-07-24',
    status: 'wanted',
    riskLevel: 'critical',
    modus: 'ATM card skimming syndicate leader; uses stolen data for transactions',
    photo: null,
  },
  {
    id: 'OFF006',
    name: 'Basavaraj H.',
    age: 45,
    districts: ['Davanagere', 'Shivamogga', 'Chitradurga'],
    crimeTypes: ['Assault', 'Domestic Violence'],
    incidents: 6,
    lastSeen: '2025-06-30',
    status: 'custody',
    riskLevel: 'medium',
    modus: 'Repeat domestic violence offender; violates restraining orders',
    photo: null,
  },
  {
    id: 'OFF007',
    name: 'Zahir A.',
    age: 31,
    districts: ['Bengaluru Urban', 'Hubballi-Dharwad', 'Belagavi'],
    crimeTypes: ['Robbery', 'Kidnapping'],
    incidents: 4,
    lastSeen: '2025-07-10',
    status: 'active',
    riskLevel: 'high',
    modus: 'Gang-based organized robbery; targets transport routes',
    photo: null,
  },
];

// Criminal network graph data
export const networkNodes = [
  // Suspects
  { id: 'OFF001', label: 'Raju M.', type: 'suspect', risk: 'high', incidents: 7, district: 'Bengaluru' },
  { id: 'OFF002', label: 'Shivaraj K.', type: 'suspect', risk: 'critical', incidents: 12, district: 'Mysuru' },
  { id: 'OFF003', label: 'Manjunath B.', type: 'suspect', risk: 'high', incidents: 9, district: 'Kalaburagi' },
  { id: 'OFF005', label: 'Lakshmi D.', type: 'suspect', risk: 'critical', incidents: 8, district: 'Bengaluru' },
  { id: 'OFF007', label: 'Zahir A.', type: 'suspect', risk: 'high', incidents: 4, district: 'Bengaluru' },
  { id: 'SUSP_A', label: 'Ravi T.', type: 'suspect', risk: 'medium', incidents: 3, district: 'Hubballi' },
  { id: 'SUSP_B', label: 'Gopal S.', type: 'suspect', risk: 'low', incidents: 2, district: 'Bengaluru' },
  // Victims
  { id: 'VIC001', label: 'Victim #1', type: 'victim', risk: null, incidents: 2, district: 'Bengaluru' },
  { id: 'VIC002', label: 'Victim #2', type: 'victim', risk: null, incidents: 1, district: 'Mysuru' },
  { id: 'VIC003', label: 'Victim #3', type: 'victim', risk: null, incidents: 3, district: 'Bengaluru' },
  // Locations
  { id: 'LOC001', label: 'Whitefield', type: 'location', risk: null, incidents: 34, district: 'Bengaluru' },
  { id: 'LOC002', label: 'KR Market', type: 'location', risk: null, incidents: 21, district: 'Bengaluru' },
  { id: 'LOC003', label: 'Hubballi OT', type: 'location', risk: null, incidents: 14, district: 'Hubballi' },
  { id: 'LOC004', label: 'Mysuru RR', type: 'location', risk: null, incidents: 9, district: 'Mysuru' },
];

export const networkEdges = [
  { source: 'OFF001', target: 'OFF007', weight: 3, label: 'co-accused' },
  { source: 'OFF001', target: 'SUSP_B', weight: 2, label: 'associate' },
  { source: 'OFF002', target: 'OFF005', weight: 4, label: 'co-accused' },
  { source: 'OFF002', target: 'SUSP_A', weight: 2, label: 'associate' },
  { source: 'OFF003', target: 'SUSP_A', weight: 1, label: 'associate' },
  { source: 'OFF005', target: 'OFF001', weight: 2, label: 'associate' },
  { source: 'OFF007', target: 'OFF003', weight: 1, label: 'co-accused' },
  { source: 'OFF001', target: 'VIC001', weight: 2, label: 'victim' },
  { source: 'OFF001', target: 'VIC003', weight: 1, label: 'victim' },
  { source: 'OFF002', target: 'VIC002', weight: 1, label: 'victim' },
  { source: 'OFF005', target: 'VIC003', weight: 2, label: 'victim' },
  { source: 'OFF007', target: 'VIC001', weight: 1, label: 'victim' },
  { source: 'OFF001', target: 'LOC002', weight: 4, label: 'activity' },
  { source: 'OFF001', target: 'LOC001', weight: 2, label: 'activity' },
  { source: 'OFF002', target: 'LOC001', weight: 5, label: 'activity' },
  { source: 'OFF003', target: 'LOC003', weight: 3, label: 'activity' },
  { source: 'OFF007', target: 'LOC002', weight: 2, label: 'activity' },
  { source: 'OFF005', target: 'LOC001', weight: 3, label: 'activity' },
  { source: 'SUSP_A', target: 'LOC003', weight: 2, label: 'activity' },
  { source: 'SUSP_B', target: 'LOC002', weight: 1, label: 'activity' },
];

// Anomaly detections
export const anomalies = [
  {
    id: 1,
    type: 'Spike',
    category: 'Cybercrime',
    location: 'Whitefield, Bengaluru',
    description: 'Cybercrime incidents 287% above 30-day average. Potential coordinated phishing campaign.',
    confidence: 94,
    detectedAt: '2025-07-25T14:23:00',
    severity: 'critical',
  },
  {
    id: 2,
    type: 'Pattern Break',
    category: 'Robbery',
    location: 'Hubballi Old Town',
    description: 'Daytime robbery pattern shifted to 3-5 AM window. Suggests new organized gang.',
    confidence: 87,
    detectedAt: '2025-07-24T09:15:00',
    severity: 'high',
  },
  {
    id: 3,
    type: 'Cluster',
    category: 'Theft',
    location: 'BTM Layout, Bengaluru',
    description: 'Unusual concentration of bike thefts in 0.5km radius. Likely a chop shop operating nearby.',
    confidence: 81,
    detectedAt: '2025-07-23T16:44:00',
    severity: 'high',
  },
  {
    id: 4,
    type: 'Correlation',
    category: 'Drug Offense',
    location: 'Kalaburagi Border Region',
    description: 'Drug seizures correlate with new trucking route opened 2 months ago. Trafficking vector identified.',
    confidence: 76,
    detectedAt: '2025-07-22T11:30:00',
    severity: 'medium',
  },
  {
    id: 5,
    type: 'Recurrence',
    category: 'Assault',
    location: 'Mysuru Ring Road',
    description: 'Same assault pattern detected for 3rd consecutive weekend. Targeted location needs surveillance.',
    confidence: 91,
    detectedAt: '2025-07-21T22:10:00',
    severity: 'medium',
  },
];

// Risk scores for zones
export const riskZones = [
  { id: 'BLR_WHIT', name: 'Whitefield', lat: 12.9698, lng: 77.7499, riskScore: 95, trend: 'up' },
  { id: 'BLR_KRM', name: 'KR Market', lat: 12.9622, lng: 77.5763, riskScore: 88, trend: 'up' },
  { id: 'BLR_BTM', name: 'BTM Layout', lat: 12.9082, lng: 77.6047, riskScore: 79, trend: 'stable' },
  { id: 'HUB_OT', name: 'Hubballi OT', lat: 15.3647, lng: 75.124, riskScore: 84, trend: 'up' },
  { id: 'KLB_CITY', name: 'Kalaburagi City', lat: 17.3297, lng: 76.8343, riskScore: 71, trend: 'stable' },
  { id: 'MYS_RR', name: 'Mysuru Ring Road', lat: 12.2958, lng: 76.6394, riskScore: 65, trend: 'down' },
  { id: 'MNG_PORT', name: 'Mangaluru Port', lat: 12.8698, lng: 74.8426, riskScore: 58, trend: 'stable' },
];

// KPI summary
export const kpiData = {
  totalFIRs: 25001,
  activeCases: 8234,
  solvedRate: 62.4,
  hotspots: 26,
  repeatOffenders: 287,
  anomaliesDetected: 14,
  firsThisMonth: 2389,
  firsTrend: +12.3,
};
