# Develop an Application for Healthcare Census Hands-on Lab

## Overview

In this healthcare data analysis interface, will learn to build interactive forms using HTML and employ JavaScript to collect and manage patient data.
This project will help you to understand DOM manipulation and searching techniques based on a health condition. Moreover, will aquire skills in dynamically generating reports within a webpage, showcasing statistical insights derived from the data. This practical exercise also emphasizes the application of data-driven decision making in healthcare analytics.
The insights and skills acquired through working on this healthcare data analysis interface project will form a solid basis for your final project.

## Learning Objectives

After completing this lab, will be able to:

- **Interactive data input interface**: Develop an understanding of front-end web development by creating an interactive interface for collecting patient data. Will learn to use HTML forms and input elements, validate user input, and handle various types of data entry (text, radio buttons, number inputs, and dropdowns).
- **Data processing and analysis**: Learn data management and searching techniques using JavaScript. Will explore data manipulation concepts such as storing data in arrays of objects and filtering data based on conditions.
- **Dynamic report generation**: Will dynamically generate and display reports within a webpage. This action involves updating the HTML content based on the processed data, presenting statistical information in an organized and understandable manner, and manipulating the DOM to reflect changes instantly.
- **User interaction and event handling**: Practice event-driven programming and user interaction. Will learn how to handle user-triggered events (button clicks and navigation links) and respond with appropriate search queries.

## Prerequsities

- Basic knowledge of HTML and GitHub.
- Basic understanding of arrays, array methods, strings, objects, and functions.
- Web browser with a console (Chrome DevTools, Firefox Console, and so on).

## Setting up the environment

1. Need to create one blank online GitHub repository and name it `health_census`.

Important: Make sure the repository is public.

2. Create files and folder structure as given in the instructions.

- On the window to the right, click **Explorer**, as shown in the lab at number 1.
- Then click the project folder and click on the folder icon highlighted in red color at number 2 in the screenshot.
- Enter the folder name as **healthAnalysis**. It will create a folder for you.
- Then select the **healthAnalysis** folder shown at number 3, right click and select **New File**.
- Enter the file named **index.html** and click **OK**. It will create the HTML file.

3. Create the JavaScript file as given in the instructions:

- Select the **healthAnalysis** folder again, right click and select **New File**.
- Enter the file named **health_analysis.js** and click **OK**. This will create the JavaScript file.

4. For this project, need to create a JSON file as well. Follow the given instructions:

- Again, right click the **healthAnalysis** folder and select **New File**.
- Enter the file name **health_analysis.json** and click **OK**. It will create the JSON file.

5. Click the link **health_analysis.json** and copy the data, then paste it into the **health_analysis.json** file, and then save it. Can retrieve this JSON data to find details for symptoms, prevention, and treatment related to a particular health condition.

- Need to choose an appropriate online image related to the topic of "Thyroid, diabetes and blood_pressure". Please upload the image to the folder where the HTML and JS files are stored. Replace "thyroid.jpg" with the name of uploaded image as shown in the screenshot.

- For example, if have uploaded an image named "thyroid-my-img.png", change the line shown in the above screenshot to:

- `"imagesrc": "thyroid-my-img.png"`.

6. Create contact HTML files as given in the instructions:

- Select the **healthAnalysis** folder again, right click and select **New File**.
- Enter the file named **health_contact.html** and click **OK**. It will create the contact HTML file.

## Perform Git commands

1. Now perform git commands as per given instructions:

- Click on the terminal shown in the lab screenshot and then select **New Terminal** as shown in number 2 in the given screenshot.

- Then, need to go inside the \*healthAnalysis** folder. For this, write out the given command in the terminal and hit **Enter\*\*.

- `cd healthAnalysis`

- Then initialize this folder as a git repository by writing out the given command in the terminal.

- `git init`

- Perform `git add` to add the latest files and folders out by writing the given command in the terminal in the git environment.

- `git add --a`

- Then perform `git commit` in the terminal. While performing `git commit`, the terminal can show a message to set up `git config --global` for user.name and user.email. If yes, then need to perform `git config` command as well for `user.name` and `user.email` as given.

- `git config --global user.email "you@example.com"`

- `git config --global user.name "Your Name"`

Note: Replace the data within the quotes with your own details.

Then perform commit command as given:

- `git commit -m "message"`

- Next, perform `git push` just by writing the given command in the terminal one after another.

- `git remote add origin2 <git-repo-url>`

