interface Employee {
  id: number;
  name: string;
  position: string;
  salary: number;
}


const employees: Employee[] = [
  { id: 1, name: "Beam", position: "Developer", salary: 30000 },
  { id: 2, name: "honcool", position: "Designer", salary: 28000 },
  { id: 3, name: "sophon", position: "Manager", salary: 40000 },
];


function findEmployeeByName(name: string): Employee | undefined {
  return employees.find(emp => emp.name.toLowerCase() === name.toLowerCase());
}


console.log("ข้อมูลพนักงานทั้งหมด:");
employees.forEach(emp => {
  console.log(
    `ID: ${emp.id}, Name: ${emp.name}, Position: ${emp.position}, Salary: ${emp.salary}`
  );
});


const searchName = "honcool";
const found = findEmployeeByName(searchName);

console.log(`\nผลการค้นหาพนักงานชื่อ "${searchName}":`);
if (found) {
  console.log(
    `ID: ${found.id}, Name: ${found.name}, Position: ${found.position}, Salary: ${found.salary}`
  );
} else {
  console.log("ไม่พบพนักงาน");
}
