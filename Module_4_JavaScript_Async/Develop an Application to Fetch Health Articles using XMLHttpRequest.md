# Develop an Application to Fetch Health Articles using XMLHttpRequest Hands-on Lab

## Overview

In this lab, will explore the dynamic creation of HTML elements using JavaScript, enabling the manipulation and real-time construction of webpage content. Will learn to parse JSON data to extract and structure information, facilitating seamless display on a webpage. Additionally, will discover how to organize and present data by creating unordered lists.

## Learning Objectives

After completing this lab, will be able to:

- **XHR integration proficiency**: Acquire the skill to integrate XMLHttpRequest (XHR) into web applications for fetching external JSON data, facilitating dynamic content retrieval.
- **Dynamic HTML construction**: Develop the ability to dynamically construct the HTML elements using JavaScript, enabling the creation of structured content and layout modification quickly.
- **JSON data manipulation**: Learn to handle and parse JSON data retrieved from external sources, facilitating its structured presentation within a webpage.
- **List generation competence**: Explore the creation of unordered lists to organize and display data, mastering techniques for efficient information organization on webpages.
- **Iterative content rendering**: Understand and implement iterative content rendering, allowing for the dynamic display of multiple articles fetched from JSON data onto a webpage, enhancing the user experience through comprehensive content presentation.

## Prerequisites

- Basic Knowledge of HTML and GitHub.
- Web browser with a console (Chrome DevTools, Firefox Console, and so on).

## Step 1: Setting up the environment

1. First, need to clone the main repository in the **Skills Network Environment**. Follow the given steps:

- Click on the terminal in the top-right window pane and then select **New Terminal**.

- Perform `git clone` command by writing the given command in the terminal.

`git clone <github-repository-url>`

Note: Put own GitHub repository link instead of `<github-repository-url>`.

- The above step will clone the folder for the GitHub repository under the project folder in the explorer. Will also see multiple folders inside of the cloned folder.
- Now, need to navigate inside the cloned folder. For this write out the given command in the terminal:

`cd <repository-folder-name>`

Note: Write out the cloned folder name instead of `<repository-folder-name>`. Perform `git clone` if logged out of the **Skills Network Environment** and cannot see any files or folder after logged in.

2. Now, select the **cloned Folder Name** folder, right-click on it, and choose **New Folder**. Enter the folder name as **healthArticle**. This will create the folder for you. Then, select the **healthArticle** folder, right-click, and choose **New File**. Enter the file name as **health_article.html** and click OK. THis will create the HTML file.

3. Now select **healthArticle** folder again, right click and select **New File**. Enter the file named **health_article.js** and click OK. This will create the JavaScript file.

4. Create the basic template structure of the HTML file by adding the provided content.

- This HTML structure sets up a webpage titled **Health Articles** with a header and an empty `<div>` element intended to display health-related content dynamically using JavaScript. `<script>` tag is used to include the JavaScript file in the HTML file.

- For this, need to include the given code in the **health_article.html** file.

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <title>Health Articles</title>
  </head>
  <body>
    <h1>Health Articles</h1>
    <div id="articles"></div>
    <script src="./health_article.js"></script>
  </body>