Note: Replace the entire `<git-repo-url>` with own GitHub repository url such as `git remote add origin2 https://github.com//youraccountname//yourrepositoryname`

- Then perform the given command in the terminal to push the content of your file in GitHub repository and click **Enter**.

- `git push origin2`

- While pushing the files using `git push` command, it will ask to enter username for the GitHub account in the terminal. Enter the username and then press enter. Now, it will ask for the password as well, need to paste the **Personal Access Token** here that generated in the first lab.

Note: Upon pasting this into the terminal, it will not show for security reasons, but it's already there. Simply hit enter, and it will push the files and folders to the GitHub repository.

- It will push all the files directly into the GitHub repository.

Note: After pasting the code, save the file.

## To remember

**IMPORTANT!** If logging out of the session, need to clone the GitHub repository of this project after opening the **Skills Network Environment**. For this, need to follow the steps:

- Open a terminal within the **Skill Network Environment** and write out this command:

- `git clone <git-repo-link>`

Note: Replace `<git-repo-link>` with the actual GitHub repository link.

- Can get your repo link by clicking the **code**, as shown in the screenshot.

- Then copy the URL link shown at number 2.

- Perform `git add`, `git commit`, and `git push` commands to push all of the latest files and folders in the GitHub repository.

Note: After cloning, just need to use `git push origin` commands to push all the latest work. If are working continously and have not performed git clone yet, then use `git push origin2` command to push.

## Task 1: Webpage creation for index.html

In this task, will create a basic HTML template structure in a file by adding the code below.

- This HTML structure sets up a webpage titled **Health Analysis Data** with a header and an empty `<div>` element intended to display health-related content dynamically using JavaScript.

- Include the given code below in the **index.html** file. Explanations of this code follow:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Health Analysis Data</title>
    <link rel="stylesheet" href="./health_analysis.css" />
  </head>
  <body>
    <nav>
      <h1>Health Analysis Census</h1>
      <ul>
        <li><a href="./index.html" id="home">Home </a></li>
        <li><a href="./health_contact.html" id="contact">Contact Us </a></li>
        <li>
          <input
            type="text"
            id="conditionInput"
            placeholder="Enter a health condition"
          />
        </li>
        <li><button id="btnSearch">Search</button></li>
      </ul>
    </nav>
    <div class="container">
      <div class="analysisForm">
        <h1>Healthcare Data Analysis</h1>
        <div>
          <label for="name">Name:</label>
          <input type="text" id="name" />
        </div>
        <div>
          <label>Gender:</label>
          <label for="male">Male</label>
          <input type="radio" name="gender" id="male" value="Male" />
          <label for="female">Female</label>
          <input type="radio" name="gender" id="female" value="Female" />
        </div>
        <div>
          <label for="age">Age:</label>
          <input type="number" id="age" />
        </div>
        <div>
          <label for="condition">Condition:</label>
          <select id="condition">
            <option value="">Select condition</option>
            <option value="Diabetes">Diabetes</option>
            <option value="Thyroid">Thyroid</option>
            <option value="High Blood Pressure">High Blood Pressure</option>
          </select>
        </div>
        <button id="addPatient">Add Patient</button>
        <h2>Analysis Report</h2>
        <div id="report"></div>
      </div>
      <div class="searchCondition">
        <div id="result"></div>
      </div>
    </div>
    <script src="./health_analysis.js"></script>
  </body>
