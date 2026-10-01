# Hands-on Lab: Debug a JavaScript Application in Chrome Dev Tools

## What to learn in this lab

In this lab, will gain an understanding of how to debug code in JavaScript. Will learn about try and catch blocks and gain insight into how and where to use these blocks to make sure that the code is running smoothly.

## Learning Objectives

After completing this lab:

- **User Input**: Provides two input fields for users to enter numerical values.
- **Operation execution**: Multiplies the two input values when the "Perform Operation" button is clicked.
- **Error handling**: Checks if the entered values are valid numbers before performing the multiplication operation. If the values are not valid numbers, it displays an error message instead of the result.
- **Debugging**: Includes a debugger statement within the multiply() function to pause execution and allow developers to inspect the code, variables, and execution flow using browser Developer Tools.

### Prerequisites

- Basic knowledge of HTML.
- Basic understanding of console and debug.
- Web browser with a console (Chrome DevTools, Firefox Console, and so on).

## Step 1: Setting up the environment

1. Firstly, need to clone the main repository in the **Skills Network Environment** which have created in the first lab and where have pushed all the previous lab files and folders. Follow the given steps:

- Click on the terminal in the top-right window pane and then select **New Terminal**.

- Perform `git clone` command by writing the given command in the terminal.

`git clone <github-repository-url>`

Note: Put own GitHub repository link instead of `<github-repository-url>`.

- The above steps will clone the folder for the GitHub repository under the project folder in the explorer. Will also see multiple folders inside the cloned folder.

- Now, need to navigate inside the cloned folder. For this, write out the given command in the terminal:

`cd <repository-folder-name>`

Note: Write the cloned folder name instead of `<repository-folder-name>`. Perform `git clone` if logged out of the **Skills Network Environment** and cannot see any files or folders after logged in.

2. Now select the **cloned Folder**, right-click on it and click on **New Folder**. Enter the folder name as **DebugCode**. It will create the folder for you. Then select **DebugCode** folder, right-click on it and select **New File**. Enter file named as **debug_code.html** and click OK. It will create the HTML file.

3. Create a basic template structure of an HTML file by adding content below:

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Debugging Example</title>
  </head>

  <body>
    <h1>Debugging Example</h1>
    <label for="input1">Enter Number 1:</label>
    <input type="number" id="input1" /><br /><br />
    <label for="input2">Enter Number 2:</label>
    <input type="number" id="input2" /><br /><br />
    <button onclick="performOperation()">Perform Operation</button>
    <p id="result"></p>
  </body>
</html>
```

Note: After pasting the code, save the file.

4. Now select the **DebugCode** folder again, right-click, and select **New File**. Enter the file named **debug_code.js** and click OK. This action will generate the JavaScript file.

5. To include the js file in **debug_code.html**, use the script tag in the HTML file above the `</body>` tag. Can use the given code to include it and save the script file.

`<script src="./debug_code.js"></script>`

## Step 2: Defining variables

1. Include the given code inside of the **debug_code.js** file:

```js
function performOperation() {
  // Get user input from input fields
  let num1 = parseInt(document.getElementById("input1").value);
  let num2 = parseInt(document.getElementById("input2").value);
  // Check if inputs are valid numbers
  if (!isNaN(num1) && !isNaN(num2)) {
    // Perform the operation
    let result = multiply(num1, num2);

    // Display the result
    displayResult(result);
  } else {
    displayResult("Please enter valid numbers");
  }
}

function multiply(a, b) {
  // Introduce a debugger statement to pause execution
  debugger;

  // Multiply the numbers
  return a * b;
}

