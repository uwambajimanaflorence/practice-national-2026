const mysql = require('mysql2');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',         // Change if your MySQL user is different
    password: '',         // Add your MySQL password here
    database: 'sms'
});

module.exports = pool.promise();