</html>
```

- The `<nav>` tag signifies a navigation section within the HTML document.

- The `<head>` tag presents the title "Health Analysis Data" within the navigation section.

- An unordered list `<ul>` contains a list of the items `<li>`:

- One for the home link using an anchor tag
- Another is an input box for a search bar
- A third is for a search button to search data related to a particular health condition

- The input from constitutes of a form for entering healthcare-related data. Fields include:

- A text input field to capture the patient's name
- Radio buttons for selecting the patient's gender (male/female)
- An input field specifically for entering the patient's age
- A drop down `<select>` menu allowing the selection of a patient's medical condition
- A button labeled **Add Patient** to submit the data for processing and analysis

- An `<h2>` tag presents the header "Analysis Report."

- The ID report identifies an empty `<div>` element. This action will dynamically display the generated analysis report based on the user-entered data.

- One more empty `<div>` element identified by the ID result. This action will dynamically showcase the generated details for a particular health condition to showcase its symptoms and prevention methods.

- Have given line of code available at line number 12. The hyperlink has an href attribute set to "./health_contact.html", indicating that when clicked, it will redirect the user to the "health_contact.html" page located in the current directory. `<li><a href="./health_contact.html" id="contact">Contact Us </a></li>`

- Apply CSS according to the design and color theme. For this create one CSS file and named as **health_analysis.css** by selecting **healthAnalysis** folder and right click select **New File**.

Can also use the CSS provided on this link: `health_analysis.css`.

## Task 2: Check the output

1. To view the HTML page in a browser, use the built-in Live Server extension. Select the file **index.html** within the project folder and right click that file. Choose the 'Open with Live Server'.

2. A notification will appear at the bottom right, indicating that the server started on port 5500.

3. Click on the **Skills Network** icon on the left hand side of the screen shown at number 1 in the screenshot below. It will open the **Skills Network Toolbox**.

- Then click the **Launch Application** shown at number 2.

- Enter the port no. as 5500 at number 3.

- Click on the blue button.

4. The default browser will open, and will see as folder named **healthAnalysis**. Click on that folder name and it will automatically open the front page.

Note: The reason why the front page opened automatically is because the main html file name is index.html which is the default file name that gets picked up automatically.

5. It will open the front page, and will see the output shown in the screenshot:

6. Then perform `git init`, `git add`, `git commit`, and `git push` commands to push the latest code into the GitHub repository.

Note: Make sure that the files gets saved and perform git commands, so the work is up to date in the GitHub repository.

## Task 3: Defining Variables

- Now, we will initialize the variables. Include the given code inside the **health_analysis.js** file.

```js
const addPatientButton = document.getElementById("addPatient");
const report = document.getElementById("report");
const btnSearch = document.getElementById("btnSearch");
const patients = [];
```

- **addPatientButton**: The button used to add patient data
- **report**: The HTML element where will see analysis reports displayed
- **btnSearch**: The variable name of the button which displays the search results when clicked
- An empty array named **patients** is also created to store the collected patient data

## Task 4: Creating the function that adds the patient details

Include the given code below, which has the function `addPatient()`. This function captures user-entered data from the HTML form elements: name, gender, age, and medical condition. It ensures that all fields have valid inputs.

```js
function addPatient() {
  const name = document.getElementById("name").value;
  const gender = document.querySelector('input[name="gender"]:checked');
  const age = document.getElementById("age").value;
  const condition = document.getElementById("condition").value;

  if (name && gender && age && condition) {
    patients.push({ name, gender: gender.value, age, condition });
    resetForm();
    generateReport();
  }
}
```

This function retrieves the patient's details in the form such as name, gender, age, and condition. For example, the variable `name` is defined by `const name = document.getElementById("name").value;`

Additionally, it:

- appends the patient's details to the `patients[]` array, which stores all entered patient data using the `push()` method
- resets the form fields using the `resetForm()` method to clear the input fields for the next entry
- triggers the `generateReport()` method to update and display the analysis report based on the newly added patient data

## Task 5: Create a function to reset form values

Create a function named `resetForm()`. This function clears the values of the name, gender, age, and condition fields in the HTML form by setting them to empty strings or unchecked for radio buttons, effectively resetting the form to its initial state. Hence, it is ready for new data entry.

Include this code after the `addPatient()` function.

```js
function resetForm() {
  document.getElementById("name").value = " ";
  document.querySelector('input[name="gender"]:checked').checked = false;
  document.getElementById("age").value = "";
  document.getElementById("condition").value = "";
}
```

The above code assigns an empty value to all the fields to clear previously entered details.

## Task 6: Create the function that generates the report

If previously logged out of the session after entering the **Skills Network Environment**, must clone the GitHub repository for this project. Otherwise, continue with the environment already working in.

- Create a function named `generateReport()` to generate reports. Include the code following the `resetForm()` form function.

```js
function generateReport() {
  const numPatients = patients.length;
  const conditionsCount = {
    Diabetes: 0,
    Thyroid: 0,
    "High Blood Pressure": 0,
  };
  const genderConditionsCount = {
    Male: {
      Diabetes: 0,
      Thyroid: 0,
      "High Blood Pressure": 0,
    },
    Female: {
      Diabetes: 0,
      Thyroid: 0,
      "High Blood Pressure": 0,
    },
  };

  for (const patient of patients) {
    conditionsCount[patient.condition]++;
    genderConditionsCount[patient.gender][patient.condition]++;
  }

  report.innerHTML = `Number of patients: ${numPatients}<br><br>`;
  report.innerHTML += `Conditions Breakdown:<br>`;
  for (const condition in conditionsCount) {
    report.innerHTML += `${condition}: ${conditionsCount[condition]}<br>`;
  }

  report.innerHTML += `<br>Gender-Based Conditions:<br>`;
  for (const gender in genderConditionsCount) {
    report.innerHTML += `${gender}:<br>`;
    for (const condition in genderConditionsCount[gender]) {
      report.innerHTML += `&nbsp;&nbsp;${condition}: ${genderConditionsCount[gender][condition]}<br>`;
    }
  }
}

