
const express = require("express");
const router = express.Router();
const db = require("./database");

// Get all internships
router.get("/", (req, res) => {
    db.all("SELECT * FROM internships", [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// Add internship
router.post("/", (req, res) => {
    const { company, role, status } = req.body;

    if (!company || !role)
        return res.status(400).json({ error: "Company and role required" });

    db.run(
        "INSERT INTO internships (company, role, status) VALUES (?, ?, ?)",
        [company, role, status || "Applied"],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            res.status(201).json({ id: this.lastID, message: "Added successfully" });
        }
    );
});

module.exports = router;
