interface Teacher {
  name: string;
  subject: string;
}

interface Employee {
  id: number;
  email: string;
}

type SchoolTeacher = Teacher & Employee

const printTeacherInfo = (teacher: SchoolTeacher) => {
  console.log(`Teacher Name: ${teacher.name}`);
  console.log(`Subject: ${teacher.subject}`);
  console.log(`Employee ID: ${teacher.id}`);
  console.log(`Email: ${teacher.email}`);
}

let teacher1: SchoolTeacher = {
  name: "John McEnroe",
  subject: "Tennis",
  id: 12345,
  email: "john.mcenroe@school.edu"
};

printTeacherInfo(teacher1);