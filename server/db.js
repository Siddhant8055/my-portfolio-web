const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const DB_PATH = path.join(__dirname, 'messages.db');
const db = new sqlite3.Database(DB_PATH);

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      message TEXT NOT NULL,
      receivedAt TEXT NOT NULL
    )
  `);
});

function addMessage({ name, email, message }) {
  return new Promise((resolve, reject) => {
    const stmt = db.prepare(`INSERT INTO messages (name, email, message, receivedAt) VALUES (?, ?, ?, ?)`);
    const now = new Date().toISOString();
    stmt.run(name, email, message, now, function (err) {
      stmt.finalize();
      if (err) return reject(err);
      resolve({ id: this.lastID, receivedAt: now });
    });
  });
}

function getMessages() {
  return new Promise((resolve, reject) => {
    db.all(`SELECT * FROM messages ORDER BY id DESC`, (err, rows) => {
      if (err) return reject(err);
      resolve(rows);
    });
  });
}

module.exports = { addMessage, getMessages };
