const db = require('../db');

const User = {
    getAll: async () => {
        const [rows] = await db.query('SELECT * FROM users');
        return rows;
    },

    findByEmail: async (email) => {
        const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
        return rows[0];
    },

    create: async (userData) => {
        const { first_name, last_name, phone_number, email, password } = userData;
        const sql = `INSERT INTO users (first_name, last_name, phone_number, email, password) VALUES (?, ?, ?, ?, ?)`;

        const [result] = await db.query(sql, [first_name, last_name, phone_number, email, password]);
        return result;
    }
};

module.exports = User;