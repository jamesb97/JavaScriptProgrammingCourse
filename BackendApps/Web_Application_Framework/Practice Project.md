# Practice Project - Friends List Application Using Express Server with JWT

## Overview

In the CRUD lab, performed CRUD operations on transient data by creating API endpoints with an Express Server. In this lab, will restrict these operations to authenticated users using JWT and session authentication.

- In this lab, the `friends` object will be a JSON/dictionary with `email` as the key and `friends` object as the value. The `friends` object is a dictionary with `firstName`, `lastName`, `DOB` mapped to their respective values. Will thus be using "body" from the HTTP request instead of "query" and "params".

- Only authenticated users will be able to perform all the CRUD operations.

- Will be testing the output of the endpoints on Postman.

## Set-up : Create application

1. Open a terminal window by using the menu in the editor: Terminal > New Terminal.

2. Change to the project folder, if not already in the project folder.

`cd /home/project`

3. Run the following command to clone the git repository that contains the starter code needed for this lab, if it does not already exist.

`[ ! -d 'nodejs_PracticeProject_AuthUserMgmt' ] && git clone https://github.com/ibm-developer-skills-network/nodejs_PracticeProject_AuthUserMgmt.git`

4. Change to the directory `nodejs_PracticeProject_AuthUserMgmt` to start working on the lab.

`cd nodejs_PracticeProject_AuthUserMgmt`

5. List the contents of this directory to see the artifacts for this lab.

`ls`

## Requisite packages for a server application

1. The package required for this lab are defined as dependencies in `packages.json` as below. Can view the file in the file explorer.

2. In the terminal run the following command to install all packages.

`npm install --save`

This will install all packages required for the server application to run.

## Exercise 1: Understanding the User Authentication Process

Let us understand the code in `index.js`.

1. Firstly, as the intent of this application is to provide access to the API endpoints only to the authenticated users, need to provide a way to register the users. This endpoint will be a post that accepts username and password through the `body`. The user doesn't have to be authenticated to access this endpoint.

```js
// Register a new user
app.post("/register", (req, res) => {
  const username = req.body.username;
  const password = req.body.password;

  // Check if both username and password are provided
  if (username && password) {
    // Check if the user does not already exist
    if (!doesExist(username)) {
      // Add the new user to the users array
      users.push({ username: username, password: password });
      return res
        .status(200)
        .json({ message: "User successfully registered. Now you can login" });
    } else {
      return res.status(404).json({ message: "User already exists!" });
    }
  }
  // Return error if username or password is missing
  return res.status(404).json({ message: "Unable to register user." });
});
```

2. Need to provide a manner in which it can be checked to see if the username exists in the list of registered users, to avoid duplications and keep the username unique. This is a utility function and not an endpoint.

```js
// Check if a user with the given username already exists
const doesExist = (username) => {
  // Filter the users array for any user with the same username
  let userswithsamename = users.filter((user) => {
    return user.username === username;
  });
  // Return true if any user with the same username is found, otherwise false
  if (userswithsamename.length > 0) {
    return true;
  } else {
    return false;
  }
};
```

3. Will next check if the username and password match what have in the list of registered users. It returns a boolean depending on whether the credentials match or not. This is also a utility function and not an endpoint.

```js
// Check if the user with the given username and password exists
const authenticatedUser = (username, password) => {
  // Filter the users array for any user with the same username and password
  let validusers = users.filter((user) => {
    return user.username === username && user.password === password;
  });
  // Return true if any valid user is found, otherwise false
  if (validusers.length > 0) {
    return true;
  } else {
    return false;
  }
};
```

4. Will now create and use a session object with user-defined secret, as a middleware to intercept the requests and ensure that the session is valid before processing the request.

`app.use(session({secret:"fingerprint"}, resave=true, saveUninitialized=true));`

5. Will provide an endpoint for the registered users to login. This endpoint will do the following:

- Return an error if the username or password is not provided.
- Creates an access token that is valid for 1 hour (60 X 60 seconds) and logs the user in, if the credentials are correct.
- Throws an error, if the credentials are incorrect.

Please make a note of it as will be using this concept in the final project.

