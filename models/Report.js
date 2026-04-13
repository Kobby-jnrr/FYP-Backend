const db = require('../db');

const Report = {
    getRecent: async (limit = 10) => {
        // Fallback to ORDER BY id DESC if created_at doesn't exist, but it's universally safe for getting recent inserts.
        const sql = `SELECT * FROM reports ORDER BY id DESC LIMIT ?`;
        const [rows] = await db.query(sql, [limit]);
        return rows;
    },

    create: async (reportData) => {
        const { user_id, type, description, is_anonymous } = reportData;
        const sql = `INSERT INTO reports (user_id, type, description, is_anonymous) VALUES (?, ?, ?, ?)`;

        const [result] = await db.query(sql, [user_id, type, description, is_anonymous]);
        return result;
    }
};

module.exports = Report;