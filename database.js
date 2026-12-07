
const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./internships.db");

db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS internships (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            company TEXT NOT NULL,
            role TEXT NOT NULL,
            status TEXT
        )
    `);
});

module.exports = db;
