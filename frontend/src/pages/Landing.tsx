import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { ROUTES } from '../constants/routes';
import { useLenis } from '../hooks/useLenis';
import MovingBackground from '../components/landing/MovingBackground';

gsap.registerPlugin(ScrollTrigger);

const NAV_LINKS = [
  { label: 'Solutions', href: '#solutions' },
  { label: 'Features', href: '#features' },
  { label: 'Services', href: '#agents' },
  { label: 'Pricing', href: '#pricing' },
];

const FEATURES = [
  {
    title: 'AI Contract Analysis',
    desc: 'Upload any lease, NDA, or employment agreement. Get instant clause risk scores and plain-English summaries.',
    icon: '📄',
  },
  {
    title: '9 Specialist Agents',
    desc: 'Specialized legal AI agents trained on BNS, RERA, IT Act, and Indian corporate compliance guidelines.',
    icon: '💬',
  },
  {
    title: 'Advocate Directory',
    desc: 'Seamlessly transition from AI case analysis to booking verified High Court & Supreme Court advocates.',
    icon: '⚖️',
  },
];

const AGENTS = [
  { name: 'Criminal Law', desc: 'BNS (Bharatiya Nyaya Sanhita) & CrPC guidance.', icon: '🛡️' },
  { name: 'Property Law', desc: 'Tenancy disputes, RERA compliance, & title deeds.', icon: '🏢' },
  { name: 'Family Law', desc: 'Marriage, inheritance, & succession acts.', icon: '👥' },
  { name: 'Health & Medical', desc: 'Patient rights, insurance, & clinical regulations.', icon: '🏥' },
  { name: 'Education Law', desc: 'RTE compliance, student rights, & scholarships.', icon: '🎓' },
  { name: 'Workplace Law', desc: 'Labor codes, contract reviews, & employee rights.', icon: '💼' },
  { name: 'Consumer Rights', desc: 'COPRA complaints & e-daakhil filing guidance.', icon: '🛒' },
  { name: 'Cyber & IT Act', desc: 'Online fraud, data privacy, & IT Act violations.', icon: '💻' },
  { name: 'Govt Benefits', desc: 'Personalized scheme matching & scholarship discovery.', icon: '🏛️' },
];

const STATS = [
  { value: '9', label: 'Specialist AI Agents' },
  { value: '₹0', label: 'Initial Consultation Cost' },
  { value: '90%+', label: 'AI Guidance Accuracy' },
  { value: '100%', label: 'Indian Code Coverage' },
];

const TESTIMONIALS = [
  {
    name: 'Priya Sharma',
    role: 'Founder, TechScale Bengaluru',
    quote: 'Juris simplified our commercial lease review. The AI highlighted high-liability clauses in minutes.',
  },
  {
    name: 'Rahul Mehta',
    role: 'Tenant, Mumbai',
    quote: 'Our landlord held our deposit back. The Property Agent mapped out our rights under the Rent Control Act instantly.',
  },
  {
    name: 'Ananya Krishnan',
    role: 'Freelance Designer, Chennai',
    quote: 'As a freelancer, NDAs were intimidating. Juris contract analyzer broke down the terms in plain English.',
  },
];

const PLANS = [
  {
    name: 'Citizen (Starter)',
    price: 'Free',
    period: '',
    desc: 'Perfect for individuals exploring legal rights.',
    features: ['3 contract analyses / month', 'Access to base Chatbot', 'Basic risk mapping', 'Community support'],
    cta: 'Start Free',
    highlighted: false,
  },
  {
    name: 'Advocate Pro',
    price: '₹999',
    period: '/mo',
    desc: 'Ideal for startups, legal professionals, and SMEs.',
    features: ['Unlimited analyses', 'Access to all 9 Specialist Agents', 'Draft document generator', 'Secure Legal Vault storage', 'Priority support'],
    cta: 'Start Free Trial',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    desc: 'For large organizations needing custom integration.',
    features: ['Unlimited users & storage', 'Custom AI model fine-tuning', 'API endpoint access', 'Dedicated advocate network', 'SLA & support'],
    cta: 'Contact Sales',
    highlighted: false,
  },
];

