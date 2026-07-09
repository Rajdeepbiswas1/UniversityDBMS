// Import mysql2 package
const mysql = require("mysql2");

// Load environment variables
require("dotenv").config();

// Create a connection to MySQL
const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

// Connect to MySQL
connection.connect((err) => {
    if (err) {
        console.error("Database connection failed!");
        console.error(err);
        return;
    }

    console.log("Connected to MySQL Database Successfully!");
});

// Export the connection
module.exports = connection;