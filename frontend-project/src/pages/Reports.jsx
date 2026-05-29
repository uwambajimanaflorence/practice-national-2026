import { useState } from 'react';
import axios from 'axios';

export default function Reports() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reportData, setReportData] = useState(null);

  const generateReport = async (start, end) => {
    setStartDate(start);
    setEndDate(end);
    try {
      const res = await axios.get(`http://localhost:5000/api/reports/summary?startDate=${start}&endDate=${end}`);
      setReportData(res.data);
    } catch (error) {
      alert('Error generating report');
    }
  };

  const setDaily = () => {
    const today = new Date().toISOString().split('T')[0];
    generateReport(today, today);
  };

  const setWeekly = () => {
    const today = new Date();
    const weekAgo = new Date(today.setDate(today.getDate() - 7)).toISOString().split('T')[0];
    const todayStr = new Date().toISOString().split('T')[0];
    generateReport(weekAgo, todayStr);
  };

  const setMonthly = () => {
    const today = new Date();
    const monthAgo = new Date(today.setMonth(today.getMonth() - 1)).toISOString().split('T')[0];
    const todayStr = new Date().toISOString().split('T')[0];
    generateReport(monthAgo, todayStr);
  };

  const handleCustomSearch = (e) => {
    e.preventDefault();
    if (startDate && endDate) {
      generateReport(startDate, endDate);
    } else {
      alert('Please select both dates');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="p-6 max-w-6xl mx-auto mt-6">
      
      {/* WRAPPER FOR NO PRINT ELEMENTS (Buttons & Forms) */}
      <div className="no-print">
        <div className="bg-white p-4 rounded shadow mb-6">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">Inventory Reports</h2>
          
          <div className="flex flex-wrap gap-4 mb-6">
            <button onClick={setDaily} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Daily</button>
            <button onClick={setWeekly} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">Weekly</button>
            <button onClick={setMonthly} className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700">Monthly</button>
          </div>

          <form onSubmit={handleCustomSearch} className="flex flex-wrap gap-4 items-end mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700">Start Date</label>
              <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="p-2 border rounded" required />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">End Date</label>
              <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="p-2 border rounded" required />
            </div>
            <button type="submit" className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-900">Search</button>
          </form>
        </div>
      </div>

      {/* PRINTABLE AREA - This will show on paper */}
      <div id="printableArea" className="bg-white p-8 rounded shadow">
        
        {/* Print Button - Only shows on screen */}
        {reportData && (
          <div className="flex justify-end mb-4 no-print">
            <button onClick={handlePrint} className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600 flex items-center gap-2">
              🖨️ Print Report
            </button>
          </div>
        )}

        <h2 className="text-2xl font-bold mb-2 text-gray-800">StockHub Inventory Report</h2>
        {startDate && endDate && (
          <p className="text-sm text-gray-500 mb-6">Period: {startDate} to {endDate}</p>
        )}

        {reportData && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="bg-green-100 p-4 rounded shadow text-center">
                <h3 className="text-xl font-bold text-green-800">Total Stock IN</h3>
                <p className="text-3xl font-bold text-green-600">{reportData.stockIn}</p>
              </div>
              <div className="bg-red-100 p-4 rounded shadow text-center">
                <h3 className="text-xl font-bold text-red-800">Total Stock OUT</h3>
                <p className="text-3xl font-bold text-red-600">{reportData.stockOut}</p>
              </div>
              <div className="bg-blue-100 p-4 rounded shadow text-center">
                <h3 className="text-xl font-bold text-blue-800">Available Stock</h3>
                <p className="text-3xl font-bold text-blue-600">{reportData.availableStock}</p>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-2">Transaction Details</h3>
              
              {/* Responsive Table Wrapper */}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[600px]">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="p-2 border">Date</th>
                      <th className="p-2 border">Type</th>
                      <th className="p-2 border">Quantity</th>
                      <th className="p-2 border">Product Code</th>
                      <th className="p-2 border">Warehouse Code</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reportData.transactions.length > 0 ? (
                      reportData.transactions.map((txn) => (
                        <tr key={txn.transactionID}>
                          <td className="p-2 border">{txn.transactionDate.split('T')[0]}</td>
                          <td className="p-2 border">{txn.transactionType}</td>
                          <td className="p-2 border">{txn.quantityMoved}</td>
                          <td className="p-2 border">{txn.productCode}</td>
                          <td className="p-2 border">{txn.warehouseCode}</td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="5" className="p-4 text-center text-gray-500">No transactions found in this period.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div> {/* End of responsive table wrapper */}

            </div>
          </>
        )}
      </div>
    </div>
  );
}