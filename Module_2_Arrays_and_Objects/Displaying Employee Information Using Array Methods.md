# Hands-on Lab Dislpay Employee Information Using Array Methods

## Overview

In this lab, will create an employee management system. You will employ buttons to trigger functions such as displaying all employees, calculating total salaries, filtering and displaying HR department employees, finding employees by their IDs, and displaying employees by specialization. Will use JavaScript functions to generate dynamic lists of employees utilizing array methods like forEach, filter, reduce, and find to manage and present data interactively.

## Learning objectives

After completing this lab, will be able to:

- **Event-driven programming**: Learn to trigger functions through button clicks for DOM manipulation.
- **Array method proficiency**: Gain expertise in JavaScript array methods (forEach, filter, reduce, find) for data manipulation.
- **Dynamic manipulation**: Understand how to create and update HTML elements within a webpage dynamically.
- **Front-end development skills**: Develop foundational skills to create interactive interfaces and manage data presentation on webpages.

## Prerequisites

- Basic knowledge of HTML and Git commands.
- Basic understanding of JavaScript variables and their scope.
- Web browser with a console (Chrome DevTools, Firefox Console, and so on).

## Step 1: Setting up the environment

1. First, need to clone the main repository in the **Skills Network Environment**. Follow the given steps.

- Click on the terminal in the top-right window pane and then select **New Terminal**.

- Perform `git clone` command by writing given command in the terminal.

`git clone <github-repository-url>`

Note: Put own GitHub repository link instead of `<github-repository-url>`.

- The above step will clone the folder for the GitHub repository under project folder in the explorer. Will also see multiple folders inside cloned folder.
- Now, need to navigate inside the cloned folder. For this write out the given command in the terminal:

`cd <repository-folder-name>`

Note: Write the cloned folder name instead of `<repository-folder-name>`. Perform `git clone` if logged out of **Skills Network Environment** and cannot see any files or folders after logged in.

2. Now, select the **cloned Folder Name** folder, right-click on it, and choose **New Folder**. Enter the folder name as **employeeDetails**. This will create the folder for you. Then, select the **employeeDetails** folder, right-click, and choose **New File**. Enter the file name as **employee_details.html** and click OK. This will create the HTML file.

3. Now select the **employeeDetails** folder again, right click and select **New File**. Enter the file **employee_details.js** and click OK. This process will create the JavaScript file.

4. Create a basic template structure of an HTML file by adding the content provided below.

```html
<!DOCTYPE html>
<html>
  <head>
    <title>Employee Management System</title>
  </head>
  <body>
    <h1>Employee Management System</h1>

    <div>
      <button onclick="displayEmployees()">Display Employees</button>
      <button onclick="calculateTotalSalaries()">
        Calculate Total Salaries
      </button>
      <button onclick="displayHREmployees()">Display HR Employees</button>
      <button onclick="findEmployeeById(2)">Find Employee by ID 2</button>
      <button onclick="displayJavaScriptEmployees()">
        Display JavaScript Specialists
      </button>
    </div>

    <div id="employeesDetails"></div>
    <script src="./employee_details.js"></script>
  </body>
</html>
```

- It defines buttons within a div to trigger JavaScript functions for managing an employee management system.

- It includes five buttons. Clicking these buttons executes JavaScript functions to display employees, calculate total salaries, filter HR employees, find an employee by ID, and display employees who specialize in JavaScript.
- HTML code includes three `<div>` to showcase employee information based on user-triggered actions without the page dynamically reloading when clicking on any of the buttons.
- script tag is used in the HTML file above `</body>` tag to include JS file in **employee_details.html**.

Note: After pasting the code, save the file.

## Step 2: Defining variables and functions

1. In **employee_details.js**, initialize the employee array object. Initialize it with key value pairs as follows:

```js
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
```

2. Create the **displayEmployees()** function to display employees details in **employee_details.js** file.

```js
// Function to display all employees
function displayEmployees() {
  const totalEmployees = employees
    .map(
      (employee) =>
        `<p>${employee.id}: ${employee.name} - ${employee.department} - $${employee.salary}</p>`,
    )
    .join("");
  document.getElementById("employeesDetails").innerHTML = totalEmployees;
}
```

- The map method iterates through each employee in the employees array. For each employee, it constructs a string template literal `<p>${employee.id}: ${employee.name}: ${employee.name} - ${employee.department} - $${employee.salary}</p>`, encapsulated with `<p>` tags, to represent employee details.

- The resulting array of constructed strings is joined into a single string using join(""). This concatenation merges all the HTML-formatted employee details into one continuous string without separators.

- The map method stores employee's details in the variable **totalEmployees**, which shows details in the `<div>` element (with the help of an ID) displays employee information on the webpage.

3. Create the **calculateTotalSalaries()** function to calculate employees' total salaries. Include the codes given below after the previous JavaScript code.

```js
function calculateTotalSalaries() {
  const totalSalaries = employees.reduce(
    (acc, employee) => acc + employee.salary,
    0,
  );
  alert(`Total Salaries: $${totalSalaries}`);
}
```

- The reduce method iterates through each employee and accumulates their salaries to calculate the total. The initial value of the accumulator (acc) is 0.

