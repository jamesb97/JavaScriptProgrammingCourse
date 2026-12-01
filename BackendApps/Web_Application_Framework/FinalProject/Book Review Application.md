# Final Project - Book Review Application

## Overview

- In this final project, will build a server-side online book review application and integrate it with a secure REST API server which will use authentication at the session level using JWT. Will then test the application using Promises callbacks or Async-Await functions.

## Objectives

After completing this lab, will be able to

1. Create APIs and perform CRUD operations on an Express server using Session & JWT authentication.
2. Use Async/Await or Promises with Axios in Node.js.
3. Create REST API endpoints and test them using cURL/Postman.

## Book Review Application

Note:

1. As mentioned in the "Final Project Overview and Review Criteria", can submit the project deliverables either through Options 1: AI-Graded Submission and Evaluation or Option 2: Peer-Graded Submission and Evaluation.

2. For Option 1: AI-Graded Submission and Evaluation:

- Will use `cURL` commands to test the API endpoints, as demonstrated in "Module 3: Hands-on Lab: CRUD Operations with Node.js and Express".
- After running each cURL command, copy both the command and the full JSON output from the terminal. Save each pair using the file name specified for that task - will need these files for the final evaluation. Follow the sample format shown below.

```bash
curl http://localhost:8800/review/1
     {"message":"No reviews found for this book."}
```

(except for Tasks 10-13, where must submit the URL as specified in the instructions)

3. For Option 2: Peer-Graded Submission and Evaluation:

Will use `Postman` to test the endpoints and take screenshots of the same and save it with the name directed in the instructions.
(except for Task 14, where must submit the URL as specified in the instructions)

## Set-up: Create application

1. Open a new terminal window by using the menu in the editor: Terminal > New Terminal.

2. Change to the project folder, if not already in the project folder.

`cd /home/project`

3. Fork the Git repository that contains the starter code for this lab. Ensure that keep the same repository name and that the repository is public.

`https://github.com/ibm-developer-skills-network/expressBookReviews.git`

4. Clone the forked Git repository, if it doesn't already exist.

`[ ! -d 'expressBookReviews' ] && git clone https://github.com/<your Github username>/expressBookReviews.git`

5. Change to the directory `expressBookReviews/final_project/` directory to start working on the lab.

`cd expressBookReviews/final_project/`

6. List the contents of this directory to see the artifacts for this lab.

`ls`

## Understanding the server application

1. In the files explorer open the `expressBookReviews/final_project/` folder and view `index.js` having the below code:

```js
const express = require("express");
const jwt = require("jsonwebtoken");
const session = require("express-session");
const customer_routes = require("./router/auth_users.js").authenticated;
const genl_routes = require("./router/general.js").general;

const app = express();

app.use(express.json());

app.use(
  "/customer",
  session({
    secret: "fingerprint_customer",
    resave: true,
    saveUninitialized: true,
  }),
);

app.use("/customer/auth/*", function auth(req, res, next) {
  //Write the authenication mechanism here
});

const PORT = 5000;

app.use("/customer", customer_routes);
app.use("/", genl_routes);

app.listen(PORT, () => console.log("Server is running"));
```

2. The packages required for this lab are defined in as dependencies in `packages.json` as below:

```js
  "dependencies": {
    "express": "^4.18.1",
    "express-session": "^1.17.3",
    "jsonwebtoken": "^8.5.1",
    "nodemon": "^2.0.19"
}
```

## Understanding the user routes

Navigate to the `router` directory having the below 3 files:

1. `bookdb.js` - This contains the preloaded book information for this application.
2. `general.js` - THis contains the skeletal implementations for the routes which a general user can access.
3. `auth_users.js` - This contains the skeletal implementations for the routes which an authorized user can access.

## Updating the code for the auhentication mechanism

- Navigate to `index.js` and update the authentication code under `app.use("/customer/auth/*", function auth(req,res,next){})`

Hint: Use the session authorization feature (implemented in the Practice Project lab) to authenticate a user based on the access token.

## Update and test the general user routes in `general.js`

Note: Remember to push work to the GitHub repository after completing every task of if not completing the lab in one session. Can find the steps for pushing the repository to GitHub in Task 14. This will help avoid losing progress.

### Task 1

