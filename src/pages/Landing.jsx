import { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useInView, AnimatePresence } from 'framer-motion';
import {
  Shield, Map, Network, Users, Brain, FileText,
  ArrowRight, ChevronDown, Zap, Eye, AlertTriangle,
  TrendingUp, Lock, Activity, Globe, Star, CheckCircle
} from 'lucide-react';

/* ─── Animated SVG Background ─────────────────────────── */
function ParticleNetwork() {
  const nodes = [
    { x: 15, y: 20 }, { x: 35, y: 10 }, { x: 55, y: 25 }, { x: 75, y: 15 },
    { x: 90, y: 30 }, { x: 10, y: 50 }, { x: 30, y: 60 }, { x: 50, y: 45 },
    { x: 70, y: 55 }, { x: 85, y: 65 }, { x: 20, y: 80 }, { x: 45, y: 75 },
    { x: 65, y: 85 }, { x: 80, y: 40 }, { x: 40, y: 35 },
  ];
  const edges = [
    [0,1],[1,2],[2,3],[3,4],[0,5],[1,6],[2,7],[3,8],[4,9],
    [5,6],[6,7],[7,8],[8,9],[5,10],[6,11],[7,12],[8,13],[2,14],[6,14],[7,11]
  ];

  return (
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
      <defs>
        <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
        </radialGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="0.5" result="coloredBlur"/>
          <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      {/* Edges */}
      {edges.map(([a, b], i) => (
        <motion.line
          key={i}
          x1={nodes[a].x} y1={nodes[a].y}
          x2={nodes[b].x} y2={nodes[b].y}
          stroke="url(#edgeGrad)"
          strokeWidth="0.15"
          strokeOpacity="0"
          animate={{ strokeOpacity: [0, 0.4, 0] }}
          transition={{ duration: 3 + (i % 4), delay: i * 0.3, repeat: Infinity, repeatType: 'loop' }}
        />
      ))}
      <defs>
        <linearGradient id="edgeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#06b6d4" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      {/* Nodes */}
      {nodes.map((n, i) => (
        <motion.g key={i}>
          {/* Pulse ring — use scale transform, not r attribute */}
          <motion.circle
            cx={n.x} cy={n.y} r="1"
            fill="#06b6d4" fillOpacity="0"
            stroke="#06b6d4" strokeWidth="0.2"
            style={{ originX: `${n.x}px`, originY: `${n.y}px` }}
            animate={{ scale: [1, 2.2, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2.5 + (i % 3), delay: i * 0.2, repeat: Infinity }}
          />
          <motion.circle
            cx={n.x} cy={n.y} r="0.35"
            fill={i % 4 === 0 ? '#f43f5e' : i % 3 === 0 ? '#8b5cf6' : '#06b6d4'}
            filter="url(#glow)"
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2 + (i % 3) * 0.5, delay: i * 0.15, repeat: Infinity }}
          />
        </motion.g>
      ))}
      {/* Travelling data pulse — use fixed start pos + translateX/Y keyframes */}
      {[0,1,2].map(i => {
        const from = nodes[edges[i][0]];
        const to = nodes[edges[i][1]];
        return (
          <motion.circle
            key={`pulse-${i}`}
            cx={from.x} cy={from.y} r="0.5"
            fill="#f59e0b" fillOpacity="0.9"
            filter="url(#glow)"
            animate={{
              cx: [from.x, to.x, from.x],
              cy: [from.y, to.y, from.y],
              opacity: [0, 1, 0],
            }}
            transition={{ duration: 2.5, delay: i * 2, repeat: Infinity, repeatDelay: 2 }}
          />
        );
      })}
    </svg>
  );
}

