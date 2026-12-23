
const mysql = require('mysql2/promise');
const dotenv = require('dotenv');

dotenv.config();

// Connect Node.js with MySQL database
const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10
});

// 1. Get all courses
async function getAllCourses() {
    const [rows] = await db.execute(
        "SELECT * FROM courses"
    );
    return rows;
}

// 2. Get one course using course_id
async function getCourseById(courseId) {
    const [rows] = await db.execute(
        "SELECT * FROM courses WHERE course_id = ?",
        [courseId]
    );
    return rows[0] || null;
}

// 3. Insert a new course
async function createCourse(
    courseName,
    description,
    startDate,
    endDate,
    totalPlannedHours
) {
    const sql = `INSERT INTO courses
        (course_name, description, start_date,
         end_date, total_planned_hours)
        VALUES (?, ?, ?, ?, ?)`;

    const [result] = await db.execute(sql, [
        courseName,
        description,
        startDate,
        endDate,
        totalPlannedHours
    ]);

    return result.insertId;
}

// 4. Update course details
async function updateCourse(
    courseId,
    courseName,
    description,
    startDate,
    endDate,
    totalPlannedHours
) {
    const sql = `UPDATE courses
        SET course_name = ?,
            description = ?,
            start_date = ?,
            end_date = ?,
            total_planned_hours = ?
        WHERE course_id = ?`;

    const [result] = await db.execute(sql, [
        courseName,
        description,
        startDate,
        endDate,
        totalPlannedHours,
        courseId
    ]);

    return result.affectedRows;
}

// 5. Update course status
async function updateCourseStatus(courseId, status) {
    const [result] = await db.execute(
        "UPDATE courses SET status = ? WHERE course_id = ?",
        [status, courseId]
    );

    return result.affectedRows;
}

// 6. Delete a course
async function deleteCourse(courseId) {
    const [result] = await db.execute(
        "DELETE FROM courses WHERE course_id = ?",
        [courseId]
    );

    return result.affectedRows;
}

// 7. Get courses by status
async function getCoursesByStatus(status) {
    const [rows] = await db.execute(
        "SELECT * FROM courses WHERE status = ?",
        [status]
    );

    return rows;
}

// Main function
async function main() {
    try {
        // Check database connection
        await db.query("SELECT 1");
        console.log("MySQL Connected Successfully!");

        console.log("\n1. ALL COURSES");
        console.log(await getAllCourses());

        console.log("\n2. COURSE WITH ID 1");
        console.log(await getCourseById(1));

        console.log("\n3. CREATE A TEST COURSE");

        const newCourseId = await createCourse(
            "Test Course",
            "Testing CRUD operations",
            "2027-01-10",
            "2027-02-10",
            30.00
        );

        console.log("New course ID:", newCourseId);

        console.log("\n4. UPDATE COURSE DETAILS");

        console.log("Affected rows:",
            await updateCourse(
                newCourseId,
                "Updated Test Course",
                "Testing update operation",
                "2027-01-10",
                "2027-02-15",
                35.00
            )
        );

        console.log("\n5. UPDATE COURSE STATUS");

        console.log("Affected rows:",
            await updateCourseStatus(
                newCourseId,
                "Ongoing"
            )
        );

        console.log("\n6. GET COURSES BY STATUS: Ongoing");

        console.log(await getCoursesByStatus("Ongoing"));

        console.log("\n7. DELETE THE TEST COURSE");

        console.log("Affected rows:",
            await deleteCourse(newCourseId)
        );

    } catch (err) {
        console.error("ERROR:", err.message);
    } finally {
        await db.end();
    }
}

main();
