import { useState } from 'react';
import axios from 'axios';

export default function Product() {
  const [product, setProduct] = useState({
    productCode: '', productName: '', category: '', quantityInStock: '', unitPrice: '', supplierName: '', dateReceived: ''
  });

  const handleChange = (e) => setProduct({ ...product, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/products', product);
      alert('Product added successfully!');
      setProduct({ productCode: '', productName: '', category: '', quantityInStock: '', unitPrice: '', supplierName: '', dateReceived: '' });
    } catch (error) {
      alert('Error adding product');
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto bg-white rounded shadow mt-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Add Product</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" name="productCode" placeholder="Product Code" onChange={handleChange} value={product.productCode} className="w-full p-2 border rounded" required />
        <input type="text" name="productName" placeholder="Product Name" onChange={handleChange} value={product.productName} className="w-full p-2 border rounded" required />
        <input type="text" name="category" placeholder="Category" onChange={handleChange} value={product.category} className="w-full p-2 border rounded" />
        <input type="number" name="quantityInStock" placeholder="Quantity" onChange={handleChange} value={product.quantityInStock} className="w-full p-2 border rounded" />
        <input type="number" name="unitPrice" placeholder="Unit Price" onChange={handleChange} value={product.unitPrice} className="w-full p-2 border rounded" />
        <input type="text" name="supplierName" placeholder="Supplier Name" onChange={handleChange} value={product.supplierName} className="w-full p-2 border rounded" />
        <input type="date" name="dateReceived" onChange={handleChange} value={product.dateReceived} className="w-full p-2 border rounded" />
        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">Save Product</button>
      </form>
    </div>
  );
}