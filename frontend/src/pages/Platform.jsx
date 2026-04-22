

import React, { useRef, useEffect, useState } from 'react';
import { HiCheck, HiArrowRight, HiOutlineLightningBolt, HiOutlineDatabase, HiOutlineGlobeAlt, HiOutlineShieldCheck, HiArrowLeft } from "react-icons/hi";
import { Link } from 'react-router-dom';
import SEOHead from '../components/SEOHead';
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from 'framer-motion';

// --- IMAGE IMPORTS ---
import heroDashboard from '../assets/home1.png';
import systemArch from '../assets/lulc10.png';
import dataFusion from '../assets/chm22.png';


// --- ANIMATION VARIANTS ---
const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const slideInLeft = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } }
};

const slideInRight = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.15 }
    }
};

// --- DESIGN TOKENS ---
const s = {
    bg: '#F1F1F1',
    color: '#0F172A',
    accent: '#16a34a',
    body: 'var(--font-body)',
    heading: 'var(--font-body)',
};

// --- TYPOGRAPHY COMPONENTS ---
const H1 = ({ children, className = "" }) => (
    <h1 className={`text-5xl md:text-6xl lg:text-7xl font-normal leading-[1.15] tracking-tight mb-8 ${className}`} style={{ fontFamily: s.heading }}>
        {children}
    </h1>
);

const H2 = ({ children, className = "" }) => (
    <h2 className={`text-4xl md:text-5xl font-normal leading-[1.2] tracking-tight mb-6 ${className}`} style={{ fontFamily: s.heading }}>
        {children}
    </h2>
);

const H3 = ({ children, className = "" }) => (
    <h3 className={`text-2xl font-normal text-[#0F172A] mb-4 leading-tight ${className}`} style={{ fontFamily: s.heading }}>
        {children}
    </h3>
);

const Body = ({ children, className = "", large = false }) => (
    <p className={`${large ? 'text-lg md:text-xl' : 'text-base md:text-lg'} text-slate-600 leading-[1.7] opacity-80 font-normal mb-6 ${className}`} style={{ fontFamily: s.body }}>
        {children}
    </p>
);

const SectionLabel = ({ children, className = "" }) => (
    <span className={`text-[#16a34a] font-medium tracking-widest uppercase text-xs mb-6 block ${className}`} style={{ fontFamily: s.body }}>
        {children}
    </span>
);

// --- REUSABLE COMPONENTS ---
const CleanImage = ({ src, alt, className = "", priority = false }) => (
    <div className={`w-full h-full min-h-[400px] relative flex items-center justify-center ${className}`}>
        <img
            src={src}
            alt={alt}
            loading={priority ? "eager" : "lazy"}
            className="w-full h-full object-contain"
        />
    </div>
);

