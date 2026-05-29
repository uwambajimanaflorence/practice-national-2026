import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Transaction() {
  const [transactions, setTransactions] = useState([]);
  const [form, setForm] = useState({ transactionDate: '', quantityMoved: '', transactionType: '', productCode: '', warehouseCode: '' });
  const [editId, setEditId] = useState(null);

  useEffect(() => { fetchTransactions(); }, []);

  const fetchTransactions = async () => {
    const res = await axios.get('http://localhost:5000/api/transactions');
    setTransactions(res.data);
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editId) {
      await axios.put(`http://localhost:5000/api/transactions/${editId}`, form);
      alert('Transaction updated!');
    } else {
      await axios.post('http://localhost:5000/api/transactions', form);
      alert('Transaction added!');
    }
    setForm({ transactionDate: '', quantityMoved: '', transactionType: '', productCode: '', warehouseCode: '' });
    setEditId(null);
    fetchTransactions();
  };

  const handleEdit = (txn) => {
    setForm({ transactionDate: txn.transactionDate.split('T')[0], quantityMoved: txn.quantityMoved, transactionType: txn.transactionType, productCode: txn.productCode, warehouseCode: txn.warehouseCode });
    setEditId(txn.transactionID);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure?')) {
      await axios.delete(`http://localhost:5000/api/transactions/${id}`);
      fetchTransactions();
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto mt-6">
      <div className="bg-white p-4 rounded shadow mb-6">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">{editId ? 'Update' : 'Add'} Transaction</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input type="date" name="transactionDate" onChange={handleChange} value={form.transactionDate} className="p-2 border rounded" required />
          <input type="number" name="quantityMoved" placeholder="Qty Moved" onChange={handleChange} value={form.quantityMoved} className="p-2 border rounded" required />
          <select name="transactionType" onChange={handleChange} value={form.transactionType} className="p-2 border rounded" required>
            <option value="">Select Type</option>
            <option value="IN">Stock IN</option>
            <option value="OUT">Stock OUT</option>
          </select>
          <input type="text" name="productCode" placeholder="Product Code" onChange={handleChange} value={form.productCode} className="p-2 border rounded" required />
          <input type="text" name="warehouseCode" placeholder="Warehouse Code" onChange={handleChange} value={form.warehouseCode} className="p-2 border rounded" required />
          <button type="submit" className={`col-span-1 md:col-span-2 text-white p-2 rounded ${editId ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-blue-600 hover:bg-blue-700'}`}>{editId ? 'Update' : 'Save'}</button>
        </form>
      </div>

      <div className="bg-white p-4 rounded shadow">
        <h2 className="text-xl font-bold mb-4">Transactions List</h2>
        
        {/* Responsive Table Wrapper - Notice the opening and closing div */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-2 border">Date</th>
                <th className="p-2 border">Qty</th>
                <th className="p-2 border">Type</th>
                <th className="p-2 border">Product</th>
                <th className="p-2 border">Warehouse</th>
                <th className="p-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((txn) => (
                <tr key={txn.transactionID}>
                  <td className="p-2 border">{txn.transactionDate.split('T')[0]}</td>
                  <td className="p-2 border">{txn.quantityMoved}</td>
                  <td className="p-2 border">{txn.transactionType}</td>
                  <td className="p-2 border">{txn.productCode}</td>
                  <td className="p-2 border">{txn.warehouseCode}</td>
                  <td className="p-2 border flex space-x-2">
                    <button onClick={() => handleEdit(txn)} className="bg-yellow-500 text-white px-2 py-1 rounded text-sm">Edit</button>
                    <button onClick={() => handleDelete(txn.transactionID)} className="bg-red-500 text-white px-2 py-1 rounded text-sm">Del</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div> {/* <-- This is the closing div that fixes your error */}

      </div>
    </div>
  );
}