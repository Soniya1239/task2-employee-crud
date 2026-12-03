const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 5001;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// MySQL Connection Pool
const pool = mysql.createPool({
  host: '127.0.0.1',
  user: 'root',
  password: '', // <-- CHANGE TO MYSQL PASSWORD
  database: 'staff_hub_db'
});

// Test DB Connection
pool.getConnection((err, conn) => {
  if (err) {
    console.error('MySQL connection error:', err.message);
  } else {
    console.log('Connected to MySQL database: staff_hub_db');
    conn.release();
  }
});

// GET all staff records
app.get('/api/staff', (req, res) => {
  pool.query('SELECT * FROM staff_records ORDER BY staff_id DESC', (err, rows) => {
    if (err) return res.status(500).json({ message: 'Database read error' });
    res.json(rows);
  });
});

// POST new staff record
app.post('/api/staff', (req, res) => {
  const { full_name, dept_name, job_title, annual_salary, hired_date } = req.body;

  if (!full_name || !dept_name || !job_title || !annual_salary || !hired_date || Number(annual_salary) <= 0) {
    return res.status(400).json({ message: 'Please provide valid details for all fields.' });
  }

  const query = 'INSERT INTO staff_records (full_name, dept_name, job_title, annual_salary, hired_date) VALUES (?, ?, ?, ?, ?)';
  pool.query(query, [full_name.trim(), dept_name.trim(), job_title.trim(), annual_salary, hired_date], (err, result) => {
    if (err) return res.status(500).json({ message: 'Failed to save staff record' });
    res.status(201).json({ staff_id: result.insertId, full_name, dept_name, job_title, annual_salary, hired_date });
  });
});

// PUT update staff record
app.put('/api/staff/:id', (req, res) => {
  const staffId = req.params.id;
  const { full_name, dept_name, job_title, annual_salary, hired_date } = req.body;

  if (!full_name || !dept_name || !job_title || !annual_salary || !hired_date || Number(annual_salary) <= 0) {
    return res.status(400).json({ message: 'Invalid input values provided.' });
  }

  const query = 'UPDATE staff_records SET full_name=?, dept_name=?, job_title=?, annual_salary=?, hired_date=? WHERE staff_id=?';
  pool.query(query, [full_name.trim(), dept_name.trim(), job_title.trim(), annual_salary, hired_date, staffId], (err, result) => {
    if (err) return res.status(500).json({ message: 'Database update error' });
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Staff member not found' });
    res.json({ message: 'Record updated successfully' });
  });
});

// DELETE staff record
app.delete('/api/staff/:id', (req, res) => {
  const staffId = req.params.id;
  pool.query('DELETE FROM staff_records WHERE staff_id = ?', [staffId], (err, result) => {
    if (err) return res.status(500).json({ message: 'Failed to remove record' });
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Staff member not found' });
    res.json({ message: 'Record deleted successfully' });
  });
});

app.listen(PORT, () => {
  console.log(`Staff Hub Server active on http://localhost:${PORT}`);
});