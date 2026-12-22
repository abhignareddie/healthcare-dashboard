import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function DiagnosisHistory({ history }) {
  if (!history || history.length === 0) return null;

  // Most recent 6 months for the chart
  const recentHistory = history.slice(0, 6).reverse();
  const labels = recentHistory.map(entry => `${entry.month.substring(0, 3)}, ${entry.year}`);

  const systolicData = recentHistory.map(entry => entry.blood_pressure.systolic.value);
  const diastolicData = recentHistory.map(entry => entry.blood_pressure.diastolic.value);

  // Latest entry (most recent) is history[0]
  const latestEntry = history[0];

  const chartData = {
    labels,
    datasets: [
      {
        label: 'Systolic',
        data: systolicData,
        borderColor: '#C26EB4',
        backgroundColor: '#E66FD2',
        pointBorderColor: '#FFF',
        pointBackgroundColor: '#E66FD2',
        pointBorderWidth: 2,
        pointHoverRadius: 7,
        pointRadius: 6,
        tension: 0.4,
      },
      {
        label: 'Diastolic',
        data: diastolicData,
        borderColor: '#7E6CAB',
        backgroundColor: '#8C6FE6',
        pointBorderColor: '#FFF',
        pointBackgroundColor: '#8C6FE6',
        pointBorderWidth: 2,
        pointHoverRadius: 7,
        pointRadius: 6,
        tension: 0.4,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false, // Custom legend in HTML
      },
      tooltip: {
        mode: 'index',
        intersect: false,
      },
    },
    scales: {
      y: {
        min: 60,
        max: 180,
        ticks: {
          stepSize: 20,
          color: '#07263E',
          font: {
            family: 'Manrope',
            size: 12,
          },
        },
        grid: {
          color: '#E5E7EB',
        },
      },
      x: {
        ticks: {
          color: '#07263E',
          font: {
            family: 'Manrope',
            size: 12,
          },
        },
        grid: {
          display: false,
        },
      },
    },
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm flex flex-col gap-6">
      <h2 className="text-2xl font-extrabold text-[#07263E] text-left m-0">Diagnosis History</h2>

      {/* Blood Pressure Block */}
      <div className="bg-[#F4F0FA] rounded-2xl p-5 flex flex-col md:flex-row gap-6">
        {/* Chart */}
        <div className="flex-1 h-[220px]">
          <div className="flex justify-between items-center mb-2">
            <h3 className="font-extrabold text-[#07263E] text-base">Blood Pressure</h3>
            <div className="flex items-center gap-1 text-xs text-[#07263E] font-medium bg-transparent border-0 outline-none cursor-pointer">
              Last 6 Months
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
          <div className="w-full h-full relative" style={{ height: '180px' }}>
            <Line data={chartData} options={chartOptions} />
          </div>
        </div>

        {/* Legend / Metrics */}
        <div className="w-full md:w-[180px] flex flex-col gap-4 text-left border-t md:border-t-0 md:border-l border-[#CBC8D4] pt-4 md:pt-0 md:pl-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-3.5 h-3.5 rounded-full bg-[#E66FD2] inline-block border border-white"></span>
              <span className="text-sm font-bold text-[#07263E]">Systolic</span>
            </div>
            <p className="text-2xl font-extrabold text-[#07263E]">{latestEntry.blood_pressure.systolic.value}</p>
            <div className="flex items-center gap-1.5 mt-1">
              {latestEntry.blood_pressure.systolic.levels.toLowerCase().includes('higher') && (
                <svg className="w-3 h-3 text-[#FF6B6B]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" clipRule="evenodd" />
                </svg>
              )}
              <span className="text-xs text-[#07263E] font-medium">{latestEntry.blood_pressure.systolic.levels}</span>
            </div>
          </div>

          <div className="border-t border-[#CBC8D4] pt-3">
            <div className="flex items-center gap-2 mb-1">
              <span className="w-3.5 h-3.5 rounded-full bg-[#8C6FE6] inline-block border border-white"></span>
              <span className="text-sm font-bold text-[#07263E]">Diastolic</span>
            </div>
            <p className="text-2xl font-extrabold text-[#07263E]">{latestEntry.blood_pressure.diastolic.value}</p>
            <div className="flex items-center gap-1.5 mt-1">
              {latestEntry.blood_pressure.diastolic.levels.toLowerCase().includes('lower') && (
                <svg className="w-3 h-3 text-[#7E6CAB]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              )}
              <span className="text-xs text-[#07263E] font-medium">{latestEntry.blood_pressure.diastolic.levels}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Cards Block (Respiratory Rate, Temperature, Heart Rate) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Respiratory Rate */}
        <div className="bg-[#E0F3FA] rounded-2xl p-4 flex flex-col gap-4 text-left shadow-sm">
          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#E0F3FA] shadow-sm">
            {/* respiratory icon */}
            <svg className="w-6 h-6 text-[#2E7D32]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 7.89H17.5" />
            </svg>
          </div>
          <div>
            <p className="text-[#07263E] font-bold text-sm">Respiratory Rate</p>
            <p className="text-2xl font-extrabold text-[#07263E] mt-1">{latestEntry.respiratory_rate.value} bpm</p>
          </div>
          <p className="text-xs text-[#07263E] font-medium">{latestEntry.respiratory_rate.levels}</p>
        </div>

        {/* Temperature */}
        <div className="bg-[#FFE6E9] rounded-2xl p-4 flex flex-col gap-4 text-left shadow-sm">
          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#FFE6E9] shadow-sm">
            {/* temp icon */}
            <svg className="w-6 h-6 text-[#C62828]" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <div>
            <p className="text-[#07263E] font-bold text-sm">Temperature</p>
            <p className="text-2xl font-extrabold text-[#07263E] mt-1">{latestEntry.temperature.value} °F</p>
          </div>
          <p className="text-xs text-[#07263E] font-medium">{latestEntry.temperature.levels}</p>
        </div>

        {/* Heart Rate */}
        <div className="bg-[#FFE6F1] rounded-2xl p-4 flex flex-col gap-4 text-left shadow-sm">
          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-[#FFE6F1] shadow-sm">
            {/* heart icon */}
            <svg className="w-6 h-6 text-[#AD1457]" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
              <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <p className="text-[#07263E] font-bold text-sm">Heart Rate</p>
            <p className="text-2xl font-extrabold text-[#07263E] mt-1">{latestEntry.heart_rate.value} bpm</p>
          </div>
          <p className="text-xs text-[#07263E] font-medium flex items-center gap-1.5">
            {latestEntry.heart_rate.levels.toLowerCase().includes('lower') && (
              <svg className="w-3 h-3 text-[#AD1457]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            )}
            {latestEntry.heart_rate.levels}
          </p>
        </div>
      </div>
    </div>
  );
}