</html>
```

5. Additionally, create one more file in the project folder named **health_article.json**. This JSON file will have the health article data, including article titles, descriptions, and ways_to_achieve. Can access this data through the provided link.

`vim health_article.json`

6. Need to include this data in the **health_article.json** file and save it.

## Step 2: Perform Git commands

1. Perform Git commands

`git add --a`

Make sure the terminal has the correct path

2. Then perform `git commit` in the terminal. While performing `git commit`, the terminal can show messages to set up the `git config --global` for user.name and user.email. If yes, then need to perform `git config` command as well for `user.name` and `user.email` as given.

- `git config --global user.email "you@example.com"`

- `git config --global user.name "Your Name"`

Note: Replace the data within the quotes with own details.

Then perform the commit command as follows as given:

- `git commit -m "message"`

3. Then perform `git push` just by writing the given command in the terminal.

`git push origin`

- After the push command, the system will prompt to enter the username and password. Enter the username and password for the GitHub account and the password created in the first lab. After entering the credentials, all of the latest folders and files will be pushed to the GitHub repository.

Note: Should perform `git add`, `git commit`, and `git push` whenever are updating or creating new code.

## Step 3: Defining object and variables for XMLHttpRequest

1. Declare variables for XMLHttpRequest and JSON file.

- Declare a variable named **xhr** to create a new XMLHttpRequest object as follows in **health_article.js** file:

`var xhr = new XMLHttpRequest();`

- Create another variable named **url** to define the URL of the JSON file and fetched as follows:

`var url = './health_article.json';`

## Step 4: URL definition and request set up

1. Now, need to prepare a GET request to the specified URL, which have saved in a variable named **url** in asynchronous mode in the **health_article.js** file as follows:

`xhr.open('GET', url, true);`

2. The open method configures an XHR request with the following parameters:

- 'GET': Specifies the HTTP method used for the request (in this case, a GET request).
- URL: Represents the URL from where you will fetch the data.
- True: Indicates if the request is asynchronous (true) or synchronous (false). In this case, it's set to true for asynchronous operation, allowing other scripts to run while the request is processed.

## Step 5: Response type specification

1. In this step, need to inform the XMLHttpRequest object that the expected response from the server should be in JSON format.

2. For this, need to set the expected response type to JSON format in **health_article.js** file as follows:

`xhr.responseType = 'json';`

## Step 6: Handling the 'onload' event

1. Need to define what should happen when the data is successfully loaded using `xhr.onload = function() { ... }` function.

2. Inside this function, need to include:

```js
var articles = xhr.response.articles;
var articlesDiv = document.getElementById("articles");
```

- var articles = xhr.response.articles; to retrieve the articles array from the JSON response.
- var articlesDiv = document.getElementById('articles'); to retrieve the HTMl element with the ID 'articles' where the fetched content will be displayed.

## Step 7: Iterating through articles and constructing HTML

1. Now, need to iterate health data to fetch on the front page using loops. For this, need to use the `forEach` array method as follows:

```js
articles.forEach(function (article) {
  var articleDiv = document.createElement("div");
  articleDiv.classList.add("article");

  var title = document.createElement("h2");
  title.textContent = article.title;

  var description = document.createElement("p");
  description.textContent = article.description;

  var waysHeader = document.createElement("h3");
  waysHeader.textContent = "Ways to Achieve:";

  var waysList = document.createElement("ul");
  article.ways_to_achieve.forEach(function (way) {
    var listItem = document.createElement("li");
    listItem.textContent = way;
    waysList.appendChild(listItem);
  });

  var benefitsHeader = document.createElement("h3");
  benefitsHeader.textContent = "Benefits:";

  var benefitsList = document.createElement("ul");
  article.benefits.forEach(function (benefit) {
    var listItem = document.createElement("li");
    listItem.textContent = benefit;
    benefitsList.appendChild(listItem);
  });

  articleDiv.appendChild(title);
  articleDiv.appendChild(description);
  articleDiv.appendChild(waysHeader);
  articleDiv.appendChild(waysList);
  articleDiv.appendChild(benefitsHeader);
  articleDiv.appendChild(benefitsList);

  articlesDiv.appendChild(articleDiv);
});
```

2. In the above array method, the code needs to:

- Create HTML elements dynamically for example, `<div>, <h2>, <p>, <h3>, <ul>, <li>` for each article's title, description, ways_to_achieve, and benfits using `createElement` DOM method as follows:

- `var articleDiv = document.createElement('div');`

- Populate these HTML elements with corresponding content from the fetched JSON data as follows:

`articleDiv.classList.add('article');`

- Attach these elements to the articlesDiv to display each article's details on the webpage as follows:

`articleDiv.appendChild(title);`

## Step 8: Sending the request

1. Need to send the XMLHttpRequest to fetch the data from the specified URL and include the given code at the end of the JavaScript file.

`xhr.send();`

2. To view how the HTML page looks, right-click the **health_article.html** file after selecting this file, then select "Open with Live Server".

3. The server should start on port 5500, indicated by a notification on the bottom right side.

4. It will open the default browser where will see **healthArticle** folder name. Click on that folder name and then click again on **health_article.html**.

5. It will open the front page and output will be shown as provided in the lab screenshot.

## Practice Task

1. In this task, need to create **XMLHttpRequest** to fetch data for news article.
2. For this need to create one json file for news article just like have worked with **health.json**.
3. Create JavaScript code using **XMLHttpRequest**. For this, need to create object for xhr and define variable named **url** and assign link for json file.
4. Create JavaScript code to fetch news article from step 3 to step 6 provided in the previous lab instructions.
5. Then check the output for the same.
6. Perform `git add`, `git commit`, and `git push` to push all of the latest work.

## Summary

1. Setting up the fetch request:

- Have created an object **xhr** to get data to define where the data is present.
- Asked for data using `xhr.open('GET', url, true);` to prepare to receive data in a specific format (xhr.responseType='json';).

2. Using the received data:

- Created the function `xhr.onload=function(){...}` to retrieve specific information like articles, and decided where to show them on the webpage using `document.getElementById('articles')`.

3. Putting it all together:

- For each article, created webpage parts like **title descriptions** and filled them with data.
- Then fetched these parts on the webpage and sent the request to get the data `xhr.send();`.
