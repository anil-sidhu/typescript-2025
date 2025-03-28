declare class Auth {
    login(name: string, password: string): "Student Login" | "not Login";
}
declare class Student extends Auth {
    result(marks: number): "Pass" | "failed";
}
declare var s1: Student;
declare class Teacher extends Auth {
    subject(subject: number): string;
}
declare var t1: Teacher;
