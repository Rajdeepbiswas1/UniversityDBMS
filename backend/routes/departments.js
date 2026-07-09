const express = require("express");
const router = express.Router();

const db = require("../db");

// =====================================================
// GET - Fetch All Departments
// URL: http://localhost:3000/departments
// =====================================================
router.get("/", (req, res) => {

    const sql = "SELECT * FROM Departments";

    db.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json({
                message: "Failed to fetch departments",
                error: err.message
            });
        }

        res.json(results);

    });

});


// =====================================================
// POST - Add New Department
// URL: http://localhost:3000/departments
// =====================================================
router.post("/", (req, res) => {

    const { Dept_Name, Budget } = req.body;

    const sql =
        "INSERT INTO Departments (Dept_Name, Budget) VALUES (?, ?)";

    db.query(sql, [Dept_Name, Budget], (err, result) => {

        if (err) {
            return res.status(500).json({
                message: "Unable to add department",
                error: err.message
            });
        }

        res.json({
            message: "Department Added Successfully",
            departmentId: result.insertId
        });

    });

});

// =====================================================
// PUT - Update Department
// URL: http://localhost:3000/departments/:id
// =====================================================
router.put("/:id", (req, res) => {

    const departmentId = req.params.id;
    const { Dept_Name, Budget } = req.body;

    const sql = `
        UPDATE Departments
        SET Dept_Name = ?, Budget = ?
        WHERE Dept_ID = ?
    `;

    db.query(sql, [Dept_Name, Budget, departmentId], (err, result) => {

        if (err) {
            return res.status(500).json({
                message: "Unable to update department",
                error: err.message
            });
        }

        res.json({
            message: "Department Updated Successfully"
        });

    });

});

// =====================================================
// DELETE - Delete Department
// URL: http://localhost:3000/departments/:id
// =====================================================
router.delete("/:id", (req, res) => {

    const departmentId = req.params.id;

    const sql = `
        DELETE FROM Departments
        WHERE Dept_ID = ?
    `;

    db.query(sql, [departmentId], (err, result) => {

        if (err) {
            return res.status(500).json({
                message: "Unable to delete department",
                error: err.message
            });
        }

        // Check if any row was actually deleted
        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Department not found"
            });
        }

        res.json({
            message: "Department Deleted Successfully"
        });

    });

});

module.exports = router;