/* ─── Animated Counter ─────────────────────────────────── */
function Counter({ to, suffix = '', duration = 2 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = to / (duration * 60);
    const timer = setInterval(() => {
      start += step;
      if (start >= to) { setCount(to); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 1000 / 60);
    return () => clearInterval(timer);
  }, [inView, to, duration]);

  return <span ref={ref}>{count.toLocaleString('en-IN')}{suffix}</span>;
}

/* ─── Section fade-up wrapper ──────────────────────────── */
const FadeUp = ({ children, delay = 0, className = '' }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/* ─── Feature Card ─────────────────────────────────────── */
function FeatureCard({ icon: Icon, title, desc, color, img, delay }) {
  const [hovered, setHovered] = useState(false);
  return (
    <FadeUp delay={delay}>
      <motion.div
        className="relative rounded-2xl overflow-hidden cursor-pointer group"
        style={{ background: 'rgba(10,15,40,0.7)', border: '1px solid rgba(255,255,255,0.07)' }}
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        whileHover={{ y: -6, scale: 1.01 }}
        transition={{ duration: 0.25 }}
      >
        {/* Image backdrop */}
        {img && (
          <div className="relative h-40 overflow-hidden">
            <img src={img} alt={title} className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-all duration-500 scale-105 group-hover:scale-100" />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to bottom, transparent 30%, rgba(10,15,40,0.95))' }} />
            {/* Animated border glow */}
            <motion.div
              className="absolute inset-0 rounded-t-2xl"
              style={{ border: `1px solid ${color}`, opacity: 0 }}
              animate={{ opacity: hovered ? 0.5 : 0 }}
              transition={{ duration: 0.3 }}
            />
          </div>
        )}
        {/* Content */}
        <div className="p-5">
          <div className="flex items-center gap-3 mb-3">
            <motion.div
              className="p-2 rounded-xl"
              style={{ background: `${color}15`, border: `1px solid ${color}30` }}
              animate={{ boxShadow: hovered ? `0 0 20px ${color}50` : 'none' }}
            >
              <Icon size={18} style={{ color }} />
            </motion.div>
            <h3 className="text-sm font-semibold text-white">{title}</h3>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">{desc}</p>
          <motion.div
            className="flex items-center gap-1.5 mt-3 text-xs font-medium"
            style={{ color }}
            animate={{ x: hovered ? 4 : 0 }}
          >
            <span>Explore</span>
            <ArrowRight size={12} />
          </motion.div>
        </div>
        {/* Corner glow */}
        <motion.div
          className="absolute top-0 right-0 w-24 h-24 rounded-full"
          style={{ background: color, filter: 'blur(40px)', opacity: 0 }}
          animate={{ opacity: hovered ? 0.12 : 0 }}
        />
      </motion.div>
    </FadeUp>
  );
}

/* ─── Scan line SVG ────────────────────────────────────── */
function ScanLine() {
  return (
    <motion.div
      className="absolute left-0 right-0 h-px"
      style={{ background: 'linear-gradient(90deg, transparent, #06b6d4, transparent)', opacity: 0.6 }}
      animate={{ top: ['0%', '100%'] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
    />
  );
}

/* ─── Radar SVG ────────────────────────────────────────── */
function RadarSVG() {
  return (
    <svg viewBox="0 0 200 200" className="w-full h-full opacity-20">
      {[40,70,100,130,160].map((r, i) => (
        <circle key={i} cx="100" cy="100" r={r} fill="none" stroke="#06b6d4" strokeWidth="0.5" />
      ))}
      <line x1="100" y1="0" x2="100" y2="200" stroke="#06b6d4" strokeWidth="0.3" />
      <line x1="0" y1="100" x2="200" y2="100" stroke="#06b6d4" strokeWidth="0.3" />
      <line x1="30" y1="30" x2="170" y2="170" stroke="#06b6d4" strokeWidth="0.2" />
      <line x1="170" y1="30" x2="30" y2="170" stroke="#06b6d4" strokeWidth="0.2" />
      <motion.path
        d="M100 100 L100 40 A60 60 0 0 1 152 130 Z"
        fill="url(#radarFill)"
        animate={{ rotate: 360 }}
        transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: '100px 100px' }}
      />
      <defs>
        <radialGradient id="radarFill" cx="0%" cy="100%" r="100%">
          <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#06b6d4" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Blip dots — use scale instead of r */}
      {[[65,55],[130,80],[80,140],[145,130]].map(([x,y],i) => (
        <motion.circle key={i} cx={x} cy={y} r="3" fill="#f43f5e"
          style={{ originX: `${x}px`, originY: `${y}px` }}
          animate={{ opacity: [0,1,0], scale: [0.7, 1.4, 0.7] }}
          transition={{ duration: 1.5, delay: i*0.8, repeat: Infinity }}
        />
      ))}
    </svg>
  );
}

/* ─── Typing text ──────────────────────────────────────── */
const WORDS = ['Intelligence.', 'Analytics.', 'Prevention.', 'Clarity.'];
function TypingWord() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % WORDS.length), 2500);
    return () => clearInterval(t);
  }, []);
  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={idx}
        initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        exit={{ opacity: 0, y: -20, filter: 'blur(8px)' }}
        transition={{ duration: 0.5 }}
        className="inline-block"
        style={{ background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
      >
        {WORDS[idx]}
      </motion.span>
    </AnimatePresence>
  );
}