```js
// Login endpoint
app.post("/login", (req, res) => {
  const username = req.body.username;
  const password = req.body.password;

  // Check if username or password is missing
  if (!username || !password) {
    return res.status(404).json({ message: "Error logging in" });
  }

  // Authenticate user
  if (authenticatedUser(username, password)) {
    // Generate JWT access token
    let accessToken = jwt.sign(
      {
        data: password,
      },
      "access",
      { expiresIn: 60 * 60 },
    );

    // Store access token and username in session
    req.session.authorization = {
      accessToken,
      username,
    };
    return res.status(200).send("User successfully logged in");
  } else {
    return res
      .status(208)
      .json({ message: "Invalid Login. Check username and password" });
  }
});
```

6. Will now ensure that all operations restricted to authenticated users are intercepted by the middleware. The following code ensures that all the endpoints starting with `/friends` go through the middleware. It retrieves the authorization details from the session and verifies it. If the token is validated, the user is authenticated and the control is passed on to the next endpoint handler. If the token is invalid, the user is not authenticated and an error message is returned.

```js
// Middleware to authenticate requests to "/friends" endpoint
app.use("/friends", function auth(req, res, next) {
  // Check if user is logged in and has valid access token
  if (req.session.authorization) {
    let token = req.session.authorization["accessToken"];

    // Verify JWT token
    jwt.verify(token, "access", (err, user) => {
      if (!err) {
        req.user = user;
        next(); // Proceed to the next middleware
      } else {
        return res.status(403).json({ message: "User not authenticated" });
      }
    });
  } else {
    return res.status(403).json({ message: "User not logged in" });
  }
});
```

```js
const express = require("express");
const jwt = require("jsonwebtoken");
const session = require("express-session");
const routes = require("./router/friends.js");

let users = [];

// Check if a user with the given username already exists
const doesExist = (username) => {
  // Filter the users array for any user with the same username
  let userswithsamename = users.filter((user) => {
    return user.username === username;
  });
  // Return true if any user with the same username is found, otherwise false
  if (userswithsamename.length > 0) {
    return true;
  } else {
    return false;
  }
};

// Check if the user with the given username and password exists
const authenticatedUser = (username, password) => {
  // Filter the users array for any user with the same username and password
  let validusers = users.filter((user) => {
    return user.username === username && user.password === password;
  });
  // Return true if any valid user is found, otherwise false
  if (validusers.length > 0) {
    return true;
  } else {
    return false;
  }
};

const app = express();

app.use(
  session(
    { secret: "fingerpint" },
    (resave = true),
    (saveUninitialized = true),
  ),
);

app.use(express.json());

// Middleware to authenticate requests to "/friends" endpoint
app.use("/friends", function auth(req, res, next) {
  // Check if user is logged in and has valid access token
  if (req.session.authorization) {
    let token = req.session.authorization["accessToken"];

    // Verify JWT token
    jwt.verify(token, "access", (err, user) => {
      if (!err) {
        req.user = user;
        next(); // Proceed to the next middleware
      } else {
        return res.status(403).json({ message: "User not authenticated" });
      }
    });
  } else {
    return res.status(403).json({ message: "User not logged in" });
  }
});

// Login endpoint
app.post("/login", (req, res) => {
  const username = req.body.username;
  const password = req.body.password;

  // Check if username or password is missing
  if (!username || !password) {
    return res.status(404).json({ message: "Error logging in" });
  }

  // Authenticate user
  if (authenticatedUser(username, password)) {
    // Generate JWT access token
    let accessToken = jwt.sign(
      {
        data: password,
      },
      "access",
      { expiresIn: 60 * 60 },
    );

    // Store access token and username in session
    req.session.authorization = {
      accessToken,
      username,
    };
    return res.status(200).send("User successfully logged in");
  } else {
    return res
      .status(208)
      .json({ message: "Invalid Login. Check username and password" });
  }
});

// Register a new user
app.post("/register", (req, res) => {
  const username = req.body.username;
  const password = req.body.password;

  // Check if both username and password are provided
  if (username && password) {
    // Check if the user does not already exist
    if (!doesExist(username)) {
      // Add the new user to the users array
      users.push({ username: username, password: password });
      return res
        .status(200)
        .json({ message: "User successfully registered. Now you can login" });
    } else {
      return res.status(404).json({ message: "User already exists!" });
    }
  }
  // Return error if username or password is missing
  return res.status(404).json({ message: "Unable to register user." });
});

const PORT = 5000;

app.use("/friends", routes);

app.listen(PORT, () => console.log("Server is running"));
```

