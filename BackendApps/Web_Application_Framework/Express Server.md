# Express Server Hands-On Lab

## Objective for Exercise

- Create express server and run it
- Work on Middleware with Express server
- Use middleware and JWT for authentication
- Render a static HTML page through express server

### Set-up: Clone lab files

1. Open a new terminal window by using the menu in the editor: Terminal > New Terminal.

2. Change to the project folder.

`cd /home/project`

3. Check if have already the folder `lkpho-Cloud-applications-with-Node.js-and-React`

`ls /home/project`

If you do, can skip to step 5.

4. Clone the git repository that contains the artifacts needed for this lab, if it doesn't already exist.

`git clone https://github.com/ibm-developer-skills-network/lkpho-Cloud-applications-with-Nodejs-and-React.git`

5. Change to the directory for this lab.

`cd lkpho-Cloud-applications-with-Nodejs-and-React/CD220Labs/expressjs/`

6. List the contents of this directory to see the artifacts for this lab.

`ls`

Must have a few exercise files which will be running in the exercises.

## View Code, Run Server, and Connect to Server Through curl/browser

1. In the files explorer view the expressServer.js. It would appear like this.

```js
// Import the Express.js library
const express = require("express");

// Create an instance of an Express application
const app = new express();

// Initialize an array to store login details
let loginDetails = [];

// Define the root route to send a welcome message
app.get("/", (req, res) => {
  res.send("Welcome to the express server");
});

// Define a route to send login details as a JSON string
app.get("/loginDetails", (req, res) => {
  res.send(JSON.stringify(loginDetails));
});

// Define a route to handle login requests and store login details
app.post("/login/:name", (req, res) => {
  loginDetails.push({ name: req.params.name, login_time: new Date() });
  res.send(req.params.name + ", You are logged in!");
});

// Define a dynamic route to greet users by name
app.get("/:name", (req, res) => {
  res.send("Hello " + req.params.name);
});

// Start the server and listen on port 3333
app.listen(3333, () => {
  console.log(`Listening at http://localhost:3333`);
});
```

This is a simple express Server which listens at port 3333, with 4 end points.

/
/loginDetails
/login/:name - POST
/:name

2. In the terminal window, run the following command which will ensure that the express package is installed.

`npm install --save express`

3. In the terminal window run the server with the following command.

`node expressServer.js`

Should see an output similar to this.

`Listening at http://localhost:3333`

4. Click on the "Split Terminal" to divide the terminal, as depicted in the image below.

5. In the second terminal window, use the `curl` command to ping the application.

`curl localhost:3333`

Should see an output similar to this.

`Welcome to the express server`

This indicates that the app is up and running.

6. Try the other end points with the curl commands in the same terminal.

`/login/:name`

`curl -X POST http://localhost:3333/login/Jason`

Should see an output similar to this

`Jason, You are logged in!`

/:name

`curl http://localhost:3333/Jason`

Should see an output similar to this.

`Hello Jason`

/loginDetails

`curl http://localhost:3333/loginDetails`

Should see an output similar to this.

`[{"name":"Jason","login_time":"2020-11-20T06:06:56.047Z"}]`

7. To stop the server, go to the main command window and press Ctrl+c to stop the server.

## Task 1: Add your own endpoint

\*Note - This is non-graded

Create a list with the names of the month. Add an endpoint in the code `/fetchMonth/:num` which will fetch a particular month from a list and return it to the user. If the number is invalid, it should return appropriate error message.

```py
# Define an array containing the names of the months
const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
# Define a route to fetch the month name based on a given number
app.get("/fetchMonth/:num", (req, res) => {
    # Parse the number from the request parameters
    let num = parseInt(req.params.num);
    # Check if the number is a valid month number
    if(num < 1 || num > 12) {
        # Send an error message if the number is not valid
        res.send("Not a valid month number");
    } else {
        # Send the corresponding month name if the number is valid
        res.send(months[num - 1]);
    }
});
```

## Using Middleware

1. On the file explorer view the code `expressAppLevelMiddleware.js`

