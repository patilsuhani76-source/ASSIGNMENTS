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


DESCRIBE courses;
SELECT * FROM courses;
SHOW DATABASES;