- Complete the code for getting the list of books available in the shop under `public_users.get('/', function (req, res){})`.

Hint: Use the JSON.stringify method for displaying the output neatly.

- Run `npm install` for installing the required modules & start the server.

Assessment:

For Option 1 - AI-graded submission and evaluation:

Run the cURL command in the terminal and copy and paste the cURL command and its output into the text file, and save it as `getallbooks` for submission and evaluation.

For Option 2 - Peer-graded submission and evaluation:

Test the output on Postman and take a screenshot of the same output and save it with the name `1-getallbooks.png` for submitting under Task 1.

### Task 2

- Complete the code for getting the book details based on ISBN under `public_users.get('/isbn/:isbn', function (req, res){})`.

Hint: Retrieve the ISBN from the request parameters

Assessment:

For Option 1 - AI-graded submission and evaluation:

- Run the cURL command in the terminal and copy and paste the cURL command and its output into the text file, and save it as `getbooksbyISBN` for submission and evaluation.

For Option 2 - Peer-graded submission and evaluation:

- Test the output on Postman and take a screenshot of the same output and save it with the name `2-getbooksbyISBN.png` for submitting under Task 2.

### Task 3

- Complete the code for getting the book details based on the author under `public_users.get('/author/:author', function (req, res){})`.

Hints:

1. Obtain all the keys for the 'books' object.
2. Iterate through the 'books' array & check under the author matches the one provided in the request parameters.

Assessment:

For Option 1 - AI-graded submission and evaluation:

Run the cURL command in the terminal and copy and paste the cURL command and its output into the text file, and save it as `getbooksbyauthor` for submission and evaluation.

For Option 2 - Peer-graded submission and evaluation:

Test the output on Postman and take a screenshot of the same and save it with the name `3-getbooksbyauthor.png` for submitting under Task 3.

### Task 4

- Complete the code for getting the book details based on the title under `public_users.get('/title:/title', function (req, res){})`.

Hint: This will be similar to Exercise 3

Assessment

For Option 1 - AI-graded submission and evaluation

Run the cURL command in the terminal and copy and paste the cURL command and its output into the text file, and save it as `getbooksbytitle` for submission and evaluation.

For Option 2 - Peer-graded submission and evaluation

Test the output on Postman and take a screenshot of the same and save it with the name `4-getbooksbytitle.png` for submitting under Task 4.

### Task 5

- Complete the code for getting book reviews under `public_users.get('/review/:isbn', function(req, res){})`.

Hint: Get the book reviews based on the ISBN provided in the request parameters.

Assessment:

For Option 1 - AI-graded submission and evaluation:

Run the cURL command in the terminal and copy and paste the cURL command and its output into the text file, and save it as `getbookreview` for submission and evaluation.

For Option 2 - Peer-graded submission and evaluation:

Test the output on Postman and take a screenshot of the same and save it with the name `5-getbookreview.png` for submitting under Task 5.

### Task 6

- Complete the code for registering a new user

Hint: The code should take the 'username' and 'password' provided in the body of the request for registration. If the username already exists, it must mention the same & must also show other errors like eg. when username & password are not provided.

Assessment:

For Option 1 - AI-graded submission and evaluation

Run the cURL command in the terminal and copy and paste the cURL command and its output into text file, and save it as `register` for submission and evaluation.

For Option 2 - Peer-graded submission and evaluation

Test the output on Postman and take a screenshot of the same output and save it with the name `6-register.png` for submitting under Task 6.

## Update and test the authenticated user routes in `auth_users.js`

### Task 7

- Complete the code for logging in as a registered user.

Hint: THe code must be valid and sign in a customer based on the username and password created in Exercise 6. It must also save the user credentials for the session as a JWT. Use the endpoint as "customer/login"

Assessment

For Option 1 - AI-graded submission and evaluation

Run the cURL command in the terminal and copy and paste the cURL command and its output into the text file, and save it as `login` for submission and evaluation.

For Option 2 - Peer-graded submission and evaluation

Test the output on Postman and take a screenshot of the same and save it with the name `7-login.png` for submitting under Task 7.

### Task 8

- Complete the code for adding or modifying a book review.

