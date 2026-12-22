
export default function PatientProfile({ patient }) {
  if (!patient) return null;

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm flex flex-col items-center">
      {/* Profile Pic & Name */}
      <img
        src={patient.profile_picture}
        alt={patient.name}
        className="w-32 h-32 rounded-full object-cover mb-4 mt-2"
      />
      <h2 className="text-2xl font-extrabold text-[#07263E] mb-6 text-center">{patient.name}</h2>

      {/* Info details */}
      <div className="w-full space-y-5 text-left mb-6">
        {/* DOB */}
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-[#F6F7F8] flex items-center justify-center text-[#07263E]">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <div>
            <p className="text-xs text-[#707070]">Date Of Birth</p>
            <p className="text-sm font-bold text-[#07263E]">{patient.date_of_birth}</p>
          </div>
        </div>

        {/* Gender */}
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-[#F6F7F8] flex items-center justify-center text-[#07263E]">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <div>
            <p className="text-xs text-[#707070]">Gender</p>
            <p className="text-sm font-bold text-[#07263E]">{patient.gender}</p>
          </div>
        </div>

        {/* Phone */}
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-[#F6F7F8] flex items-center justify-center text-[#07263E]">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </div>
          <div>
            <p className="text-xs text-[#707070]">Contact Info.</p>
            <p className="text-sm font-bold text-[#07263E]">{patient.phone_number}</p>
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-[#F6F7F8] flex items-center justify-center text-[#07263E]">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <div>
            <p className="text-xs text-[#707070]">Emergency Contact</p>
            <p className="text-sm font-bold text-[#07263E]">{patient.emergency_contact}</p>
          </div>
        </div>

        {/* Insurance */}
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-[#F6F7F8] flex items-center justify-center text-[#07263E]">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <div>
            <p className="text-xs text-[#707070]">Insurance Provider</p>
            <p className="text-sm font-bold text-[#07263E]">{patient.insurance_type}</p>
          </div>
        </div>
      </div>

      {/* Show All Button */}
      <button className="bg-[#01F0D0] hover:bg-[#00d7ba] text-[#07263E] font-bold text-sm px-6 py-3 rounded-full transition-colors w-full">
        Show All Information
      </button>
    </div>
  );
}
