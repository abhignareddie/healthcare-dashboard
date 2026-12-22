import { useState, useEffect } from 'react';
import axios from 'axios';
import Header from './components/Header';
import PatientsList from './components/PatientsList';
import PatientProfile from './components/PatientProfile';
import DiagnosisHistory from './components/DiagnosisHistory';
import DiagnosticList from './components/DiagnosticList';
import LabResults from './components/LabResults';

function App() {
  const [patients, setPatients] = useState([]);
  const [jessicaData, setJessicaData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        setLoading(true);
        // Base64 encoding coalition:skills-test dynamically
        const username = 'coalition';
        const password = 'skills-test';
        const token = btoa(`${username}:${password}`);

        const response = await axios.get('https://fedskillstest.coalitiontechnologies.workers.dev', {
          headers: {
            'Authorization': `Basic ${token}`
          }
        });

        setPatients(response.data);

        // Find Jessica Taylor
        const jessica = response.data.find(p => p.name === "Jessica Taylor");
        if (jessica) {
          setJessicaData(jessica);
        } else {
          setError("Jessica Taylor data not found in API.");
        }
      } catch (err) {
        console.error("API error:", err);
        setError("Failed to fetch patient data from API. Please check your credentials or network.");
      } finally {
        setLoading(false);
      }
    };

    fetchPatients();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F6F7F8]">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-[#01F0D0] border-t-transparent rounded-full animate-spin"></div>
          <p className="text-[#07263E] font-bold text-lg">Loading Dashboard Data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F6F7F8] p-4">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-lg text-center">
          <svg className="w-16 h-16 text-red-500 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <h2 className="text-xl font-extrabold text-[#07263E] mb-2">System Error</h2>
          <p className="text-[#707070] text-sm mb-6">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-[#01F0D0] hover:bg-[#00d7ba] text-[#07263E] font-bold py-2.5 px-6 rounded-full transition-colors"
          >
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F7F8] p-4 xl:p-6 flex flex-col font-sans max-w-[1600px] mx-auto">
      {/* Header component */}
      <Header />

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start flex-1">
        {/* Left Column: Patients List */}
        <aside className="lg:col-span-3 xl:col-span-3 h-full">
          <PatientsList
            patients={patients}
            activePatientName="Jessica Taylor"
            onSelectPatient={() => {}} // Keep Jessica Taylor active only as per instructions
          />
        </aside>

        {/* Middle Column: Diagnosis History and Diagnostic List */}
        <main className="lg:col-span-6 xl:col-span-6 flex flex-col gap-6">
          <DiagnosisHistory history={jessicaData?.diagnosis_history} />
          <DiagnosticList diagnosticList={jessicaData?.diagnostic_list} />
        </main>

        {/* Right Column: Patient Profile and Lab Results */}
        <aside className="lg:col-span-3 xl:col-span-3 flex flex-col gap-6">
          <PatientProfile patient={jessicaData} />
          <LabResults labResults={jessicaData?.lab_results} />
        </aside>
      </div>
    </div>
  );
}

export default App;