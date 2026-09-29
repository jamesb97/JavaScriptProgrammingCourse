# Create Text Analysis Tool for Speed Testing Using String Manipulations Hands-on Lab

## Overview

In this lab, will engage in string methods to create type testing functionality, enhancing their typing speed and accuracy and gaining insights into JavaScript's interaction with HTML elements. By practicing common phrases and receiving immediate
feedback on metrics like words typed and words per minute (WPM), users can track their progress and identify areas for improvement.

## Learning objective

After completing this lab, will be able to:

- **Implementing a typing test interface**: Develop an interactive web interface using HTML and JavaScript. Create separate text areas for displaying predefined text and capturing user input. Set up a functional button to initiate
and conclude the typing test seamlessly.

- **Managing Test execution and result display**: Establish JavaScript functions to control the test flow. Initialize the test environment by populating the predefined text for users to type. Capture user input, calculate crucial typing metrics (words typed, time elapsed), and compute the typing speed of words per minute (WPM).

- **Providing immediate feedback and analysis**: Enable real-time display of essential test results upon test completion: Showcase test statistics such as the number of words typed, time taken, and WPM to provide users with immediate feedback on their typing performance.

- **Facilitating iterative learning and user experience**: Offer a user-friendly platform for practicing typing skills, encouraging user engagement and interaction. Provide a platform allowing users to track their progress, learn from immediate feedback, and improve their typing speed and accuracy.

### Prerequisites

- Basic Knowledge of HTML and Git commands.
- Basic understanding of JavaScript functions and string manipulation methods.
- Web browser with a console (Chrome DevTools, Firefox Console, and so on).
 
## Step 1: Setting up the environment

1. First, you need to clone the main repository in the **Skills Network Environment**. Follow the given steps:

- Click on the terminal in the top-right window pane and then select **New Terminal**.

- Perform `git clone` command by writing the given command in the terminal.

`git clone <github-repository-url>`

Note: Put your own GitHub repository link instead of `<github-repository-url>`.

- The above step will clone the folder of the GitHub repository under the project folder in the explorer. Will also see multiple folders inside the cloned folder.
- Now, need to navigate inside the cloned folder. For this write out the given command in the terminal:

`cd <repository-folder-name>`

Note: Write the cloned folder name instead of `<repository-folder-name>`. Perform `git clone` if logged out of the **Skills Network Environment** and cannot see any files or folders after logged in.

2. Now, select the **cloned Folder Name** folder, right-click on it, and choose **New Folder**. Enter the folder name as **speedAnalysis**. This will create the folder for you. Then, select the **speedAnalysis** folder, right-click, and choose **New File**. Enter the file name as **speed_analysis.html** and click OK. This will create the HTML file.

3. Now, select **speedAnalysis** folder again, right click and select **New File**. Enter the file named **speed_analysis.js** and click OK. It will create the JavaScript file.

4. Create a basic template structure of an HTML file by adding the content provided below.

```html
<!DOCTYPE html>
<!DOCTYPE html>
<html>
<head>
  <title>Speed Test Analysis</title>
</head>
<body>
  <h1>Speed Typing Analysis</h1>

    <label for="inputText">Type the following text:</label><br>
    <textarea id="inputText"  cols="50" rows="5" readonly placeholder="Get ready to type..."></textarea><br>

    <label for="userInput">Your typing:</label><br>
    <textarea id="userInput"  cols="50" rows="5" placeholder="Start typing when ready"></textarea><br>
    <button onclick="startTest()">Start Test</button>
    <button onclick="endTest()">End Test</button>
    <div id="output"></div>
    <script src="./speed_analysis.js"></script>
</body>
</html>
```

- Inside the `<body>`, there's an `<h1>` heading that displays "Speed Typing Test" as the title of the page. It includes two `<textareas>` elements:

- The first `<textarea>` with the ID inputText is marked as read only and serves as a display area for the text the user needs to type.
- The second `<textarea>` with the ID userInput is where users will type the displayed text.