// --- HORIZONTAL SCROLL SECTION ---
const HorizontalScrollSection = ({ title, accent, children, panelCount }) => {
    const containerRef = useRef(null);
    const trackRef = useRef(null);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);

    const updateProgress = () => {
        const el = trackRef.current;
        if (!el) return;
        const max = el.scrollWidth - el.clientWidth;
        const current = el.scrollLeft;
        setScrollProgress(max > 0 ? current / max : 0);
        setCanScrollLeft(current > 0);
        setCanScrollRight(current < max - 2);
    };

    useEffect(() => {
        const el = trackRef.current;
        if (!el) return;
        el.addEventListener('scroll', updateProgress, { passive: true });
        updateProgress();
        return () => el.removeEventListener('scroll', updateProgress);
    }, []);

    const scroll = (dir) => {
        const el = trackRef.current;
        if (!el) return;
        const amount = el.clientWidth * 0.75;
        el.scrollBy({ left: dir === 'right' ? amount : -amount, behavior: 'smooth' });
    };

    return (
        <section ref={containerRef} className="py-24 overflow-hidden border-b border-gray-200">
            {/* Section Header */}
            <div className="px-6 md:px-12 lg:px-24 pb-16">
                <div className="max-w-7xl mx-auto flex items-end justify-between">
                    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
                        <SectionLabel className="mb-4">
                            {accent}
                        </SectionLabel>
                        <H2 className="leading-tight">
                            {title}
                        </H2>
                    </motion.div>
                    {/* Arrow Controls */}
                    <div className="hidden md:flex items-center gap-3">
                        <button
                            onClick={() => scroll('left')}
                            disabled={!canScrollLeft}
                            className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-200
                                ${canScrollLeft
                                    ? 'border-[#0F172A] text-[#0F172A] hover:bg-[#0F172A] hover:text-white'
                                    : 'border-gray-200 text-gray-300 cursor-not-allowed'}`}
                        >
                            <HiArrowLeft className="text-lg" />
                        </button>
                        <button
                            onClick={() => scroll('right')}
                            disabled={!canScrollRight}
                            className={`w-11 h-11 rounded-full border flex items-center justify-center transition-all duration-200
                                ${canScrollRight
                                    ? 'border-[#0F172A] text-[#0F172A] hover:bg-[#0F172A] hover:text-white'
                                    : 'border-gray-200 text-gray-300 cursor-not-allowed'}`}
                        >
                            <HiArrowRight className="text-lg" />
                        </button>
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="max-w-7xl mx-auto mt-6">
                    <div className="w-full h-[1.5px] bg-gray-200 rounded-full overflow-hidden">
                        <div
                            className="h-full bg-[#16a34a] rounded-full transition-all duration-150"
                            style={{ width: `${scrollProgress * 100}%` }}
                        />
                    </div>
                </div>
            </div>

            {/* Scrollable Track */}
            <div
                ref={trackRef}
                className="flex gap-6 overflow-x-auto scrollbar-hide pr-12"
                style={{
                    scrollSnapType: 'x mandatory',
                    WebkitOverflowScrolling: 'touch',
                    paddingLeft: 'calc(max(24px, (100vw - 1280px) / 2 + 24px))', // Base padding
                    paddingBottom: '2rem'
                }}
            >
                {children}
            </div>
        </section>
    );
};

// Snap Panel wrapper
const SnapPanel = ({ children, className = "" }) => (
    <div
        className={`flex-shrink-0 scroll-snap-align-start ${className}`}
        style={{ scrollSnapAlign: 'start' }}
    >
        {children}
    </div>
);


// --- STEP CARD (for How It Works) ---
const StepCard = ({ number, title, desc, color }) => (
    <SnapPanel className="w-[320px] md:w-[380px]">
        <div className="h-full bg-white border border-gray-200 rounded-3xl p-8 hover:shadow-xl transition-all duration-300 group flex flex-col justify-between min-h-[320px]">
            <div>
                <div className={`text-7xl font-bold mb-6 leading-none ${color} opacity-15 group-hover:opacity-25 transition-opacity`}>
                    {String(number).padStart(2, '0')}
                </div>
                <H3 className="mb-4">{title}</H3>
                <p className="text-slate-500 text-sm leading-relaxed font-normal">{desc}</p>
            </div>
            <div className={`w-8 h-[2px] ${color.replace('text', 'bg')} mt-6 group-hover:w-16 transition-all duration-300`} />
        </div>
    </SnapPanel>
);


// --- INTEGRATION CARD ---
const IntegrationCard = ({ name, category, desc, icon, tag }) => (
    <SnapPanel className="w-[280px] md:w-[300px]">
        <div className="bg-white border border-gray-200 rounded-3xl p-7 min-h-[260px] flex flex-col justify-between hover:shadow-xl hover:border-[#16a34a]/30 transition-all duration-300 group">
            <div>
                <H3 className="text-lg mb-1">{name}</H3>
                <SectionLabel className="mb-3">{category}</SectionLabel>
                <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
            </div>
            <span className="inline-block mt-5 text-xs font-bold border border-gray-200 text-slate-500 rounded-full px-3 py-1 w-fit">
                {tag}
            </span>
        </div>
    </SnapPanel>
);




// --- MAIN COMPONENT ---
const Platform = () => {
    const bodyStyle = "text-base md:text-lg text-slate-600 leading-[1.7] mb-6 font-normal opacity-80";
    const accentColor = "text-[#16a34a]";

    const capabilities = [
        {
            icon: <HiOutlineDatabase className="text-3xl text-[#16a34a]" />,
            title: "Multi-Sensor Ingestion",
            desc: "Native integration of Optical, SAR, LiDAR, and GEDI data streams continuously feeding into our models."
        },
        {
            icon: <HiOutlineLightningBolt className="text-3xl text-[#16a34a]" />,
            title: "AI-Driven Processing",
            desc: "Proprietary deep learning models that execute complex LULC, CHM, and DCAB derivations in real time."
        },
        {
            icon: <HiOutlineGlobeAlt className="text-3xl text-[#16a34a]" />,
            title: "Dynamic Baselines",
            desc: "Algorithmic generation of dynamic baselines allowing for highly precise additionality assessments."
        },
        {
            icon: <HiOutlineShieldCheck className="text-3xl text-[#16a34a]" />,
            title: "Automated MRV & Reporting",
            desc: "Generate Verra and ICM-aligned audit reports instantaneously, drastically reducing verification cycles."
        }
    ];

    const steps = [
        {
            number: 1,
            title: "Upload Project Boundary",
            desc: "Submit your KML or GeoJSON boundary file. Sylithe automatically validates geometry, resolves overlaps, and queues the project for satellite archive fetching within minutes.",
            color: "text-[#16a34a]"
        },
        {
            number: 2,
            title: "Automatic Data Ingestion",
            desc: "Our pipeline fetches all relevant historical and current satellite passes — Sentinel-2, SAR, GEDI spaceborne LiDAR — and aligns them into a unified spatiotemporal stack.",
            color: "text-[#16a34a]"
        },
        {
            number: 3,
            title: "AI Classification & Analysis",
            desc: "Proprietary transformer models run LULC stratification, disturbance detection, canopy height modelling, and carbon stock quantification across every pixel in your AOI.",
            color: "text-[#16a34a]"
        },
        {
            number: 4,
            title: "Baseline & Additionality",
            desc: "Dynamic counterfactual baselines are algorithmically generated using matched control areas, removing subjective assumptions and delivering defensible additionality figures.",
            color: "text-[#16a34a]"
        },
        {
            number: 5,
            title: "Issuance Report Generated",
            desc: "An audit-ready report, fully aligned to Verra VCS and CCB standards, is compiled and delivered as a structured PDF with all underlying data accessible via API.",
            color: "text-[#16a34a]"
        },
        {
            number: 6,
            title: "Continuous Monitoring",
            desc: "Once live, the platform continuously monitors the project area, flagging disturbance events, reversals, or data anomalies in real time for immediate corrective action.",
            color: "text-[#16a34a]"
        },
    ];


    const integrations = [
        {
            icon: "🛰️",
            name: "Sentinel Hub",
            category: "Earth Observation",
            desc: "Direct ingestion of Sentinel-1 SAR and Sentinel-2 optical imagery at full resolution.",
            tag: "Native"
        },
        {
            icon: "🌿",
            name: "Verra Registry",
            category: "Carbon Standard",
            desc: "One-click export of VCS-formatted issuance documentation for immediate submission.",
            tag: "Certified"
        },
        {
            icon: "🔗",
            name: "REST API",
            category: "Developer",
            desc: "Full programmatic access to all platform capabilities, data outputs, and monitoring alerts.",
            tag: "v2.0"
        },
        {
            icon: "☁️",
            name: "Google Earth Engine",
            category: "Cloud GEO",
            desc: "Hybrid processing mode leveraging GEE's petabyte archive for retrospective analysis.",
            tag: "Enterprise"
        },
        {
            icon: "📊",
            name: "Power BI / Tableau",
            category: "Analytics",
            desc: "Pre-built connectors to stream live carbon metrics directly into your BI dashboards.",
            tag: "Connector"
        },
        {
            icon: "🏛️",
            name: "Gold Standard",
            category: "Carbon Standard",
            desc: "Automated alignment of outputs with Gold Standard's methodology requirements.",
            tag: "Certified"
        },
        {
            icon: "🗺️",
            name: "ESRI ArcGIS",
            category: "GIS Platform",
            desc: "Bidirectional sync with ArcGIS Online for spatial data management and team workflows.",
            tag: "Integration"
        },
        {
            icon: "⚡",
            name: "Webhook Events",
            category: "Automation",
            desc: "Real-time event streams for disturbance alerts, report completions, and system updates.",
            tag: "Real-time"
        },
    ];


    return (
        <div className="w-full bg-[#F1F1F1] font-sans text-[#0F172A] pt-20 overflow-hidden">
            <SEOHead
                title="dMRV Platform for Carbon Verification in India | Sylithe"
                description="Sylithe's continuous dMRV platform is the unified operating system for high-integrity carbon MRV in India — from satellite pixel to ICM-compliant issuance report. Verra, Gold Standard, and ICM aligned."
                path="/platform"
            />

            {/* ========== 1. HERO ========== */}
            <section className="pt-12 pb-24 px-6 md:px-12 lg:px-24 bg-[#F1F1F1] border-b border-gray-200">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideInLeft}>
                        <SectionLabel>
                            The Sylithe Platform
                        </SectionLabel>
                        <H1>
                            Continuous <br />
                            carbon <span className="text-[#16a34a]">intelligence.</span>
                        </H1>
                        <Body large className="max-w-[500px] mb-10">
                            The unified operating system for high-integrity nature-based solutions. From pixel to portfolio, we power the next generation of MRV.
                        </Body>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link to="/signup" className="bg-[#16a34a] text-white px-8 py-4 rounded-full font-bold text-base hover:bg-[#0F172A] transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2">
                                Request a Demo <HiArrowRight />
                            </Link>
                        </div>
                    </motion.div>
                    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideInRight}>
                        <CleanImage src={heroDashboard} alt="Sylithe Platform Dashboard" priority={true} />
                    </motion.div>
                </div>
            </section>


            {/* ========== 3. CORE CAPABILITIES (Grid) ========== */}
            <section className="py-24 px-6 md:px-12 lg:px-24 bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <SectionLabel className="mb-4">Platform Infrastructure</SectionLabel>
                        <H2>Built for global scale and pixel-level precision.</H2>
                        <Body>Our architecture is entirely serverless, heavily parallelized, and built specifically to process petabytes of Earth observation data.</Body>
                    </div>
                    <motion.div
                        className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                    >
                        {capabilities.map((cap, idx) => (
                            <motion.div key={idx} variants={fadeInUp} className="bg-[#F1F1F1] p-8 rounded-3xl border border-gray-200 hover:shadow-xl transition-shadow duration-300">
                                <div className="mb-4">{cap.icon}</div>
                                <H3 className="mb-3">{cap.title}</H3>
                                <p className="text-slate-600 text-sm leading-relaxed font-normal opacity-80">{cap.desc}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* ========== 4. HOW IT WORKS — HORIZONTAL SCROLL ========== */}
            <div className="bg-[#F1F1F1]">
                <HorizontalScrollSection accent="Step by Step" title="How it works." panelCount={steps.length}>
                    {steps.map((step) => (
                        <StepCard key={step.number} {...step} />
                    ))}
                    {/* End CTA panel */}
                    <SnapPanel className="w-[280px] md:w-[320px]">
                        <div className="h-full min-h-[320px] bg-[#16a34a] rounded-3xl p-8 flex flex-col justify-between">
                            <div>
                                <h3 className="text-2xl font-bold text-white mb-4">Ready to go live?</h3>
                                <p className="text-green-100 text-sm leading-relaxed font-medium">
                                    From boundary upload to your first audit-ready report — typically under 48 hours.
                                </p>
                            </div>
                            <Link to="/signup" className="mt-8 bg-white text-[#16a34a] px-6 py-3 rounded-full font-bold text-sm hover:bg-[#0F172A] hover:text-white transition-all active:scale-95 flex items-center gap-2 w-fit">
                                Get started <HiArrowRight />
                            </Link>
                        </div>
                    </SnapPanel>
                </HorizontalScrollSection>
            </div>

            {/* ========== 5. SYSTEM ARCHITECTURE ========== */}
            <section className="py-24 px-6 md:px-12 lg:px-24 bg-[#F1F1F1] border-b border-gray-200">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
                    <motion.div className="lg:order-first" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideInLeft}>
                        <CleanImage src={systemArch} alt="Sylithe System Architecture" className="min-h-[500px]" />
                    </motion.div>
                    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideInRight}>
                        <SectionLabel>Unified Workflow</SectionLabel>
                        <H2>End-to-end processing pipeline.</H2>
                        <Body>
                            Stop stitching together disparate GIS tools, spreadsheets, and manual scripts. The Sylithe platform unifies the entire MRV lifecycle into a single, cohesive interface.
                        </Body>
                        <ul className="space-y-4 mt-8">
                            {['Upload standard project boundaries (KML/GeoJSON)', 'Automatically fetch historical satellite archives', 'Execute LULC stratification and disturbance checks', 'Generate audit-ready issuance reports in one click'].map((item, i) => (
                                <li key={i} className="flex items-start gap-3 text-slate-700 font-medium">
                                    <HiCheck className="text-[#16a34a] text-xl shrink-0 mt-0.5" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                </div>
            </section>

            {/* ========== 6. DATA FUSION ========== */}
            <section className="py-24 px-6 md:px-12 lg:px-24 bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
                    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideInLeft}>
                        <SectionLabel>Deep Integration</SectionLabel>
                        <H2>Multi-source algorithmic fusion.</H2>
                        <Body>
                            Relying solely on optical data is no longer adequate for modern integrity standards. Sylithe's architecture natively fuses Optical indices with Synthetic Aperture Radar (SAR) and Spaceborne LiDAR.
                        </Body>
                        <Body>
                            This tri-layered approach guarantees penetration through dense cloud cover and accurate above-ground biomass quantification, regardless of geographic location.
                        </Body>
                    </motion.div>
                    <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={slideInRight}>
                        <CleanImage src={dataFusion} alt="Multi-Sensor Fusion Engine" />
                    </motion.div>
                </div>
            </section>


            {/* ========== 8. INTEGRATIONS — HORIZONTAL SCROLL ========== */}
            <div className="bg-[#F1F1F1]">
                <HorizontalScrollSection accent="Ecosystem" title="Connects with your stack." panelCount={integrations.length}>
                    {integrations.map((int, i) => (
                        <IntegrationCard key={i} {...int} />
                    ))}
                </HorizontalScrollSection>
            </div>


            {/* ========== 10. BOTTOM CTA ========== */}
            <section className="py-32 px-6 md:px-12 lg:px-24 bg-[#0F172A] text-white text-center relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-full border border-white/5 rounded-[100%] scale-[2] pointer-events-none" />
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-full border border-[#16a34a]/20 rounded-[100%] scale-[1.5] bg-[#16a34a]/5 pointer-events-none blur-3xl" />
                <motion.div
                    className="max-w-3xl mx-auto relative z-10"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                >
                    <H1 className="text-white mb-8">Ready to integrate <br /> with Sylithe?</H1>
                    <Body large className="text-slate-300 mb-10">
                        Join the leading project developers and carbon registries using Sylithe to power the next generation of high-integrity carbon credits.
                    </Body>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/signup" className="bg-[#16a34a] text-white px-10 py-4 rounded-full font-bold text-base hover:bg-white hover:text-[#0F172A] transition-all shadow-xl active:scale-95 flex items-center justify-center">
                            Schedule Demo
                        </Link>
                        <Link to="/signup" className="bg-transparent border border-white/20 text-white px-10 py-4 rounded-full font-bold text-base hover:bg-white/10 transition-all shadow-md active:scale-95 flex items-center justify-center">
                            Contact us
                        </Link>
                    </div>
                </motion.div>
            </section>

        </div>
    );
};

export default Platform;