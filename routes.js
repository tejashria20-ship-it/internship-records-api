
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

// Update internship
router.put("/:id", (req, res) => {
    const { company, role, status } = req.body;

    db.run(
        "UPDATE internships SET company=?, role=?, status=? WHERE id=?",
        [company, role, status, req.params.id],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            if (!this.changes)
                return res.status(404).json({ error: "Not found" });
            res.json({ message: "Updated successfully" });
        }
    );
});

// Delete internship
router.delete("/:id", (req, res) => {
    db.run(
        "DELETE FROM internships WHERE id=?",
        [req.params.id],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            if (!this.changes)
                return res.status(404).json({ error: "Not found" });
            res.json({ message: "Deleted successfully" });
        }
    );
});
// Update internship
router.put("/:id", (req, res) => {
    const { company, role, status } = req.body;
    db.run(
        "UPDATE internships SET company=?, role=?, status=? WHERE id=?",
        [company, role, status, req.params.id],
        function(err) {
            if (err) return res.status(500).json({ error: err.message });
            if (!this.changes)
                return res.status(404).json({ error: "Not found" });
            res.json({ message: "Updated successfully" });
        }
    );
});
module.exports = router;
