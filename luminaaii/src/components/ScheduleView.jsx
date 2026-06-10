import { useState } from 'react';
import { WORKSHOPS } from '../data.js';
import { Calendar, User, Clock, AlertCircle, CheckCircle } from 'lucide-react';

export default function ScheduleView() {
  const [registeredIds, setRegisteredIds] = useState([]);
  const [successId, setSuccessId] = useState(null);

  const handleRegister = (id) => {
    if (registeredIds.includes(id)) return;
    setRegisteredIds(prev => [...prev, id]);
    setSuccessId(id);
    setTimeout(() => setSuccessId(null), 3000);
  };

  return (
    <div id="schedule-view-container" className="space-y-6 text-left py-1">
      <div className="border bg-[#141414]/5 border-[#141414]/15 p-4 rounded-none flex items-start gap-3 mb-2">
        <AlertCircle className="w-5 h-5 text-[#d34a2e] shrink-0 mt-0.5" />
        <p className="text-xs text-[#141414]/65 leading-relaxed font-sans">
          ⚡ <strong>Live-streamed Architectural Sessions:</strong> Group sizes are strictly limited to ensure direct active feedback and Q&A interactions with core researchers. Recording archives are shared forever with confirmed scholars.
        </p>
      </div>

      <div className="space-y-5">
        {WORKSHOPS.map(w => {
          const isRegistered = registeredIds.includes(w.id);
          const isSuccess = successId === w.id;

          return (
            <div
              key={w.id}
              className={`p-5 rounded-none border transition-all ${
                isRegistered
                  ? 'bg-green-500/5 border-green-500/20'
                  : 'bg-white border-[#141414]/15 hover:border-[#141414]'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-3">
                <div>
                  <h4 className="font-serif italic text-xl font-bold text-[#141414] tracking-tight leading-snug">
                    {w.title}
                  </h4>
                  <div className="flex items-center gap-1.5 mt-1.5 text-xs text-[#141414]/70 font-medium font-sans">
                    <User className="w-3.5 h-3.5 text-[#d34a2e]" />
                    <span>Taught by: {w.instructor}</span>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-[10px] uppercase font-mono tracking-wider font-semibold bg-[#141414]/5 text-[#141414]/70 border border-[#141414]/10 px-2.5 py-0.5 rounded-none">
                    {w.duration}
                  </span>
                </div>
              </div>

              <p className="text-xs text-[#141414]/70 leading-relaxed mb-4 font-sans">
                {w.description}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#141414]/10">
                <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-[#141414]/60 font-sans">
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#d34a2e]" />
                    <span className="font-mono">{w.date}</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#d34a2e]" />
                    <span className="font-mono">{w.time}</span>
                  </span>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                  <span className="text-[11px] font-semibold text-[#141414]/60 font-sans">
                    🔥 {w.seatsRemaining - (isRegistered ? 1 : 0)} seats left
                  </span>
                  <button
                    disabled={isRegistered}
                    onClick={() => handleRegister(w.id)}
                    className={`px-4 py-2 rounded-none font-bold text-xs uppercase tracking-wider transition-all cursor-pointer ${
                      isRegistered
                        ? 'bg-transparent text-[#218e42] border border-[#2cb555]/30 cursor-default'
                        : 'bg-[#141414] hover:bg-[#d34a2e] text-[#f8f7f2]'
                    }`}
                  >
                    {isSuccess ? (
                      <span className="flex items-center gap-1">
                        <CheckCircle className="w-3.5 h-3.5" /> Booked!
                      </span>
                    ) : isRegistered ? (
                      'Reservation Secured'
                    ) : (
                      'Book Workshop Pass'
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
