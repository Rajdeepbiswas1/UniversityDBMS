-- ==========================================================
-- University Database Management System
-- Database Schema
-- ==========================================================

-- Create the database if it does not already exist
CREATE DATABASE IF NOT EXISTS UniversityDBMS;

-- Select the database
USE UniversityDBMS;

-- ==========================================================
-- Departments Table
-- ==========================================================

CREATE TABLE Departments (
    Dept_ID INT AUTO_INCREMENT PRIMARY KEY,
    Dept_Name VARCHAR(100) NOT NULL,
    Budget DECIMAL(12,2) NOT NULL
);

-- ==========================================================
-- Students Table
-- ==========================================================

CREATE TABLE Students (
    Student_ID INT AUTO_INCREMENT PRIMARY KEY,
    First_Name VARCHAR(50) NOT NULL,
    Last_Name VARCHAR(50) NOT NULL,
    GPA DECIMAL(3,2),
    Dept_ID INT,

    FOREIGN KEY (Dept_ID)
    REFERENCES Departments(Dept_ID)
);

-- ==========================================================
-- Instructors Table
-- ==========================================================

CREATE TABLE Instructors (
    Instructor_ID INT AUTO_INCREMENT PRIMARY KEY,
    Name VARCHAR(100) NOT NULL,
    Designation VARCHAR(100),
    Salary DECIMAL(10,2),
    Dept_ID INT,

    FOREIGN KEY (Dept_ID)
    REFERENCES Departments(Dept_ID)
);

-- ==========================================================
-- Courses Table
-- ==========================================================

CREATE TABLE Courses (
    Course_Code VARCHAR(10) PRIMARY KEY,
    Course_Title VARCHAR(100) NOT NULL,
    Credits INT NOT NULL,
    Instructor_ID INT,

    FOREIGN KEY (Instructor_ID)
    REFERENCES Instructors(Instructor_ID)
);