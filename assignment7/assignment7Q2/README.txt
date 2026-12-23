COURSES MANAGEMENT - ASSIGNMENT 7

YOUR MYSQL DATABASE IS ALREADY CREATED.
Your screenshot confirms that:
- course_db exists
- courses table exists
- Java and Python sample records exist

SETUP:
1. Open this folder in VS Code.
2. Open .env and replace the password placeholder with the SAME MySQL root password that worked when you logged in.
3. Open Terminal in this folder.
4. Run: npm install
5. Run: npm start

WHAT THE PROGRAM TESTS:
1. getAllCourses()
2. getCourseById(1)
3. createCourse(...)
4. updateCourse(...)
5. updateCourseStatus(...)
6. getCoursesByStatus('Active')
7. deleteCourse(newCourseId)

The program creates one temporary Test Course and deletes only that test course.
It does not delete your Java or Python records.

If npm start says Missing script, make sure you replaced and saved package.json from this folder.
