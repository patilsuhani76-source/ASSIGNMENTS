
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


async function getAllUsers() {
    const [rows] = await db.execute(
        "SELECT * FROM users"
    );

    return rows;
}


async function getUserById(userId) {
    const [rows] = await db.execute(
        "SELECT * FROM users WHERE user_id = ?",
        [userId]
    );

    return rows[0] || null;
}


async function getUserByEmail(email) {
    const [rows] = await db.execute(
        "SELECT * FROM users WHERE email = ?",
        [email]
    );

    return rows[0] || null;
}


async function createUser(
    name, email, password, phone, designation, role
) {
    const sql = `INSERT INTO users
        (name, email, password, phone, designation, role)
        VALUES (?, ?, ?, ?, ?, ?)`;

    const [result] = await db.execute(sql, [
        name,
        email,
        password,
        phone,
        designation,
        role
    ]);

    return result.insertId;
}

async function updateUser(
    userId, name, phone, designation
) {
    const sql = `UPDATE users
        SET name = ?,
            phone = ?,
            designation = ?
        WHERE user_id = ?`;

    const [result] = await db.execute(sql, [
        name,
        phone,
        designation,
        userId
    ]);

    return result.affectedRows;
}

async function updateUserStatus(userId, status) {
    const [result] = await db.execute(
        "UPDATE users SET status = ? WHERE user_id = ?",
        [status, userId]
    );

    return result.affectedRows;
}

async function deleteUser(userId) {
    const [result] = await db.execute(
        "DELETE FROM users WHERE user_id = ?",
        [userId]
    );

    return result.affectedRows;
}


async function main() {
    try {
        
        await db.query("SELECT 1");

        console.log("MySQL Connected Successfully!");

        console.log("\n1. ALL USERS");
        console.log(await getAllUsers());

        console.log("\n2. USER WITH ID 1");
        console.log(await getUserById(1));

        console.log("\n3. USER BY EMAIL");
        console.log(await getUserByEmail("suhani@gmail.com"));

        console.log("\n4. CREATE A NEW USER");

        const newUserId = await createUser(
            "Test User",
            "testuser@gmail.com",
            "test123",
            "9876543211",
            "Developer",
            "User"
        );

        console.log("New User ID:", newUserId);

        console.log("\n5. UPDATE USER DETAILS");

        console.log("Affected rows:",
            await updateUser(
                newUserId,
                "Updated Test User",
                "9876543212",
                "Software Developer"
            )
        );

        console.log("\n6. UPDATE USER STATUS");

        console.log("Affected rows:",
            await updateUserStatus(
                newUserId,
                "Inactive"
            )
        );

        console.log("\n7. DELETE USER");

        console.log("Affected rows:",
            await deleteUser(newUserId)
        );

    } catch (err) {
        console.error("ERROR:", err.message);
    } finally {
        await db.end();
    }
}

main();
