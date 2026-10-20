# Call API to Fetch Weather Data Using Fetch() Hands-on Lab

## Overview

In this lab, will integrate an external API **OpenWeatherMap** into a web application using JavaScript. Will learn how to fetch data asynchronously, parse JSON responses, and dynamically update the webpage based on the received information. Will understand the core concepts of API integration, asynchronous operations, DOM manipulation, and user interaction, providing a foundational understanding of web development practices for utilizing external data sources in a simple interface.

## Learning Objectives

After completing this lab, will be able to:

- **User-friendly weather retrieval**: Enable user input for city names, facilitating the retrieval of real-time weather information via an intuitive web interface.
- **API integration for weather data**: Utilize the OpenWeatherMap API to fetch precise weather data based on user-entered cities, dynamically displaying temperature and weather descriptions on the webpage.
- **HTML form submission handling and JS event implementation**: Manage form submissions within HTML and implement event listeners in JavaScript, ensuring smooth user interactions and data retrieval processes.
- **Demonstration of asynchronous requests and dynamic DOM updates**: Showcase the practical application of asynchronous requests using fetch(), parsing JSON responses, and dynamically updating the DOM to display fetched weather details seamlessly, eliminating the need for page refreshes.

## Prerequisites

- Basic knowledge of HTML.
- Web browser with a console (Chrome DevTools, Firefox Console, and so on).

## Step 1: Setting up the environment

1. Firstly, need to clone the main repository in the **Skills Network Environment** which have created in the first lab and where have pushed all the previous lab files and folders.

- For this click on the terminal in the top-right window pane and then select **New Terminal**.
- Perform `git clone` command by writing the given command in the terminal.

`git clone <github-repository-url>`

Note: Put own GitHub repository link instead of the `<github-repository-url>`.

- The above step will clone the folder for the GitHub repository under the project folder in the explorer. Will also see multiple folders inside the cloned folder.
- Now, need to navigate inside the cloned folder. For this, write out the given command in the terminal.

- `cd <repository-folder-name>`

Note: Write the cloned folder name instead of `<repository-folder-name>`. Perform `git clone` if logged out of the Skills Network Environment and cannot see any files or folders after logged in.

2. Now select the cloned **Folder Name** folder, right-click on it and click on **New Folder**. Enter the folder name as **weatherReport**. It will create the folder for you. Then select **weatherReport** folder, right-click and select **New File**. Enter the file named as **weather_report.html** and click OK. It will create the HTML file.

3. Now select **weatherReport** folder again, right click, and select **New File**. Enter the file named as **weather_report.js** and click OK. It will create the JavaScript file.

4. To fetch data from an API, need to have your personal **API Key** of that particular website from where will generate the request to fetch data.

5. For this, need to open the given website `https://openweathermap.org/` and Signup for this website.

6. After signing up it will redirect you to the dashboard page in which need to click on **API Keys** menu item.

- Note: It will not redirect to the above said page, then can also access it by clicking on the profile menu item in the navigation bar and then select **MY API Keys** as shown in the given screenshot.

7. After accessing the page for API keys, will navigate to the page where the website has already generated a personal key for you. This key will play a vital role while fetching data from a specific URL.

Note: The personal key acts as a password for the URL from where will get the desired data related to the weather.

8. Now, need the URL as well with the help of which data will be fetched for a particular city. For this, need to click on **Services** as shown in the given screenshot.

9. Then, need to click on **view**.

10. As soon as you click on view, it will open a new window. Navigate to that new page. Need to scroll down a little in the current page where, will see an option to use the API for free. From there, need to click on **Current Weather**.

11. Again, it will open a new window and navigate to the new page. Then, need to scroll down again, where will see multiple URL links provided which can use to fetch data from.

12. From the current page, need to select URL as higlighted in red color. Will also use this URL in the coming instructions to fetch weather related data.

13. An API key is like a secret passcode, and the URL is the web address where we get the information.

## Create the HTML Structure

1. Create the basic template structure of the HTML file by adding content to the provided content.

```html
<!DOCTYPE html>
<html>
  <head>
    <title>Weather Report</title>
  </head>
  <body>
    <h1>Weather Report</h1>

    <form id="weatherForm">
      <label for="city">Enter City:</label>
      <input type="text" id="city" name="city" />
      <button type="submit">Get Weather</button>
    </form>

    <div id="weatherInfo"></div>
    <script src="./weather_report.js"></script>
  </body>
</html>
```

Note: When pasted the code, save the file.

2. The above code has given content and elements:

- `<form>` Tag: The `<form>` tag creates a section that contains input elements and a submit button. It has an id attribute set to "weatherForm".
- `<label>` Tag: This tag creates a label for the input field with text "Enter City:" to be displayed by the label.
- `<input>` Tag: It is used to take the entered city name by user.
- `<button>` Tag: This button indicates that this button submits the form when clicked.
- `<div>` Tag: id="weatherInfo": An empty `<div>` element with an identifier. This is where the weather information will be displayed.
- `<script>` Tag: This references an external JavaScript file named "weather_report.js" to be included in the current "weather_report.html" file.

## Step 2: Defining variables and functions

1. Create one function named as **showweatherDetails** and include it in **weather_report.js** file.

```js
function showweatherDetails(event) {
  event.preventDefault();
}
```

- The above code prevents the default behavior of an event, such as form submission, within a function named **showweatherDetals**.

2. Within **showweatherDetails** function, initialize three variables for a city, apiKey and apiUrl as follows:

