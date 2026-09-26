const employees = [
  {
    id: 1,
    name: "John Doe",
    age: 30,
    department: "IT",
    specialization: "JavaScript",
    salary: 50000,
  },
  {
    id: 2,
    name: "Alice Smith",
    age: 28,
    department: "HR",
    specialization: "JavaScript",
    salary: 45000,
  },
  {
    id: 3,
    name: "Bob Johnson",
    age: 35,
    department: "Finance",
    specialization: "Python",
    salary: 60000,
  },
  //... More employee records can be added here
];

function displayEmployees() {
  const employeesDetails = employees
    .map(
      (employee) =>
        `<p>${employee.id}: ${employee.name} - ${employee.department} - $${employee.salary}</p>`,
    )
    .join("");
  document.getElementById("employeesDetails").innerHTML = employeesDetails;
  return employeesDetails;
}

function calculateTotalSalaries() {
  const totalSalaries = employees.reduce(
    (acc, employee) => acc + employee.salary,
    0,
  );
  alert(`Total Salaries: $${totalSalaries}`);
}

function displayHREmployees() {
  const hrEmployees = employees.filter(
    (employee) => employee.department === "HR",
  );
  const hrEmployeesDisplay = hrEmployees
    .map(
      (employee) =>
        `<p>${employee.id}: ${employee.name} - ${employee.department} - $${employee.salary}</p>`,
    )
    .join("");
  document.getElementById("employeesDetails").innerHTML = hrEmployeesDisplay;
}

function findEmployeeById(employeeId) {
  const foundEmployee = employees.find(
    (employee) => employee.id === employeeId,
  );
  if (foundEmployee) {
    document.getElementById("employeesDetails").innerHTML =
      `<p>${foundEmployee.id}: ${foundEmployee.name} - ${foundEmployee.department} - $${foundEmployee.salary}</p>`;
  } else {
    document.getElementById("employeesDetails").innerHTML =
      "no employee has been found with this ID";
  }
}

function displayJavaScriptEmployees() {
  const javascriptEmployees = employees.filter(
    (employee) => employee.specialization === "JavaScript",
  );
  const javascriptEmployeesDisplay = javascriptEmployees
    .map(
      (employee) =>
        "<p>ID: " +
        employee.id +
        "<br>Name: " +
        employee.name +
        "<br>Age: " +
        employee.age +
        "<br>Department: " +
        employee.department +
        "<br>Specialization: " +
        employee.specialization +
        "<br>Salary: $" +
        employee.salary +
        "</p>",
    )
    .join("");

  document.getElementById("employeesDetails").innerHTML =
    javascriptEmployeesDisplay ||
    "No employees have been found with this specialization.";
}
