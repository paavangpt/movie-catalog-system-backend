const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(
    cors({
        origin: "*", // Or better, your frontend's URL like "http://localhost:3000"
        methods: ["GET", "POST", "PUT", "DELETE"],
        allowedHeaders: "*"
    })
);
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "passwordsql101",
    database: "moviesdb",
});

db.connect((err) => {
    if (err) throw err;
    console.log("Connected to MySQL");
});

// Get all movies
app.get("/api/movies", (req, res) => {
    db.query("SELECT * FROM movies", (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// Add a new movie
app.post("/api/movies", (req, res) => {
    const { title, director, release_year, rating } = req.body;
    db.query(
        "INSERT INTO movies (title, director, release_year, rating) VALUES (?, ?, ?, ?)",
        [title, director, release_year, rating],
        (err, result) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({
                id: result.insertId,
                title,
                director,
                release_year,
                rating,
            });
        }
    );
});

// Update a movie
app.put("/api/movies/:id", (req, res) => {
    const { title, director, release_year, rating } = req.body;
    db.query(
        "UPDATE movies SET title=?, director=?, release_year=?, rating=? WHERE id=?",
        [title, director, release_year, rating, req.params.id],
        (err) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json({
                id: req.params.id,
                title,
                director,
                release_year,
                rating,
            });
        }
    );
});

// Delete a movie
app.delete("/api/movies/:id", (req, res) => {
    db.query("DELETE FROM movies WHERE id=?", [req.params.id], (err) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Movie deleted" });
    });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});