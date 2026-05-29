const express = require('express');
const router = express.Router();
const db = require('../config/db');

// RETRIEVE all transactions
router.get('/', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM StockTransaction');
        res.json(rows);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
});

// INSERT a new transaction
router.post('/', async (req, res) => {
    const { transactionDate, quantityMoved, transactionType, productCode, warehouseCode } = req.body;
    try {
        await db.query(
            'INSERT INTO StockTransaction (transactionDate, quantityMoved, transactionType, productCode, warehouseCode) VALUES (?, ?, ?, ?, ?)',
            [transactionDate, quantityMoved, transactionType, productCode, warehouseCode]
        );
        res.status(201).json({ message: 'Transaction added successfully!' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// UPDATE a transaction
router.put('/:id', async (req, res) => {
    const { transactionDate, quantityMoved, transactionType, productCode, warehouseCode } = req.body;
    try {
        await db.query(
            'UPDATE StockTransaction SET transactionDate=?, quantityMoved=?, transactionType=?, productCode=?, warehouseCode=? WHERE transactionID=?',
            [transactionDate, quantityMoved, transactionType, productCode, warehouseCode, req.params.id]
        );
        res.json({ message: 'Transaction updated successfully!' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// DELETE a transaction
router.delete('/:id', async (req, res) => {
    try {
        await db.query('DELETE FROM StockTransaction WHERE transactionID = ?', [req.params.id]);
        res.json({ message: 'Transaction deleted successfully!' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;