```js
// Import the Express.js library
const express = require("express");

// Create an instance of an Express application
const app = new express();

// Middleware to check for a specific password in query parameters
app.use(function (req, res, next) {
  // Check if the password query parameter matches the expected value
  if (req.query.password !== "pwd123") {
    // Send an error response if the password does not match
    return res.status(402).send("This user cannot login ");
  }
  // Log the current time
  console.log("Time:", Date.now());
  // Call the next middleware function
  next();
});

// Define a route for the /home path
app.get("/home", (req, res) => {
  // Send a "Hello World!" message as a response
  return res.send("Hello World!");
});

// Start the server and listen on port 3333
app.listen(3333, () => {
  console.log(`Listening at http://localhost:3333`);
});
```

This server uses middleware for authentication. If the password is not pwd123 it will not allow the user to login. This server has just one end point and it takes password as query parameter.

2. Run the server.

`node expressAppLevelMiddleware.js`

Should see an output which says `Listening at http://localhost:3333`

3. In the second terminal window, use the `curl` command to ping the application.

`curl localhost:3333/home`

Should see an output which says `This user cannot login`.

4. Execute the curl command passing the password parameter.

`curl http://localhost:3333/home?password=pwd123`

Should see an output which says `Hello World!`.

This is because the server has a middleware which filters each request to the server to see what the password is an allows to proceed only when the password is `pwd123`.

5. To stop the server, go to the main command window and press Ctrl+c to stop the server.

## Express server with Authentication

In this exercise, will learn how to build in authentication layer in the express server inorder to make the server secure. Will be using the postman tool for this lab.

1. On the file explorer view the code expressWithAuthentication.js

```js
// Importing required modules: Express.js, JSON Web Token (JWT), and Express session
const express = require("express");
const jwt = require("jsonwebtoken");
const session = require("express-session");

let users = [];

// Function to check if the user exists
const doesExist = (username) => {
  let userswithsamename = users.filter((user) => {
    return user.username === username;
  });
  return userswithsamename.length > 0;
};

// Function to check if the user is authenticated
const authenticatedUser = (username, password) => {
  let validusers = users.filter((user) => {
    return user.username === username && user.password === password;
  });
  return validusers.length > 0;
};

const app = express();

app.use(express.json()); // Middleware to parse JSON request bodies

app.use(session({ secret: "fingerpint" })); // Middleware to handle sessions

// Middleware to authenticate users using JWT
app.use("/auth", function auth(req, res, next) {
  if (req.session.authorization) {
    // Get the authorization object stored in the session
    token = req.session.authorization["accessToken"]; // Retrieve the token from authorization object
    jwt.verify(token, "access", (err, user) => {
      // Use JWT to verify token
      if (!err) {
        req.user = user;
        next();
      } else {
        return res.status(403).json({ message: "User not authenticated" });
      }
    });
  } else {
    return res.status(403).json({ message: "User not logged in" });
  }
});

// Route to handle user login
app.post("/login", (req, res) => {
  const username = req.body.username;
  const password = req.body.password;

  if (!username || !password) {
    return res.status(404).json({ message: "Error logging in" });
  }

  if (authenticatedUser(username, password)) {
    let accessToken = jwt.sign(
      {
        data: password,
      },
      "access",
      { expiresIn: 60 * 60 },
    );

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

// Route to handle user registration
app.post("/register", (req, res) => {
  const username = req.body.username;
  const password = req.body.password;

  if (username && password) {
    if (!doesExist(username)) {
      users.push({ username: username, password: password });
      return res
        .status(200)
        .json({ message: "User successfully registered. Now you can login" });
    } else {
      return res.status(404).json({ message: "User already exists!" });
    }
  }
  return res.status(404).json({ message: "Unable to register user." });
});

// Main endpoint to be accessed by authenticated users
app.get("/auth/get_message", (req, res) => {
  return res.status(200).json({
    message: "Hello, You are an authenticated user. Congratulations!",
  });
});

const PORT = 5000; // Define the port number

app.listen(PORT, () => console.log("Server is running")); // Start the server and listen on the specified port
```

