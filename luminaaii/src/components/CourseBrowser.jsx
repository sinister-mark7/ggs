import { useState } from 'react';
import { SELF_PACED_COURSES } from '../data.js';
import { Search, Hourglass, CheckSquare, Compass } from 'lucide-react';

export default function CourseBrowser() {
  const [query, setQuery] = useState('');
  const [successMsg, setSuccessMsg] = useState(null);

  const filteredCourses = SELF_PACED_COURSES.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(query.toLowerCase()) ||
                          course.description.toLowerCase().includes(query.toLowerCase());
    return matchesSearch;
  });

  const handleEnrollSelfPaced = (courseTitle) => {
    setSuccessMsg(`Instant Syllabus & pre-recorded learning path generated for: "${courseTitle}"`);
    setTimeout(() => setSuccessMsg(null), 4000);
  };

  return (
    <div id="course-browser-container" className="space-y-6 text-left py-1">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#141414]/60" />
        <input
          type="text"
          placeholder="Search self-paced courses (e.g., RLHF, Quantization...)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full bg-white border border-[#141414] focus:border-[#d34a2e] rounded-none py-3 pl-10 pr-4 text-sm text-[#141414] transition-all outline-none placeholder:text-[#141414]/40"
        />
      </div>

      {successMsg && (
        <div className="bg-[#d34a2e]/5 border border-[#d34a2e] text-xs text-[#d34a2e] p-3.5 rounded-none flex items-center justify-between">
          <span>{successMsg}</span>
          <span className="text-[10px] bg-[#d34a2e]/10 uppercase tracking-widest font-mono font-bold px-2 py-0.5 rounded-none ml-2 shrink-0">Syllabus Shared</span>
        </div>
      )}

      <div className="space-y-4">
        {filteredCourses.length > 0 ? (
          filteredCourses.map(course => (
            <div
              key={course.id}
              className="p-5 rounded-none border border-[#141414]/15 bg-white hover:border-[#141414] transition-all flex flex-col justify-between shadow-[2px_2px_0px_rgba(20,20,20,0.05)]"
            >
              <div>
                <div className="flex justify-between items-start gap-2 mb-2">
                  <h4 className="font-serif italic text-xl font-bold text-[#141414] tracking-tight leading-snug">
                    {course.title}
                  </h4>
                  <span className="text-[10px] uppercase font-mono tracking-wider font-semibold bg-[#141414]/5 text-[#141414]/70 border border-[#141414]/10 px-2 py-0.5 rounded-none shrink-0">
                    {course.badge}
                  </span>
                </div>

                <p className="text-xs text-[#141414]/70 leading-relaxed mb-4 font-sans">
                  {course.description}
                </p>

                {/* Scope points */}
                <div className="space-y-2 mb-5">
                  <span className="text-[9px] text-[#d34a2e] uppercase tracking-wider font-bold block font-mono">// What You'll Architect:</span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                     {course.highlights.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-1.5 text-xs text-[#141414]/80 leading-normal font-sans">
                        <CheckSquare className="w-3.5 h-3.5 text-[#d34a2e] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#141414]/10 gap-4">
                <span className="text-xs flex items-center gap-1.5 text-[#141414]/60 font-medium">
                  <Hourglass className="w-3.5 h-3.5 text-[#d34a2e]" />
                  <span className="font-mono">{course.duration}</span>
                </span>

                <button
                  onClick={() => handleEnrollSelfPaced(course.title)}
                  className="bg-transparent hover:bg-[#141414] text-[#141414] hover:text-[#f8f7f2] border border-[#141414] py-2 px-4 rounded-none font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 transition-all outline-none cursor-pointer"
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span>Interactive Enrollment</span>
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-6 text-brand-on-surface-variant/60 text-xs">
            No self-paced courses found matching "{query}"
          </div>
        )}
      </div>
    </div>
  );
}
