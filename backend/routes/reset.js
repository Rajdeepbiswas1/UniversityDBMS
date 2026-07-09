const express = require("express");
const router = express.Router();
const db = require("../db");

router.post("/", (req, res) => {

    db.query("SET FOREIGN_KEY_CHECKS = 0", (err) => {

        if (err) return res.status(500).json(err);

        db.query("TRUNCATE TABLE Courses", (err) => {

            if (err) return res.status(500).json(err);

            db.query("TRUNCATE TABLE Instructors", (err) => {

                if (err) return res.status(500).json(err);

                db.query("TRUNCATE TABLE Students", (err) => {

                    if (err) return res.status(500).json(err);

                    db.query("TRUNCATE TABLE Departments", (err) => {

                        if (err) return res.status(500).json(err);

                        db.query("SET FOREIGN_KEY_CHECKS = 1", (err) => {

                            if (err) return res.status(500).json(err);

                            res.json({
                                success: true,
                                message: "Database reset successfully!"
                            });

                        });

                    });

                });

            });

        });

    });

});

module.exports = router;