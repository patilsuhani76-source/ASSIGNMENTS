
CREATE DATABASE IF NOT EXISTS sunbeam_course_management;

USE sunbeam_course_management;

CREATE TABLE IF NOT EXISTS users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(15),
    designation VARCHAR(100),
    role VARCHAR(50),
    status ENUM('Active', 'Inactive') DEFAULT 'Active'
);

-- Check table structure
DESCRIBE users;

-- Display all users
SELECT * FROM users;

-- Insert sample users
INSERT INTO users
(name, email, password, phone, designation, role)
VALUES
('Suhani Patil', 'suhani@gmail.com', 'test123',
 '9876543210', 'Student', 'User'),
('Admin User', 'admin@gmail.com', 'admin123',
 '9876501234', 'Administrator', 'Admin');

SELECT * FROM users;
                                                                                                                                                                                                                                                                                                                                                       