Two `<button>` element with an on click set to **startTest()** and **endTest()** functions initiates the typing test.

- Lastly, there are two `<div>` elements with IDs output which will display test results.

- To include a JavaScript file in **speed_analysis.html**, the script tag is used in HTML file above `</body>` tag.

Note: When pasting the code, save the file.

## Step 2: Defining variables and functions

1. In **speed_analysis.js**, create the test text variable with any sentence used for typing. Then initialize two variables named startTime and endTime.

```js
let testText = "The quick brown fox jumps over the lazy dog.";
let startTime, endTime;
```

2. Create **startTest** functions to start testing the typing speed. For this include, the given code in the **speed_analysis.js** file.

```js
function startTest() {
// Set the test text
document.getElementById("inputText").value = testText;

// Reset user input and output
let userInput = document.getElementById("userInput");
userInput.value = "";
userInput.readOnly = false;
userInput.focus();

document.getElementById("output").innerHTML = "";

// Start timer
startTime = new Date().getTime();
}
```

- It accesses the text area element in the HTML document using the ID **inputText**. This sets the value of the inputText text area to a variable or value named as testText.
- Additionally, the function clears existing content within specific HTML element with ID output. These elements serve the purpose of displaying test results and the timer during the assessment. Resetting their innerHTML to an empty string prepares the space to showcase fresh results and ensures the timer starts from zero when the test commences.
- Moreover, the **startTest()** function handles the initialization of time tracking. It captures the current timestamp using the new Date().getTime() and stores it as the startTime variable, signaling the beginning of the test.

3. Create an endTest function to end the test and display the results when the user finishes the text. For this, include the given code in the **speed_analysis.js** file after the above function code.

```js
 function endTest() {
            endTime = new Date().getTime();

            // Disable user input
            document.getElementById("userInput").readOnly = true;

            // Calculate time elapsed and words per minute (WPM)
            var timeElapsed = (endTime - startTime) / 1000; // in seconds
            var userTypedText = document.getElementById("userInput").value;

            // Split the text using regex to count words correctly
            var typedWords = userTypedText.split(/\s+/).filter(function (word) {
                return word !== "";
            }).length;

            // Calculate the total number of characters, including spaces and punctuation
            var textLength = userTypedText.length;

            var wpm = 0; // Default value

            if (timeElapsed !== 0 && !isNaN(typedWords)) {
                wpm = Math.round((typedWords / timeElapsed) * 60);
            }

            // Display the results
            var outputDiv = document.getElementById("output");
            outputDiv.innerHTML = "<h2>Typing Test Results:</h2>" +
                "<p>Words Typed: " + typedWords + "</p>" +
                "<p>Total Text Length: " + textLength + " characters</p>" +
                "<p>Time Elapsed: " + timeElapsed.toFixed(2) + " seconds</p>" +
                "<p>Words Per Minute (WPM): " + wpm + "</p>";
            }
```

Here is the breakdown of the above code:

`endTime = new Date().getTime();`: This line captures the current time when the test ends.
`document.getElementById("userInput").readOnly = true;`: Disables further input in the userInput textarea, preventing the user from typing after the test is complete.

- Time calculation:

`var timeElapsed = (endTime - startTime) / 1000;`

- endTime captures the current timestamp using new Date().getTime() to mark the test's conclusion.
- startTime holds the presumably set the starting time when the test began.
- timeElapsed is calculated by subtracting startTime from endTime to get the time duration in milliseconds and then converts it to seconds by dividing by 1000.

- Calculating words per minute (WPM):

`var userTypedText = document.getElementById("userInput").value; var typedWords = userTypedText.split(/\s+/).filter(function (word) { return word !== "";}).length;`

- The function retrieves the user's typed text from the userInput text area using document.getElementById("userInput").value.
- It then computes the number of words typed by splitting the input text using a regular expression to consider words separated by spaces, tabs, or newlines. Filtering ensures counting valid words, excluding empty strings.

