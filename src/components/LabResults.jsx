
export default function LabResults({ labResults }) {
  if (!labResults) return null;

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm flex flex-col h-[280px]">
      <h2 className="text-xl font-extrabold text-[#07263E] mb-4 text-left">Lab Results</h2>
      <div className="flex-1 overflow-y-auto custom-scrollbar space-y-2 pr-1">
        {labResults.map((result, idx) => (
          <div
            key={idx}
            className="flex items-center justify-between p-3 rounded-xl bg-white hover:bg-[#F6F7F8] transition-colors"
          >
            <span className="text-sm font-semibold text-[#07263E]">{result}</span>
            <button
              aria-label={`Download ${result}`}
              className="text-[#07263E] hover:text-[#01F0D0] transition-colors p-1"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