addPatientButton.addEventListener("click", addPatient);
```

- This `generateReport()` function calculates and constructs an analysis report based on the collected patient data stored in the `patients[]` array. Here's a breakdown:

- Initialization:

- `numPatients` represents the total number of patients stored in the `patients[]` array
- `conditionsCount` A data structure (object) initializing counters for specific medical conditions (Diabetes, Thyroid, High Blood Pressure), initially set to zero.
- `genderConditionsCount` A nested object with gender-specific condition counters (male and female) for each medical condition, also initialized to zero for each condition

- Data processing loop:

- Iterates through the `patients[]` array: Utilizes a for...of loop to iterate through each patient's data within the `patients[]` array
- Increment condition counts: Increments the count for each patient's specific medical condition in the `conditionsCount` object
- Updating gender-based condition counts: Increases the count of each medical condition within the respective gender category in the `genderConditionsCount` object based on the patient's gender and condition

- HTML update:

- Update report element: Dynamically updates the HTML content within the designated `report` element
- Total patients display: Displays the total number of patients
- Conditions breakdown: Lists the counts for each medical condition in the `conditionsCount` object
- Gender-based conditions to display: Illustrates counts of each condition categorized by gender in the `genderConditionsCount` object, showing the distribution of conditions among males and females separately.

- Event Listener

- Now, need to set up the event listener using `addPatientButton.addEventListener("click", addPatient)` to add patient details when the user clicks the **Add Patient** button.

Go to the browser where the code runs, enter the details, and click on the **Add Patient** button. It should generate data, as shown in the screenshot below.

Will also see the functionality of **ResetForm** function which resets the entire form after the user clicks on the **Add Patient** button.

## Task 7: Create a function for search request

This JavaScript function `searchCondition()` is designed to work within a webpage to retrieve health condition information based on user input. Include the code below after the previous task's `resetForm()` function in the JavaScript file.

```js
function searchCondition() {
  const input = document.getElementById("conditionInput").value.toLowerCase();
  const resultDiv = document.getElementById("result");
  resultDiv.innerHTML = "";

  fetch("health_analysis.json")
    .then((response) => response.json())
    .then((data) => {
      const condition = data.conditions.find(
        (item) => item.name.toLowerCase() === input,
      );

      if (condition) {
        const symptoms = condition.symptoms.join(", ");
        const prevention = condition.prevention.join(", ");
        const treatment = condition.treatment;

        resultDiv.innerHTML += `<h2>${condition.name}</h2>`;
        resultDiv.innerHTML += `<img src="${condition.imagesrc}" alt="hjh">`;

        resultDiv.innerHTML += `<p><strong>Symptoms:</strong> ${symptoms}</p>`;
        resultDiv.innerHTML += `<p><strong>Prevention:</strong> ${prevention}</p>`;
        resultDiv.innerHTML += `<p><strong>Treatment:</strong> ${treatment}</p>`;
      } else {
        resultDiv.innerHTML = "Condition not found.";
      }
    })
    .catch((error) => {
      console.error("Error:", error);
      resultDiv.innerHTML = "An error occurred while fetching data.";
    });
}
btnSearch.addEventListener("click", searchCondition);
```

This function fetches the health condition data from the **health.json** file and searches for a matching condition based on user input. Then, it displays the condition details or an error message in a designated HTML element (resultDiv).

The above code includes:

- `const input = document.getElementById('conditionInput').value.toLowerCase();` This retrieves the value entered into the input field with the ID conditionInput. It converts the entered text to lowercase to ensure case-insensitive comparison.

- `const resultDiv = document.getElementById('result'); resultDiv.innerHTML = '';` This retrieves the HTML element with the ID 'result'. It clears any previous content within this HTML element.

- `fetch('health.json')` This API method initiates a fetch request to the file named 'health.json'. It assumes a JSON file named 'health.json' is in the same directory as the HTML file.

- `.then(response => response.json())` Converts the fetched response into JSON format.

- `.then(data => { /* ... */})` This handles the retrieved JSON data. It searches for a health condition that matches the user input.

- `const condition = data.conditions.find(item => item.name.toLowerCase() === input);` This searches within the JSON data for a health condition whose name matches the entered input.

- `if (condition) { /* ... */ } else { /* ... */}` This code checks for a matching condition. If found, it constructs HTML content to display details about the condition (name, symptoms, prevention, treatment) within the `resultDiv`. If the system cannot find a matching condition, it displays a 'Condition not found' message within the `resultDiv`.

- `.catch(error => { /* ... */ })` This handles any errors that might occur during the fetch request or data processing. If an error occurs, it logs it to the console and displays an error message within the `resultDiv`.

- Suppose have entered **Thyroid** in search bar. After clicking on Search button int will display given information from **health_analysis.json**.

## Task 8: Webpage creation for health_contact.html

- Now, need to add content in **health_contact.html**. Copy the given code into the contact file inside html.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Contact Us</title>
  <link rel="stylesheet" href="./health_analysis.css">
  <style>
    body{
        text-align: center;
    }
    /* Some basic styling for demonstration purposes */
    #contactForm {
      max-width: 400px;
      margin: 0 auto;
    }
    #contactForm input,
    #contactForm textarea {
      width: 100%;
      margin-bottom: 15px;
      padding: 8px;
    }
    #contactForm button {
      padding: 10px 20px;
      background-color: #007bff;
      color: white;
      border: none;
      cursor: pointer;
    }
    #contactForm button:hover {
      background-color: #0056b3;
    }
  </style>
</head>
<body>
  <nav><h1>Health Analysis Census</h1>
    <ul>
      <li><a href="./index.html" id="home">Home </a></li>
      <li><a href="./health_contact.html" id="contact">Contact Us </a></li>
      </li>

    </ul>
    </nav>
  <h1>Contact Us</h1>
  <p>Feel free to contact us to know more about your conditions and for treatment methods.</p>

  <form id="contactForm">
    <div>
      <label for="name">Name</label>
      <input type="text" id="name" name="name" required>
    </div>
    <div>
      <label for="email">Email</label>
      <input type="email" id="email" name="email" required>
    </div>
    <div>
      <label for="condition">Condition</label>
      <input type="text" id="condition" name="condition" required>
    </div>
    <div>
      <label for="message">Message</label>
      <textarea id="message" name="message" rows="5" required></textarea>
    </div>
    <button type="submit" onclick="thankyou()">Submit</button>
  </form>
  <script>
    function thankyou(){
        alert('Thank you for contacting us!')
    }
  </script>
</body>
</html>
```

