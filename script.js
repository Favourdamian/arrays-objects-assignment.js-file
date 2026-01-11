"use script";

// Student data

 const students = [
   { id: 1, name: " Jerry Thomson", age: 20, grades: [95, 82, 79] },
   { id: 2, name: "Michael Brown", age: 22, grades: [88, 74, 90] },
   { id: 3, name: "Sophia Williams", age: 19, grades: [95, 89, 93] },
   { id: 4, name: "Daniel Smith", age: 21, grades: [70, 82, 76] },
   { id: 5, name: "Emily Davis", age: 23, grades: [91, 87, 84] },
 ];
console.log(students);


  // Function to calculate average grade

  function calculateAverage(grades) {
    const total = grades.reduce((sum, grade) => sum + grade, 0);
    const average = total / grades.length;
    return average.toFixed(2);
  }

 const studentsWithAverage = students.map((student) => {
   return {student,
     average: calculateAverage(student.grades),
   };
 });

 console.log(studentsWithAverage);


// Function to get students with average grade above a 60

 function getpassingStudents( students) {
    return students.filter( student => calculateAverage(student.grades) >= 60);  
  }

  const passing = getpassingStudents(students, 60);
  console.log("Students with average grade above", 60, ":", passing);

// Function to calculate class average grade

function calculateClassAverage(students) {
    const totalAverage = students.reduce((sum, student) => {
      return sum + parseFloat(calculateAverage(student.grades));
    }, 0);
    return (totalAverage / students.length).toFixed(2);
  }
  const classAverage = calculateClassAverage(students);
  console.log("Class Average Grade:", classAverage);

// Function to find a student by ID

  function findStudentById(students, id) {  
    return students.find(student => student.id === id);
  }
  const studentIdToFind = 3;
  const foundStudent = findStudentById(students, studentIdToFind);
  console.log("Student with ID", studentIdToFind, ":", foundStudent);
