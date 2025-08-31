class Course {
    courseName: string;
    grade: number;

    constructor(courseName: string, grade: number) {
        this.courseName = courseName;
        this.grade = grade;
    }

    toString(): string {
        return `${this.courseName} (${this.grade})`;
    }
}

class Student {
    studentID: string;
    name: string;
    courses: Course[];

    constructor(studentID: string, name: string) {
        this.studentID = studentID;
        this.name = name;
        this.courses = [];
    }

    // เพิ่มรายวิชา
    addCourse(course: Course): void {
        this.courses.push(course);
    }

    // คำนวณเกรดเฉลี่ย
    getAverage(): number {
        if (this.courses.length === 0) return 0;
        let sum = this.courses.reduce((acc, c) => acc + c.grade, 0);
        return sum / this.courses.length;
    }

    // แสดงข้อมูล
    showInfo(): void {
        console.log(`รหัส: ${this.studentID} | ชื่อ: ${this.name}`);
        console.log("รายวิชา:");
        this.courses.forEach(c => console.log(` - ${c.toString()}`));
        console.log(`เกรดเฉลี่ย: ${this.getAverage().toFixed(2)}`);
        console.log("----------------------");
    }
}

// ----------------- การทำงานหลัก -----------------
const s1 = new Student("001", "A");
const s2 = new Student("002", "B");
const s3 = new Student("003", "C");

// เพิ่มวิชา 4 วิชา
s1.addCourse(new Course("Math", 3.5));
s1.addCourse(new Course("Physics", 3.0));
s1.addCourse(new Course("English", 3.7));
s1.addCourse(new Course("Programming", 4.0));

s2.addCourse(new Course("Math", 2.5));
s2.addCourse(new Course("Physics", 3.2));
s2.addCourse(new Course("English", 2.8));
s2.addCourse(new Course("Programming", 3.5));

s3.addCourse(new Course("Math", 3.0));
s3.addCourse(new Course("Physics", 2.7));
s3.addCourse(new Course("English", 3.3));
s3.addCourse(new Course("Programming", 3.8));

// แสดงผลก่อนเพิ่มรายวิชา
console.log("==== ก่อนเพิ่มวิชาใหม่ ====");
s1.showInfo();
s2.showInfo();
s3.showInfo();

// เพิ่มรายวิชาใหม่
s1.addCourse(new Course("Database", 3.9));
s2.addCourse(new Course("Database", 3.2));
s3.addCourse(new Course("Database", 3.5));

// แสดงผลหลังเพิ่มรายวิชา
console.log("==== หลังเพิ่มวิชาใหม่ ====");
s1.showInfo();
s2.showInfo();
s3.showInfo();
