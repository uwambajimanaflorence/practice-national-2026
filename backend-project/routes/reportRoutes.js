const express = require('express');
const router = express.Router();
const db = require('../config/db');

router.get('/summary', async (req, res) => {
    const { startDate, endDate } = req.query;
    
    try {
        // 1. Get the list of transactions for the selected period
        const [transactions] = await db.query(
            'SELECT * FROM StockTransaction WHERE transactionDate BETWEEN ? AND ?',
            [startDate, endDate]
        );

        // 2. Get the totals for Stock IN and Stock OUT
        const [summary] = await db.query(
            'SELECT transactionType, SUM(quantityMoved) as totalQuantity FROM StockTransaction WHERE transactionDate BETWEEN ? AND ? GROUP BY transactionType',
            [startDate, endDate]
        );

        // Calculate totals (default to 0 if no data)
        let stockIn = 0;
        let stockOut = 0;

        summary.forEach(row => {
            if (row.transactionType === 'IN') stockIn = row.totalQuantity;
            if (row.transactionType === 'OUT') stockOut = row.totalQuantity;
        });

        const availableStock = stockIn - stockOut;

        res.json({
            transactions,
            stockIn,
            stockOut,
            availableStock
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;