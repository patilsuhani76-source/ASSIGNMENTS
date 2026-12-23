
const mysql = require('mysql2/promise');
const dotenv = require('dotenv');

dotenv.config();


const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10
});


async function getAllModules() {
    const [rows] = await db.execute(
        "SELECT * FROM modules"
    );

    return rows;
}


async function getModuleById(moduleId) {
    const [rows] = await db.execute(
        "SELECT * FROM modules WHERE module_id = ?",
        [moduleId]
    );

    return rows[0] || null;
}


async function getModulesByCourse(courseId) {
    const [rows] = await db.execute(
        "SELECT * FROM modules WHERE course_id = ?",
        [courseId]
    );

    return rows;
}


async function createModule(
    courseId, moduleName, description, plannedHours
) {
    const sql = `INSERT INTO modules
        (course_id, module_name, description, planned_hours)
        VALUES (?, ?, ?, ?)`;

    const [result] = await db.execute(sql, [
        courseId,
        moduleName,
        description,
        plannedHours
    ]);

    return result.insertId;
}


async function updateModule(
    moduleId, moduleName, description, plannedHours
) {
    const sql = `UPDATE modules
        SET module_name = ?,
            description = ?,
            planned_hours = ?
        WHERE module_id = ?`;

    const [result] = await db.execute(sql, [
        moduleName,
        description,
        plannedHours,
        moduleId
    ]);

    return result.affectedRows;
}


async function updateModuleStatus(moduleId, status) {
    const [result] = await db.execute(
        "UPDATE modules SET status = ? WHERE module_id = ?",
        [status, moduleId]
    );

    return result.affectedRows;
}


async function deleteModule(moduleId) {
    const [result] = await db.execute(
        "DELETE FROM modules WHERE module_id = ?",
        [moduleId]
    );

    return result.affectedRows;
}


async function main() {
    try {
        
        await db.query("SELECT 1");

        console.log("MySQL Connected Successfully!");

        console.log("\n1. ALL MODULES");
        console.log(await getAllModules());

        console.log("\n2. MODULE WITH ID 1");
        console.log(await getModuleById(1));

        console.log("\n3. MODULES BY COURSE ID 1");
        console.log(await getModulesByCourse(1));

        console.log("\n4. CREATE A NEW MODULE");

        const newModuleId = await createModule(
            1,
            "Test Module",
            "Testing CRUD operations",
            20
        );

        console.log("New Module ID:", newModuleId);

        console.log("\n5. UPDATE MODULE DETAILS");

        console.log("Affected rows:",
            await updateModule(
                newModuleId,
                "Updated Test Module",
                "Testing update operation",
                25
            )
        );

        console.log("\n6. UPDATE MODULE STATUS");

        console.log("Affected rows:",
            await updateModuleStatus(
                newModuleId,
                "Active"
            )
        );

        console.log("\n7. DELETE MODULE");

        console.log("Affected rows:",
            await deleteModule(newModuleId)
        );

    } catch (err) {
        console.error("ERROR:", err.message);
    } finally {
        await db.end();
    }
}

main();
