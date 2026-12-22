
export default function PatientsList({ patients, activePatientName, onSelectPatient }) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm flex flex-col h-[780px]">
      {/* Sidebar Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-extrabold text-[#07263E] m-0">Patients</h2>
        <button aria-label="Search patients" className="text-[#07263E] hover:text-[#01F0D0] transition-colors p-1">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
      </div>

      {/* Patient Items List */}
      <div className="flex-1 overflow-y-auto custom-scrollbar pr-1 space-y-1">
        {patients.map((patient) => {
          const isActive = patient.name === activePatientName;
          return (
            <div
              key={patient.name}
              onClick={() => onSelectPatient && onSelectPatient(patient)}
              className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all duration-200 ${
                isActive ? 'bg-[#D8FCF7]' : 'hover:bg-[#F6F7F8]'
              }`}
            >
              <div className="flex items-center gap-3">
                <img
                  src={patient.profile_picture}
                  alt={patient.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="text-left">
                  <p className="text-sm font-bold text-[#07263E]">{patient.name}</p>
                  <p className="text-xs text-[#707070]">
                    {patient.gender}, {patient.age}
                  </p>
                </div>
              </div>

              {/* Three dot action icon */}
              <button aria-label="Patient options" className="text-[#07263E] hover:text-[#01F0D0] transition-colors p-1">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zm6 0a2 2 0 11-4 0 2 2 0 014 0zm6 0a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