Have an express server that has been configured to run at port 5000. When have access the server with `/friends`, can access the end points defined in routes/friends.js. But for doing this, need to register as a new user in the `/register` endpoint and login with those credentials in the `/login` endpoint.

Note: Will now be implementing various CRUD operations for adding, editing, and deleting friends by adding the necessary codes and further test the output in Postman.

## Exercise 2: Implement the GET method

Navigate to `friends.js` file under the directory `router` and will observe that the endpoints defined in them have skeletal, where have to implement the get method.

1. Write the code in `router/friends.js` file inside `router.get("/", (req, res)=> {})` in the space provided to get all the user information using JSON string.

Hint: Refer to the CRUD lab from Exercise 2 in Module 3

```js
router.get("/", (req, res) => {
  // Send JSON response with formatted friends data
  res.send(JSON.stringify(friends, null, 4));
});
```

## Exercise 3: Implement the GET by specific email method:

1. Write teh code inside `router.get("/:email", (req, res)=>{})` to view the user based on email but without using filter method.

Hint: Refer to the CRUD lab from Exercise 3

```js
router.get("/:email", function (req, res) {
  // Retrieve the email parameter from the request URL and send the corresponding friend's details
  const email = req.params.email;
  res.send(friends[email]);
});
```

## Exercise 4: Implement the POST method

1. Paste the below code inside `router.post("/",(req,res)=>{})` to add the new user to the JSON/dictionary. And also update the codes in the places mentioned.

```js
router.post("/", function (req, res) {
  // Check if email is provided in the request body
  if (req.body.email) {
    // Create or update friend's details based on provided email
    friends[req.body.email] = {
      firstName: req.body.firstName,
      // Add similarly for lastName
      // Add similarly for DOB
    };
  }
  // Send response indicating user addition
  res.send("The user" + " " + req.body.firstName + " Has been added!");
});
```

## Exercise 5: Implement the PUT method

1. Paste the below code inside `router.put("/:email", (req,res)=>{})` to modify the friend details. And also add the codes in the places mentioned.

```js
router.put("/:email", function (req, res) {
  // Extract email parameter from request URL
  const email = req.params.email;
  let friend = friends[email]; // Retrieve friend object associated with email

  if (friend) {
    // Check if friend exists
    let DOB = req.body.DOB;
    // Add similarly for firstName
    // Add similarly for lastName

    // Update DOB if provided in request body
    if (DOB) {
      friend["DOB"] = DOB;
    }
    // Add similarly for firstName
    // Add similarly for lastName

    friends[email] = friend; // Update friend details in 'friends' object
    res.send(`Friend with the email ${email} updated.`);
  } else {
    // Respond if friend with specified email is not found
    res.send("Unable to find friend!");
  }
});
```

## Exercise 6: Implement the DELETE method

1. Paste the below code inside of `router.delete("/:email", (req,res)=>{})` to delete the friend information based on the email.

Hint: Refer to the CRUD lab from Exercise 6

```js
router.delete("/:email", (req, res) => {
  // Extract email parameter from request URL
  const email = req.params.email;

  if (email) {
    // Delete friend from 'friends' object based on provided email
    delete friends[email];
  }

  // Send response confirming deletion of friend
  res.send(`Friend with the email ${email} deleted.`);
});
```

## Run the server to view the output

1. In the terminal, ensure that are in the `/home/projects/nodejs_PracticeProject_AuthUserMgmt` directory.

2. Install the packages that are required for running the server.

`npm install`

3. Start the Express server.

`npm start`

## Exercise 7: User registration, login & testing the endpoints using Postman

Go to Postman and enter the new HTTP request window.

### User registration

1. Submit a POST request on the endpoint - `https://<your-snlabs-username>-5000.theianext-1-labs-prod-misc-tools-us-east-0.proxy.cognitiveclass.ai/register` using the below JSON parameters in the 'body' of the request.

