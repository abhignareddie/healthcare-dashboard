
export default function Header() {
  return (
    <header className="flex items-center justify-between bg-white px-8 py-3 rounded-full mb-6 shadow-sm">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" width="122" height="48" viewBox="0 0 122 48" fill="none">
          <path d="M12.1 36.1C8.6 36.1 5.8 33.3 5.8 29.8C5.8 26.3 8.6 23.5 12.1 23.5C15.6 23.5 18.4 26.3 18.4 29.8C18.4 33.3 15.6 36.1 12.1 36.1ZM12.1 18.8C10.7 18.8 9.4 17.6 9.4 16.2C9.4 14.8 10.7 13.6 12.1 13.6C13.5 13.6 14.7 14.8 14.7 16.2C14.7 17.6 13.5 18.8 12.1 18.8ZM12.1 0C5.4 0 0 5.4 0 12.1C0 18.8 5.4 24.2 12.1 24.2C18.8 24.2 24.2 18.8 24.2 12.1C24.2 5.4 18.8 0 12.1 0Z" fill="#01F0D0"/>
          <path d="M43.7 20.3V14.1H33.4V20.3H30.2V14.1H20V20.3H16.8V6.9H20V11.1H30.2V6.9H33.4V11.1H43.7V6.9H46.9V20.3H43.7Z" fill="#07263E"/>
          <path d="M60.4 16.2C60.4 17.8 59.1 18.9 57.2 18.9H50.5V6.9H57.1C58.9 6.9 60.2 8 60.2 9.5C60.2 10.7 59.4 11.6 58.2 11.9C59.6 12.2 60.4 13.3 60.4 16.2ZM53.6 9.2V11.6H56.7C57.4 11.6 58 11.2 58 10.4C58 9.6 57.4 9.2 56.7 9.2H53.6ZM53.6 13.9V16.6H57.1C57.8 16.6 58.4 16.2 58.4 15.2C58.4 14.2 57.8 13.9 57.1 13.9H53.6Z" fill="#07263E"/>
          <path d="M72.9 6.9V9.4H68.8V12.1H72.5V14.6H68.8V17.8H73.1V20.3H65.6V6.9H72.9Z" fill="#07263E"/>
          <path d="M84.7 16.2C84.7 17.8 83.4 18.9 81.5 18.9H74.8V6.9H81.4C83.2 6.9 84.5 8 84.5 9.5C84.5 10.7 83.7 11.6 82.5 11.9C83.9 12.2 84.7 13.3 84.7 16.2ZM77.9 9.2V11.6H81C81.7 11.6 82.3 11.2 82.3 10.4C82.3 9.6 81.7 9.2 81 9.2H77.9ZM77.9 13.9V16.6H81.4C82.1 13.9 82.7 13.9 82.7 15.2C82.7 16.2 82.1 16.6 81.4 16.6H77.9Z" fill="#07263E"/>
          <path d="M96.2 16.4C96.2 18.8 94.2 20.3 91.5 20.3H85.9V6.9H91.3C94 6.9 95.9 8.4 95.9 10.8C95.9 12.2 95.1 13.1 93.9 13.5C95.3 13.9 96.2 15 96.2 16.4ZM89.1 9.2V12.4H91.1C92 12.4 92.7 11.9 92.7 10.8C92.7 9.7 92 9.2 91.1 9.2H89.1ZM89.1 14.8V18H91.3C92.2 18 92.9 17.5 92.9 16.4C92.9 15.3 92.2 14.8 91.3 14.8H89.1Z" fill="#07263E"/>
        </svg>
        <h1 className="hidden sm:inline font-extrabold text-xl tracking-tight text-[#07263E]" id="logo-title">TestReactLabs</h1>
      </div>

      {/* Navigation */}
      <nav className="flex items-center gap-1">
        <button className="flex items-center gap-2 px-4 py-2 rounded-full text-[#07263E] hover:bg-[#F6F7F8] font-semibold text-sm transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
          Overview
        </button>
        <button className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#01F0D0] text-[#07263E] font-bold text-sm transition-colors shadow-sm">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          Patients
        </button>
        <button className="flex items-center gap-2 px-4 py-2 rounded-full text-[#07263E] hover:bg-[#F6F7F8] font-semibold text-sm transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          Schedule
        </button>
        <button className="flex items-center gap-2 px-4 py-2 rounded-full text-[#07263E] hover:bg-[#F6F7F8] font-semibold text-sm transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          Message
        </button>
        <button className="flex items-center gap-2 px-4 py-2 rounded-full text-[#07263E] hover:bg-[#F6F7F8] font-semibold text-sm transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
          </svg>
          Transactions
        </button>
      </nav>

      {/* Doctor Profile info */}
      <div className="flex items-center gap-3 border-l border-[#F6F7F8] pl-6">
        <img
          src="https://fedskillstest.ct.digital/1.png"
          alt="Dr. Jose Simmons"
          className="w-10 h-10 rounded-full object-cover"
        />
        <div className="hidden lg:block text-left">
          <p className="text-sm font-bold text-[#07263E]">Dr. Jose Simmons</p>
          <p className="text-xs text-[#707070]">General Practitioner</p>
        </div>

        {/* Action icons */}
        <div className="flex items-center gap-2 ml-2 border-l border-[#F6F7F8] pl-4">
          <button className="text-[#07263E] hover:text-[#01F0D0] transition-colors p-1" aria-label="Settings">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
          <button className="text-[#07263E] hover:text-[#01F0D0] transition-colors p-1" aria-label="Menu">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
