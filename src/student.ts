// คลาส Course
class Course {
    name: string;
    grade: number;

    constructor(name: string, grade: number) {
        this.name = name;
        this.grade = grade;
    }
}

// คลาส Student
class Student {
    studentID: number;
    name: string;
    courses: Course[];

    constructor(studentID: number, name: string, courses: Course[]) {
        this.studentID = studentID;
        this.name = name;
        this.courses = courses;
    }

    // ฟังก์ชันเพิ่มรายวิชา
    addCourse(course: Course): void {
        this.courses.push(course);
    }

    // ฟังก์ชันคำนวณเกรดเฉลี่ย
    getAverage(): number {
        let totalGrades = 0;
        this.courses.forEach(course => {
            totalGrades += course.grade;
        });
        return totalGrades / this.courses.length;
    }
}

// สร้างข้อมูลนักศึกษาทั้ง 3 คน พร้อมวิชาและเกรด
let students: Student[] = [
    new Student(1, 'Alice', [
        new Course('Math', 80),
        new Course('English', 85),
        new Course('Science', 90),
        new Course('History', 75)
    ]),
    new Student(2, 'Bob', [
        new Course('Math', 70),
        new Course('English', 80),
        new Course('Science', 65),
        new Course('History', 80)
    ]),
    new Student(3, 'Charlie', [
        new Course('Math', 61),
        new Course('English', 75),
        new Course('Science', 70),
        new Course('History', 85)
    ])
];

// ฟังก์ชันแสดงข้อมูลนักศึกษาทั้งหมดพร้อมเกรดเฉลี่ย
function displayStudents(): void {
    students.forEach(student => {
        console.log(`Student ID: ${student.studentID}, Name: ${student.name}`);
        student.courses.forEach(course => {
            console.log(`  Course: ${course.name}, Grade: ${course.grade}`);
        });
        console.log(`  Average Grade: ${student.getAverage()}`);
    });
}

// แสดงผลข้อมูลนักศึกษาทั้ง 3 คน พร้อมเกรดเฉลี่ย
displayStudents();

// เพิ่มรายวิชาใหม่และเกรดให้แต่ละคน
students[0]?.addCourse(new Course('Art', 95));
students[1]?.addCourse(new Course('PE', 88));
students[2]?.addCourse(new Course('Music', 90));


// แสดงผลข้อมูลนักศึกษาหลังเพิ่มรายวิชาใหม่
console.log("\nAfter adding new courses:");
displayStudents();