```js
const city = document.getElementById("city").value;
const apiKey = "c4f86ece00bc8aa272652ac9065af12d"; // Replace 'YOUR_API_KEY' with your actual API key
const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
```

- The above code contains the value entered by the user in the input field labeled 'city'.
- A URL for the OpenWeatherMap API has been constructed by combining the user-entered city name with a personal API key, essential for accessing weather data. Key has already been created for you. Can directly use this key.

Note: Will use own API key which has been generated by you in the first step of **Setting up the environment**.

- This code has a variable name **apiURL** which contains the same URL which have been instructed to save for further use in the first step of **Setting up the environment**.

3. Use fetch api method to fetch details related to the city which the user will enter inside the input box provided in the HTML file. Include the below code inside the **showweatherDetails** function below variables initialization.

```js
fetch(apiUrl)
  .then((response) => response.json())
  .then((data) => {
    const weatherInfo = document.getElementById("weatherInfo");
    weatherInfo.innerHTML = `<h2>Weather in ${data.name}</h2>
                                  <p>Temperature: ${data.main.temp} &#8451;</p>
                                  <p>Weather: ${data.weather[0].description}</p>`;
  });
```

4. The above function fetch initiates an asynchronous HTTP request to the specified apiURL (OpenWeatherMap API) to retrieve weather data.

5. Response handling is being utilized by promise with `.then()` to process the response by first converting it to JSON format **response.json()**, and then accessing the resulting data.

6. HTML file is also being Updated the HTML content dynamically by selecting the 'weatherInfo' element, populating it with structured weather information such as city name **data.name**, temperature **data.main.temp**, and weather description **data.weather[0].description**, ensuring a user-readable display of fetched weather details on the webpage.

7. Then include below the given code outside the function. It attaches an event listener to the 'weatherForm' element, listening for a 'submit' event and triggering the showweatherDetails function upon form submission, enabling customized handling or manipulation of the form's behavior.

`document.getElementById('weatherForm').addEventListener('submit', showweatherDetails);`

## Step 3: Check the output

1. To view how the HTML page looks, right-click the **weather_report.html** file after selecting this file, then select "Open with Live Server".

2. The server should start on port 5500, indicated by a notification on the bottom right side.

3. Click on the Skills Network button on the left at number 1. It will open the "Skills Network Toolbox", Next, click on "Other" and then select "Launch Application" at number 2. From there, enter the port number 5500 at number 3 and click on the blue button.

4. It will open the default browser where will see **cloned-folder-name** folder name. Click on that **cloned-folder-name** folder name and then click on **weatherReport** folder name. Will see files related to this folder where will click again on **weather_report.html** file.

5. It will open the front page and will see the output as shown below.

6. Enter any city name in the input box and then click on **Get Weather** button and then will see the result.

7. Can also include the catch method to catch error if a user enters the wrong city name. Include the below code before the end of the function.

```js
.catch(error => {
          console.error('Error fetching weather:', error);
          const weatherInfo = document.getElementById('weatherInfo');
          weatherInfo.innerHTML = `<p>Failed to fetch weather. Please try again.</p>`;
        });
```

Note: After pasting the code, save the file. Can use any output method for saving. If making any further edits to the code, simply refresh the browser running on port 5500. This eliminates the need to relaunch the application repeatedly.

## Step 4: Perform Git commands

Important Note: Before pushing to GitHub:

Don't upload the real API key!
Replace it with 'YOUR_API_KEY' or delete it for now.
This keeps the key safe and avoids misuse.

1. Perform `git add` to add the latest files and folder by writing the given command in the terminal in the git environment.

```js
git add --a
```

Make sure the terminal has the correct path.

2. Then perform `git commit` in the terminal. While performing `git commit`, the terminal can show messages to set up the `git config --global` for user.name and user.email. If yes, then need to perform `git config` command as well for `user.name` and `user.email` as given.

- `git config --global user.email "you@example.com"`

- `git config --global user.name "Your Name"`

Note: Replace the data within quotes with your own details.

Then perform commit command as given:

- `git commit -m "message"`

3. Then perform `git push` just by writing the given command in the terminal.

- `git push origin`

- After the push command, the system will prompt you to enter the username and password. Enter the username for the GitHub account and the password that you created in the first lab. After entering the credentials, all of the latest folders and files will be pushed to the GitHub repository.

## Practice Task

1. Will use another URL to access details weather reports. For example, need to use URL as shown in the given screenshot by accessing the same page from where will use the URL to be used in the lab instructions.

Note: Instead of the city name, now will gather details for latitude and longitude from user.

2. For this, need to take two fields, one to access latitude and to get longitude value from the user.

![lab image](https://cf-courses-data.s3.us.cloud-object-storage.appdomain.cloud/IBMSkillsNetwork-JS0101EN-SkillsNetwork/images/8_apii.png)

3. Need to create one submit button after clicking on which it will display the results.

4. Then apply the fetch api method to get data related to weather for the user input and create the JavaScript code for the same.

## Summary

1. **Weather retrieval form**: Constructed an HTML page with a form enabling users to input a city name and fetch weather data from OpenWeatherMap upon submission.

2. **JavaScript functionality**: Defined a JavaScript function **showweatherDetails** to handle form submission, preventing default behavior, extracting the entered city, and generating a URL to fetch weather details using the OpenWeatherMap API.

3. **Dynamic weather display**: Utilized JavaScript's fetch() to retrieve weather data, updating the webpage dynamically with the fetched weather information, including city name, temperature in Celsius, and weather description, ensuring a seamless display of weather details without the page reload.
