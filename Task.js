const data = [
  { id: 1, name: "mhamed", age: "30", grade: 90, city: "Egy" },
  { id: 2, name: "Ali", age: "40", grade: 60, city: "loxur" },
  { id: 3, name: "ahmed", age: "90", grade: 50, city: "Alex" },
];


// 1
data.map((student) => {
  console.log(student.name);
});


// 2
data.map((student) => {
  console.log(student);
});


// 3
const successStudents = data.filter((student) => {
  return student.grade >= 60;
});

successStudents.map((student) => {
  console.log(student.name);
});


// 4
const failedStudents = data.filter((student) => {
  return student.grade < 60;
});

failedStudents.map((student) => {
  console.log(student.name);
});


// 5
const studentsOver21 = data.filter((student) => {
  return student.age > 21;
});

studentsOver21.map((student) => {
  console.log(student.name);
});


// 6
data.map((student) => {
  console.log(student.name.toUpperCase());
});


// 7 + 8
function findStudent(name) {

  const student = data.find((student) => {
    return student.name.toLowerCase() === name.toLowerCase();
  });

  if (student) {
    return student;
  }

  return "الطالب غير موجود";
}

console.log(findStudent("AHMED"));


// 9
function calculateAverageGrade() {

  const total = data.reduce((sum, student) => {
    return sum + student.grade;
  }, 0);

  return total / data.length;
}

console.log(calculateAverageGrade());


// 10
function getHighestGrade() {

  const highest = data.reduce((max, student) => {

    if (student.grade > max) {
      return student.grade;
    }

    return max;

  }, 0);

  return highest;
}

console.log(getHighestGrade());


// 11
for (let key in data[0]) {
  console.log(key, data[0][key]);
}


// 12
data.push({
  id: 4,
  name: "Omar",
  age: "25",
  grade: 80,
  city: "Cairo"
});


// 13
data.pop();


// 14
data.unshift({
  id: 5,
  name: "Hassan",
  age: "22",
  grade: 75,
  city: "Cairo"
});


// 15
data.shift();


// 16
function getLowestGrade() {

  const lowest = data.reduce((min, student) => {

    if (student.grade < min) {
      return student.grade;
    }

    return min;

  }, data[0].grade);

  return lowest;
}

console.log("Total:", data.length);

console.log(
  "Average:",
  calculateAverageGrade()
);

console.log(
  "Highest:",
  getHighestGrade()
);

console.log(
  "Lowest:",
  getLowestGrade()
);

console.log(
  "Success:",
  data.filter((student) => student.grade >= 60).length
);

console.log(
  "Failed:",
  data.filter((student) => student.grade < 60).length
);


// 18
const cairoStudents = data.filter((student) => {
  return student.city.toLowerCase() === "cairo";
});

console.log(cairoStudents);


// 19
const cities = {};

data.map((student) => {

  if (cities[student.city]) {

    cities[student.city]++;

  } else {

    cities[student.city] = 1;

  }

});

console.log(cities);


// 20
let choice = prompt(`
1 - عرض جميع الطلاب
2 - البحث عن طالب
3 - إضافة طالب
4 - حذف طالب
5 - تعديل درجة طالب
6 - عرض الإحصائيات
7 - إنهاء البرنامج
`);

switch (choice) {

  case "1":

    console.log(data);

    break;


  case "2":

    const name = prompt("اكتب اسم الطالب");

    console.log(findStudent(name));

    break;


  case "3":

    const newStudent = {

      id: Number(prompt("ID")),

      name: prompt("Name"),

      age: prompt("Age"),

      grade: Number(prompt("Grade")),

      city: prompt("City")

    };

    data.push(newStudent);

    console.log("تم إضافة الطالب");

    break;


  case "4":

    const id = Number(prompt("اكتب ID الطالب"));

    const index = data.findIndex((student) => {
      return student.id === id;
    });

    if (index !== -1) {

      data.splice(index, 1);

      console.log("تم حذف الطالب");

    } else {

      console.log("الطالب غير موجود");

    }

    break;


  case "5":

    const studentName = prompt("اكتب اسم الطالب");

    const studentToEdit = data.find((student) => {
      return student.name.toLowerCase() === studentName.toLowerCase();
    });

    if (studentToEdit) {

      const newGrade = Number(
        prompt("اكتب الدرجة الجديدة")
      );

      studentToEdit.grade = newGrade;

      console.log("تم تعديل الدرجة");

    } else {

      console.log("الطالب غير موجود");

    }

    break;


  case "6":

    console.log("Total:", data.length);

    console.log(
      "Average:",
      calculateAverageGrade()
    );

    console.log(
      "Highest:",
      getHighestGrade()
    );

    console.log(
      "Lowest:",
      getLowestGrade()
    );

    console.log(
      "Success:",
      data.filter((student) => student.grade >= 60).length
    );

    console.log(
      "Failed:",
      data.filter((student) => student.grade < 60).length
    );

    break;


  case "7":

    console.log("تم إنهاء البرنامج");

    break;


  default:

    console.log("اختيار غير صحيح");
}