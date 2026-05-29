import { useState } from 'react';
import axios from 'axios';

export default function Warehouse() {
  const [warehouse, setWarehouse] = useState({
    warehouseCode: '', warehouseName: '', warehouseLocation: '', productCode: ''
  });

  const handleChange = (e) => setWarehouse({ ...warehouse, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/warehouses', warehouse);
      alert('Warehouse added successfully!');
      setWarehouse({ warehouseCode: '', warehouseName: '', warehouseLocation: '', productCode: '' });
    } catch (error) {
      alert('Error adding warehouse');
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto bg-white rounded shadow mt-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Add Warehouse</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" name="warehouseCode" placeholder="Warehouse Code" onChange={handleChange} value={warehouse.warehouseCode} className="w-full p-2 border rounded" required />
        <input type="text" name="warehouseName" placeholder="Warehouse Name" onChange={handleChange} value={warehouse.warehouseName} className="w-full p-2 border rounded" required />
        <input type="text" name="warehouseLocation" placeholder="Location" onChange={handleChange} value={warehouse.warehouseLocation} className="w-full p-2 border rounded" required />
        <input type="text" name="productCode" placeholder="Product Code (FK)" onChange={handleChange} value={warehouse.productCode} className="w-full p-2 border rounded" />
        <button type="submit" className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700">Save Warehouse</button>
      </form>
    </div>
  );
}