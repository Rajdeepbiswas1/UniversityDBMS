const express = require("express");
const router = express.Router();

const db = require("../db");

// =====================================================
// GET - Fetch All Courses
// URL: http://localhost:3000/courses
// =====================================================
router.get("/", (req, res) => {

    const sql = `
        SELECT
            c.Course_Code,
            c.Course_Title,
            c.Credits,
            i.Name AS Instructor_Name
        FROM Courses c
        INNER JOIN Instructors i
            ON c.Instructor_ID = i.Instructor_ID
    `;

    db.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json({
                message: "Failed to fetch courses",
                error: err.message
            });
        }

        res.json(results);

    });

});

// =====================================================
// POST - Add Course
// URL: http://localhost:3000/courses
// =====================================================
router.post("/", (req, res) => {

    const {
        Course_Code,
        Course_Title,
        Credits,
        Instructor_ID
    } = req.body;

    const sql = `
        INSERT INTO Courses
        (Course_Code, Course_Title, Credits, Instructor_ID)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql,
        [Course_Code, Course_Title, Credits, Instructor_ID],
        (err) => {

            if (err) {
                return res.status(500).json({
                    message: "Unable to add course",
                    error: err.message
                });
            }

            res.json({
                message: "Course Added Successfully"
            });

        });

});

// =====================================================
// PUT - Update Course
// URL: http://localhost:3000/courses/:code
// =====================================================
router.put("/:code", (req, res) => {

    const courseCode = req.params.code;

    const {
        Course_Title,
        Credits,
        Instructor_ID
    } = req.body;

    const sql = `
        UPDATE Courses
        SET
            Course_Title = ?,
            Credits = ?,
            Instructor_ID = ?
        WHERE Course_Code = ?
    `;

    db.query(sql,
        [Course_Title, Credits, Instructor_ID, courseCode],
        (err) => {

            if (err) {
                return res.status(500).json({
                    message: "Unable to update course",
                    error: err.message
                });
            }

            res.json({
                message: "Course Updated Successfully"
            });

        });

});

// =====================================================
// DELETE - Delete Course
// URL: http://localhost:3000/courses/:code
// =====================================================
router.delete("/:code", (req, res) => {

    const courseCode = req.params.code;

    const sql = `
        DELETE FROM Courses
        WHERE Course_Code = ?
    `;

    db.query(sql,
        [courseCode],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    message: "Unable to delete course",
                    error: err.message
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "Course not found"
                });
            }

            res.json({
                message: "Course Deleted Successfully"
            });

        });

});

module.exports = router;