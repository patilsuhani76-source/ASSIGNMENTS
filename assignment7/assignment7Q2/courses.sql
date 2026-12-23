CREATE DATABASE IF NOT EXISTS course_db;
USE course_db;

CREATE TABLE IF NOT EXISTS courses (
    course_id INT AUTO_INCREMENT PRIMARY KEY,
    course_name VARCHAR(150) NOT NULL,
    description TEXT,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    total_planned_hours DECIMAL(8,2) NOT NULL,
    status ENUM('Pending', 'Active', 'Completed', 'Cancelled')
        DEFAULT 'Pending'
);

-- Check table and existing data
DESCRIBE courses;
SELECT * FROM courses;
SHOW DATABASES;

-- Add sample rows only if you have not already inserted them.
-- Your screenshot shows Java and Python already inserted,
-- so do not run this INSERT again unless you want duplicate sample rows.
-- INSERT INTO courses
-- (course_name, description, start_date, end_date, total_planned_hours, status)
-- VALUES
-- ('Java', 'Core Java and JDBC', '2026-12-25', '2027-03-25', 60.00, 'Pending'),
-- ('Python', 'Python Programming', '2027-01-05', '2027-04-05', 45.50, 'Active');
