const express = require('express');
const router = express.Router();
const db = require('../config/db');

// INSERT a new product
router.post('/', async (req, res) => {
    const { productCode, productName, category, quantityInStock, unitPrice, supplierName, dateReceived } = req.body;
    try {
        await db.query(
            'INSERT INTO Product (productCode, productName, category, quantityInStock, unitPrice, supplierName, dateReceived) VALUES (?, ?, ?, ?, ?, ?, ?)',
            [productCode, productName, category, quantityInStock, unitPrice, supplierName, dateReceived]
        );
        res.status(201).json({ message: 'Product added successfully!' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;