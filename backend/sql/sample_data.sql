-- ==========================================================
-- Sample Data for University DBMS
-- ==========================================================

USE UniversityDBMS;

-- ---------------------------
-- Departments
-- ---------------------------

INSERT INTO Departments (Dept_Name, Budget)
VALUES
('Computer Science', 1000000.00),
('Electronics', 850000.00),
('Mechanical', 650000.00),
('Civil', 500000.00);

-- ---------------------------
-- Students
-- ---------------------------

INSERT INTO Students (First_Name, Last_Name, GPA, Dept_ID)
VALUES
('Rajdeep', 'Biswas', 8.90, 1),
('Amit', 'Sharma', 9.20, 1),
('Sneha', 'Roy', 8.70, 2),
('Rohit', 'Das', 7.80, 3),
('Priya', 'Singh', 9.50, 1),
('Ankit', 'Paul', 8.10, 4);

-- ---------------------------
-- Instructors
-- ---------------------------

INSERT INTO Instructors (Name, Designation, Salary, Dept_ID)
VALUES
('Dr. Anirban Sen', 'Professor', 120000.00, 1),
('Dr. Ritu Gupta', 'Associate Professor', 95000.00, 2),
('Dr. S. Mukherjee', 'Assistant Professor', 85000.00, 3),
('Dr. Neha Roy', 'Professor', 115000.00, 4);

-- ---------------------------
-- Courses
-- ---------------------------

INSERT INTO Courses (Course_Code, Course_Title, Credits, Instructor_ID)
VALUES
('CS101', 'Database Management Systems', 4, 1),
('CS102', 'Data Structures', 4, 1),
('EC201', 'Digital Electronics', 3, 2),
('ME301', 'Thermodynamics', 4, 3),
('CE401', 'Structural Engineering', 4, 4);