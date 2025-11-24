const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const axios = require('axios');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

const dbPath = path.join(__dirname, 'users.db');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS users (
        uuid TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        city TEXT NOT NULL
    )`);
    console.log('Database initialized successfully.');
});

app.post('/api/users/fetch', async (req, res) => {
    try {
        const response = await axios.get('https://randomuser.me/api/?results=1000');
        const users = response.data.results;
        
        const stmt = db.prepare('INSERT OR REPLACE INTO users (uuid, name, email, city) VALUES (?, ?, ?, ?)');
        
        db.serialize(() => {
            db.run('BEGIN TRANSACTION');
            users.forEach(user => {
                stmt.run(
                    user.login.uuid,
                    `${user.name.first} ${user.name.last}`,
                    user.email,
                    user.location.city
                );
            });
            stmt.finalize();
            db.run('COMMIT');
        });
        
        res.json({ message: 'Users fetched and stored successfully', count: users.length });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get('/api/users', (req, res) => {
    db.all('SELECT * FROM users', [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
});

app.put('/api/users/:uuid', (req, res) => {
    const { uuid } = req.params;
    const { name, email, city } = req.body;
    
    db.run(
        'UPDATE users SET name = ?, email = ?, city = ? WHERE uuid = ?',
        [name, email, city, uuid],
        function(err) {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            if (this.changes === 0) {
                return res.status(404).json({ message: 'User not found' });
            }
            res.json({ message: 'User updated successfully' });
        }
    );
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