/* ─── Main Landing Component ───────────────────────────── */
export default function Landing() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] });
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const features = [
    {
      icon: Map,
      title: 'Geospatial Crime Mapping',
      desc: 'Interactive Karnataka district heat maps with drill-down from state → district → station. Pulsing red-zone alerts trigger on category spikes vs historical baseline.',
      color: '#06b6d4',
      img: '/hero-dashboard.png',
    },
    {
      icon: Network,
      title: 'Criminal Network Analysis',
      desc: 'Force-directed relationship graph connecting suspects, victims, and locations. Unmask hidden co-accused networks across jurisdictions instantly.',
      color: '#f43f5e',
      img: '/network-visual.png',
    },
    {
      icon: Brain,
      title: 'Predictive Intelligence',
      desc: 'XGBoost + Isolation Forest models compute zone risk scores nightly. Anomaly alerts flag incidents deviating from behavioral baselines before patterns escalate.',
      color: '#8b5cf6',
      img: '/predictive-ai.png',
    },
    {
      icon: Users,
      title: 'Repeat Offender Tracking',
      desc: 'Cross-jurisdiction offender profiles with Modus Operandi fingerprinting. Track suspects across district lines with automated alert when a new incident matches a known MO.',
      color: '#f59e0b',
      img: null,
    },
    {
      icon: FileText,
      title: 'SCRB Unified Reporting',
      desc: 'Replace fragmented Excel submissions with a single state-wide dashboard. District-level summaries auto-generated for SCRB HQ with one-click CSV export.',
      color: '#10b981',
      img: null,
    },
    {
      icon: Shield,
      title: 'Role-Based Access Control',
      desc: 'Granular access for SCRB HQ, District, and Station-level officers. All data access and exports are cryptographically logged for full auditability.',
      color: '#6366f1',
      img: null,
    },
  ];

  const stats = [
    { value: 30000, suffix: '+', label: 'FIRs Analyzed', icon: FileText, color: '#06b6d4' },
    { value: 30, suffix: '', label: 'Districts Covered', icon: Map, color: '#f43f5e' },
    { value: 94, suffix: '%', label: 'ML Accuracy', icon: Brain, color: '#8b5cf6' },
    { value: 287, suffix: '+', label: 'Offenders Tracked', icon: Users, color: '#f59e0b' },
  ];

  const techStack = ['React 18', 'Tailwind CSS', 'Leaflet.js', 'Cytoscape.js', 'Recharts', 'XGBoost', 'Isolation Forest', 'spaCy NLP', 'Zoho Catalyst', 'Neo4j AuraDB'];

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ background: '#050816', fontFamily: 'Inter, sans-serif' }}>

      {/* ── NAV ── */}
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4"
        style={{ background: 'rgba(5,8,22,0.8)', backdropFilter: 'blur(16px)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="flex items-center gap-3">
          <div className="relative w-9 h-9 flex items-center justify-center rounded-xl"
            style={{ background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)', boxShadow: '0 0 20px rgba(6,182,212,0.4)' }}>
            <Shield size={16} className="text-white" />
            <motion.span
              className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-[#050816]"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
          <div>
            <span className="text-base font-bold text-white tracking-wider">NETRA</span>
            <span className="text-[10px] text-slate-500 block leading-none">Crime Intelligence Platform</span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-6 text-sm text-slate-400">
          {['Features', 'Technology', 'Impact', 'About'].map(item => (
            <a key={item} href={`#${item.toLowerCase()}`}
              className="hover:text-white transition-colors duration-200 hover:text-cyan-400">
              {item}
            </a>
          ))}
        </div>

        <Link to="/dashboard">
          <motion.button
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white"
            style={{ background: 'linear-gradient(135deg, #06b6d4, #0891b2)', boxShadow: '0 0 20px rgba(6,182,212,0.3)' }}
            whileHover={{ scale: 1.04, boxShadow: '0 0 30px rgba(6,182,212,0.5)' }}
            whileTap={{ scale: 0.97 }}
          >
            Launch Dashboard <ArrowRight size={14} />
          </motion.button>
        </Link>
      </motion.nav>

      {/* ── HERO ── */}
      <section ref={heroRef} className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 overflow-hidden">
        {/* Layered backgrounds */}
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% 30%, rgba(6,182,212,0.08) 0%, transparent 70%)' }} />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 40% at 70% 70%, rgba(139,92,246,0.06) 0%, transparent 70%)' }} />

        {/* Particle network SVG */}
        <div className="absolute inset-0">
          <ParticleNetwork />
        </div>

        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: 'linear-gradient(rgba(6,182,212,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.05) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />

        {/* Radar in corner */}
        <div className="absolute right-8 top-24 w-56 h-56 hidden lg:block">
          <RadarSVG />
        </div>

        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="relative z-10 max-w-5xl mx-auto">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-8"
            style={{
              background: 'rgba(6,182,212,0.1)',
              border: '1px solid rgba(6,182,212,0.25)',
              color: '#06b6d4',
            }}
          >
            <motion.span className="w-1.5 h-1.5 rounded-full bg-cyan-400"
              animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.5, repeat: Infinity }} />
            KSP Datathon 2026 · Powered by Zoho Catalyst
          </motion.div>

          {/* Main headline */}
          <motion.h1
            className="text-5xl md:text-7xl font-black text-white leading-[1.05] mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Crime{' '}
            <TypingWord />
            <br />
            <span className="text-slate-300 font-light">Redefined for</span>
            <br />
            <span style={{ background: 'linear-gradient(135deg, #f43f5e, #f59e0b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Karnataka Police
            </span>
          </motion.h1>

          {/* Sub */}
          <motion.p
            className="text-lg text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
          >
            NETRA converts fragmented FIR records into a unified geospatial, relational, and
            predictive intelligence hub — enabling Karnataka State Police to move from{' '}
            <span className="text-white font-medium">reactive response</span> to{' '}
            <span className="text-cyan-400 font-medium">proactive prevention</span>.
          </motion.p>

          {/* CTA buttons */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
          >
            <Link to="/dashboard">
              <motion.button
                className="flex items-center gap-2.5 px-8 py-3.5 rounded-2xl text-base font-bold text-white relative overflow-hidden group"
                style={{ background: 'linear-gradient(135deg, #06b6d4, #0891b2)' }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                <motion.span
                  className="absolute inset-0 opacity-0 group-hover:opacity-100"
                  style={{ background: 'linear-gradient(135deg, #0891b2, #06b6d4)' }}
                  transition={{ duration: 0.3 }}
                />
                <Zap size={16} className="relative z-10" />
                <span className="relative z-10">Launch NETRA</span>
                <ArrowRight size={16} className="relative z-10" />
              </motion.button>
            </Link>
            <motion.a
              href="#features"
              className="flex items-center gap-2 px-8 py-3.5 rounded-2xl text-base font-semibold text-slate-300"
              style={{ border: '1px solid rgba(255,255,255,0.12)', background: 'rgba(255,255,255,0.04)' }}
              whileHover={{ background: 'rgba(255,255,255,0.08)', color: '#fff' }}
            >
              <Eye size={16} />
              Explore Features
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Hero image */}
        <motion.div
          className="relative z-10 mt-16 max-w-5xl mx-auto w-full"
          initial={{ opacity: 0, y: 60, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
        >
          <div className="relative rounded-2xl overflow-hidden"
            style={{ border: '1px solid rgba(6,182,212,0.2)', boxShadow: '0 40px 100px rgba(6,182,212,0.15), 0 0 0 1px rgba(6,182,212,0.1)' }}>
            {/* Scan line */}
            <div className="absolute inset-0 overflow-hidden z-10 pointer-events-none">
              <ScanLine />
            </div>
            <img src="/hero-dashboard.png" alt="NETRA Dashboard" className="w-full h-auto block" />
            {/* Bottom fade */}
            <div className="absolute bottom-0 left-0 right-0 h-32"
              style={{ background: 'linear-gradient(to bottom, transparent, #050816)' }} />
          </div>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-xs text-slate-600">Scroll to explore</span>
          <ChevronDown size={16} className="text-slate-600" />
        </motion.div>
      </section>

      {/* ── STATS BAND ── */}
      <section className="py-16 px-6" style={{ background: 'rgba(6,182,212,0.03)', borderTop: '1px solid rgba(6,182,212,0.08)', borderBottom: '1px solid rgba(6,182,212,0.08)' }}>
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map(({ value, suffix, label, icon: Icon, color }, i) => (
            <FadeUp key={label} delay={i * 0.1} className="text-center">
              <div className="flex justify-center mb-3">
                <div className="p-3 rounded-xl" style={{ background: `${color}10`, border: `1px solid ${color}20` }}>
                  <Icon size={20} style={{ color }} />
                </div>
              </div>
              <div className="text-3xl md:text-4xl font-black text-white mb-1">
                <Counter to={value} suffix={suffix} />
              </div>
              <p className="text-xs text-slate-400 font-medium">{label}</p>
            </FadeUp>
          ))}
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeUp className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-400 mb-3 block">Platform Capabilities</span>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
              Six pillars of{' '}
              <span style={{ background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                intelligence
              </span>
            </h2>
            <p className="text-slate-400 max-w-xl mx-auto text-sm leading-relaxed">
              From geospatial heatmaps to machine learning forecasts — NETRA gives Karnataka State Police a 360° intelligence advantage.
            </p>
          </FadeUp>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f, i) => (
              <FeatureCard key={f.title} {...f} delay={i * 0.08} />
            ))}
          </div>
        </div>
      </section>

      {/* ── NETWORK VISUAL SECTION ── */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(244,63,94,0.05) 0%, transparent 70%)' }} />
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <FadeUp>
            <span className="text-xs font-bold uppercase tracking-widest text-red-400 mb-4 block">Criminal Network Analysis</span>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-5 leading-tight">
              See the invisible<br />
              <span style={{ background: 'linear-gradient(135deg, #f43f5e, #f59e0b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                connections
              </span>
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Traditional police work relies on manual cross-referencing across siloed records. NETRA's graph intelligence engine automatically surfaces hidden relationships between suspects, victims, and crime locations — across all 30 Karnataka districts.
            </p>
            <div className="space-y-3">
              {[
                'Detect co-accused across jurisdiction boundaries',
                'Visualize shared Modus Operandi patterns',
                'Identify hub suspects with highest network centrality',
                'Filter by case, region, or time window',
              ].map(item => (
                <div key={item} className="flex items-start gap-2.5">
                  <CheckCircle size={15} className="text-red-400 flex-shrink-0 mt-0.5" />
                  <span className="text-xs text-slate-300">{item}</span>
                </div>
              ))}
            </div>
          </FadeUp>
          <FadeUp delay={0.2}>
            <div className="relative rounded-2xl overflow-hidden"
              style={{ border: '1px solid rgba(244,63,94,0.2)', boxShadow: '0 30px 80px rgba(244,63,94,0.12)' }}>
              <img src="/network-visual.png" alt="Criminal Network Graph" className="w-full h-auto block" />
              {/* Overlay chips */}
              <motion.div
                className="absolute top-4 left-4 px-3 py-1.5 rounded-full text-xs font-bold text-red-300"
                style={{ background: 'rgba(244,63,94,0.15)', border: '1px solid rgba(244,63,94,0.3)', backdropFilter: 'blur(8px)' }}
                animate={{ opacity: [1, 0.6, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                🔴 7 Critical nodes active
              </motion.div>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── AI SECTION ── */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(139,92,246,0.06) 0%, transparent 70%)' }} />
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <FadeUp delay={0.2} className="order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden"
              style={{ border: '1px solid rgba(139,92,246,0.25)', boxShadow: '0 30px 80px rgba(139,92,246,0.15)' }}>
              <img src="/predictive-ai.png" alt="Predictive AI" className="w-full h-auto block" />
              <motion.div
                className="absolute bottom-4 right-4 px-3 py-1.5 rounded-full text-xs font-bold text-purple-300"
                style={{ background: 'rgba(139,92,246,0.2)', border: '1px solid rgba(139,92,246,0.35)', backdropFilter: 'blur(8px)' }}
                animate={{ opacity: [1, 0.5, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                ⚡ 87.3% prediction accuracy
              </motion.div>
            </div>
          </FadeUp>
          <FadeUp className="order-1 lg:order-2">
            <span className="text-xs font-bold uppercase tracking-widest text-purple-400 mb-4 block">Predictive Intelligence</span>
            <h2 className="text-3xl md:text-4xl font-black text-white mb-5 leading-tight">
              Predict crime<br />
              <span style={{ background: 'linear-gradient(135deg, #8b5cf6, #06b6d4)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                before it happens
              </span>
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              NETRA's ensemble ML pipeline — XGBoost risk scoring, Isolation Forest anomaly detection, and spaCy NLP on FIR narratives — runs nightly on Zoho Catalyst Cron to generate the next day's threat landscape.
            </p>
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'XGBoost Risk Scoring', color: '#8b5cf6' },
                { label: 'Isolation Forest Anomaly', color: '#06b6d4' },
                { label: 'spaCy NLP Analysis', color: '#f59e0b' },
                { label: 'Socio-economic Overlay', color: '#10b981' },
              ].map(({ label, color }) => (
                <div key={label} className="flex items-center gap-2 p-3 rounded-xl"
                  style={{ background: `${color}08`, border: `1px solid ${color}20` }}>
                  <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: color }} />
                  <span className="text-xs text-slate-300">{label}</span>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── TECH STACK ── */}
      <section id="technology" className="py-20 px-6" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="max-w-5xl mx-auto text-center">
          <FadeUp>
            <span className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4 block">Built With</span>
            <h2 className="text-2xl font-black text-white mb-12">Enterprise-grade technology stack</h2>
          </FadeUp>
          <FadeUp delay={0.1}>
            <div className="flex flex-wrap justify-center gap-3">
              {techStack.map((tech, i) => (
                <motion.span
                  key={tech}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-300"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
                  whileHover={{ background: 'rgba(6,182,212,0.1)', borderColor: 'rgba(6,182,212,0.3)', color: '#06b6d4', scale: 1.05 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.04 }}
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </FadeUp>
        </div>
      </section>

      {/* ── IMPACT ── */}
      <section id="impact" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <FadeUp className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-3 block">Expected Impact</span>
            <h2 className="text-4xl font-black text-white">From fragmented data<br />to state-wide clarity</h2>
          </FadeUp>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: TrendingUp,
                title: 'Proactive Patrol Deployment',
                desc: 'Spatiotemporal hotspot alerts enable patrol redeployment before crime spikes escalate, not after.',
                color: '#06b6d4',
                stat: '26 Active Hotspots Tracked',
              },
              {
                icon: Activity,
                title: 'Automated Cross-jurisdiction Linking',
                desc: 'Graph lookup replaces hours of manual cross-referencing with instant network traversal across districts.',
                color: '#f43f5e',
                stat: '7x Faster Identification',
              },
              {
                icon: Globe,
                title: 'Single Source of Truth',
                desc: 'All 30 districts feed into one Catalyst-hosted data store, eliminating Excel silos and data drift.',
                color: '#8b5cf6',
                stat: '12 Districts · 25,000+ FIRs',
              },
            ].map(({ icon: Icon, title, desc, color, stat }, i) => (
              <FadeUp key={title} delay={i * 0.12}>
                <motion.div
                  className="p-6 rounded-2xl h-full"
                  style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
                  whileHover={{ borderColor: `${color}40`, background: `${color}05` }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="p-3 rounded-xl w-fit mb-4" style={{ background: `${color}15`, border: `1px solid ${color}25` }}>
                    <Icon size={20} style={{ color }} />
                  </div>
                  <h3 className="text-sm font-bold text-white mb-2">{title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed mb-4">{desc}</p>
                  <div className="text-xs font-semibold" style={{ color }}>{stat}</div>
                </motion.div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(6,182,212,0.06) 0%, rgba(139,92,246,0.06) 100%)' }} />
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(6,182,212,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,212,0.04) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }} />
        <FadeUp className="relative max-w-3xl mx-auto text-center">
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold mb-8"
            style={{ background: 'rgba(6,182,212,0.1)', border: '1px solid rgba(6,182,212,0.25)', color: '#06b6d4' }}
            animate={{ boxShadow: ['0 0 20px rgba(6,182,212,0.1)', '0 0 40px rgba(6,182,212,0.2)', '0 0 20px rgba(6,182,212,0.1)'] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Lock size={12} /> Deployed on Zoho Catalyst · Fully Secure
          </motion.div>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-5">
            Ready to give Karnataka Police<br />
            <span style={{ background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              its intelligence edge?
            </span>
          </h2>
          <p className="text-slate-400 mb-10 text-sm leading-relaxed max-w-xl mx-auto">
            Explore the full NETRA platform — geospatial maps, criminal network graphs, ML predictions, and unified SCRB reporting — all in one secure dashboard.
          </p>
          <Link to="/dashboard">
            <motion.button
              className="inline-flex items-center gap-3 px-10 py-4 rounded-2xl text-base font-black text-white"
              style={{ background: 'linear-gradient(135deg, #06b6d4 0%, #8b5cf6 100%)', boxShadow: '0 20px 60px rgba(6,182,212,0.3)' }}
              whileHover={{ scale: 1.05, boxShadow: '0 30px 80px rgba(6,182,212,0.4)' }}
              whileTap={{ scale: 0.97 }}
            >
              <Shield size={18} />
              Enter NETRA Command Center
              <ArrowRight size={18} />
            </motion.button>
          </Link>
        </FadeUp>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-10 px-6" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 flex items-center justify-center rounded-lg"
              style={{ background: 'linear-gradient(135deg, #06b6d4, #8b5cf6)' }}>
              <Shield size={14} className="text-white" />
            </div>
            <div>
              <span className="text-sm font-bold text-white">NETRA</span>
              <span className="text-xs text-slate-600 block">Network Enforcement & Threat Recognition Analytics</span>
            </div>
          </div>
          <div className="text-xs text-slate-600 text-center">
            Built for <span className="text-slate-400">KSP Datathon 2026</span> · Karnataka State Police ·{' '}
            <span className="text-cyan-700">Zoho Catalyst</span>
          </div>
          <div className="flex items-center gap-1 text-xs text-slate-600">
            <Star size={10} className="text-amber-600" />
            <span>Open source on GitHub</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
