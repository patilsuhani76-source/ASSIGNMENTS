
USE sunbeam_course_management;

CREATE TABLE IF NOT EXISTS modules (
    module_id INT AUTO_INCREMENT PRIMARY KEY,
    course_id INT NOT NULL,
    module_name VARCHAR(150) NOT NULL,
    description TEXT,
    planned_hours DECIMAL(8,2) NOT NULL,
    status ENUM('Pending', 'Active', 'Completed', 'Cancelled')
        DEFAULT 'Pending',

    FOREIGN KEY (course_id)
        REFERENCES courses(course_id)
);

-- Check table structure
DESCRIBE modules;

-- Display all modules
SELECT * FROM modules;

-- Insert sample modules
INSERT INTO modules
(course_id, module_name, description, planned_hours)
VALUES
(1, 'Introduction to Java', 'Java basics and fundamentals', 10),
(1, 'OOP Concepts', 'Classes, objects and inheritance', 15),
(2, 'Python Basics', 'Introduction to Python programming', 12);

SELECT * FROM modules;
