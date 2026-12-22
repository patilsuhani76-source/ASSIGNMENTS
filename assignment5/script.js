
const students = [
    {
        id: 1,
        name: "Rahul Patil",
        email: "rahul@gmail.com",
        course: "MERN Stack",
        marks: 85,
        city: "Pune",
        isActive: true
    },
    {
        id: 2,
        name: "Priya Sharma",
        email: "priya@gmail.com",
        course: "Java",
        marks: 92,
        city: "Mumbai",
        isActive: true
    },
    {
        id: 3,
        name: "Amit Deshmukh",
        email: "amit@gmail.com",
        course: "Python",
        marks: 68,
        city: "Pune",
        isActive: false
    },
    {
        id: 4,
        name: "Sneha Joshi",
        email: "sneha@gmail.com",
        course: "MERN Stack",
        marks: 75,
        city: "Nashik",
        isActive: true
    },
    {
        id: 5,
        name: "Rohan Shinde",
        email: "rohan@gmail.com",
        course: "Java",
        marks: 55,
        city: "Mumbai",
        isActive: true
    },
    {
        id: 6,
        name: "Neha Pawar",
        email: "neha@gmail.com",
        course: "Python",
        marks: 88,
        city: "Pune",
        isActive: true
    }
];


console.log("1. All Student Records");
console.table(students);


console.log("2. Student Name, Email and Course");

const studentDetails = students.map(student => ({
    name: student.name,
    email: student.email,
    course: student.course
}));

console.table(studentDetails);


console.log("3. MERN Stack Students");

const mernStudents = students.filter(student =>
    student.course === "MERN Stack"
);

console.table(mernStudents);


console.log("4. Students Scoring More Than 75");

const highMarks = students.filter(student =>
    student.marks > 75
);

console.table(highMarks);


console.log("5. Student with ID 3");

const findStudent = students.find(student =>
    student.id === 3
);

console.log(findStudent);


console.log("6. Students Sorted by Marks (Descending)");

const sortedStudents = [...students].sort((a, b) =>
    b.marks - a.marks
);

console.table(sortedStudents);


console.log("7. Student Names in Uppercase");

const upperCaseNames = students.map(student =>
    student.name.toUpperCase()
);

console.log(upperCaseNames);
