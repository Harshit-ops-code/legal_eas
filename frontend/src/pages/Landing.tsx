import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { motion } from 'framer-motion';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { ROUTES } from '../constants/routes';
import ThreeDAsset from '../components/ui/ThreeDAsset';
import CustomCursor from '../components/ui/CustomCursor';
import KineticGrid from '../components/ui/KineticGrid';

gsap.registerPlugin(ScrollTrigger);

const Landing: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const horizontalSectionRef = useRef<HTMLDivElement>(null);
  const pinWrapperRef = useRef<HTMLDivElement>(null);
  const elementsRef = useRef<HTMLDivElement>(null);
  const blob1Ref = useRef<HTMLDivElement>(null);
  const blob2Ref = useRef<HTMLDivElement>(null);
  const blob3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Parallax Blobs scroll listener
    const handleScrollParallax = () => {
      const scrollY = window.scrollY;
      
      if (blob1Ref.current) {
        blob1Ref.current.style.transform = `translateY(${scrollY * 0.14}px) rotate(${scrollY * 0.01}deg)`;
      }
      if (blob2Ref.current) {
        blob2Ref.current.style.transform = `translateY(${scrollY * -0.08}px) translateX(${scrollY * 0.04}px)`;
      }
      if (blob3Ref.current) {
        blob3Ref.current.style.transform = `translateY(${scrollY * 0.06}px) scale(${1 + Math.sin(scrollY * 0.001) * 0.03})`;
      }
    };

    window.addEventListener('scroll', handleScrollParallax, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollParallax);
  }, []);



  useEffect(() => {
    // Horizontal Scroll Panel Pinning
    if (horizontalSectionRef.current && pinWrapperRef.current) {
      gsap.to(horizontalSectionRef.current, {
        x: () => -(horizontalSectionRef.current!.scrollWidth - window.innerWidth),
        ease: 'none',
        scrollTrigger: {
          trigger: pinWrapperRef.current,
          pin: true,
          scrub: 1.0,
          start: 'top top',
          end: () => `+=${horizontalSectionRef.current!.scrollWidth - window.innerWidth}`,
          invalidateOnRefresh: true,
        },
      });

      // Animate background colors on pin scroll
      gsap.to(pinWrapperRef.current, {
        backgroundColor: '#210124',
        scrollTrigger: {
          trigger: pinWrapperRef.current,
          start: 'top center',
          end: 'bottom center',
          scrub: true,
        }
      });
    }

    // Dynamic scroll reveals
    if (elementsRef.current) {
      const items = elementsRef.current.querySelectorAll('.scroll-reveal');
      items.forEach((item) => {
        gsap.fromTo(
          item,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: item,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }

    // GSAP Card Fanning & Parallax in the Hero Section
    const heroCard = document.querySelector('.hero-dashboard-card');
    const heroScore = document.querySelector('.hero-score-card');
    const heroFlag = document.querySelector('.hero-flag-card');

    if (heroCard && heroScore && heroFlag) {
      // 3D ScrollTrigger Explosions (Starts immediately on scroll and completes in 700px)
      gsap.to(heroScore, {
        y: -320,
        x: 380,
        rotate: 150,
        scale: 0.5,
        opacity: 0,
        transformPerspective: 1000,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=700',
          scrub: true
        }
      });
      
      gsap.to(heroFlag, {
        y: 350,
        x: -350,
        rotate: -120,
        scale: 1.4,
        opacity: 0,
        transformPerspective: 1000,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=700',
          scrub: true
        }
      });

      gsap.to(heroCard, {
        y: 220,
        rotateY: 65,
        rotateX: 25,
        scale: 0.65,
        opacity: 0,
        transformPerspective: 1000,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=700',
          scrub: true
        }
      });
    }

    // Interactive 3D Cursor Parallax
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const xPos = (clientX / window.innerWidth) - 0.5;
      const yPos = (clientY / window.innerHeight) - 0.5;

      gsap.to('.hero-card-inner', {
        duration: 0.8,
        x: xPos * 40,
        y: yPos * 40,
        rotateY: xPos * 25,
        rotateX: -yPos * 25,
        ease: 'power2.out',
        overwrite: 'auto'
      });

      gsap.to('.hero-score-inner', {
        duration: 0.8,
        x: xPos * 70,
        y: yPos * 70,
        rotateY: xPos * 35,
        rotateX: -yPos * 35,
        ease: 'power2.out',
        overwrite: 'auto'
      });

      gsap.to('.hero-flag-inner', {
        duration: 0.8,
        x: xPos * 60,
        y: yPos * 60,
        rotateY: xPos * 30,
        rotateX: -yPos * 30,
        ease: 'power2.out',
        overwrite: 'auto'
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        damping: 25,
        stiffness: 100
      }
    }
  };

  return (
    <div 
      ref={containerRef} 
      className="relative min-h-screen text-[#5E244E] bg-transparent overflow-x-hidden font-sans transition-colors duration-1000"
    >
      {/* 3D WebGL Background Canvas */}
      <ThreeDAsset />
      
      {/* Modern Parallax Background Blobs & Grid System */}
      <div 
        id="bg-root-container" 
        className="fixed inset-0 -z-10 overflow-hidden pointer-events-none transition-colors duration-1000 bg-[#FAF9F5]"
      >
        {/* Parallax Blobs */}
        <div 
          ref={blob1Ref}
          className="absolute w-[550px] h-[550px] rounded-full bg-gradient-to-tr from-[#AA1C41]/10 to-[#E68457]/15 blur-[130px] opacity-40 transition-transform duration-75 ease-out"
          style={{ top: '10%', right: '10%' }}
        />
        <div 
          ref={blob2Ref}
          className="absolute w-[650px] h-[650px] rounded-full bg-gradient-to-tr from-[#FFE8B4]/70 to-[#E68457]/15 blur-[150px] opacity-45 transition-transform duration-75 ease-out"
          style={{ bottom: '15%', left: '5%' }}
        />
        <div 
          ref={blob3Ref}
          className="absolute w-[450px] h-[450px] rounded-full bg-gradient-to-tr from-[#AA1C41]/5 to-[#5E244E]/10 blur-[110px] opacity-25 transition-transform duration-75 ease-out"
          style={{ top: '55%', right: '30%' }}
        />

        {/* Faint dot matrix vector overlay */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `radial-gradient(#5E244E 1.2px, transparent 1.2px)`,
            backgroundSize: '28px 28px',
          }}
        />
      </div>

      <CustomCursor />

      {/* Structural layout vertical lines */}
      <div className="absolute inset-y-0 left-6 md:left-12 lg:left-24 w-[1px] bg-[#5E244E]/[0.03] pointer-events-none" />
      <div className="absolute inset-y-0 right-6 md:right-12 lg:right-24 w-[1px] bg-[#5E244E]/[0.03] pointer-events-none" />

      {/* Floating Navigation */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-55 flex items-center justify-between w-[92%] max-w-6xl px-8 py-4 bg-white/75 border border-[#5E244E]/0.08 rounded-2xl backdrop-blur-xl shadow-md shadow-[#5E244E]/[0.02]">
        <div className="flex items-center gap-3">
          <svg className="w-5 h-5 text-[#AA1C41]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
          <span className="text-xs font-black uppercase tracking-[0.25em] text-[#5E244E]">
            JURIS
          </span>
        </div>

        <div className="flex items-center gap-8">
          <Link
            to={ROUTES.LOGIN}
            className="text-[10px] font-bold uppercase tracking-widest text-[#5E244E]/80 hover:text-[#5E244E] transition-colors duration-200"
          >
            Sign In
          </Link>
          <Link
            to={ROUTES.SIGNUP}
            className="px-5 py-2.5 bg-[#AA1C41] hover:bg-[#871431] text-white text-[10px] font-black uppercase tracking-widest rounded-xl transition-all duration-200 shadow-md shadow-[#AA1C41]/25"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Main Content Sections wrapper */}
      <div ref={elementsRef}>
        {/* Section 1: Hero (Clean split grid layout with Kinetic Grid) */}
        {/* Section 1: Hero (Centered Spacious Typography) */}
        <section className="relative min-h-[90vh] flex items-center justify-center px-6 md:px-12 lg:px-24 max-w-5xl mx-auto pt-36 pb-20 border-b border-[#5E244E]/[0.04]">
          
          <motion.div 
            className="flex flex-col items-center text-center max-w-4xl z-10"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div 
              className="inline-flex items-center gap-2 px-3 py-1 bg-[#FFE8B4]/70 border border-[#E68457]/30 rounded-full text-[9px] font-bold uppercase tracking-[0.15em] text-[#AA1C41] mb-8"
              variants={itemVariants}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#AA1C41] animate-ping" />
              India's First AI-Powered Legal Platform
            </motion.div>

            <motion.h1 
              className="text-4xl sm:text-6xl md:text-7xl font-extrabold uppercase tracking-tight leading-[1.05] text-[#5E244E] mb-8"
              variants={itemVariants}
            >
              JURIS /<br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#AA1C41] via-[#E68457] to-[#5E244E]">
                AI Legal Layer.
              </span>
            </motion.h1>

            <motion.p 
              className="text-sm sm:text-base text-[#5E244E]/75 max-w-2xl leading-relaxed mb-12"
              variants={itemVariants}
            >
              A specialized compliance intelligence layer built on Indian statutory law. Streamline contract auditing, mitigate dispute risk, and collaborate securely with corporate counsel.
            </motion.p>

            <motion.div className="flex gap-4 justify-center" variants={itemVariants}>
              <Link
                to={ROUTES.SIGNUP}
                className="px-8 py-4 bg-[#AA1C41] hover:bg-[#871431] text-white text-[10px] font-black uppercase tracking-widest rounded-xl transition-all duration-200 shadow-lg shadow-[#AA1C41]/15"
              >
                Create Account
              </Link>
              <Link
                to={ROUTES.CHAT}
                className="px-8 py-4 bg-white border border-[#5E244E]/12 hover:border-[#5E244E]/25 text-[#5E244E] text-[10px] font-bold uppercase tracking-widest rounded-xl shadow-sm transition-all duration-200"
              >
                Consult Agent
              </Link>
            </motion.div>
          </motion.div>

          {/* Interactive Scroll Helper */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10 animate-bounce">
            <span className="text-[8px] font-bold uppercase tracking-[0.25em] text-[#5E244E]/50">Scroll to Explore</span>
            <div className="w-[1px] h-6 bg-[#5E244E]/30" />
          </div>
        </section>

        {/* Section 2: Horizontal Pin Deck (Full bleed backdrop, premium responsive layout) */}
        <div ref={pinWrapperRef} className="relative w-full overflow-hidden bg-[#0f0412] transition-colors duration-1000">
          <div ref={horizontalSectionRef} className="flex h-screen w-[300vw]">
            
            {/* Panel 1: AI Agents Showcase (Obsidian & Purple Neon Theme) */}
            <div className="horizontal-panel flex-shrink-0 w-screen h-screen flex items-center justify-center px-8 md:px-16 lg:px-24 text-white relative">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(117,13,55,0.15),transparent_45%)]" />
              <div className="grid lg:grid-cols-12 gap-12 max-w-6xl w-full items-center z-10">
                
                {/* Left Text details */}
                <div className="lg:col-span-5 flex flex-col items-start text-left">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#b3dec1] mb-4">01 / Specialist Agents</span>
                  <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight leading-[1.05] mb-6">
                    NINE ADVANCED<br />
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#b3dec1] to-[#750d37]">AI ADVOCATES.</span>
                  </h2>
                  <p className="text-xs text-[#dbf9f0]/85 max-w-sm leading-relaxed mb-8">
                    Each agent specializes in a distinct legal branch—trained directly on official acts and Supreme Court judgments to audit clauses with professional precision.
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {['Criminal (BNS)', 'IT Act 2000', 'Tenancy Code', 'Corporate', 'Tax Code'].map((tag, idx) => (
                      <span key={idx} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[9px] font-bold uppercase tracking-wider text-[#dbf9f0]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right Interactive Agent Grid Mockup */}
                <div className="lg:col-span-7 grid grid-cols-2 gap-4 max-w-lg w-full">
                  {[
                    { title: 'BNS Criminal Agent', sub: 'Bharatiya Nyaya Sanhita', desc: 'Active mapping of penalties, bail scenarios, and procedural timeline audits.', color: 'from-[#750d37]/25 to-purple-950/20', border: 'border-[#750d37]/45' },
                    { title: 'Cyber Security Agent', sub: 'Information Technology Act', desc: 'Checks data protection standards, FDI limits, and Section 66A exceptions.', color: 'from-emerald-950/30 to-[#0f0412]/40', border: 'border-emerald-500/25' },
                    { title: 'Tenancy & Lease Agent', sub: 'Model Tenancy Act', desc: 'Audits escalation rates, unilateral termination traps, and security deposits.', color: 'from-blue-950/25 to-[#0f0412]/40', border: 'border-blue-500/25' },
                    { title: 'Corporate Compliance', sub: 'Companies Act 2013', desc: 'Validates fiduciary duties, share transfer clauses, and governance rules.', color: 'from-amber-950/20 to-[#0f0412]/40', border: 'border-amber-500/20' }
                  ].map((agent, i) => (
                    <div key={i} className={`p-5 rounded-2xl bg-gradient-to-br ${agent.color} border ${agent.border} backdrop-blur-xl shadow-xl hover:translate-y-[-4px] transition-transform duration-300`}>
                      <div className="w-1.5 h-1.5 rounded-full bg-[#b3dec1] mb-3 animate-ping" />
                      <h4 className="text-[11px] font-extrabold uppercase text-white tracking-wider mb-1">{agent.title}</h4>
                      <span className="text-[8px] font-bold uppercase text-[#b3dec1] tracking-widest block mb-2">{agent.sub}</span>
                      <p className="text-[9px] text-[#dbf9f0]/70 leading-normal">{agent.desc}</p>
                    </div>
                  ))}
                </div>

              </div>
            </div>

            {/* Panel 2: Auditing Pipeline Showcase (Emerald Dark Theme) */}
            <div className="horizontal-panel flex-shrink-0 w-screen h-screen flex items-center justify-center px-8 md:px-16 lg:px-24 text-white relative bg-[#04120e]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(76,175,80,0.08),transparent_50%)]" />
              <div className="grid lg:grid-cols-12 gap-12 max-w-6xl w-full items-center z-10">
                
                {/* Left Text details */}
                <div className="lg:col-span-5 flex flex-col items-start text-left">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#b3dec1] mb-4">02 / Auditing Pipeline</span>
                  <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight leading-[1.05] mb-6">
                    A COMPREHENSIVE<br />
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#b3dec1] to-[#dbf9f0]">AUDITING ENGINE.</span>
                  </h2>
                  <p className="text-xs text-[#dbf9f0]/85 max-w-sm leading-relaxed mb-8">
                    Upload documents to run deep AST token scans. Juris isolates clauses, highlights regulatory conflicts, and registers a tamper-proof cryptographic audit trail.
                  </p>
                  <div className="flex gap-4 items-center">
                    <div className="text-center p-3 bg-white/5 border border-white/15 rounded-xl min-w-[70px]">
                      <div className="text-base font-black text-[#b3dec1]">89ms</div>
                      <div className="text-[7px] uppercase font-bold text-white/50 tracking-wider">Avg Latency</div>
                    </div>
                    <div className="text-center p-3 bg-[#b3dec1]/10 border border-[#b3dec1]/20 rounded-xl min-w-[70px]">
                      <div className="text-base font-black text-[#b3dec1]">99.8%</div>
                      <div className="text-[7px] uppercase font-bold text-[#b3dec1] tracking-wider">Accuracy</div>
                    </div>
                  </div>
                </div>

                {/* Right Interactive Pipeline Pipeline Map */}
                <div className="lg:col-span-7 flex flex-col gap-4 max-w-lg w-full">
                  {[
                    { num: '01', title: 'Clause Segmentation', desc: 'Drag-and-drop contract file is parsed and tokenized into distinct legal provisions.', status: 'Completed', color: 'bg-emerald-500/10 border-emerald-500/35' },
                    { num: '02', title: 'Statute Conflict Check', desc: 'Our AI compares provisions with active acts, highlighting anomalies.', status: 'Processing', color: 'bg-white/5 border-white/15' },
                    { num: '03', title: 'Precedent Alignment', desc: 'References Supreme Court decisions to score overall liability risk.', status: 'Queued', color: 'bg-white/5 border-white/5 opacity-55' },
                    { num: '04', title: 'Audit Seal Registry', desc: 'Generates a secure cryptographic verification seal logged on ledger.', status: 'Queued', color: 'bg-white/5 border-white/5 opacity-55' }
                  ].map((step, idx) => (
                    <div key={idx} className={`p-4 rounded-xl border flex items-center justify-between gap-4 backdrop-blur-xl ${step.color} transition-all duration-300 hover:border-emerald-500/40`}>
                      <div className="flex items-center gap-4">
                        <span className="text-[12px] font-black text-[#b3dec1] bg-white/5 px-2.5 py-1.5 rounded-lg border border-white/10">{step.num}</span>
                        <div className="text-left">
                          <h4 className="text-[10px] font-extrabold uppercase tracking-wide text-white">{step.title}</h4>
                          <p className="text-[9px] text-[#dbf9f0]/60 max-w-sm">{step.desc}</p>
                        </div>
                      </div>
                      <span className={`px-2 py-0.5 rounded text-[7px] font-black uppercase tracking-wider ${
                        step.status === 'Completed' ? 'bg-[#dbf9f0] text-emerald-900' :
                        step.status === 'Processing' ? 'bg-emerald-500/20 text-[#b3dec1] animate-pulse border border-emerald-500/30' :
                        'bg-white/5 text-white/40'
                      }`}>
                        {step.status}
                      </span>
                    </div>
                  ))}
                </div>

              </div>
            </div>

            {/* Panel 3: Advocate Escrow & Consultation (Burgundy Dark Theme) */}
            <div className="horizontal-panel flex-shrink-0 w-screen h-screen flex items-center justify-center px-8 md:px-16 lg:px-24 text-white relative bg-[#1a030d]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(117,13,55,0.2),transparent_45%)]" />
              <div className="grid lg:grid-cols-12 gap-12 max-w-6xl w-full items-center z-10">
                
                {/* Left Text details */}
                <div className="lg:col-span-5 flex flex-col items-start text-left">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#b3dec1] mb-4">03 / Consultation</span>
                  <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight leading-[1.05] mb-6">
                    DIRECT ADVOCATE<br />
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#b3dec1] to-[#750d37]">HIGH COURT ESCROW.</span>
                  </h2>
                  <p className="text-xs text-[#dbf9f0]/85 max-w-sm leading-relaxed mb-8">
                    Need official confirmation? Book direct video consulting slots with certified High Court advocates and legal counselors from our vetted national network.
                  </p>
                  <Link
                    to={ROUTES.CHAT}
                    className="px-6 py-3.5 bg-white text-[#1a030d] hover:bg-[#dbf9f0] text-[9px] font-black uppercase tracking-widest rounded-xl transition-all duration-200 shadow-xl shadow-black/30"
                  >
                    Consult Advocate
                  </Link>
                </div>

                {/* Right Interactive Vetted Advocates List */}
                <div className="lg:col-span-7 flex gap-4 max-w-lg w-full">
                  {[
                    { name: 'Adv. Arundhati Roy', court: 'Senior Counsel, Delhi High Court', special: 'Corporate Arbitrage, Cyber Disputes', audits: '1,240+ Audits Completed', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150&h=150&fit=crop' },
                    { name: 'Adv. Vikramaditya Sen', court: 'Advocate-on-Record, Supreme Court', special: 'Constitutional Law, Property Regulations', audits: '950+ Audits Completed', image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=150&h=150&fit=crop' }
                  ].map((advocate, i) => (
                    <div key={i} className="flex-1 p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-2xl flex flex-col justify-between hover:border-[#750d37]/45 transition-colors duration-300">
                      <div>
                        <div className="flex items-center gap-3.5 mb-4">
                          <img src={advocate.image} alt={advocate.name} className="w-12 h-12 rounded-xl object-cover border border-white/20" />
                          <div className="text-left">
                            <h4 className="text-[11px] font-extrabold uppercase tracking-wide text-white">{advocate.name}</h4>
                            <span className="text-[7.5px] font-bold uppercase tracking-wider text-[#b3dec1] block">{advocate.court}</span>
                          </div>
                        </div>
                        <div className="space-y-2 text-left mb-6">
                          <div className="text-[8px] font-bold text-white/40 uppercase tracking-widest">Focus Areas</div>
                          <p className="text-[9px] text-[#dbf9f0]/75 leading-relaxed">{advocate.special}</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-white/5">
                        <span className="text-[7.5px] font-black uppercase text-white/55 tracking-wider">{advocate.audits}</span>
                        <span className="px-2 py-0.5 bg-[#dbf9f0]/10 border border-[#b3dec1]/20 text-[7px] font-extrabold text-[#b3dec1] rounded uppercase">Available</span>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </div>

          </div>
        </div>
        {/* Section 3: Extra Info - Workflow Pipeline */}
        <section className="scroll-reveal relative max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-28 border-b border-[#5E244E]/[0.04]">
          <div className="max-w-3xl">
            <span className="text-[9px] font-black uppercase tracking-[0.25em] text-[#AA1C41] block mb-4">
              Integrated Workflow
            </span>
            <h3 className="text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#5E244E] mb-8">
              Analyze, flags, and legal sign-off in a single sweep.
            </h3>
            <p className="text-xs sm:text-sm text-[#5E244E]/75 leading-relaxed mb-12">
              Juris digitizes the entire legal workflow by mapping documents to their respective legal provisions, raising flags where clauses violate active acts, and connecting you to council for formal verification.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { num: '01', title: 'Upload & Parse', desc: 'Drag-and-drop any contract draft. Juris immediately segments sections and maps them against Indian acts.' },
              { num: '02', title: 'Audit Risks', desc: 'Our specialized compliance engine highlights high and medium risk liabilities based on Supreme Court precedents.' },
              { num: '03', title: 'Consult Lawyers', desc: 'Secure direct bookings with High Court specialists to audit, review, and clear flagged risks.' },
              { num: '04', title: 'Audit Seal', desc: 'Receive a cryptographic verification hash to attach to your finalized compliance ledger.' },
            ].map((step, i) => (
              <div key={i} className="p-6 bg-white border border-[#5E244E]/0.08 rounded-2xl shadow-sm hover:border-[#AA1C41]/35 hover:shadow-md hover:shadow-[#5E244E]/[0.02] transition-all duration-300">
                <span className="text-xl font-black text-[#AA1C41]/30 block mb-4">{step.num}</span>
                <h5 className="text-[11px] font-black uppercase text-[#5E244E] mb-2">{step.title}</h5>
                <p className="text-[10px] text-[#5E244E]/70 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 4: Bento Grid Features */}
        <section className="scroll-reveal relative max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-28 border-b border-[#5E244E]/[0.04]">
          <div className="max-w-3xl mb-16">
            <span className="text-[9px] font-black uppercase tracking-[0.25em] text-[#AA1C41] block mb-4">
              Capability Matrix
            </span>
            <h3 className="text-2xl sm:text-4xl font-extrabold uppercase tracking-tight text-[#5E244E]">
              Engineered for strict statutory compliance.
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Box 1 (Large - 2 cols on md) */}
            <div className="md:col-span-2 p-8 bg-white border border-[#5E244E]/0.08 rounded-2xl shadow-sm hover:border-[#AA1C41]/30 hover:shadow-md hover:shadow-[#5E244E]/[0.02] transition-all duration-300 flex flex-col justify-between group">
              <div>
                <span className="text-[9px] font-black uppercase tracking-widest text-[#AA1C41] bg-[#AA1C41]/5 px-2.5 py-1 rounded-full">Precedent Analyzer</span>
                <h4 className="text-lg sm:text-xl font-black uppercase text-[#5E244E] mt-6 mb-3">Supreme Court Database Mapping</h4>
                <p className="text-[11px] text-[#5E244E]/70 max-w-lg leading-relaxed">
                  Juris cross-checks liability and indemnity provisions against historical rulings, helping corporate firms evaluate litigation risks.
                </p>
              </div>
              <div className="mt-8 flex justify-end">
                <span className="text-[9px] font-bold uppercase tracking-wider text-[#AA1C41] group-hover:translate-x-1.5 transition-transform duration-300">Explore Precedents →</span>
              </div>
            </div>

            {/* Box 2 (Small - 1 col) */}
            <div className="p-8 bg-white border border-[#5E244E]/0.08 rounded-2xl shadow-sm hover:border-[#AA1C41]/30 hover:shadow-md hover:shadow-[#5E244E]/[0.02] transition-all duration-300 flex flex-col justify-between group">
              <div>
                <span className="text-[9px] font-black uppercase tracking-widest text-[#AA1C41] bg-[#AA1C41]/5 px-2.5 py-1 rounded-full">Secure Audit</span>
                <h4 className="text-lg sm:text-xl font-black uppercase text-[#5E244E] mt-6 mb-3">Tamper-Proof Audit Trails</h4>
                <p className="text-[11px] text-[#5E244E]/70 leading-relaxed">
                  Final compliance checks are logged onto a cryptographic audit ledger for absolute reporting authenticity.
                </p>
              </div>
              <div className="mt-8 flex justify-end">
                <span className="text-[9px] font-bold uppercase tracking-wider text-[#AA1C41] group-hover:translate-x-1.5 transition-transform duration-300">Audit Spec →</span>
              </div>
            </div>

            {/* Box 3 (Small - 1 col) */}
            <div className="p-8 bg-white border border-[#5E244E]/0.08 rounded-2xl shadow-sm hover:border-[#AA1C41]/30 hover:shadow-md hover:shadow-[#5E244E]/[0.02] transition-all duration-300 flex flex-col justify-between group">
              <div>
                <span className="text-[9px] font-black uppercase tracking-widest text-[#AA1C41] bg-[#AA1C41]/5 px-2.5 py-1 rounded-full">Real-Time Sync</span>
                <h4 className="text-lg sm:text-xl font-black uppercase text-[#5E244E] mt-6 mb-3">Live Document Workspaces</h4>
                <p className="text-[11px] text-[#5E244E]/70 leading-relaxed">
                  Collaborate directly with advocates and partners in a secure compliance vault with version tracking.
                </p>
              </div>
              <div className="mt-8 flex justify-end">
                <span className="text-[9px] font-bold uppercase tracking-wider text-[#AA1C41] group-hover:translate-x-1.5 transition-transform duration-300">View Workspaces →</span>
              </div>
            </div>

            {/* Box 4 (Large - 2 cols on md) */}
            <div className="md:col-span-2 p-8 bg-white border border-[#5E244E]/0.08 rounded-2xl shadow-sm hover:border-[#AA1C41]/30 hover:shadow-md hover:shadow-[#5E244E]/[0.02] transition-all duration-300 flex flex-col justify-between group">
              <div>
                <span className="text-[9px] font-black uppercase tracking-widest text-[#AA1C41] bg-[#AA1C41]/5 px-2.5 py-1 rounded-full">Advocate Shield</span>
                <h4 className="text-lg sm:text-xl font-black uppercase text-[#5E244E] mt-6 mb-3">Verified High Court Sign-off</h4>
                <p className="text-[11px] text-[#5E244E]/70 max-w-lg leading-relaxed">
                  Invite corporate counsel to review flags, resolve ambiguities, and apply formal digital sign-offs to agreements.
                </p>
              </div>
              <div className="mt-8 flex justify-end">
                <span className="text-[9px] font-bold uppercase tracking-wider text-[#AA1C41] group-hover:translate-x-1.5 transition-transform duration-300">Book Counsel →</span>
              </div>
            </div>

          </div>
        </section>

        {/* Rich Footer */}
        <footer className="w-full bg-[#FFE8B4]/90 border-t border-[#5E244E]/15 py-16 px-6 md:px-12 lg:px-24 text-[#5E244E] relative z-20">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-16">
              {/* Column 1: Brand details */}
              <div className="md:col-span-5 flex flex-col items-start">
                <div className="flex items-center gap-2 mb-6">
                  <svg className="w-5 h-5 text-[#AA1C41]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                  <span className="text-xs font-black uppercase tracking-[0.2em] text-[#5E244E]">
                    JURIS
                  </span>
                </div>
                <p className="text-[11px] text-[#5E244E]/65 leading-relaxed max-w-sm">
                  A specialized compliance intelligence layer built on Indian statutory law. Streamline contract auditing, mitigate dispute risk, and collaborate securely with corporate counsel.
                </p>
              </div>

              {/* Column 2: Platform links */}
              <div className="md:col-span-2 md:col-start-7">
                <h5 className="text-[10px] font-black uppercase tracking-widest text-[#AA1C41] mb-5">Platform</h5>
                <ul className="space-y-3">
                  {[
                    { text: 'Specialist Agents', path: '#' },
                    { text: 'Auditing Pipeline', path: '#' },
                    { text: 'Precedent Engine', path: '#' },
                    { text: 'Secure Vaults', path: '#' }
                  ].map((link, idx) => (
                    <li key={idx}>
                      <a href={link.path} className="text-[10px] font-semibold text-[#5E244E]/70 hover:text-[#AA1C41] transition-colors duration-200">
                        {link.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 3: Legal Focus areas */}
              <div className="md:col-span-2">
                <h5 className="text-[10px] font-black uppercase tracking-widest text-[#AA1C41] mb-5">Specialties</h5>
                <ul className="space-y-3">
                  {[
                    { text: 'BNS Criminal Code', path: '#' },
                    { text: 'IT Act & Cyber Law', path: '#' },
                    { text: 'Tenancy Regulations', path: '#' },
                    { text: 'Company Compliance', path: '#' }
                  ].map((link, idx) => (
                    <li key={idx}>
                      <a href={link.path} className="text-[10px] font-semibold text-[#5E244E]/70 hover:text-[#AA1C41] transition-colors duration-200">
                        {link.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 4: Corporate info */}
              <div className="md:col-span-2">
                <h5 className="text-[10px] font-black uppercase tracking-widest text-[#AA1C41] mb-5">Company</h5>
                <ul className="space-y-3">
                  {[
                    { text: 'About Juris', path: '#' },
                    { text: 'Partner Network', path: '#' },
                    { text: 'Terms of Service', path: '#' },
                    { text: 'Privacy Shield', path: '#' }
                  ].map((link, idx) => (
                    <li key={idx}>
                      <a href={link.path} className="text-[10px] font-semibold text-[#5E244E]/70 hover:text-[#AA1C41] transition-colors duration-200">
                        {link.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="pt-8 border-t border-[#5E244E]/0.05 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-[9px] font-bold text-[#5E244E]/40 uppercase tracking-widest">
                © 2026 JURIS. ALL RIGHTS RESERVED.
              </p>
              <div className="flex gap-6">
                {['LinkedIn', 'Twitter', 'GitHub'].map((social, idx) => (
                  <a key={idx} href="#" className="text-[9px] font-bold uppercase tracking-widest text-[#5E244E]/40 hover:text-[#AA1C41] transition-colors duration-200">
                    {social}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
};

export default Landing;