- Word Per Minute:

`if (timeElapsed !== 0 && !isNaN(typedWords)) { wpm = Math.round((typedWords / timeElapsed) * 60);}`

- Calculates the words per minute. It checks if timeElapsed is not zero and typedWords is a valid number.
- If so, it computes the WPM by dividing the number of typed words by the time elapsed (in minutes) and then multiplies by 60 to get words per minute. Math.round() rounds the value to the nearest whole number.

- Displaying test results:

- The function updates the output element's innerHTML to present the test results. It structures the content with an `<h2>` heading indicating "Typing Test Results" and provides details such as the number of words typed, time elapsed, and words per minute (WPM) achieved during the test.

## Step 3: Check the output

1. To view the HTML page, right-click the **speed_analysis.html** file after selecting this file, then select "Open with Live Server".
2. The server should start on port 5500, indicated by a notification on the bottom-right side.
3. Click the Skills Network button on the left. It will open the "Skills Network Toolbox". Then click Launch Application. From there, enter the port number 5500 at number 3.
4. It will open your default browser, where you will first see the name of the cloned folder. Click on that folder, and inside it, among other folders, will find the **speedAnalysis** folder name. Click on that folder, and inside it, among other folders, will find the **speedAnalysis** folder name. Click on the **speedAnalysis** folder, and then select **speed_analysis.html** file.
5. It will open the front page and will see an output as shown in the lab screenshots.
6. Click on start button and it will show you the text that you need to type in the second input box.
7. After completion of writing, click on the End Test button and it will display an answer as shown in the lab screenshot

Note: After pasting the code, save the file. Can use any output method for this. If the code is edited, simply refresh the browser running through port number 5500. This way, there is no need to launch the application again.

## Step 4: Perform Git commands

1. Perform `git add` to add the latest files and folders by writing given command in the terminal in the git environment.

`git add --a`

Make sure the terminal has the correct path.

2. Then perform `git commit` in the terminal. While performing `git commit`, the terminal can show a message to set up `git config --global` for user.name and user.email. If yes, then need to perform `git config` command as well for `user.name` and `user.email` as given.

`git config --global user.email "you@example.com"`

`git config --global user.name "Your Name"`

Note: Replace data within quotes in your own details.

Then perform commit command as given:

`git commit -m "message"`

3. Then perform `git push` just by writing the given command in the terminal.

`git push origin`

After the push command, the system will prompt you to enter your username and password. Enter the username and password for the GitHub account and the password created in the first lab. After entering the credentials, all of the latest folders and files will be pushed to the GitHub repository.

## Practice Task

The implementation should calculate the total length of the text captured in the `userTypedText` variable:

```js
var textLength = userTypedText.length;
```

The `length` property checks the entire text, including spaces and punctuation. Include it in the output:

```js
"<p>Total Text Length: " + textLength + " characters</p>"
```

- Can also calculate the total length of text which have captured in variable `userTypedText` that user has entered. For this, need to utilize:

- length property to check the length of the entire text using variable **userTypedText**.
- Include in the output result as well.

The output will look like the image screenshot in the lab section.

- Perform `git add`, `git commit` and `git push` commands to push the latest task and keep the code updated on the GitHub repository.

## Summary

1. **Interface setup and functionality establishment**: Created a web-based typing test interface using HTML and JavaScript. The HTML structure formed in the groundwork for text display (inputText), user input (userInput), and a dynamic button (Start Test).
2. **Test execution and result analysis**: Clickin the "Start Test" button prompted users to type a predetermined text snippet in the designated input area. Upon testing completion, the code swiftly calculated and displayed essential typing metrics, such as words typed, time elapsed, and words per minute (WPM), providing immediate insights into the user's typing proficiency.
3. **User experience and iterative learning**: Created a practical platform to practice typing skills in a controlled environment. Also created immediate feedback on typing speed and accuracy, enabling users to assess they performance, facilitating iterative learning, and improving typing proficiency.