const PARTNERS = ['RERA Compliant', 'e-Daakhil Integrated', 'BNS Updated', 'NLSIU Precedents', 'Secure Vault SSL'];

// Interactive 3D hover-tilt card component
interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  highlighted?: boolean;
}

const TiltCard: React.FC<TiltCardProps> = ({ children, className = '', highlighted = false }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const xc = rect.width / 2;
    const yc = rect.height / 2;
    
    const dx = x - xc;
    const dy = y - yc;
    
    const rotateX = -(dy / yc) * 8;
    const rotateY = (dx / xc) * 8;
    
    const scale = highlighted ? 'scale3d(1.03, 1.03, 1.03)' : 'scale3d(1, 1, 1)';
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) ${scale}`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    const scale = highlighted ? 'scale3d(1.02, 1.02, 1.02)' : 'scale3d(1, 1, 1)';
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) ${scale}`;
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`${className} transition-all duration-300 ease-out`}
      style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
    >
      {children}
    </div>
  );
};

const Landing: React.FC = () => {
  const contentRef = useRef<HTMLDivElement>(null);
  useLenis();

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Tilt elements in 3D perspective as they scroll into view
      gsap.utils.toArray<HTMLElement>('.stagger-item').forEach((el) => {
        gsap.fromTo(
          el,
          { transform: 'perspective(1000px) rotateX(15deg) translateY(40px)', opacity: 0 },
          {
            transform: 'perspective(1000px) rotateX(0deg) translateY(0px)',
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 95%',
              end: 'top 78%',
              scrub: 1.2,
            },
          }
        );
      });

      gsap.fromTo(
        '.hero-title',
        { opacity: 0, y: 45 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out', delay: 0.1 }
      );

      gsap.fromTo(
        '.hero-sub',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', delay: 0.4 }
      );

      gsap.fromTo(
        '.hero-cta',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.6 }
      );
    }, contentRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative min-h-screen text-neutral-300 overflow-x-hidden bg-transparent selection:bg-neutral-800 selection:text-white">
      <MovingBackground />

      {/* Decorative vertical gridlines dividing sections */}
      <div className="absolute inset-y-0 left-1/4 w-px bg-gradient-to-b from-transparent via-neutral-900/20 to-transparent pointer-events-none -z-10" />
      <div className="absolute inset-y-0 left-2/4 w-px bg-gradient-to-b from-transparent via-neutral-900/30 to-transparent pointer-events-none -z-10" />
      <div className="absolute inset-y-0 left-3/4 w-px bg-gradient-to-b from-transparent via-neutral-900/20 to-transparent pointer-events-none -z-10" />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-12 py-8 flex items-center justify-between">
        {/* Isolated brand logo on the far left */}
        <Link to={ROUTES.HOME} className="text-xl font-medium text-white font-sans tracking-tight">
          Juris
        </Link>

        {/* Floating navigation pill matching reference */}
        <div className="flex items-center gap-8 pl-8 pr-1.5 py-1.5 bg-[#0c0d12]/60 backdrop-blur-xl border border-white/5 rounded-full shadow-lg shadow-black/40">
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs text-neutral-350 hover:text-white transition-colors font-medium font-sans"
              >
                {link.label}
              </a>
            ))}
          </div>
          <Link
            to={ROUTES.SIGNUP}
            className="pl-5 pr-2 py-2 bg-black hover:bg-neutral-900 border border-neutral-800 text-white text-xs font-sans rounded-full transition-all font-semibold flex items-center gap-3 group"
          >
            Get Started
            <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-black transition-transform group-hover:translate-x-0.5">
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
          </Link>
        </div>
      </nav>

      <div ref={contentRef}>
        {/* Hero - pushed to the very bottom of the viewport */}
        <section className="relative h-screen min-h-[650px] flex flex-col justify-end px-12 pb-16">
          <div className="max-w-[1440px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-end">
            
            {/* Left Column */}
            <div className="lg:col-span-7 space-y-12 text-left">
              <div className="hero-title space-y-4">
                <h1 className="text-5xl sm:text-7xl md:text-[85px] font-light text-white tracking-tight leading-[1.08] font-sans">
                  The future of
                  <br />
                  Juris.
                </h1>
              </div>
              
              <div className="hero-sub space-y-6">
                <p className="text-lg sm:text-xl text-neutral-400 font-light font-sans">Your rights. Understood.</p>
                
                {/* Overlapping team/trust avatars matching reference */}
                <div className="flex items-center gap-3.5 pt-2">
                  <div className="flex -space-x-3.5">
                    <img 
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&h=80&q=80" 
                      alt="User 1" 
                      className="w-9 h-9 rounded-full border-2 border-white object-cover"
                    />
                    <img 
                      src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&h=80&q=80" 
                      alt="User 2" 
                      className="w-9 h-9 rounded-full border-2 border-white object-cover"
                    />
                    <img 
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&h=80&q=80" 
                      alt="User 3" 
                      className="w-9 h-9 rounded-full border-2 border-white object-cover"
                    />
                    <img 
                      src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&h=80&q=80" 
                      alt="User 4" 
                      className="w-9 h-9 rounded-full border-2 border-white object-cover"
                    />
                  </div>
                  <span className="text-xs text-neutral-500 tracking-normal font-sans">+12k audits completed</span>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-5 space-y-8 text-left">
              <p className="text-neutral-300 text-sm sm:text-base leading-relaxed font-light font-sans">
                We specialize in leveraging artificial intelligence to transform how Indian citizens understand contracts, resolve tenancy disputes, and connect with verified advocates.
              </p>
              
              <div className="hero-cta flex flex-wrap gap-4">
                <Link
                  to={ROUTES.SIGNUP}
                  className="pl-7 pr-2.5 py-2.5 bg-white hover:bg-neutral-200 text-black text-xs font-sans rounded-full transition-all font-semibold flex items-center gap-5 shadow-[0_4px_25px_rgba(255,255,255,0.15)] group"
                >
                  Sign Up
                  <span className="w-8 h-8 rounded-full bg-neutral-950 flex items-center justify-center text-white transition-transform group-hover:translate-x-1">
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </span>
                </Link>
                <a
                  href="#solutions"
                  className="px-8 py-3.5 bg-[#121318]/60 hover:bg-[#181920]/80 text-white border border-neutral-850 hover:border-neutral-750 text-xs font-sans rounded-full transition-all font-semibold flex items-center justify-center"
                >
                  Discover More
                </a>
              </div>
            </div>

          </div>
        </section>

        {/* Solutions (Overview of MVP value) */}
        <section id="solutions" className="relative px-6 py-32 border-t border-neutral-900 bg-neutral-950/20">
          <div className="max-w-6xl mx-auto">
            <div className="reveal text-center mb-20">
              <p className="text-xs text-emerald-450 font-semibold tracking-wider font-sans mb-3">// MVP Value Proposition</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-400 tracking-tight uppercase mb-6 font-sans">
                All-In-One Legal Intelligence Suite
              </h2>
              <p className="text-neutral-400 max-w-2xl mx-auto text-sm leading-relaxed font-light font-sans">
                Juris combines specialized statutory agents, contract risk mapping, verified advocate booking,
                and legal vaults to handle everyday Indian legal issues.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {FEATURES.map((f, i) => (
                <TiltCard
                  key={f.title}
                  className="stagger-item p-8 bg-[#030305]/60 backdrop-blur-md border border-neutral-900 rounded-xl hover:border-neutral-850 hover:bg-[#07070a]/90 transition-all duration-500 shadow-[0_15px_35px_rgba(0,0,0,0.65)] group relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500/0 to-transparent group-hover:via-cyan-500/30 transition-all duration-700" />
                  
                  <div className="flex justify-between items-start mb-6">
                    <span className="text-3xl">{f.icon}</span>
                    <span className="text-xs font-mono text-neutral-600">0{i + 1}</span>
                  </div>
                  <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3 group-hover:text-cyan-400 transition-colors font-sans">{f.title}</h3>
                  <p className="text-neutral-400 text-xs leading-relaxed font-light font-sans">{f.desc}</p>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>

        {/* 9 Specialist Agents Grid */}
        <section id="agents" className="relative px-6 py-32 border-t border-neutral-900">
          <div className="max-w-6xl mx-auto">
            <div className="reveal text-center mb-20">
              <p className="text-xs text-emerald-450 font-semibold tracking-wider font-sans mb-3">// 9 Specialist Agents</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-400 tracking-tight uppercase font-sans">
                Specialized Legal Intelligence
              </h2>
              <p className="text-neutral-400 max-w-xl mx-auto mt-4 text-sm font-light font-sans">
                Each agent is custom-trained to handle queries under specific Indian legal frameworks.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {AGENTS.map((agent) => (
                <TiltCard
                  key={agent.name}
                  className="stagger-item p-6 bg-[#030305]/60 backdrop-blur-md border border-neutral-900 rounded-xl text-center hover:border-neutral-800 transition-all duration-300 hover:bg-[#07070a] shadow-[0_10px_25px_rgba(0,0,0,0.5)] group relative"
                >
                  <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500/0 to-transparent group-hover:via-cyan-500/20 transition-all duration-700" />
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl">{agent.icon}</span>
                    <h3 className="text-xs font-semibold text-white group-hover:text-cyan-400 transition-colors font-sans">{agent.name}</h3>
                  </div>
                  <p className="text-neutral-400 text-[11px] leading-relaxed font-light font-sans">{agent.desc}</p>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>

        {/* Partners / Compliance Info */}
        <section className="relative px-6 py-24 border-y border-neutral-900/60 bg-[#000000]/40">
          <div className="max-w-6xl mx-auto text-center">
            <div className="reveal mb-12">
              <p className="text-xs text-emerald-450 font-semibold tracking-wider font-sans mb-3">// Compliance & Standards</p>
              <h2 className="text-xs font-bold text-neutral-450 uppercase tracking-[0.25em] font-sans">
                Built according to Indian constitutional standards
              </h2>
            </div>
            <div className="reveal-stagger flex flex-wrap justify-center gap-4">
              {PARTNERS.map((p) => (
                <span
                  key={p}
                  className="stagger-item px-6 py-3 bg-[#050508]/80 border border-neutral-900 rounded-full text-xs text-neutral-300 font-sans tracking-wide hover:text-white hover:border-neutral-700 transition-colors cursor-default"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Core Features Details */}
        <section id="features" className="relative px-6 py-32">
          <div className="max-w-6xl mx-auto">
            {/* Feature 01 */}
            <div className="reveal grid lg:grid-cols-2 gap-16 items-center mb-36">
              <div>
                <span className="text-xs text-emerald-450 font-semibold tracking-wider font-sans mb-4 block">// FEATURE 01 // RISK AUDITING</span>
                <h3 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-wider mb-6 leading-tight font-sans">
                  AI Contract Analyzer
                </h3>
                <p className="text-neutral-400 text-xs leading-relaxed mb-8 font-light max-w-lg font-sans">
                  Upload PDF or DOCX legal agreements. The analyzer parses clauses, benchmarks them against Indian acts, and assigns a risk score (0-100) with advice-neutral guidance.
                </p>
                <Link
                  to={ROUTES.CONTRACTS}
                  className="inline-flex px-6 py-3 bg-white hover:bg-neutral-200 text-black text-xs font-sans rounded-full transition-all font-bold"
                >
                  Analyze a Contract
                </Link>
              </div>
              <TiltCard className="stagger-item p-8 bg-[#030305]/60 backdrop-blur-md border border-neutral-900 rounded-xl relative overflow-hidden group shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500/0 to-transparent group-hover:via-cyan-500/20 transition-all duration-700" />
                <div className="space-y-4">
                  {[
                    { clause: 'Indemnity Provision', risk: 'High', color: 'border-red-900/60 text-red-400 bg-red-950/10' },
                    { clause: 'Termination Notice', risk: 'Medium', color: 'border-amber-900/60 text-amber-400 bg-amber-950/10' },
                    { clause: 'Governing Law', risk: 'Safe', color: 'border-emerald-900/60 text-emerald-400 bg-emerald-950/10' },
                    { clause: 'Force Majeure', risk: 'Safe', color: 'border-emerald-900/60 text-emerald-400 bg-emerald-950/10' },
                  ].map((item) => (
                    <div key={item.clause} className="flex items-center justify-between p-4 bg-neutral-950 border border-neutral-900 rounded-lg hover:border-neutral-850 transition-colors">
                      <span className="text-xs font-semibold text-neutral-300 font-sans">{item.clause}</span>
                      <span className={`text-[9px] font-mono uppercase tracking-widest px-3 py-1 border rounded-full ${item.color}`}>
                        {item.risk}
                      </span>
                    </div>
                  ))}
                </div>
              </TiltCard>
            </div>

            {/* Feature 02 */}
            <div className="reveal grid lg:grid-cols-2 gap-16 items-center mb-36">
              <div className="lg:order-2">
                <span className="text-xs text-emerald-450 font-semibold tracking-wider font-sans mb-4 block">// FEATURE 02 // CITATIONS</span>
                <h3 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-wider mb-6 leading-tight font-sans">
                  Source-Citated Legal Chat
                </h3>
                <p className="text-neutral-400 text-xs leading-relaxed mb-8 font-light max-w-lg font-sans">
                  Every answer provided by our 9 specialist RAG agents cites specific acts, sections, and High Court or Supreme Court precedents, providing verifiable compliance facts.
                </p>
                <Link
                  to={ROUTES.CHAT}
                  className="inline-flex px-6 py-3 bg-white hover:bg-neutral-200 text-black text-xs font-sans rounded-full transition-all font-bold"
                >
                  Chat with an Agent
                </Link>
              </div>
              <div className="lg:order-1 p-8 bg-[#030305]/60 border border-neutral-900 rounded-xl">
                <div className="space-y-4">
                  <div className="p-4 bg-neutral-900/40 rounded-lg border border-neutral-850">
                    <p className="text-xs text-neutral-400 leading-relaxed font-light font-sans">"Under Section 24 of the Real Estate Regulation Act (RERA), the promoter must return deposit within 45 days if construction delays exceed contract deadline."</p>
                    <p className="text-[10px] font-sans text-emerald-450 mt-2">// Citation: RERA Act 2016, Section 24</p>
                  </div>
                  <div className="p-4 bg-neutral-900/40 rounded-lg border border-neutral-850">
                    <p className="text-xs text-neutral-400 leading-relaxed font-light font-sans">"The Information Technology Act (Section 66D) provides punishment of up to 3 years imprisonment for personation-based cheating online."</p>
                    <p className="text-[10px] font-sans text-emerald-450 mt-2">// Citation: IT Act 2000, Section 66D</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Feature 03 */}
            <div className="reveal grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <span className="text-xs text-emerald-450 font-semibold tracking-wider font-sans mb-4 block">// FEATURE 03 // BOOKING & VAULT</span>
                <h3 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-wider mb-6 leading-tight font-sans">
                  Advocate Marketplace & Vault
                </h3>
                <p className="text-neutral-400 text-xs leading-relaxed mb-8 font-light max-w-lg font-sans">
                  Transition from AI audit summaries to booking certified High Court advocates. Store generated notices, RTI forms, or agreements securely in the Legal Vault with expiry notifications.
                </p>
                <Link
                  to={ROUTES.LAWYERS}
                  className="inline-flex px-6 py-3 bg-white hover:bg-neutral-200 text-black text-xs font-sans rounded-full transition-all font-bold"
                >
                  Browse Lawyers
                </Link>
              </div>
              <TiltCard className="stagger-item p-8 bg-[#030305]/60 backdrop-blur-md border border-neutral-900 rounded-xl relative overflow-hidden group shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500/0 to-transparent group-hover:via-cyan-500/20 transition-all duration-700" />
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full border border-neutral-855 bg-neutral-900/60 flex items-center justify-center text-lg shadow-[0_0_15px_rgba(255,255,255,0.03)]">
                    ⚖️
                  </div>
                  <div>
                    <p className="font-bold text-white text-xs uppercase tracking-widest font-sans">Adv. Rahul Mehta</p>
                    <p className="text-[10px] text-neutral-500 mt-0.5 font-sans">Delhi High Court Advocate</p>
                  </div>
                  <span className="ml-auto text-[10px] font-sans text-emerald-450 bg-emerald-950/20 border border-emerald-900/40 px-3 py-1 rounded-full">
                    Available
                  </span>
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed font-light border-t border-neutral-900 pt-4 mt-2 font-sans">
                  Specialties: Property Disputes, cyber complaints, rent control acts.
                </p>
              </TiltCard>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="relative px-6 py-32 border-t border-neutral-900">
          <div className="max-w-6xl mx-auto">
            <div className="reveal text-center mb-20">
              <p className="text-xs text-emerald-450 font-semibold tracking-wider font-sans mb-3">// Project Scope Metrics</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-400 tracking-tight uppercase font-sans">
                Juris Core Coverage
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {STATS.map((stat) => (
                <TiltCard
                  key={stat.label}
                  className="stagger-item text-center p-8 bg-[#030305]/60 border border-neutral-900 rounded-xl hover:border-neutral-800 transition-colors"
                >
                  <p className="text-4xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-neutral-100 to-neutral-500 mb-3 font-sans">{stat.value}</p>
                  <p className="text-[11px] text-neutral-500 font-sans font-medium">{stat.label}</p>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="relative px-6 py-32 border-t border-neutral-900 bg-neutral-950/20">
          <div className="max-w-6xl mx-auto">
            <div className="reveal text-center mb-20">
              <p className="text-xs text-emerald-450 font-semibold tracking-wider font-sans mb-3">// Testimonials</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-400 tracking-tight uppercase font-sans">
                Real Impact Stories
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((t) => (
                <TiltCard
                  key={t.name}
                  className="stagger-item p-8 bg-[#030305]/60 border border-neutral-900 rounded-xl hover:border-neutral-700 hover:bg-[#07070a]/90 transition-all duration-300 shadow-[0_15px_30px_rgba(0,0,0,0.6)]"
                >
                  <p className="text-neutral-350 leading-relaxed mb-8 text-xs font-light font-sans">&ldquo;{t.quote}&rdquo;</p>
                  <div className="border-t border-neutral-900 pt-4">
                    <p className="font-bold text-white text-xs uppercase tracking-widest font-sans">{t.name}</p>
                    <p className="text-[10px] text-neutral-500 mt-1 font-sans">{t.role}</p>
                  </div>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="relative px-6 py-32 border-t border-neutral-900">
          <div className="max-w-6xl mx-auto">
            <div className="reveal text-center mb-20">
              <p className="text-xs text-emerald-450 font-semibold tracking-wider font-sans mb-3">// Pricing</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-400 tracking-tight uppercase font-sans">
                Plans for every scale.
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {PLANS.map((plan) => (
                <TiltCard
                  key={plan.name}
                  highlighted={plan.highlighted}
                  className={`stagger-item p-8 rounded-xl border transition-all duration-500 shadow-[0_20px_45px_rgba(0,0,0,0.65)] ${
                    plan.highlighted
                      ? 'bg-[#08080c]/90 border-neutral-750 text-white scale-[1.02] shadow-[0_15px_35px_rgba(255,255,255,0.025)]'
                      : 'bg-[#030305]/60 border-neutral-900 hover:border-neutral-800'
                  }`}
                >
                  <h3 className="text-sm font-bold uppercase tracking-wider mb-2 text-white font-sans">
                    {plan.name}
                  </h3>
                  <p className="text-[11px] text-neutral-500 mb-6 font-light font-sans">
                    {plan.desc}
                  </p>
                  <div className="mb-8">
                    <span className="text-4xl font-black text-white font-sans">
                      {plan.price}
                    </span>
                    {plan.period && (
                      <span className="text-xs text-neutral-500 font-sans font-medium ml-1">
                        {plan.period}
                      </span>
                    )}
                  </div>
                  <ul className="space-y-4 mb-8 border-t border-neutral-900 pt-6">
                    {plan.features.map((f) => (
                      <li
                        key={f}
                        className="text-xs flex items-start gap-3 text-neutral-400 font-light font-sans"
                      >
                        <span className="text-emerald-500">✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={ROUTES.SIGNUP}
                    className={`block text-center py-3.5 rounded-full text-xs font-sans font-bold transition-all ${
                      plan.highlighted
                        ? 'bg-white text-black hover:bg-neutral-200'
                        : 'border border-neutral-800 text-white hover:bg-neutral-900'
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </TiltCard>
              ))}
            </div>
          </div>
        </section>

        {/* Seamless Outro (CTA + Footer combined in one viewport) */}
        <section className="relative px-12 pt-44 pb-16 bg-transparent flex flex-col justify-between min-h-[92vh]">
          <div className="max-w-[1440px] w-full mx-auto flex-1 flex flex-col justify-between">
            {/* CTA Group (Left aligned to match reference) */}
            <div className="text-left space-y-10 my-auto max-w-4xl stagger-item">
              <h2 className="text-5xl sm:text-7xl md:text-[80px] font-light text-white tracking-tight mb-10 font-sans leading-[1.08]">
                Grow with Juris.
                <br />
                Start your journey today.
              </h2>
              <div className="flex flex-wrap gap-4 justify-start">
                <Link
                  to={ROUTES.SIGNUP}
                  className="pl-6 pr-2 py-2 bg-white hover:bg-neutral-200 text-black text-xs font-sans rounded-full transition-all font-semibold flex items-center gap-4 group shadow-lg"
                >
                  Get Started
                  <span className="w-8 h-8 rounded-full bg-black flex items-center justify-center text-white transition-transform group-hover:translate-x-0.5">
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  </span>
                </Link>
                <Link
                  to={ROUTES.CHAT}
                  className="px-8 py-3.5 bg-[#121318]/60 hover:bg-[#181920]/80 text-white border border-neutral-850 hover:border-neutral-750 text-xs font-sans rounded-full transition-all font-semibold flex items-center justify-center"
                >
                  Learn More
                </Link>
              </div>
            </div>

            {/* Footer Group */}
            <div className="w-full mt-24">
              <div className="flex flex-col md:flex-row justify-between items-end gap-12">
                {/* Left side */}
                <div className="space-y-4 text-left">
                  <Link to={ROUTES.HOME} className="text-3xl font-medium text-white font-sans tracking-tight block">
                    Juris
                  </Link>
                  <a href="mailto:contact@juris.in" className="text-sm text-neutral-400 hover:text-white transition-colors block">
                    contact@juris.in
                  </a>
                </div>

                {/* Right side link columns */}
                <div className="flex gap-20 text-left">
                  <div>
                    <h4 className="text-sm font-semibold text-white mb-6 font-sans">Menu</h4>
                    <ul className="space-y-4">
                      {NAV_LINKS.map((link) => (
                        <li key={link.href}>
                          <a href={link.href} className="text-sm text-neutral-400 hover:text-white transition-colors font-sans font-light">
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-white mb-6 font-sans">Connect</h4>
                    <ul className="space-y-4">
                      {['LinkedIn', 'Twitter', 'Facebook'].map((s) => (
                        <li key={s}>
                          <a href="#" className="text-sm text-neutral-400 hover:text-white transition-colors font-sans font-light">
                            {s}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              
              {/* Subtle legal disclaimer at the bottom */}
              <div className="mt-16 pt-8 border-t border-neutral-900/25 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-xs text-neutral-500 font-sans">© 2026 Juris. All rights reserved.</p>
                <p className="text-[10px] font-sans text-neutral-600 max-w-xl text-center sm:text-right leading-relaxed">
                  Disclaimer: Juris provides automated legal information guidance under Indian codes. It does not provide formal legal advice or representation, and is not a substitute for a licensed attorney or advocate.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Landing;
