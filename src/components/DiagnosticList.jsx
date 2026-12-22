
export default function DiagnosticList({ diagnosticList }) {
  if (!diagnosticList) return null;

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm flex flex-col h-[340px]">
      <h2 className="text-xl font-extrabold text-[#07263E] mb-4 text-left">Diagnostic List</h2>
      <div className="flex-1 overflow-y-auto pr-1 custom-scrollbar">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#F6F7F8] rounded-xl overflow-hidden">
              <th className="p-4 rounded-l-xl text-sm font-extrabold text-[#07263E] w-1/3">Problem/Diagnosis</th>
              <th className="p-4 text-sm font-extrabold text-[#07263E] w-1/2">Description</th>
              <th className="p-4 rounded-r-xl text-sm font-extrabold text-[#07263E]">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#F6F7F8]">
            {diagnosticList.map((diag, index) => (
              <tr key={index} className="hover:bg-[#F6F7F8]/50 transition-colors">
                <td className="p-4 text-sm font-semibold text-[#07263E]">{diag.name}</td>
                <td className="p-4 text-sm text-[#707070]">{diag.description}</td>
                <td className="p-4 text-sm font-semibold text-[#07263E]">{diag.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