- Select 'Body' >> 'raw' >> 'JSON' and pass the parameters.

`{"username":"user2","password":"password2"}`

Note: "user2" & "password2" are used for reference. Can use any username & password.

2. It should return the output as `{"message": "User successfully registered. Now you can login"}`.

## User login

1. Submit a POST request on the endpoint - `https://<your-snlabs-username>-5000.theianext-1-labs-prod-misc-tools-us-east-0.proxy.cognitiveclass.ai/login` using the above username and password in the same JSON format in the 'body' of the request.

2. It should return the output as `User successfully logged in`.

## Testing the endpoints on Postman

- The below is similar to what performed in `Hands-on Lab - CRUD operations with Node.js`

1. Submit a GET request on the 'friends' endpoint - `https://<your-snlabs-username>-5000.theianext-1-labs-prod-misc-tools-us-east-0.proxy.cognitiveclass.ai/friends` and ensure that see all the friends that have been added in the code.

2. Submit a GET request on the endpoint - `https://<your-snlabs-username>-5000.theianext-1-labs-prod-misc-tools-us-east-0.proxy.cognitiveclass.ai/friends/<email>` and ensure the details of that particular friend are returned.

For the user `'johnsmith@gamil.com'`, it will be `'johnsmith@gamil.com target="_blank" rel="noopener noreferrer">https://XXXXXXXXXX-5000.theiadocker-0-labs-prod-theiak8s-tor01.proxy.cognitiveclass.ai/user/johnsmith@gamil.com'`

3. Add a new friend using a POST request on the endpoint - `https://<your-snlabs-username>-5000.theianext-1-labs-prod-misc-tools-us-east-0.proxy.cognitiveclass.ai/friends/` by using the below format in the request body:

`{"email":"andysmith@gmail.com","firstName":"Andy","lastName":"Smith","DOB":"1/1/1987"}`

- The above reference is for adding a new user with email `andysmith@gamil.com`

Note: Please ensure using fictional/non-existent email domains by creating one for changing the spelling as done here `gamil.com`. Avoid using actual email domains like gmail.com, yahoo.com.

4. Update a friend attribute (firstName, lastName, DOB) using a PUT request on the endpoint - `https://<your-snlabs-username>-5000.theianext-1-labs-prod-misc-tools-us-east-0.proxy.cognitiveclass.ai/friends/<email>`

- Use the below format in the request body for updating the DOB as `1/1/1999` & likewise for updating `'firstName'`, `'lastName'`.

`{"DOB":"1/1/1989"}`

5. Delete a friend by submitting a DELETE request on the endpoint `https://<your-snlabs-username>-5000.theianext-1-labs-prod-misc-tools-us-east-0.proxy.cognitiveclass.ai/friends/<email>`.

## Modifying the access token validity

1. Consider the below code snippet for access token validity which we have observed earlier in the index.js file.

```js
    if (authenticatedUser(username, password)) {
        // Generate JWT access token
        let accessToken = jwt.sign({
            data: password
        }, 'access', { expiresIn: 60 * 60 });

        // Store access token and username in session
        req.session.authorization = {
            accessToken, username
        }
        return res.status(200).send("User successfully logged in");
    } else {
        return res.status(208).json({ message: "Invalid Login. Check username and password" });
    }
});
```

2. Now edit the 'expiresIn' attribute to 60 seconds to check the validity:

```
    if (authenticatedUser(username, password)) {
        // Generate JWT access token
        let accessToken = jwt.sign({
            data: password
        }, 'access', { expiresIn: 60 });

        // Store access token and username in session
        req.session.authorization = {
            accessToken, username
        }
        return res.status(200).send("User successfully logged in");
    } else {
        return res.status(208).json({ message: "Invalid Login. Check username and password" });
    }
});
```

3. Repeat the User Registration & User Login steps on Postman to verify the changes.

- If make a request to /friends endpoint within 60 seconds of generating the access token, will be authenticated. Else, will get the below message requiring to login again to gain access.

`{message: "User not authenticated"}`.

Have completed the practice project for performing CRUD operations on an Express server using Session & JWT authentication and tested them using Postman.

## Summary

In this lab, have performed CRUD operations for the given user details on an Express server using Session & JWT authentication and tested them using Postman.
