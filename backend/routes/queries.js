const express = require("express");
const router = express.Router();

const db = require("../db");

// =====================================================
// GET Students By Department Name
// =====================================================
router.get("/students/:department", (req, res) => {

    const department = req.params.department;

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
        WHERE d.Dept_Name = ?
    `;

    db.query(sql, [department], (err, results) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(results);

    });

});

// =====================================================
// GET Instructor By Course Title
// =====================================================
router.get("/course/:title", (req, res) => {

    const course = req.params.title;

    const sql = `
        SELECT
            c.Course_Title,
            i.Name,
            i.Designation
        FROM Courses c
        INNER JOIN Instructors i
            ON c.Instructor_ID = i.Instructor_ID
        WHERE c.Course_Title = ?
    `;

    db.query(sql, [course], (err, results) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(results);

    });

});

// =====================================================
// GET Average GPA By Department
// =====================================================
router.get("/average-gpa", (req, res) => {

    const sql = `
        SELECT
            d.Dept_Name,
            ROUND(AVG(s.GPA),2) AS Average_GPA
        FROM Students s
        INNER JOIN Departments d
            ON s.Dept_ID = d.Dept_ID
        GROUP BY d.Dept_Name
    `;

    db.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(results);

    });

});

// =====================================================
// GET High Budget Departments
// =====================================================
router.get("/high-budget/:budget", (req, res) => {

    const budget = req.params.budget;

    const sql = `
        SELECT
            Dept_Name,
            Budget
        FROM Departments
        WHERE Budget >= ?
    `;

    db.query(sql, [budget], (err, results) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(results);

    });

});

module.exports = router;