function displayResult(result) {
  // Display the result in the paragraph element
  const resultElement = document.getElementById("result");
  resultElement.textContent = `The result is: ${result}`;
}
```

2. The above code has the following parts:

- performOperation() Function:

- Retrieves numerical values entered by the user from HTML input fields (input1 and input2).
- Validates that the entered values are valid numbers.
- If both values are valid numbers, it calls the multiply() function passing these values, otherwise, it displays an error message.

- multiply() Function:

- Includes a debugger statement to pause code execution at this point for debugging purposes.
- Multiplies two input numbers (a and b) and returns the result.

- displayResult() Function:

- Displays the result of the multiplication or an error message in a designated paragraph element (resultElement) on the webpage.

## Step 3: Debug the code to see the flow of the code

1. To view how the HTML page looks, right-click on the **debug_code.html** file after selecting this file, then select "Open with Live Server".
2. The server should start on port 5500, indicated by a notification on the bottom right side.
3. Click on the Skills Network Button on the left (refer to number 1), it will open up the "Skills Network Toolbox". Then click on the Launch Application (refer to number 2). From there, enter the port no. as 5500 at number 3 and click on this button.
4. It will open your default browser where you will see the **cloned-folder-name** folder name. Click on that **cloned-folder-name** folder name. After clicking, will see multiple folders name, among those folders name, click on **DebugCode** folder. Will see files related to this folder, where again will click on **debug_code.html** file.

Note: Save the file after pasting the code. If the code is edited, refresh the browser on port 5500. No need to relaunch the application. 5. Will see the output as shown in the lab screenshot. 6. Now enter the numbers in the input boxes available and click on "Perform Operation" button. 7. Now, in order to see the flow of the code, right-click in the same window of the browser where the output is being displayed and then select "inspect". 8. As soon as you click on the button, will see the screen like as if it has paused, just like in the screenshot from the lab overview. Also, value number 1 highlighted in the red box in the screenshot shows that two numbers has been received in variables a and b. Along with that, number 2 indicate where the pause has happened at the debugger point, which is the current pointer of the code. 9. Then, need to click the forward arrow highlighted with a red box in the given screenshot. 10. As soon as you click on that button, the current pointer will move to the "return a\*b", indicating that the flow of the code has now reached to this point. 11. Click on the forward button again, and the pointer will move towards number 1 in the given screenshot, indicating that the **displayResult()** function is called. Also number 2 indicates num1 and num2 has 12 and 13 values respectively. 12. Again click on the forward button and the pointer will move to number 1 in the given screenshot, indicating that it is now trying to access the element whose ID is the result. Also the **result** variable has the answer to the multiplication. 13. Click on the forward button again, and the pointer will shift towards number 1 in the screenshot, indicating that it has included the result in that element using `textContent`. 14. Then, click on the forward button again, and the pointer will go to number 1, indicating that the button has been clicked, and it will also show the result at number 2 in the given screenshot. 15. After this, it will come out of the debugging zone.

## Step 4: Perform Git commands

1. Perform `git add` to add the latest files and folder in the git environment.

`git add --a`

- Make sure the terminal has the correct path.

2. Then perform `git commit` in the terminal. While performing `git commit`, the terminal can show a message to set up `git config --global` for user.name and user.email. If yes, then need to perform `git config` command as well for `user.name` and `user.email` as given.

`git config --global user.email "you@example.com"`

`git config --global user.name "Your Name"`

Then perform the commit command as given:

`git commit -m "message"`

3. Next, perform `git push` by writing the given command in the terminal.

`git push origin`

- After the push command, the sytem will prompt you to enter your username and password. Enter the username for your GitHub account and the password you created in the first lab. After entering the credentials, all of the latest folders and files will be pushed to the GitHub repository.

## Practice Task

1. Need to perform arithmetic operations such as addition, multiplication, and division simultaneously using the same function.
2. Additionally, need to check the flow of the code, which will depend on the arithmetic operation are performing first.
3. Also, try assigning one value in the form of characters and observe how this value is displayed using the debugger.

## Summary

1. Have learned how to debug code to see the step by step flow of the program.
2. Have also learned that how using debugger keyword can also allow you to see the flow of input values which is being stored in variables in JavaScript.