Hint: Have to give a review as a request query & it must get posted with the username (stored in the session) posted. If the same user posts a different review on the same ISBN, it should modify the existing review. If another user logs in and posts a review on the same ISBN, it will get added as a different review under the same ISBN.

Assessment

For Option 1 - AI-graded submission and evaluation

Run the cURL command in the terminal and copy and paste the cURL command and its output into the text file, and save it as `reviewadded` for submission and evaluation.

For Option 2 - Peer-graded submission and evaluation

Test the output on Postman and take a screenshot of the same and save it with the name `8-reviewadded.png` for submitting under Task 8.

### Task 9

Complete the code for deleting a book review under `regd_users.delete("/auth/review/:isbn", (req, res) => {`

Hint: Filter & delete the reviews based on the session username, so that a user can delete only his/her reviews and not other users.

Assessment

For Option 1 - AI-graded submission and evaluation

Run the cURL command in the terminal and copy and paste the cURL command and its output into the text file, and save it as `deletereview` for submission and evaluation.

For Option 2 - Peer-graded submission and evaluation

Test the output on Postman and take a screenshot of the same output and save it with the name `9-deletereview.png` for submitting Task 9.

With this, have implmented and tested the codes for the general and authenticated user routes.

## Improving the scope of Tasks 1 - 4 using Promises or Async-Await

Will now use Promise callback or Async-Await functions for doing the same functionality which we covered synchronously in Tasks 1-4.

For Tasks 10-13, will modify the `general.js` file.

### Task 10

- Add the code for getting the list of books available in the shop (done in Task 1) using Promise callbacks or async-await with Axios.

- Please ensure that the `general.js` file has the code for getting the list of books available in the shop using Promise callbacks or async-await with Axios is covered.

Assessment

For Option 1 - AI-graded submission and evaluation

Please commit and push all the changes to the forked GitHub repository.

For Option 2 - Peer-graded submission and evaluation

Please take a screenshot of the same and save it with the name `task10.png` for submitting under Task 10.

### Task 11

- Add the code for getting the book details based on ISBN (done in Task 2) using Promise callbacks or async-await with Axios.

- Please ensure that the `general.js` file has the code for getting the book details based on ISBN using Promise callbacks or async-await with Axios is covered.

Assessment

For Option 1 - AI-graded submission and evaluation

Please commit and push all the changes to the forked GitHub repository.

For Option 2 - Peer-graded submission and evaluation

Take a screenshot of the same and save it with the name `task11.png` for submiting under Task 11.

### Task 12

- Add the code for getting the book details based on Author (done in Task 3) using Promise callbacks or async-await with Axios.

- Please ensure that the `general.js` file has the code for getting the book details based on Author using Promise callbacks or async-await with Axios covered.

Assessment

For Option 1 - AI-graded submission and evaluation

Please commit and push all the changes to the forked GitHub repository.

For Option 2 - Peer-graded submission and evaluation

Take a screenshot of the same output and save it with the name `task12.png` for submitting under Task 12.

### Task 13

- Add the code for getting the book details based on Title (done in Task 4) using Promise callbacks or async-await with Axios.

- Ensure that the `general.js` file has the code for getting the book details based on the Title using Promise callbacks or async-await with Axios is covered.

Assessment

For Option 1 - AI-graded submission and evaluation

Commit and push all the changes to the forked GitHub repository and copy and paste the public GitHub URL of the `general.js` and save it in a text file for the Final Project submission and evaluation.

For Option 2 - Peer-graded submission and evaluation

Take a screenshot of the same output and save it with the name `task13.png` for submitting under Task 13.

## GitHub repo updation for submission

### Task 14

Commit and push all the changes to the forked GitHub repository.

Assessment

For Option 2 - AI-graded submission and evaluation

Use the following cURL command to verify the repository's parent:

`curl -s https://api.github.com/repos/<your-github-username>/expressBookReviews | jq '.parent.full_name'`

- Replace `<your-github-username>` with your GitHub username.

- Copy and paste the cURL command and its output into text file, and save it as `githubrepo` for submission and evaluation.

For Option 2 - Peer-graded submission and evaluation

- GitHub repo link will be used for the evaluation of Task 14.

## Summary

In this lab, have built a server-side online book review application, integrated it with a secure REST API using JWT based session level authentication, and tested the built application using Promises callbacks or Async-Await functions.
