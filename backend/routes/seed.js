const express = require("express");
const router = express.Router();

const db = require("../db");

// =====================================================
// POST - Initialize Sample Database
// URL: http://localhost:3000/seed
// =====================================================
router.post("/", (req, res) => {

    // Check whether data already exists
    db.query(
        "SELECT COUNT(*) AS total FROM Departments",
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    message: "Database check failed",
                    error: err.message
                });
            }

            if (result[0].total > 0) {
                return res.json({
                    message: "Sample data already exists."
                });
            }

            insertDepartments(res);

        }
    );

});

// ------------------------------
// Insert Departments
// ------------------------------

function insertDepartments(res) {

    const sql = `
    INSERT INTO Departments
    (Dept_Name, Budget)
    VALUES
    ('Computer Science',1000000),
    ('Electronics',850000),
    ('Mechanical',650000),
    ('Civil',500000);
    `;

    db.query(sql, (err) => {

        if (err) {
            return res.status(500).json(err);
        }

        insertStudents(res);

    });

}

// ------------------------------
// Insert Students
// ------------------------------

function insertStudents(res) {

    const sql = `
    INSERT INTO Students
    (First_Name, Last_Name, GPA, Dept_ID)
    VALUES
    ('Rajdeep','Biswas',8.90,1),
    ('Amit','Sharma',9.20,1),
    ('Sneha','Roy',8.70,2),
    ('Rohit','Das',7.80,3),
    ('Priya','Singh',9.50,1),
    ('Ankit','Paul',8.10,4);
    `;

    db.query(sql, (err) => {

        if (err) {
            return res.status(500).json(err);
        }

        insertInstructors(res);

    });

}

// ------------------------------
// Insert Instructors
// ------------------------------

function insertInstructors(res) {

    const sql = `
    INSERT INTO Instructors
    (Name, Designation, Salary, Dept_ID)
    VALUES
    ('Dr. Anirban Sen','Professor',120000,1),
    ('Dr. Ritu Gupta','Associate Professor',95000,2),
    ('Dr. S. Mukherjee','Assistant Professor',85000,3),
    ('Dr. Neha Roy','Professor',115000,4);
    `;

    db.query(sql, (err) => {

        if (err) {
            return res.status(500).json(err);
        }

        insertCourses(res);

    });

}

// ------------------------------
// Insert Courses
// ------------------------------

function insertCourses(res) {

    const sql = `
    INSERT INTO Courses
    (Course_Code, Course_Title, Credits, Instructor_ID)
    VALUES
    ('CS101','Database Management Systems',4,1),
    ('CS102','Data Structures',4,1),
    ('EC201','Digital Electronics',3,2),
    ('ME301','Thermodynamics',4,3),
    ('CE401','Structural Engineering',4,4);
    `;

    db.query(sql, (err) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            message: "Database initialized successfully!"
        });

    });

}

module.exports = router;