- The reduce method continuously accumulates these salaries by adding each employee's salary to the previous total.

- Each employee's salary (employee.salary) is added to the accumulator (acc). After calculating the total sum of salaries, an alert dialog box is triggered using alert(). It showcases the total calculated salaries with the message "Total Salaries: $" followed by the computed totalSalaries variable value. This alert displays the overall sum of all employee salaries.

4. Create **displayHREmployees()** function to display employees details based on the department such as the **HR** department. Include the given code below after the previous JavaScript code.

```js
function displayHREmployees() {
  const hrEmployees = employees.filter(
    (employee) => employee.department === "HR",
  );
  const hrEmployeesDisplay = hrEmployees
    .map(
      (employee, index) =>
        `<p>${employee.id}: ${employee.name}: ${employee.name} - ${employee.department} - $${employee.salary}</p>`,
    )
    .join("");
  document.getElementById("employeesDetails").innerHTML = hrEmployeesDisplay;
}
```

- The above code filters the employees array using the **filter** array method, isolating and collecting employees whose department property matches 'HR' into a new array named hrEmployees.
- It then displays the matched details on the front page as shown in **displayEmployees** function using map method within `<div>` using its ID **employeesDetails**.

5. Create **findEmployeeById()** function to display employees' details based on ID. Include the below code after the previous JavaScript code.

```js
function findEmployeeById(employeeId) {
  const foundEmployee = employees.find(
    (employee) => employee.id === employeeId,
  );
  if (foundEmployee) {
    document.getElementById("employeesDetails").innerHTML =
      `<p>${foundEmployee.id}: ${foundEmployee.name}: ${foundEmployee.name} - ${foundEmployee.department} - $${foundEmployee.salary}</p>`;
  } else {
    document.getElementById("employeesDetails").innerHTML =
      "no employee has been found with this ID";
  }
}
```

- This code uses the find method to locate an employee in the employees array whose ID matches the provided employee ID, storing the found employee object in the foundEmployee variable.

- An if statement is employed to see whether the details for that particular ID are found and display details accordingly.

6. Create **displayJavaScriptEmployees()** to display all employees whose specialization is JavaScript. Because more than one employee can have the same specialization, use the **filter** method instead of **find**. Include the below code after the previous JavaScript code.

```js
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
```

- The filter method returns every employee whose specialization property is "JavaScript".
- The map method creates a paragraph containing all details for each matching employee, and join combines those paragraphs for display.
- Add a Display JavaScript Specialists button in employee_details.html with onclick="displayJavaScriptEmployees()".

## Step 3: Check the output

1. To view the HTML page, right-click the **employee_details.html** file after selecting this file, then select "Open with Live Server".

2. The server should start on port 5500, indicated by a notification on the bottom-right side.

3. Click the Skills Network button on the left to open the "Skills Network Toolbox". Next, click **Launch Application**. From there, enter the port number 5500 at number 3 and click on the blue button.

4. This will open the default browser, where will see the name of the cloned folder. Click on that folder, and inside it, among other folders, will find the **employeeDetails** folder name. Click on the **employeeDetails** folder, and then select **employee_details.html** file.

5. It will open the front page, and will see the front page as below.

6. Now, click all the buttons to see the output.

Note: After pasting the code, save the file. Can use any output method for this. If the code is edited, simply refresh the browser running through port number 5500. This way, there is no need to launch the application again and again.

## Step 4: Perform Git commands

1. Perform `git add` to add the latest files and folders by writing the given command in the terminal in the git environment.

`git add --a`

Make sure the termial should have the path as follows:

2. Then perform `git commit` in the terminal. While performing `git commit`, terminal can show a message to set up your `git config --global` for user.name and user.email. If yes, then need to perform `git config` command as well for `user.name` and `user.email` as given.

- `git config --global user.email "you@example.com"`
- `git config --global user.name "Your Name"`

Note: Replace data within quotes with your own details.

Then perform commit command as given:

`git commit -m "message"`

3. Then perform `git push` just by writing given command in the terminal.

`git push origin`

- After the push command, the system will prompt you to enter your username and password. Enter the username for your GitHub account and the password that you created in the first lab. After entering the credentials, all of the latest folders and files will be pushed to the GitHub repository.

## Practice Task

1. In this practice task, perform a functionality in which information can be fetched on the basis of an employee's specialization as well.

2. For this, include a `specialization` key-value pair inside each object in the employees array.

3. Then, create a button to search for employees based on their specialization.

4. Next, create a JavaScript function to display all details of employees who have specialization in **JavaScript**. Refer to the **findEmployeeById** function for the DOM update pattern, and use **filter** because the result can contain multiple employees.

5. The output will be shown as in the given screenshot found in the lab manual.

## Summary

1. **Setting up the environment**: HTML code includes three `<div>` to showcase employee information based on user-triggered actions without the page dynamically reloading when clicking any buttons.

2. **Defining variables and functions**: The map method stores employees' details in the variable **totalEmployees**, which shows details in the `<div>` element (with the help of an ID) displays employee information on the webpage while the reduce method iterates through each employee and accumulates their salaries to calculate the total.

3. **Checking the output**: `git add`, `git commit`, and `git push` commands update changes into **Scope_Lab** folder, GitHub repository for proper code management.
