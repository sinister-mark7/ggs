import { useState } from 'react';
import { motion } from 'motion/react';
import { User, Mail, Send, Sparkles, CheckCircle, Download, RefreshCw, Code } from 'lucide-react';

export default function EnrollmentForm({ initialCohort = 'Fellowship Cohort Alpha', onSuccess }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    experience: '3-7', // '3-7', '7-12', '12+'
    cohort: initialCohort,
    interest: 'Large Language Models & Transformers',
    github: '',
    scholarId: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDownloaded, setIsDownloaded] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleNextStep = (e) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setIsSubmitting(true);
    // Simulate API registration lag for tactile feel
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Generate random premium Scholar ID
    const randomHex = Math.floor(100000 + Math.random() * 900000).toString();
    const finalScholarId = `LUM-${formData.experience}-${randomHex}`;

    setFormData(prev => ({ ...prev, scholarId: finalScholarId }));
    setIsSubmitting(false);
    setStep(3);
    if (onSuccess) {
      onSuccess();
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      email: '',
      experience: '3-7',
      cohort: initialCohort,
      interest: 'Large Language Models & Transformers',
      github: '',
      scholarId: ''
    });
    setStep(1);
    setIsDownloaded(false);
  };

  const handleDownload = () => {
    setIsDownloaded(true);
    setTimeout(() => {
      setIsDownloaded(false);
    }, 4000);
  };

  return (
    <div id="enrollment-form-container" className="text-left py-2">
      {/* Progress Tracker */}
      {step < 3 && (
        <div className="flex items-center justify-between mb-8 px-2">
          <div className="flex items-center gap-2">
            <span className={`w-7 h-7 flex items-center justify-center rounded-none text-xs font-bold font-mono transition-all border ${
              step >= 1 ? 'bg-[#141414] text-[#f8f7f2] border-[#141414]' : 'bg-transparent text-[#141414]/40 border-[#141414]/15'
            }`}>
              1
            </span>
            <span className={`text-xs font-semibold uppercase tracking-wider ${step >= 1 ? 'text-[#141414]' : 'text-[#141414]/40'}`}>Path details</span>
          </div>
          <div className="h-[1px] flex-1 bg-[#141414]/15 mx-4" />
          <div className="flex items-center gap-2">
            <span className={`w-7 h-7 flex items-center justify-center rounded-none text-xs font-bold font-mono transition-all border ${
              step === 2 ? 'bg-[#141414] text-[#f8f7f2] border-[#141414]' : 'bg-transparent text-[#141414]/40 border-[#141414]/15'
            }`}>
              2
            </span>
            <span className={`text-xs font-semibold uppercase tracking-wider ${step === 2 ? 'text-[#141414]' : 'text-[#141414]/40'}`}>Intake Profile</span>
          </div>
        </div>
      )}

      {/* STEP 1: Program customizing */}
      {step === 1 && (
        <form onSubmit={handleNextStep} className="space-y-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-[#141414]/60 mb-2 font-mono">
              // Select Fellowship Cohort
            </label>
            <select
              name="cohort"
              value={formData.cohort}
              onChange={handleChange}
              className="w-full bg-white border border-[#141414] rounded-none py-3 px-4 text-[#141414] outline-none font-sans"
            >
              <option value="Fellowship Cohort Alpha">Cohort Alpha (Starts Dec 1 - Hybrid)</option>
              <option value="Fellowship Cohort Beta">Cohort Beta (Starts Jan 15 - Hybrid)</option>
              <option value="Custom Fast-Track Scholar">Custom Scholar Fast-Track</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-[#141414]/60 mb-2 font-mono">
              // Core Technical Focus
            </label>
            <select
              name="interest"
              value={formData.interest}
              onChange={handleChange}
              className="w-full bg-white border border-[#141414] rounded-none py-3 px-4 text-[#141414] outline-none font-sans"
            >
              <option value="Large Language Models & Transformers">Large Language Models & Transformers</option>
              <option value="Agentic State Machines & Multi-Agents">Agentic State Machines & Multi-Agents</option>
              <option value="Diffusion, Latent Space & NeRF Synthesis">Diffusion, Latent Space & NeRF Synthesis</option>
              <option value="Alignment, RLHF & Direct Preference Engineering">Alignment, RLHF & Direct Preference Engineering</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-[#141414]/60 mb-2 font-mono">
              // Professional Experience Level
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { value: '3-7', label: '3-7 Years', desc: 'Mid-Career Accelerant' },
                { value: '7-12', label: '7-12 Years', desc: 'Strategic ML Lead' },
                { value: '12+', label: '12+ Years', desc: 'Enterprise Visionary' }
              ].map(opt => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setFormData(p => ({ ...p, experience: opt.value }))}
                  className={`p-3 rounded-none border text-left transition-all flex flex-col justify-between cursor-pointer ${
                    formData.experience === opt.value
                      ? 'border-[#141414] bg-[#141414] text-[#f8f7f2]'
                      : 'border-[#141414]/15 bg-white hover:border-[#141414] text-[#141414]/70'
                  }`}
                >
                  <span className="font-serif font-bold text-sm block mb-1">{opt.label}</span>
                  <span className="text-[11px] opacity-80 leading-snug">{opt.desc}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              className="w-full bg-[#141414] hover:bg-[#d34a2e] text-[#f8f7f2] font-semibold py-3.5 px-6 rounded-none text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Build Scholar Profile</span>
              <Send className="w-4 h-4" />
            </button>
          </div>
        </form>
      )}

      {/* STEP 2: Main contact profile and Intent intake */}
      {step === 2 && (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-[#141414]/60 mb-2 flex items-center gap-1.5 font-mono">
              <User className="w-4 h-4 text-[#d34a2e]" /> // Full Name
            </label>
            <input
              required
              type="text"
              name="name"
              placeholder="e.g. David Chen"
              value={formData.name}
              onChange={handleChange}
              className="w-full bg-white border border-[#141414] rounded-none py-3 px-4 text-[#141414] outline-none font-sans"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-[#141414]/60 mb-2 flex items-center gap-1.5 font-mono">
              <Mail className="w-4 h-4 text-[#d34a2e]" /> // Professional Email
            </label>
            <input
              required
              type="email"
              name="email"
              placeholder="e.g. david@startup.ai"
              value={formData.email}
              onChange={handleChange}
              className="w-full bg-white border border-[#141414] rounded-none py-3 px-4 text-[#141414] outline-none font-sans"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-[#141414]/60 mb-2 flex items-center gap-1.5 font-mono">
              <Code className="w-4 h-4 text-[#d34a2e]" /> // GitHub or Portfolio (Optional)
            </label>
            <input
              type="text"
              name="github"
              placeholder="github.com/username"
              value={formData.github}
              onChange={handleChange}
              className="w-full bg-white border border-[#141414] rounded-none py-3 px-4 text-[#141414] outline-none font-sans"
            />
          </div>

          <div className="text-xs text-[#141414]/60 leading-relaxed font-sans">
            🎓 By joining, you authorize the Lumina Admissions Committee to review your technical experience scale. Selection guarantees live cohort lecture access, private Discord channels, and project evaluations.
          </div>

          <div className="pt-4 flex gap-3">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="px-4 py-3 bg-white hover:bg-[#141414]/5 border border-[#141414] transition-colors rounded-none font-bold text-xs uppercase tracking-wider text-[#141414] cursor-pointer"
            >
              Back
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 bg-[#141414] hover:bg-[#d34a2e] text-[#f8f7f2] font-semibold py-3.5 px-6 rounded-none text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Synthesizing Admission...</span>
                </>
              ) : (
                <>
                  <span>Request Cohort Fellowship</span>
                  <Sparkles className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>
      )}

      {/* STEP 3: Immersive Holographic Pass generation */}
      {step === 3 && (
        <motion.div
          id="scholar-pass-render"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-6 text-center"
        >
          <div className="flex flex-col items-center justify-center mb-1">
            <CheckCircle className="w-12 h-12 text-[#2cb555] mb-2" />
            <h4 className="text-2xl font-serif italic font-bold text-[#141414]">Fellowship Admission Confirmed</h4>
            <p className="text-xs text-[#141414]/60 mt-1 uppercase font-mono tracking-widest">// Your secure Admission Pass is live</p>
          </div>

          {/* Holographic Digital Pass Ticket Card */}
          <div id="holographic-pass" className="relative mx-auto max-w-sm rounded-none border border-[#141414] bg-white px-6 py-8 leading-relaxed shadow-[6px_6px_0px_#141414]">
            
            <div className="relative z-10 flex justify-between items-start border-b border-[#141414]/15 pb-4 mb-4">
              <div className="flex items-center gap-2.5 text-left">
                <div className="w-6 h-6 bg-[#141414] flex items-center justify-center">
                  <span className="text-[#f8f7f2] font-serif text-sm italic font-bold">L</span>
                </div>
                <div>
                  <h5 className="font-serif italic font-bold text-sm text-[#141414] leading-none">Lumina AI</h5>
                  <span className="text-[9px] text-[#d34a2e] block tracking-wider font-semibold font-mono">FELLOWSHIP SCHOLAR</span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-[10px] uppercase tracking-wider font-bold text-[#f8f7f2] bg-[#d34a2e] border border-[#141414] px-2.5 py-0.5 rounded-none inline-block font-mono">
                  ADMITTED
                </span>
              </div>
            </div>

            {/* Core Card Details with dynamic fields layout resembling a flight boarding pass */}
            <div className="relative z-10 space-y-4 text-left font-sans">
              <div>
                <span className="text-[9px] text-[#141414]/50 block uppercase tracking-wider font-bold">SCHOLAR NAME</span>
                <span className="text-lg font-serif italic text-[#141414] leading-tight block mt-0.5">{formData.name}</span>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-dashed border-[#141414]/20 pt-4">
                <div>
                  <span className="text-[9px] text-[#141414]/50 block uppercase tracking-wider font-bold">SCHOLAR ID</span>
                  <span className="text-xs font-mono font-bold text-[#d34a2e] break-all mt-0.5 block">{formData.scholarId}</span>
                </div>
                <div>
                  <span className="text-[9px] text-[#141414]/50 block uppercase tracking-wider font-bold">EXPERIENCE BAR</span>
                  <span className="text-xs font-mono font-bold text-[#141414] mt-0.5 block">{formData.experience} Years ({formData.experience === '3-7' ? 'Accelerant' : formData.experience === '7-12' ? 'Strategic Lead' : 'Visionary Architect'})</span>
                </div>
              </div>

              <div className="border-t border-dashed border-[#141414]/20 pt-4">
                <span className="text-[9px] text-[#141414]/50 block uppercase tracking-wider font-bold">SELECTED FELLOWSHIP COHORT</span>
                <p className="text-xs font-semibold text-[#141414] mt-0.5 font-sans leading-snug">{formData.cohort}</p>
              </div>

              <div className="border-t border-dashed border-[#141414]/20 pt-4">
                <span className="text-[9px] text-[#141414]/50 block uppercase tracking-wider font-bold">SPECIALIZED INTEREST PATHWAY</span>
                <p className="text-xs text-[#141414]/90 mt-0.5 font-sans leading-relaxed flex items-center gap-1.5 font-medium">
                  <Sparkles className="w-3.5 h-3.5 text-[#d34a2e] inline shrink-0" />
                  {formData.interest}
                </p>
              </div>

              {/* Barcode representation */}
              <div id="barcode" className="pt-4 border-t border-[#141414]/15 flex flex-col items-center">
                <div className="w-full h-8 bg-[#141414]/5 flex items-center justify-around px-2 opacity-80">
                  <div className="w-1.5 h-full bg-[#141414]" />
                  <div className="w-0.5 h-full bg-[#d34a2e]" />
                  <div className="w-1 h-full bg-[#141414]" />
                  <div className="w-0.5 h-full bg-slate-400" />
                  <div className="w-2 h-full bg-[#141414]" />
                  <div className="w-0.5 h-full bg-slate-300" />
                  <div className="w-1 h-full bg-[#141414]" />
                  <div className="w-1.5 h-full bg-[#d34a2e]" />
                  <div className="w-0.5 h-full bg-[#141414]" />
                </div>
                <span className="text-[8px] tracking-[0.4em] font-mono font-bold text-[#141414]/40 mt-1.5">
                  SECURE VERIFICATION ACCREDITED
                </span>
              </div>
            </div>
          </div>

          {isDownloaded && (
            <div className="text-xs bg-[#2cb555]/10 text-[#218e42] border border-[#2cb555] p-2 text-center">
              Scholar Pass successfully formatted & downloaded. Verification code: {formData.scholarId}
            </div>
          )}

          <div className="flex justify-center gap-3 pt-2 relative z-10">
            <button
              onClick={handleDownload}
              className="flex-1 max-w-[170px] bg-white hover:bg-[#141414]/5 text-[#141414] border border-[#141414] px-4 py-2.5 rounded-none text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download ID Pass</span>
            </button>
            <button
              onClick={handleReset}
              className="flex-1 max-w-[170px] bg-[#141414] hover:bg-[#d34a2e] text-[#f8f7f2] px-4 py-2.5 rounded-none text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Enroll Another</span>
            </button>
          </div>
        </motion.div>
      )}
    </div>
  );
}
