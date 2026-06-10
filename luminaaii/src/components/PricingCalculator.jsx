import { useState } from 'react';
import { Cpu, Users, Flame } from 'lucide-react';

export default function PricingCalculator() {
  const [model, setModel] = useState('standard'); // 'standard' | 'enterprise'
  const [includeMentorship, setIncludeMentorship] = useState(true);
  const [gpuNodes, setGpuNodes] = useState(1); // 1-8 private H100 hours/week nodes
  const [term, setTerm] = useState('monthly'); // 'monthly' | 'yearly'
  const [isProvisioned, setIsProvisioned] = useState(false);

  // Compute calculated pricing
  const baseCost = model === 'standard' ? 499 : 1499;
  const mentorshipCost = includeMentorship ? (model === 'standard' ? 150 : 350) : 0;
  const gpuCost = gpuNodes * (model === 'standard' ? 75 : 120);
  
  const rawTotal = baseCost + mentorshipCost + gpuCost;
  const finalTotal = term === 'yearly' ? Math.floor(rawTotal * 0.8) : rawTotal;

  const handleProvision = () => {
    setIsProvisioned(true);
    setTimeout(() => {
      setIsProvisioned(false);
    }, 6000);
  };

  return (
    <div id="pricing-calculator" className="space-y-6 text-left py-1">
      <div className="flex border border-[#141414] rounded-none p-1 bg-white">
        <button
          onClick={() => setModel('standard')}
          className={`flex-1 text-center py-2.5 rounded-none font-sans uppercase tracking-wider font-bold text-xs transition-all cursor-pointer ${
            model === 'standard'
              ? 'bg-[#141414] text-[#f8f7f2]'
              : 'text-[#141414]/60 hover:text-[#141414]'
          }`}
        >
          Individual Scholar
        </button>
        <button
          onClick={() => setModel('enterprise')}
          className={`flex-1 text-center py-2.5 rounded-none font-sans uppercase tracking-wider font-bold text-xs transition-all cursor-pointer ${
            model === 'enterprise'
              ? 'bg-[#d34a2e] text-[#f8f7f2]'
              : 'text-[#141414]/60 hover:text-[#141414]'
          }`}
        >
          Research Lab / Team
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
        {/* Sliders and Toggles */}
        <div className="space-y-5">
          {/* Term Switch */}
          <div>
            <span className="block text-xs font-bold uppercase tracking-widest text-[#141414]/60 mb-2 font-mono">
              // Billing Interval
            </span>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setTerm('monthly')}
                className={`flex-1 py-2 px-3 rounded-none text-xs uppercase tracking-wider font-semibold border ${
                  term === 'monthly'
                    ? 'border-[#141414] bg-[#141414] text-[#f8f7f2]'
                    : 'border-[#141414]/20 bg-white text-[#141414]/60'
                }`}
              >
                Monthly basis
              </button>
              <button
                type="button"
                onClick={() => setTerm('yearly')}
                className={`flex-1 py-2 px-3 rounded-none text-xs uppercase tracking-wider font-semibold border flex items-center justify-center gap-1.5 ${
                  term === 'yearly'
                    ? 'border-[#141414] bg-[#141414] text-[#f8f7f2]'
                    : 'border-[#141414]/20 bg-white text-[#141414]/60'
                }`}
              >
                Yearly plan <span className="text-[10px] text-[#d34a2e] font-bold">— SAVE 20%</span>
              </button>
            </div>
          </div>

          {/* GPU Compute Node allocates */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-xs font-bold uppercase tracking-widest text-[#141414]/60 flex items-center gap-1.5 font-mono">
                <Cpu className="w-4 h-4 text-[#d34a2e]" /> // Cloud Compute Scale
              </span>
              <span className="text-xs font-mono font-bold text-[#141414]">
                {gpuNodes} H100 Virtual Cluster{gpuNodes > 1 ? 's' : ''}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="8"
              value={gpuNodes}
              onChange={(e) => setGpuNodes(parseInt(e.target.value))}
              className="w-full accent-[#d34a2e] bg-[#141414]/5 h-1.5 rounded-none cursor-pointer"
            />
            <span className="text-[10px] text-[#141414]/50 leading-relaxed block mt-1.5 font-sans">
              Provides dedicated high-throughput cloud cluster containers for model deployment & hyperparameter testing.
            </span>
          </div>

          {/* Mentorship Switch */}
          <div className="flex items-center justify-between p-4 rounded-none border border-[#141414]/15 bg-white">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[#141414] text-[#f8f7f2] rounded-none shrink-0">
                <Users className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-bold text-[#141414] block">Drill-down Peer Reviews</span>
                <span className="text-[10px] text-[#141414]/70 block mt-0.5">Add weekly 1-on-1 code critiques with AI core researchers.</span>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer select-none">
              <input
                type="checkbox"
                checked={includeMentorship}
                onChange={() => setIncludeMentorship(!includeMentorship)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-[#141414]/10 peer-focus:outline-none rounded-none peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-[#141414] after:rounded-none after:h-4 after:w-4 after:transition-all peer-checked:bg-[#d34a2e] peer-checked:after:bg-white" />
            </label>
          </div>
        </div>

        {/* Dynamic pricing ticket breakdown card */}
        <div className="p-5 rounded-none border border-[#141414] bg-white flex flex-col justify-between relative shadow-[4px_4px_0px_#141414]">
          <div>
            <div className="flex justify-between items-center pb-3 border-b border-[#141414]/10 mb-3.5">
              <span className="text-xs tracking-wider uppercase font-bold text-[#141414]/60 font-mono">// PLATFORM SUMMARY</span>
              <span className="text-[10px] text-[#d34a2e] font-mono font-bold uppercase tracking-wider">SECURE INSTANCE</span>
            </div>

            <div className="space-y-3 text-xs text-[#141414]/80">
              <div className="flex justify-between">
                <span>Core Cohort License:</span>
                <span className="font-mono text-[#141414] font-bold">${baseCost}</span>
              </div>
              <div className="flex justify-between">
                <span>GPU Cloud nodes allocation:</span>
                <span className="font-mono text-[#141414] font-bold">${gpuCost}</span>
              </div>
              {includeMentorship && (
                <div className="flex justify-between">
                  <span>Elite mentor guidance:</span>
                  <span className="font-mono text-[#141414] font-bold">${mentorshipCost}</span>
                </div>
              )}
              {term === 'yearly' && (
                <div className="flex justify-between text-[#d34a2e]">
                  <span>Yearly Discount (20%):</span>
                  <span className="font-mono font-bold">-${Math.floor(rawTotal * 0.2)}</span>
                </div>
              )}
            </div>
          </div>

          <div className="pt-4 mt-4 border-t border-dashed border-[#141414]/15">
            <div className="flex items-baseline justify-between mb-4">
              <span className="text-sm font-bold text-[#141414] uppercase tracking-wide">Estimated Cost</span>
              <div className="text-right">
                <span className="text-3xl font-bold text-[#d34a2e] font-mono">${finalTotal}</span>
                <span className="text-[10px] text-[#141414]/60 block mt-0.5">/ {term === 'monthly' ? 'month' : 'month (billed yearly)'}</span>
              </div>
            </div>

            {isProvisioned ? (
              <div className="bg-[#2ed35b]/10 text-[#259b43] border border-[#2ed35b] p-3 text-xs rounded-none font-sans font-medium text-center animate-pulse">
                Order Registered! Preparing license keys & GPU compute clusters.
              </div>
            ) : (
              <button
                onClick={handleProvision}
                className="w-full bg-[#141414] hover:bg-[#d34a2e] text-[#f8f7f2] font-semibold py-3 px-4 rounded-none text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Flame className="w-4 h-4" />
                <span>Provision Workspace Instance</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