2. To run this application, as may have noticed, we use two new packages that have not used before. Run the following command to install `jsonwebtoken` and `express-session`.

`npm install --save express-session jsonwebtoken`

3. In this code have one end-point, `/auth/get_message` which is allowed only for authenticated users. Run the server and try to access the endpoint, firstly. It should throw an error.

`node expressWithAuthentication.js`

Should see an output which says `Listening at http://localhost:5000`.

4. In the second terminal window, use the following `curl` command.

`curl localhost:5000/auth/get_message`

Should see an output which says `{"message": "User not logged in"}`.

5. Have to register a user with a username and password and login with that username and password to be able to access the end-point. Click on the `Skills Network Toolbox` icon, choose `Others` and click `Launch Application`. Enter the port number `5000` and open the URL. It will open in a new browser window. Copy the url. Go to `https://www.postman.com/`. May have to sign in if this is the first time using Postman.

6. In the postman, enter the URL copied and suffix it with `/register`.

7. Select 'Body' >> 'raw' >> 'JSON' and pass the parameters.

`{"username":"user2", "password":"password2"}`

Note: "user2" & "password2" are used for reference. Can use any username & password.

8. Set the query type to `POST` and click `Send`. Will see a confirmation saying that the user has been registered.

9. Use the same copied url now to login with the suffix `/login`. The parameters to be passed remain the same. This is also a `POST` request. Click `send`. Will see a message confirming that are logged in.

10. Now, can access the `/auth/get_message` end point and it will return the message.

## Routing

As the name suggests, can route the API requests to different handlers. Usualy the handlers are logically divided on the basis of the objects they deal with.

1. Open the file explorer to view the code expressRouting.js

```js
// Import the Express.js library
const express = require("express");

// Create an instance of an Express application
const app = new express();

// Create routers for users and items
let userRouter = express.Router();
let itemRouter = express.Router();

// Middleware for user router to log query time
userRouter.use(function (req, res, next) {
  console.log("User query Time:", Date());
  next();
});

// Route to handle user requests with ID parameter
userRouter.get("/:id", function (req, res, next) {
  res.send("User " + req.params.id + " last successful login " + Date());
});

// Middleware for item router to log query time
itemRouter.use(function (req, res, next) {
  console.log("Item query Time:", Date());
  next();
});

// Route to handle item requests with ID parameter
itemRouter.get("/:id", function (req, res, next) {
  res.send("Item " + req.params.id + " last enquiry " + Date());
});

// Mount the routers to specific paths
app.use("/user", userRouter);
app.use("/item", itemRouter);

// Start the server and listen on port 3333
app.listen(3333, () => {
  console.log(`Listening at http://localhost:3333`);
});
```

This server branches and the requests based on the end points and uses routers to handle them. All the `/user` endpoints are handled by userRouter and `/item` endpoints are handled by itemRouter.

`/user/:id/item/:id`

`node expressRouting.js`

Should see output which says `Listening at http://localhost:3333`.

2. In the second terminal window, use the following `curl` command.

`curl localhost:3333/item/1`

Should see the output which says `Item 1 last enquiry Fri Nov 20 2020 15:17:46 GMT+0530 (India Standard Time)`.

3. In the second terminal window, use the following `curl` command.

`curl localhost:3333/user/1`

Should see the output which says `User 1 last successful login Fri Nov 20 2020 15:19:52 GMT+0530 (India Standard Time)`.

4. To stop the server, go to the main command window and press Ctrl+c to stop the server.

## Rendering Static Pages

1. On the file exlporer view the code `expressStaticPages.js`.

```js
// Import the Express.js library
const express = require("express");

// Create an instance of an Express application
const app = new express();

// Serve static files from the 'cad220_staticfiles' directory
app.use(express.static("cad220_staticfiles"));

// Start the server and listen on port 3333
app.listen(3333, () => {
  console.log(`Listening at http://localhost:3333`);
});
```

This server, doesn't have any endpoints. But it has a middleware which sets the directory for static files. So any file that is in the `cad220_staticfiles` directory will be accessible. The folder contains the HTML page that would be rendered.

2. Run the server using the following command.

`node expressStaticPages.js`

Should see an output that says `Listening at http://localhost:3333`.

