const express = require("express");
const router = express.Router();

const db = require("../db");

// =====================================================
// GET - Fetch All Students
// URL: http://localhost:3000/students
// =====================================================
router.get("/", (req, res) => {

    const sql = `
        SELECT
            s.Student_ID,
            s.First_Name,
            s.Last_Name,
            s.GPA,
            d.Dept_Name
        FROM Students s
        INNER JOIN Departments d
        ON s.Dept_ID = d.Dept_ID
    `;

    db.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json({
                message: "Failed to fetch students",
                error: err.message
            });
        }

        res.json(results);

    });

});


// =====================================================
// POST - Add Student
// URL: http://localhost:3000/students
// =====================================================
router.post("/", (req, res) => {

    const { First_Name, Last_Name, GPA, Dept_ID } = req.body;

    const sql = `
        INSERT INTO Students
        (First_Name, Last_Name, GPA, Dept_ID)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql,
        [First_Name, Last_Name, GPA, Dept_ID],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    message: "Unable to add student",
                    error: err.message
                });
            }

            res.json({
                message: "Student Added Successfully",
                studentId: result.insertId
            });

        });

});


// =====================================================
// PUT - Update Student
// URL: http://localhost:3000/students/:id
// =====================================================
router.put("/:id", (req, res) => {

    const studentId = req.params.id;

    const { First_Name, Last_Name, GPA, Dept_ID } = req.body;

    const sql = `
        UPDATE Students
        SET
            First_Name = ?,
            Last_Name = ?,
            GPA = ?,
            Dept_ID = ?
        WHERE Student_ID = ?
    `;

    db.query(sql,
        [First_Name, Last_Name, GPA, Dept_ID, studentId],
        (err) => {

            if (err) {
                return res.status(500).json({
                    message: "Unable to update student",
                    error: err.message
                });
            }

            res.json({
                message: "Student Updated Successfully"
            });

        });

});


// =====================================================
// DELETE - Remove Student
// URL: http://localhost:3000/students/:id
// =====================================================
router.delete("/:id", (req, res) => {

    const studentId = req.params.id;

    const sql =
        "DELETE FROM Students WHERE Student_ID = ?";

    db.query(sql,
        [studentId],
        (err) => {

            if (err) {
                return res.status(500).json({
                    message: "Unable to delete student",
                    error: err.message
                });
            }

            res.json({
                message: "Student Deleted Successfully"
            });

        });

});

module.exports = router;