- Check the output of the above code which will be shown in the lab screenshot.

- Fill the form and click on the **Submit** button. A pop up box will appear displaying **Thank you for contacting us!** message.

## Task 9: Perform git commands and generate pages

1. Need to save all files and perform git commands for them.

2. Perform `git add`, `git commit`, and `git push` commands to update changes inside the **healthAnalysis** folder. Use the GitHub repository for proper code management.

3. Go to the GitHub repository. Then, navigate to the site's repository that created at this project's start.

4. Under the repository name, click **Settings**. If cannot see the **Settings** lab, select the dropdown menu, then click **Settings**.

5. Navigate to the left hand side navigation bar. In the **Code and Automation** section of the sidebar, click **Pages**.

6. Will see the page shown below. Click on the dropdown menu where see **None**, and then click **main**, and then click the **Save** button.

7. Refresh the page again, and will see the link.

Note: If not able to see the link, please wait for (1-2) minutes and refresh the page again.

8. Click the above generated link to see the live website. Depending upon the size of the images that must have used the images may take time to open.

Note: Can refer to the first lab of this course to review all of the git commands.

## Summary

1. **HTML Structure**: The HTML file establishes a structure comprising navigation links for analysis options and form elements to input patient data, including name, gender, age, and medical condition.

2. **JavaScript Logic**: The embedded JavaScript code manages patient data storage, providing functions to add patients, reset the form inputs, and generates an analysis report based on the entered information.

3. **Data Analysis Capabilities**: The code includes functionalities to filter patients based on specific conditions and age groups triggered by the navigation links. These functions prompt user input via prompts and display the corresponding analysis results within the webpage.

4. **Event Handling**: Event listeners are set up to respond to user interactions with the navigation links and the "Add Patient" button, facilitating dynamic updates and analysis generation based on the healthcare data provided.