3. Click on the `Skills Network` button on the left, it will open the "Skills Network Toolbox". Then click the `Other` then `Launch Application`. From there should be able to enter the port number 3333 and launch.

4. Add `/ReactCalc.html` to the url in the address bar.

### Task: Add own static file

\*Note - This is non-graded

Add a static file, an image or html file, to the directory `cad220_staticfiles` and try to access it through the `/<filename>` on the browser launched by clicking on the `Skills Network` button on the left, it will open the "Skills Network Toolbox". Then click the `Other` then `Launch Application`. From there, should be able to enter the port and launch.

## Create an express server from scratch with nodemon

1. Go to `/home/project` directory.

`cd /home/project`

2. Create a directory named `myexpressapp` and change to that directory.

`mkdir myexpressapp`
`cd myexpressapp`

3. Now run `npm init`.

This will init the api directory to serve as a web application. Follow the prompts on the screen to complete the initialization.

- The package name by default is the name of the current folder (myexpressapp in this case). Can specify a different name if want.
- Next it asks for the version want to set. The default is 1.0.0.
- It then prompts for a description where can give a short description of what the api intends to do. Can leave it blank.
- Next we specify the entry point into the API, which by default is index.js
- When it prompts for the author, can give your name or leave it blank.
- License by default is ISC (Internet Systems Consortium) which means it is a permissive license that lets people do anything with your code with proper attribution and without warranty.
- It will generate the contents for the package.json, a file that keeps track of all the packages the server application needs, and asks to check if the details are OK. Once confirmed, the details are written on to the package.json.

4. Now, run the following command to install express.

`npm install express --save`

`--save` options ensures that the package.json is updated.

5. Now run `touch index.js` command. Will see that this file is created in the file explorer. Can use the IDE to write the code want inside from what have learned in the previous excercises.

```js
// Import the Express.js library
const express = require("express");

// Create an instance of an Express application
const app = new express();

// Define the port number
const port = 8080;

// Route to handle requests to the root path "/"
app.get("/", (req, res) => {
  return res.send("Hello World!");
});

// Start the server and listen on the specified port
let server = app.listen(port, () => {
  console.log("Listening at http://localhost:" + port);
});
```

6. Make changes in `package.json` to start the server with npm start. Include "start" under scripts.

```json
{
  "name": "myexpressapp",
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "scripts": {
    "start": "node index.js",
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "author": "",
  "license": "ISC",
  "dependencies": {
    "express": "^X.X.X"
  }
}
```

7. From the command prompt, can now run `npm start` to run the server.

8. Now can include other end points or make changes to the server as needed. But it can be very frustrating to stop and start the server everytime make changes. There is a package that comes handy in this case. The package is called nodemon. Every time make changes in the server API, it will automatically restart the server. Let's install that in the same directory where we created our index.js. We will install and store it as a dev dependency with the --save-dev option because we want to use this only when we are running the server locally in our development environment.

`npm install --save-dev nodemon`

9. Once nodemon is installed, we will make changes to package.json to make use of this and restart the script when there are changes. We will include the "start": "nodemon index.js" in the scripts section of our package.json. With the changes, the package.json will look like this:

```json
{
  "name": "myexpressapp",
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "scripts": {
    "start": "nodemon index.js",
    "test": "echo \"Error: no test specified\" && exit 1"
  },
  "author": "",
  "license": "ISC",
  "dependencies": {
    "express": "^X.X.X"
  },
  "devDependencies": {
    "nodemon": "^X.X.X"
  }
}
```

At the command prompt now run `npm start` to start the web server. Now make some changes or add another endpoint returns and see if the server is restarting and changes are reflecting without having to explicitly restart. Magic!

## Summary

Now that have learned how to create and run an express server and how to use middleware, templates and routing, will go further to learn how to create clients to connect to the servers from.
