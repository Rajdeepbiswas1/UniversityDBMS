const express = require("express");
const router = express.Router();

const db = require("../db");

// =====================================================
// GET - Fetch All Instructors
// URL: http://localhost:3000/instructors
// =====================================================
router.get("/", (req, res) => {

    const sql = `
        SELECT
            i.Instructor_ID,
            i.Name,
            i.Designation,
            i.Salary,
            d.Dept_Name
        FROM Instructors i
        INNER JOIN Departments d
        ON i.Dept_ID = d.Dept_ID
    `;

    db.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json({
                message: "Failed to fetch instructors",
                error: err.message
            });
        }

        res.json(results);

    });

});

// =====================================================
// POST - Add Instructor
// URL: http://localhost:3000/instructors
// =====================================================
router.post("/", (req, res) => {

    const { Name, Designation, Salary, Dept_ID } = req.body;

    const sql = `
        INSERT INTO Instructors
        (Name, Designation, Salary, Dept_ID)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql,
        [Name, Designation, Salary, Dept_ID],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    message: "Unable to add instructor",
                    error: err.message
                });
            }

            res.json({
                message: "Instructor Added Successfully",
                instructorId: result.insertId
            });

        });

});

// =====================================================
// PUT - Update Instructor
// URL: http://localhost:3000/instructors/:id
// =====================================================
router.put("/:id", (req, res) => {

    const instructorId = req.params.id;

    const { Name, Designation, Salary, Dept_ID } = req.body;

    const sql = `
        UPDATE Instructors
        SET
            Name = ?,
            Designation = ?,
            Salary = ?,
            Dept_ID = ?
        WHERE Instructor_ID = ?
    `;

    db.query(sql,
        [Name, Designation, Salary, Dept_ID, instructorId],
        (err) => {

            if (err) {
                return res.status(500).json({
                    message: "Unable to update instructor",
                    error: err.message
                });
            }

            res.json({
                message: "Instructor Updated Successfully"
            });

        });

});

// =====================================================
// DELETE - Delete Instructor
// URL: http://localhost:3000/instructors/:id
// =====================================================
router.delete("/:id", (req, res) => {

    const instructorId = req.params.id;

    const sql = `
        DELETE FROM Instructors
        WHERE Instructor_ID = ?
    `;

    db.query(sql,
        [instructorId],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    message: "Unable to delete instructor",
                    error: err.message
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "Instructor not found"
                });
            }

            res.json({
                message: "Instructor Deleted Successfully"
            });

        });

});

module.exports = router;