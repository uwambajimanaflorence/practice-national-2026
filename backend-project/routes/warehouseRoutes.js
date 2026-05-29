const express = require('express');
const router = express.Router();
const db = require('../config/db');

// INSERT a new warehouse
router.post('/', async (req, res) => {
    const { warehouseCode, warehouseName, warehouseLocation, productCode } = req.body;
    try {
        await db.query(
            'INSERT INTO Warehouse (warehouseCode, warehouseName, warehouseLocation, productCode) VALUES (?, ?, ?, ?)',
            [warehouseCode, warehouseName, warehouseLocation, productCode]
        );
        res.status(201).json({ message: 'Warehouse added successfully!' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;