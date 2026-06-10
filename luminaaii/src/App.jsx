import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Award, 
  Bolt, 
  BookOpen, 
  Calendar, 
  Users, 
  ArrowRight, 
  ChevronLeft, 
  ChevronRight, 
  Star, 
  StarHalf, 
  Terminal, 
  GraduationCap, 
  BarChart, 
  Sparkles,
  LogOut,
  Infinity,
  CheckCircle,
  Clock
} from 'lucide-react';
import { TESTIMONIALS, AUDIENCE_LEVELS } from './data.js';

// Feature Modals
import Modal from './components/Modal.jsx';
import EnrollmentForm from './components/EnrollmentForm.jsx';
import ScheduleView from './components/ScheduleView.jsx';
import CourseBrowser from './components/CourseBrowser.jsx';
import LoginModal from './components/LoginModal.jsx';
import PricingCalculator from './components/PricingCalculator.jsx';

export default function App() {
  // Modal states
  const [activeModal, setActiveModal] = useState(null);
  const [selectedCohort, setSelectedCohort] = useState('Fellowship Cohort Alpha');

  // Authenticated User mock state
  const [currentUser, setCurrentUser] = useState(null);

  // Testimonial sliding carousel state
  const [activeTestimonialIndex, setActiveTestimonialIndex] = useState(0);

  // Scroll transparency bar tracker
  const [isScrolled, setIsScrolled] = useState(false);

  // Interactive particle generator array
  const [particles, setParticles] = useState([]);

  // Selected Audience index for deep-dive syllabus explorer
  const [selectedAudienceIndex, setSelectedAudienceIndex] = useState(0);

  // Spawn background particles on load
  useEffect(() => {
    const generatedParticles = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 2.5 + 1,
      delay: Math.random() * 6
    }));
    setParticles(generatedParticles);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleNextTestimonial = () => {
    setActiveTestimonialIndex(prev => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrevTestimonial = () => {
    setActiveTestimonialIndex(prev => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const triggerEnrollment = (cohortName) => {
    setSelectedCohort(cohortName);
    setActiveModal('enroll');
  };

  const handleLogin = (email) => {
    setCurrentUser(email);
    setActiveModal(null);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div id="lumina-app-root" className="min-h-screen bg-[#f8f7f2] text-[#141414] flex flex-col relative antialiased selection:bg-[#d34a2e] selection:text-white font-sans">
      {/* Decorative Atmosphere Effect: Subtle paper fiber speckles instead of high tech glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-[1] opacity-40">
        {particles.map(p => (
          <div
            key={p.id}
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: `${p.size + 1}px`,
              height: `${p.size + 1}px`,
              animationDelay: `${p.delay}s`,
              animationDuration: '14s',
            }}
            className="absolute rounded-none bg-[#141414]/15 animate-pulse pointer-events-none"
          />
        ))}
      </div>

      {/* FIXED HEADER navbar */}
      <header
        id="navbar"
        className={`fixed top-0 w-full z-40 transition-all duration-300 ${
          isScrolled 
            ? 'py-3.5 bg-[#f8f7f2]/95 border-b border-[#141414] shadow-sm' 
            : 'py-5 bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 flex justify-between items-center">
          {/* Logo brand - Editorial structured index label style */}
          <div id="brand-logo-container" className="flex items-center gap-3 group cursor-pointer" onClick={() => scrollToSection('lumina-app-root')}>
            <div className="w-8 h-8 bg-[#141414] flex items-center justify-center group-hover:bg-[#d34a2e] transition-colors duration-300">
              <span className="text-[#f8f7f2] font-serif text-lg italic font-bold">L</span>
            </div>
            <span className="font-serif text-2xl font-semibold italic tracking-tight text-[#141414]">
              Lumina AI
            </span>
          </div>

          {/* Desktop Links (Editorial uppercase heavily tracked label spec) */}
          <nav className="hidden md:flex items-center gap-8 lg:gap-10 text-[11px] uppercase tracking-[0.25em] font-bold">
            <button
              id="nav-fellowships"
              onClick={() => scrollToSection('course-grid')}
              className="text-[#141414]/70 hover:text-[#d34a2e] hover:opacity-100 transition-all duration-200 outline-none hover:underline hover:underline-offset-4 decoration-[#d34a2e]"
            >
              Fellowships
            </button>
            <button
              id="nav-workshops"
              onClick={() => scrollToSection('course-grid')}
              className="text-[#141414]/70 hover:text-[#d34a2e] hover:opacity-100 transition-all duration-200 outline-none hover:underline hover:underline-offset-4 decoration-[#d34a2e]"
            >
              Workshops
            </button>
            <button
              id="nav-reviews"
              onClick={() => scrollToSection('reviews-section')}
              className="text-[#141414]/70 hover:text-[#d34a2e] hover:opacity-100 transition-all duration-200 outline-none hover:underline hover:underline-offset-4 decoration-[#d34a2e]"
            >
              Reviews
            </button>
            <button
              id="nav-pricing-scroll"
              onClick={() => scrollToSection('pricing-section')}
              className="text-[#141414]/70 hover:text-[#d34a2e] hover:opacity-100 transition-all duration-200 outline-none hover:underline hover:underline-offset-4 decoration-[#d34a2e]"
            >
              Pricing
            </button>
          </nav>

          {/* Auth Button */}
          <div className="flex items-center gap-3">
            {currentUser ? (
              <div className="flex items-center gap-2 sm:gap-3 bg-[#141414]/5 border border-[#141414]/20 py-1.5 pl-3 pr-2.5 rounded-none">
                <div className="w-5 h-5 rounded-none bg-[#141414] text-[#f8f7f2] flex items-center justify-center text-[10px] font-bold">
                  {currentUser.substring(0, 1).toUpperCase()}
                </div>
                <span className="text-xs font-semibold text-[#141414] max-w-[100px] sm:max-w-[130px] truncate font-mono">
                  {currentUser}
                </span>
                <button
                  onClick={handleLogout}
                  className="p-1 rounded-none hover:bg-[#141414]/10 hover:text-[#d34a2e] transition-colors"
                  title="Logout Scholar Platform"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                id="login-trigger-button"
                onClick={() => setActiveModal('login')}
                className="bg-[#141414] text-[#f8f7f2] font-semibold text-[11px] uppercase tracking-wider py-2 px-6 rounded-none hover:bg-[#d34a2e] transition-all duration-200 cursor-pointer border border-[#141414]"
              >
                Login
              </button>
            )}
          </div>
        </div>
      </header>

      {/* MAIN LAYOUT CONTAINER */}
      <main className="flex-1">
        {/* HERO SECTION */}
        <section id="hero-section" className="relative max-w-[1280px] mx-auto px-6 sm:px-8 pt-32 sm:pt-40 lg:pt-44 pb-16 sm:pb-24 grid grid-cols-1 md:grid-cols-2 items-center gap-12 lg:gap-16">
          <div className="space-y-6 text-left relative z-10">
            {/* Live pulsating badge */}
            <div className="inline-flex items-center gap-2.5">
              <span className="text-[#d34a2e] font-sans text-xs font-bold uppercase tracking-[0.3em]">
                Volume 02 // Live Edition
              </span>
            </div>

            {/* Display Headings */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif text-[#141414] leading-[0.95] tracking-tighter">
              Master the<br />
              <span className="italic font-serif text-[#d34a2e]">
                AI Revolution
              </span>
            </h1>

            {/* Subtitle statement */}
            <p className="text-[#141414]/75 font-sans text-sm sm:text-base leading-relaxed max-w-md opacity-90">
              Join 10M+ Global Learners unlocking the power of large language models and neural architectures. 
              The future of intelligent networks starts here.
            </p>

            {/* Action CTAs */}
            <div className="flex flex-wrap gap-4 pt-3">
              <button
                id="hero-join-fellowship"
                onClick={() => triggerEnrollment('Fellowship Cohort Alpha')}
                className="bg-[#141414] text-[#f8f7f2] hover:bg-[#d34a2e] hover:text-[#f8f7f2] font-semibold py-3.5 px-8 text-xs uppercase tracking-wider cursor-pointer border border-[#141414]"
              >
                Join Fellowship
              </button>
              <button
                id="hero-view-workshops"
                onClick={() => setActiveModal('schedule')}
                className="bg-transparent text-[#141414] hover:bg-[#141414]/5 border border-[#141414] font-semibold py-3.5 px-8 text-xs uppercase tracking-wider cursor-pointer"
              >
                View Workshops
              </button>
            </div>
          </div>

          {/* Visual Artwork: Right side glowing banner */}
          <div className="relative group/artwork max-w-md mx-auto md:max-w-none w-full">
            {/* Ambient background bloom highlights - replaced with clean hard contrast paper overlay border */}
            <div className="absolute -inset-2 bg-transparent border border-[#141414]/10 rounded-sm pointer-events-none" />
            
            {/* Real neural network artwork */}
            <div className="relative z-10 w-full rounded-none overflow-hidden border border-[#141414] aspect-[14/9] bg-white shadow-[4px_4px_0px_rgba(20,20,20,0.1)]">
              <img
                alt="Neural Network Visualization"
                className="w-full h-full object-cover transition-transform duration-700 group-hover/artwork:scale-[1.02] filter grayscale"
                src="https://lh3.googleusercontent.com/aida/AP1WRLvK8xQz0eSDUFUVST-Qbuk8I59H1VOBFp1JgZGJtM99xm-ggwW1JCMEOpEjEqf6_3pdkJ2DYWG5jgwVJ8DMwBzaj--Vp7hyHZWsIarxsvwhQf523GHPGaYrC-D5Bm2x1BS-ODXDvcbFa1DdHPBHxi64ysJlTpPtXv9vKNg02ULDYGHHVaPKvnqXxHH2zR_okf1OWGZxrdylZHYSnfudUOOim_ASjU67RoJlvbumvjvH32P2VXDm2qZfxqMU"
                referrerPolicy="no-referrer"
              />
              
              {/* Overlay graphics indicating connectivity */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/90 via-transparent to-transparent flex flex-col justify-end p-6">
                <span className="text-[10px] font-mono tracking-widest text-[#d34a2e] uppercase font-bold text-left">ARCHITECTURE ANALYSIS</span>
                <span className="text-sm font-serif italic text-[#f8f7f2] mt-1 text-left">Plate edit.02 // Connection dynamics within deep multi-head layers.</span>
              </div>
            </div>
            
            {/* Floating Editorial Badge */}
            <div className="absolute -right-3 -top-3 bg-[#d34a2e] px-4 py-2 text-[#f8f7f2] text-[10px] font-bold uppercase tracking-[0.2em] shadow-md z-20">
              Ed. 2026 // Archive
            </div>
          </div>
        </section>

        {/* TRUST BAR SCROLL MARQUEE */}
        <section id="trustbar-section" className="py-10 bg-white border-y border-[#141414]/15 overflow-hidden">
          <div className="max-w-[1280px] mx-auto px-6 sm:px-8 mb-8 text-center">
            <p className="text-[#141414]/50 font-sans text-[11px] font-bold uppercase tracking-[0.3em]">
              Taught by Experts from
            </p>
          </div>
          
          <div className="marquee-container opacity-90 select-none">
            <div className="marquee-content items-center text-[#141414] font-serif italic text-2xl sm:text-3xl tracking-[0.1em]">
              <span className="px-8 hover:text-[#d34a2e] transition-colors cursor-default">Google DeepMind</span>
              <span className="px-8 hover:text-[#d34a2e] transition-colors cursor-default">Meta AI Research</span>
              <span className="px-8 hover:text-[#d34a2e] transition-colors cursor-default">OpenAI</span>
              <span className="px-8 hover:text-[#d34a2e] transition-colors cursor-default">Amazon</span>
              <span className="px-8 hover:text-[#d34a2e] transition-colors cursor-default">Microsoft</span>
            </div>
            {/* Duplicated for infinite loops */}
            <div aria-hidden="true" className="marquee-content items-center text-[#141414] font-serif italic text-2xl sm:text-3xl tracking-[0.1em]">
              <span className="px-8 hover:text-[#d34a2e] transition-colors cursor-default">Google DeepMind</span>
              <span className="px-8 hover:text-[#d34a2e] transition-colors cursor-default">Meta AI Research</span>
              <span className="px-8 hover:text-[#d34a2e] transition-colors cursor-default">OpenAI</span>
              <span className="px-8 hover:text-[#d34a2e] transition-colors cursor-default">Amazon</span>
              <span className="px-8 hover:text-[#d34a2e] transition-colors cursor-default">Microsoft</span>
            </div>
          </div>
        </section>

        {/* COURES AND PRODUCT GRID SECTION */}
        <section id="course-grid" className="max-w-[1280px] mx-auto px-6 sm:px-8 py-20 lg:py-24">
          <div className="text-center mb-16 space-y-3">
            <span className="text-xs uppercase font-bold tracking-[0.3em] text-[#d34a2e]">CURATED PATHWAYS</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#141414] tracking-tight text-center">
              Elevate Your Intelligence
            </h2>
            <div className="h-[1px] w-24 bg-[#141414] mx-auto mt-4" />
          </div>

          <div id="grid-cards-container" className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {/* Card 1: Fellowships (Hybrid badge style) */}
            <div className="glass-card p-6 sm:p-8 rounded-none border-2 border-[#141414] bg-white flex flex-col justify-between text-left group/card shadow-[4px_4px_0px_#141414]">
              <div className="space-y-6">
                <div className="flex justify-between items-start">
                  <div className="p-3 bg-[#141414] text-[#f8f7f2] group-hover/card:bg-[#d34a2e] transition-colors duration-300">
                    <Award className="w-6 h-6" />
                  </div>
                  <span className="bg-[#141414]/5 text-[#141414] px-3 py-1 text-xs font-semibold tracking-wider uppercase border border-[#141414]">
                    Hybrid
                  </span>
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-serif font-bold text-[#141414] tracking-tight group-hover/card:text-[#d34a2e] transition-colors">Fellowships</h3>
                  <p className="text-[#141414]/70 text-sm leading-relaxed font-sans">
                    Advanced cohort-based learning for high-impact AI mastery and professional networking.
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#141414]/75 font-medium font-sans">
                  <Calendar className="w-4 h-4 text-[#d34a2e]" />
                  <span>12 Weeks • Cohort Starts Dec 1</span>
                </div>
              </div>
              <button
                onClick={() => triggerEnrollment('Fellowship Cohort Alpha')}
                className="flex items-center gap-2 text-[#141414] hover:text-[#d34a2e] text-xs uppercase tracking-wider font-bold mt-8 group/link outline-none text-left cursor-pointer"
              >
                <span>Enroll Now</span>
                <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1.5 transition-transform" />
              </button>
            </div>

            {/* Card 2: Workshops FEATURED (Bolt icon, solid red left border accent) */}
            <div className="glass-card p-6 sm:p-8 rounded-none border-2 border-[#141414] bg-white flex flex-col justify-between text-left border-l-4 border-l-[#d34a2e] group/card relative shadow-[4px_4px_0px_#141414]">
              <div className="space-y-6">
                <div className="flex justify-between items-start">
                  <div className="p-3 bg-[#141414] text-[#f8f7f2] group-hover/card:bg-[#d34a2e] transition-colors duration-300">
                    <Bolt className="w-6 h-6" />
                  </div>
                  <span className="bg-[#d34a2e]/10 text-[#d34a2e] px-3 py-1 text-xs font-semibold tracking-wider uppercase border border-[#d34a2e]">
                    Live
                  </span>
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-serif font-bold text-[#141414] tracking-tight group-hover/card:text-[#d34a2e] transition-colors">Workshops</h3>
                  <p className="text-[#141414]/70 text-sm leading-relaxed font-sans">
                    Intensive 48-hour deep dives into specific AI architectures and implementation strategies.
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#141414]/75 font-medium font-sans">
                  <Clock className="w-4 h-4 text-[#d34a2e]" />
                  <span>2 Days • Live Streaming</span>
                </div>
              </div>
              <button
                onClick={() => setActiveModal('schedule')}
                className="flex items-center gap-2 text-[#141414] hover:text-[#d34a2e] text-xs uppercase tracking-wider font-bold mt-8 group/link outline-none text-left cursor-pointer"
              >
                <span>View Schedule</span>
                <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1.5 transition-transform" />
              </button>
            </div>

            {/* Card 3: Self-Paced (Flexible badge style) */}
            <div className="glass-card p-6 sm:p-8 rounded-none border-2 border-[#141414] bg-white flex flex-col justify-between text-left group/card shadow-[4px_4px_0px_#141414]">
              <div className="space-y-6">
                <div className="flex justify-between items-start">
                  <div className="p-3 bg-[#141414] text-[#f8f7f2] group-hover/card:bg-[#d34a2e] transition-colors duration-300">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <span className="bg-[#141414]/5 text-[#141414]/75 px-3 py-1 text-xs font-semibold tracking-wider uppercase border border-[#141414]">
                    Flexible
                  </span>
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-serif font-bold text-[#141414] tracking-tight group-hover/card:text-[#d34a2e] transition-colors">Self-Paced</h3>
                  <p className="text-[#141414]/70 text-sm leading-relaxed font-sans">
                    Master the fundamentals of machine learning on your own time with pre-recorded modules.
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#141414]/75 font-medium font-sans">
                  <Infinity className="w-4 h-4 text-[#d34a2e]" />
                  <span>Unlimited Access</span>
                </div>
              </div>
              <button
                onClick={() => setActiveModal('courses')}
                className="flex items-center gap-2 text-[#141414] hover:text-[#d34a2e] text-xs uppercase tracking-wider font-bold mt-8 group/link outline-none text-left cursor-pointer"
                id="link-self-paced"
              >
                <span>Browse Courses</span>
                <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1.5 transition-transform" />
              </button>
            </div>
          </div>
        </section>

        {/* TARGET EXPERIENCE DEMOGRAPHICS */}
        <section id="demographics-section" className="bg-[#eae9e0]/40 py-20 border-y border-[#141414]/10 relative z-10 text-center">
          <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
            <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-[#d34a2e] mb-12 text-center">
              DESIGNED FOR EVERY LEVEL OF SCALE
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {/* Box 1 */}
              <div 
                onClick={() => setSelectedAudienceIndex(0)}
                className={`p-6 sm:p-8 rounded-none text-center space-y-4 cursor-pointer transition-all duration-300 border ${
                  selectedAudienceIndex === 0 
                    ? 'bg-white border-[#141414] shadow-[4px_4px_0px_#141414]' 
                    : 'bg-transparent border-transparent hover:bg-white/40 hover:border-[#141414]/10'
                }`}
              >
                <div className="w-20 h-20 bg-[#141414] text-[#f8f7f2] rounded-none flex items-center justify-center mx-auto mb-4 transition-transform duration-300">
                  <GraduationCap className="w-10 h-10" />
                </div>
                <h4 className="font-serif italic text-2xl font-bold text-[#141414]">3-7 years</h4>
                <p className="text-[#141414]/70 text-sm leading-relaxed px-2 font-sans">
                  Accelerate your career trajectory with specialized AI implementation skills and architectural patterns.
                </p>
              </div>

              {/* Box 2 */}
              <div 
                onClick={() => setSelectedAudienceIndex(1)}
                className={`p-6 sm:p-8 rounded-none text-center space-y-4 cursor-pointer transition-all duration-300 border ${
                  selectedAudienceIndex === 1 
                    ? 'bg-white border-[#141414] shadow-[4px_4px_0px_#141414]' 
                    : 'bg-transparent border-transparent hover:bg-white/40 hover:border-[#141414]/10'
                }`}
              >
                <div className="w-20 h-20 bg-[#141414] text-[#f8f7f2] rounded-none flex items-center justify-center mx-auto mb-4 transition-transform duration-300">
                  <Terminal className="w-10 h-10" />
                </div>
                <h4 className="font-serif italic text-2xl font-bold text-[#141414]">7-12 years</h4>
                <p className="text-[#141414]/70 text-sm leading-relaxed px-2 font-sans">
                  Transition from technical expert to strategic AI lead, managing complex model deployments and teams.
                </p>
              </div>

              {/* Box 3 */}
              <div 
                onClick={() => setSelectedAudienceIndex(2)}
                className={`p-6 sm:p-8 rounded-none text-center space-y-4 cursor-pointer transition-all duration-300 border ${
                  selectedAudienceIndex === 2 
                    ? 'bg-white border-[#141414] shadow-[4px_4px_0px_#141414]' 
                    : 'bg-transparent border-transparent hover:bg-white/40 hover:border-[#141414]/10'
                }`}
              >
                <div className="w-20 h-20 bg-[#141414] text-[#f8f7f2] rounded-none flex items-center justify-center mx-auto mb-4 transition-transform duration-300">
                  <BarChart className="w-10 h-10" />
                </div>
                <h4 className="font-serif italic text-2xl font-bold text-[#141414]">12+ years</h4>
                <p className="text-[#141414]/70 text-sm leading-relaxed px-2 font-sans">
                  Shape the vision and governance of AI across enterprise ecosystems as a C-level executive or architect.
                </p>
              </div>
            </div>

            {/* Interactive Audience Syllabuses Drawer */}
            <div className="max-w-3xl mx-auto p-6 sm:p-8 rounded-none bg-white border border-[#141414] text-left relative overflow-hidden shadow-[4px_4px_0px_rgba(20,20,20,0.1)]">
              <div className="absolute top-0 right-0 h-1 w-20 bg-[#d34a2e]" />
              
              <h5 className="font-serif italic text-xl text-[#141414] flex items-center gap-2 mb-4">
                <Sparkles className="w-4.5 h-4.5 text-[#d34a2e]" />
                Syllabus Stream Focus for {selectedAudienceIndex === 0 ? '3-7 Years' : selectedAudienceIndex === 1 ? '7-12 Years' : '12+ Years'} Professional Scale
              </h5>
              
              <ul className="space-y-3.5 text-xs text-[#141414]/95 font-sans leading-relaxed">
                {selectedAudienceIndex === 0 && (
                  <>
                    <li className="flex items-start gap-2.5">
                      <span className="text-[#d34a2e] font-serif font-bold text-sm">/</span> 
                      <span><strong>Hands-on PyTorch & VectorDBs:</strong> Core foundations focusing on scaling vector search, indexing heuristics and low-latency storage.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-[#d34a2e] font-serif font-bold text-sm">/</span> 
                      <span><strong>Fast parameter alignment:</strong> Designing high-quality instructional prompts, prefix tuning, and structured JSON outputs patterns.</span>
                    </li>
                  </>
                )}
                {selectedAudienceIndex === 1 && (
                  <>
                    <li className="flex items-start gap-2.5">
                      <span className="text-[#d34a2e] font-serif font-bold text-sm">/</span> 
                      <span><strong>Multi-GPU training orchestration:</strong> Utilizing DeepSpeed, PyTorch FSDP, and cluster parallelizing methodologies.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-[#d34a2e] font-serif font-bold text-sm">/</span> 
                      <span><strong>Enterprise Agents Architecture:</strong> Self-improving chains, multi-step verification graphs, and private repository coding models.</span>
                    </li>
                  </>
                )}
                {selectedAudienceIndex === 2 && (
                  <>
                    <li className="flex items-start gap-2.5">
                      <span className="text-[#d34a2e] font-serif font-bold text-sm">/</span> 
                      <span><strong>AI Auditing & Safety governance:</strong> Red-teaming frameworks, compliance with European AI directives, and copyright mitigations.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="text-[#d34a2e] font-serif font-bold text-sm">/</span> 
                      <span><strong>Infrastructure Investment evaluations:</strong> Custom ASIC vs NVIDIA compute cluster cost modelling, cloud contract assessments, and TCO equations.</span>
                    </li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </section>

        {/* TESTIMONIAL SUCCESS CAROUSEL */}
        <section id="reviews-section" className="max-w-[1280px] mx-auto px-6 sm:px-8 py-20 relative text-center">
          <span className="text-xs uppercase font-bold tracking-[0.3em] text-[#d34a2e] block mb-2 text-center">SCHOLAR REVIEWS</span>
          <h2 className="text-3xl sm:text-4xl font-serif italic text-[#141414] tracking-tight mb-14 text-center">
            Success Stories
          </h2>

          <div id="testimonial-slider-wrapper" className="relative max-w-4xl mx-auto px-1 sm:px-8">
            {/* Active Testimonial Card */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTestimonialIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
                className="p-6 sm:p-10 rounded-none border border-[#141414] bg-white text-left flex flex-col sm:flex-row gap-6 sm:gap-8 items-center relative"
              >
                {/* User avatar hotlinked */}
                <div className="shrink-0 relative">
                  <img
                    alt={TESTIMONIALS[activeTestimonialIndex].name}
                    className="w-20 h-20 sm:w-24 sm:h-24 rounded-none border border-[#141414] p-1 object-cover"
                    src={TESTIMONIALS[activeTestimonialIndex].avatarUrl}
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute -bottom-1 -right-1 bg-[#d34a2e] text-[#f8f7f2] border border-[#141414] px-1.5 py-0.5 rounded-none text-[9px] font-bold tracking-wider">
                    HQ
                  </div>
                </div>

                <div className="space-y-3.5">
                  <div className="flex flex-wrap justify-between items-center gap-2">
                    <div>
                      <h4 className="font-serif italic text-2xl font-bold text-[#141414]">
                        {TESTIMONIALS[activeTestimonialIndex].name}
                      </h4>
                      <span className="text-xs text-[#141414]/70 font-medium tracking-wider uppercase font-mono">
                        {TESTIMONIALS[activeTestimonialIndex].role}
                      </span>
                    </div>

                    {/* Star ratings */}
                    <div id="rating-stars" className="flex items-center text-[#d34a2e] gap-0.5 bg-[#d34a2e]/5 border border-[#d34a2e]/10 px-2.5 py-1 rounded-none">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <Star className="w-3.5 h-3.5 fill-current" />
                      {TESTIMONIALS[activeTestimonialIndex].rating < 5 ? (
                        <StarHalf className="w-3.5 h-3.5 fill-current" />
                      ) : (
                        <Star className="w-3.5 h-3.5 fill-current" />
                      )}
                      <span className="text-[10px] font-mono font-bold ml-1 text-[#141414]">
                        {TESTIMONIALS[activeTestimonialIndex].rating.toFixed(1)}
                      </span>
                    </div>
                  </div>

                  <p className="text-base text-[#141414] italic leading-relaxed font-serif">
                    {TESTIMONIALS[activeTestimonialIndex].quote}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slider Navigation buttons */}
            <div className="flex justify-center gap-4 mt-8">
              <button
                id="testimonial-prev-button"
                onClick={handlePrevTestimonial}
                className="w-12 h-12 flex items-center justify-center border border-[#141414] rounded-none bg-white hover:bg-[#d34a2e] hover:text-white transition-all text-[#141414] shadow-[2px_2px_0px_#141414]"
                aria-label="Previous story"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                id="testimonial-next-button"
                onClick={handleNextTestimonial}
                className="w-12 h-12 flex items-center justify-center border border-[#141414] rounded-none bg-white hover:bg-[#d34a2e] hover:text-white transition-all text-[#141414] shadow-[2px_2px_0px_#141414]"
                aria-label="Next story"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        </section>

        {/* INTERACTIVE PRICING CALCULATOR SECTION */}
        <section id="pricing-section" className="bg-[#eae9e0]/40 border-t border-[#141414]/15 py-20 relative overflow-hidden text-center z-10">
          <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
            <div className="max-w-2xl mx-auto text-center mb-12 space-y-3">
              <span className="text-xs uppercase font-bold tracking-[0.2em] text-[#d34a2e] inline-block">
                BUILD YOUR PATHWAY
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-[#141414] tracking-tight text-center">
                Honest, Scalable Pricing
              </h2>
              <p className="text-[#141414]/70 text-sm max-w-lg mx-auto leading-relaxed font-sans">
                Adjust seat levels, private cloud GPUs hours allocation and dedicated mentorship to customize your optimal master plan.
              </p>
            </div>

            <div className="max-w-4xl mx-auto border-2 border-[#141414] p-6 sm:p-8 rounded-none bg-white shadow-[6px_6px_0px_#141414]">
              <PricingCalculator />
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER SECTION */}
      <footer id="footer-section" className="bg-[#eae9e0] w-full py-16 border-t border-[#141414]/10 relative z-10 text-left font-sans">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-12">
            {/* Left Col Branding */}
            <div className="space-y-4 max-w-xs">
              <div className="flex items-center gap-2.5 text-left">
                <div className="w-6 h-6 bg-[#141414] flex items-center justify-center">
                  <span className="text-[#f8f7f2] font-serif text-sm italic font-bold">L</span>
                </div>
                <span className="font-serif text-lg font-bold text-[#141414]">Lumina AI</span>
              </div>
              <p className="text-[#141414]/65 text-xs leading-relaxed font-sans">
                Empowering the next generation of intelligence architects through elite education and deep-tech community.
              </p>
            </div>

            {/* Right Quick Links lists */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
              <div className="space-y-3">
                <h6 className="text-[#d34a2e] font-sans font-bold uppercase tracking-wider text-[10px]">Resources</h6>
                <ul className="space-y-2">
                  <li>
                    <button
                      onClick={() => scrollToSection('course-grid')}
                      className="text-[#141414]/70 hover:text-[#d34a2e] transition-colors text-xs text-left font-medium"
                    >
                      Syllabus
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => setActiveModal('schedule')}
                      className="text-[#141414]/70 hover:text-[#d34a2e] transition-colors text-xs text-left font-medium"
                    >
                      Workshops
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => setActiveModal('courses')}
                      className="text-[#141414]/70 hover:text-[#d34a2e] transition-colors text-xs text-left font-medium"
                    >
                      Events
                    </button>
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <h6 className="text-[#141414] font-sans font-bold uppercase tracking-wider text-[10px]">Company</h6>
                <ul className="space-y-2">
                  <li>
                    <a className="text-[#141414]/70 hover:text-[#d34a2e] transition-colors text-xs font-medium" href="#">
                      About Us
                    </a>
                  </li>
                  <li>
                    <a className="text-[#141414]/70 hover:text-[#d34a2e] transition-colors text-xs font-medium" href="#">
                      Careers
                    </a>
                  </li>
                  <li>
                    <a className="text-[#141414]/70 hover:text-[#d34a2e] transition-colors text-xs font-medium" href="#">
                      Contact
                    </a>
                  </li>
                </ul>
              </div>

              <div className="space-y-3">
                <h6 className="text-[#141414] font-sans font-bold uppercase tracking-wider text-[10px]">Legal</h6>
                <ul className="space-y-2">
                  <li>
                    <a className="text-[#141414]/70 hover:text-[#d34a2e] transition-colors text-xs font-medium" href="#">
                      Privacy Policy
                    </a>
                  </li>
                  <li>
                    <a className="text-[#141414]/70 hover:text-[#d34a2e] transition-colors text-xs font-medium" href="#">
                      Terms of Service
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-6 border-t border-[#141414]/10 gap-4">
            <p className="text-[#141414]/50 text-[10px] font-mono">
              © 2026 Lumina AI. All rights reserved.
            </p>
            <div className="flex gap-4">
              <span className="text-[10px] text-[#141414]/50 font-mono">Secure Connection TLS 1.3</span>
            </div>
          </div>
        </div>
      </footer>

      {/* CORE MODALS SYSTEM */}
      {/* 1. Enroll Form modal */}
      <Modal
        isOpen={activeModal === 'enroll'}
        onClose={() => setActiveModal(null)}
        title="Scholar Enrollment"
        maxWidth="max-w-lg"
      >
        <EnrollmentForm initialCohort={selectedCohort} />
      </Modal>

      {/* 2. Schedule live workshops check */}
      <Modal
        isOpen={activeModal === 'schedule'}
        onClose={() => setActiveModal(null)}
        title="Live Workshop Schedule"
        maxWidth="max-w-2xl"
      >
        <ScheduleView />
      </Modal>

      {/* 3. Self-paced course browser */}
      <Modal
        isOpen={activeModal === 'courses'}
        onClose={() => setActiveModal(null)}
        title="Self-Paced Core Modules"
        maxWidth="max-w-2xl"
      >
        <CourseBrowser />
      </Modal>

      {/* 4. Credentials Portal */}
      <Modal
        isOpen={activeModal === 'login'}
        onClose={() => setActiveModal(null)}
        title="Authenticate"
        maxWidth="max-w-md"
      >
        <LoginModal onLoginSuccess={handleLogin} />
      </Modal>
    </div>
  );
}
