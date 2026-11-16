# CRUD Operations with Node.js Hands-on Lab

## Overview

In this lab, will learn how to create a **Friend's List** using Express server. Your application should allow you to add a friend with the following details: `First name`, `Last name`, `Email`, and `Date of birth`. Will also be providing the application the ability to retrieve details and delete the details.

Will be creating an application with API endpoints to perform Create, Retrieve, Update, and Delete operations on the above data using an Express server.

Will also learn to provide authenticated access to the endpoints. Will use cURL and Postman to test the implemented endpoints.

### Objectives

- Create API endpoints to perform Create, Retrieve, Update, and Delete operations on transient data with an Express server.
- Implement authentication at the session level using JSON Web Tokens (JWT) for authorized access.

## Set-up: Create application

1. Open a terminal window by using the menu in the editor: Terminal > New Terminal.

2. Change to the project folder, if not already in the project folder.

`cd /home/project`

3. Run the following command to clone the git repository that contains the starter code needed for this lab, if it doesn't already exist.

`[ ! -d "mxpfu-nodejsLabs" ] && git clone https://github.com/ibm-developer-skills-network/mxpfu-nodejsLabs-nodejsLabs.git mxpfu-nodejsLabs`

4. Change to the directory `mxpfu-nodejsLabs` directory to start working on the lab.

`cd mxpfu-nodejsLabs/`

5. List the contents of this directory to see the artifacts for this lab.

`ls`

## Exercise 1: Understand the server application and Run the server

1. In the files Explorer open the `mxpfu-nodejsLabs` folder and view `index.js`.

Have an Express server that has been configured to run at port 5000. When have access the server with `/user` can access the endpoints defined in `routes/users.js`.

Recall that GET, POST, PUT, and DELETE are the commonly used HTTP methods to perform CRUD operations. Those operations retrieve and send data to the server.

- `GET` is used to request data from a specified resource.
- `POST` is used to send data to a server for creating a resource.
- `PUT` is used to send data to a server to update a resource.
- `DELETE` is used for deleting a specified resource.

`POST` and `PUT` are sometimes used interchangeably.

2. This lab requires some packages to be installed. The `express` and `nodemon` package for starting and running the Express server and `jsonwebtoken` and `express-session` for session based authentication.

- `express` - This is for creating a server to serve the API endpoints.
- `nodemon` - This will help to restart the server when making any changes to the code.
- `jsonwebtoken` - This package helps in generating a JSON web token which we will use for authentication. A `JSON web token (JWT)` is a JSON object used to communicate information securely over the internet (between two parties). It can be used for information exchange and is typically used for authentication systems.
- `express-session` - This package will help use to maintain the authentication for the session.

These packages are defined in as **dependencies** in packages.json.

```json
  "dependencies": {
    "express": "^4.18.1",
    "express-session": "^1.17.3",
    "jsonwebtoken": "^8.5.1",
    "nodemon": "^2.0.19"
}
```

3. Observe that the express app uses the middleware `express.json()` to handle the request as a json object.

`app.use(express.json());`

4. Observe that the express app uses routes to handle the endpoints which start with `/user`. This means that for all the endpoints starting with `/user`, the server will go and look for an endpoint handler in `user.js`.

`app.use("/user", routes);`

5. All the endpoints have skeletal, but working implementation in `users.js`. Navigate to users.js under the directory routes and observe the endpoints defined in it.

### Run the server

The starter code given is a functioning server with dummy return values. Before starting to implement the actual endpoints, run the server.

1. In the terminal, print the working directory to ensure you are in `/home/projects/mxpfu-nodejsLabs`.

`pwd`

2. Install all the packages that are required for running the server. Copy, paste, and run the following command.

`npm install`

This will install all the required packages as defined in packages.json.

3. Start the express server.

`npm start`

4. Open a `New Terminal` from the top menu. Test an endpoint to retrieve these users. This has not yet been implemented to return the users.

`curl localhost:5000/user`

5. If the output is displayed as `Yet to be implemented`, it means that the server is running as expected.

## Exercise 2: Implement your endpoints

1. Navigate to the file named `users.js` in the `routes` folder. The endpoints have been defined and space has been provided for you to implement the endpoints.

2. `R` in `CRUD` stands for retrieve. Will first add an API endpoint, using the `get` method for getting the details of all users. A few users have been added in the starter code.

- Copy the code below and paste in `users.js` inside the `{}` brackets within the `router.get("/",(req, res)=>{})` method.

`res.send(users);`

3. Ensure that the server is running. As you make changes to the code, the server you started in the previous task, should restart. If the server is not running, start it again.

`npm start`

3. Click on the `Skills Network` button on the left. It will open the "Skills Network Toolbox". Then click `OTHER` then `Launch Application`. From there should be able to enter the port as `5000` and launch the development server.

4. When the browser page opens up, suffix `/user` to the end of the URL on the address bar.

5. Check the output of the GET request using the curl command just the way it was in the previous exercise.

`curl localhost:5000/user/`

## Exercise 3: Creating a GET by specific email method:

1. Implement a `get` method for getting the details of a specific user based on their email ID by using the `filter` method on the user collection. Once write the code and save it, the server will restart.

```js
router.get("/:email", (req, res) => {
  // Extract the email parameter from the request URL
  const email = req.params.email;
  // Filter the users array to find users whose email matches the extracted email parameter
  let filtered_users = users.filter((user) => user.email === email);
  // Send the filtered_users array as the response to the client
  res.send(filtered_users);
});
```

2. Click on Terminal > New Terminal

3. In the new terminal, use the below command to view the output for the user with mail id `johnsmith@gmail.com`

`curl localhost:5000/user/johnsmith@gmail.com`

## Exercise 4: Creating the POST method

1. The `C` in `CRUD` stands for `Create`. Implement the `/user` endpoint with the POST method to create a user and add the user to the list. Can create the user object as a dictionary. Can use the sample user object displayed below.

```json
{
  "firstName": "Jon",
  "lastName": "Lovato",
  "email": "jonlovato@theworld.com",
  "DOB": "10/10/1995"
}
```

Use `push` to add the dictionary into the list of users. The user details can be passed as query parameters named `firstName`, `lastName`, `DOB`, and `email`.

Hint: Query param can be retrieved from the request object using request.query.paramname

```js
router.post("/", (req, res) => {
  // Push a new user object into the users array based on query parameters from the request
  users.push({
    firstName: req.query.firstName,
    lastName: req.query.lastName,
    email: req.query.email,
    DOB: req.query.DOB,
  });
  // Send a success message as the response, indicating the user has been added
  res.send("The user " + req.query.firstName + " has been added!");
});
```

2. Use the below command to post a new user with mail id '`jonlovato@theworld.com`' on the new terminal:

`curl --request POST 'localhost:5000/user?firstName=Jon&lastName=Lovato&email=jonlovato@theworld.com&DOB=10/10/1995'`

3. The output will show that the user has been added.

4. To verify if the user with email `'jonlovato@theworld.com'` has been added, can send a GET request as below:

`curl localhost:5000/user/jonlovato@theworld.com`

## Exercise 5: Creating the PUT method

1. The `U` in `CRUD` stands for update which can be achieved using the PUT method. To make updates in the data, will use the PUT method. Should first look at the user with the specified email id and then modify it. The code below shows how the date of birth (DOB) of a user can be modified. Make the necessary code changes to allow changes to the other attributes of the user.

```js
router.put("/:email", (req, res) => {
  // Extract email parameter and find users with matching email
  const email = req.params.email;
  let filtered_users = users.filter((user) => user.email === email);

  if (filtered_users.length > 0) {
    // Select the first matching user and update attributes if provided
    let filtered_user = filtered_users[0];

    // Extract and update DOB if provided

    let DOB = req.query.DOB;
    if (DOB) {
      filtered_user.DOB = DOB;
    }

    /*
        Include similar code here for updating other attributes as needed
        */

    // Replace old user entry with updated user
    users = users.filter((user) => user.email != email);
    users.push(filtered_user);

    // Send success message indicating the user has been updated
    res.send(`User with the email ${email} updated.`);
  } else {
    // Send error message if no user found
    res.send("Unable to find user!");
  }
});
```

2. Use the below command to update the `DOB` as `1/1/1971` for the user with mail id `'johnsmith@gmail.com'` in the split terminal:

`curl --request PUT 'localhost:5000/user/johnsmith@gmail.com?DOB=1/1/1971'`

3. The output will show that the User with the email `johnsmith@gmail.com` updated.

4. To verify if the `DOB` of the user with email `'johnsmith@gmail.com'` has been updated, can send a GET request as below:

`curl localhost:5000/user/johnsmith@gmail.com`

## Exercise 6: Creating the DELETE method

1. The `D` in `CRUD` stands for `DELETE`. Implement the DELETE method for deleting a specific user's email by using the below code

```js
router.delete("/:email", (req, res) => {
  // Extract the email parameter from the request URL
  const email = req.params.email;
  // Filter the users array to exclude the user with the specified email
  users = users.filter((user) => user.email != email);
  // Send a success message as the response, indicating the user has been deleted
  res.send(`User with the email ${email} deleted.`);
});
```

2. Use the below command to delete the user with mail id `'johnsmith@gmail.com'` in the split terminal

`curl --request DELETE 'localhost:5000/user/johnsmith@gmail.com'`

3. The output will display that a User with the email `johnsmith@gmail.com` deleted.

4. Send a GET request for the user with email `'johnsmith@gmail.com'` and ensure that a null object is returned.

`curl localhost:5000/user/johnsmith@gmail.com`

## Optional Exercise: Formatting the output

1. To make the output more readable, can use the JSON stringify method as given below, update the code for the GET method to

```js
// Define a route handler for GET requests to the root path "/"
router.get("/", (req, res) => {
  // Send a JSON response containing the users array, formatted with an indentation of 4 spaces for readability
  res.send(JSON.stringify({ users }, null, 4));
});
```

2. Launch the app on port 5000 & append 'user' to the end of the URL.

3. This will render the output of the GET method as a JSON string per the updated GET method.

## Exercise 7: Implementing Authentication

All these endpoints are accessible by anyone. Will now see how to add authentication to the CRUD operations. This code has been implemented in **index_withauth.js**.

1. Observe the following code block in `index_withauth.js`.

`app.use(session({secret:"fingerprint",resave: true, saveUninitialized: true}))`

This tells your express app to use the session middelware.

- `secret` - a random unique string key used to authenticate a session.

- `resave` - takes a Boolean value. It enables the session to be stored back to the session store, even if the session was never modified during the request.

- `saveUnitialized` - this allows any unitialized session to be sent to the store. When a session is created but not modified, it is referred to as `uninitialized`.

The default value of both `resave` and `saveUnitialized` is true, but the default is depreceated. So, set the appropriate value according to the use case.

2. Observe the implementation of the `login` endpoint. A user logs into the system providing a username. An access token that is valid for one hour is generated. May observe this validity length specified by `60 * 60`, which signifies the time in seconds. This access token is set into the session object to ensure that only authenticated users can access the endpoints for that length of time.

```js
// Login endpoint
app.post("/login", (req, res) => {
  const user = req.body.user;
  if (!user) {
    return res.status(404).json({ message: "Body Empty" });
  }
  // Generate JWT access token
  let accessToken = jwt.sign(
    {
      data: user,
    },
    "access",
    { expiresIn: 60 * 60 },
  );

  // Store access token in session
  req.session.authorization = {
    accessToken,
  };
  return res.status(200).send("User successfully logged in");
});
```

3. Observe the implementation of the authentication middleware. All the endpoints starting with `/user` will go through this middleware. It will retrieve the authorization details from the session and verify it. If the token is validated, the user is authenticated and the control is passed on to the next endpoint handler. If the token is invalid, the user is not authenticated and an error message is returned.

```js
// Middleware for user authentication
app.use("/user", (req, res, next) => {
  // Check if user is authenticated
  if (req.session.authorization) {
    let token = req.session.authorization["accessToken"]; // Access Token

    // Verify JWT token for user authentication
    jwt.verify(token, "access", (err, user) => {
      if (!err) {
        req.user = user; // Set authenticated user data on the request object
        next(); // Proceed to the next middleware
      } else {
        return res.status(403).json({ message: "User not authenticated" }); // Return error if token verification fails
      }
    });

    // Return error if no access token is found in the session
  } else {
    return res.status(403).json({ message: "User not logged in" });
  }
});
```

## Exercise 8: Testing endpoints with POSTMAN

Have tested the API endpoints with cURL. An easier and more user-friendly way to test these endpoints with the graphical user interface tool (GUI), Postman.

1. Open Postman by visiting: `https://web.postman.co`

If don't have an account, sign up for a new Postman account. Otherwise, sign in to your existing account.

2. After logging in, navigate to the workspace.

- Click on `Workspace`
- Select `My Workspace`

3. Create a new request

- Click on the "+" (plus) icon to open a new request tab

Note: If the server is running in the theia lab, please stop the server by pressing CTRL + C. Now start the server by running the below command which will listen to port 5000.

`npm run start_auth`

So far we are accessing all the endpoints without authentication but now we will be using authentication to access the endpoints.

4. Copy the URL from the Launch application and add the login as an endpoint to add the user details in the `POST REQUEST` which will look like this:

`https://<sn-lab-username>-5000.theiadocker-2-labs-prod-theiak8s-4-tor01.proxy.cognitiveclass.ai/login`

5. User details should be in the below format:

```json
{
  "user": {
    "name": "abc",
    "id": 1
  }
}
```

Now, let's begin the test by sending an HTTP GET Request.

## 8.1 GET request

a. Enter the GET request URL: `https://XXXXXXXXXX-5000.theiadocker-0-labs-prod-theiak8s-4-tor01.proxy.cognitiveclass.ai/user` in the input box of Postman where see "Enter Request URL".

b. Click on the `Send` button after entering the URL.

## 8.2 GET request by specific ID

a. Enter the request URL by adding the specific email address to the above GET request URL. If the email address is `johnsmith@gmail.com` then enter the following URL in the input box of postman: `https://XXXXXXXXXX-5000.theiadocker-0-labs-prod-theiak8s-4-tor01.proxy.cognitiveclass.ai/user/johnsmith@gmail.com`

b. Click the `Send` button after entering the URL to view the output.

## 8.3 POST request

a. Enter the basic post request URL

`https://XXXXXXXXXX-5000.theiadocker-0-labs-prod-theiak8s-4-tor01.proxy.cognitiveclass.ai/user/`

Ensure to select the POST method and select the "Params".

b. Ensure the firstName as 'Bob', lastName as 'Smith', email as `'bobsmith@gmail.com'` and DOB as '1/1/1978' for a new user.

c. Click on the `Send` button after entering the URL to view the output.

Verify that the newly added values have been updated by doing the GET request.

Note: Ensure that you delete any parameters added for the POST request before sending the GET request.

## 8.4 PUT request

a. Enter the URL by adding the specific email address. If the email address is `bobsmith@gmail.com` then enter this URL in the input box of the Postman

`https://XXXXXXXXXX-5000.theiadocker-0-labs-prod-theiak8s-4-tor01.proxy.cognitiveclass.ai/user/bobsmith@gmail.com`

Ensure to select the PUT method and select the "Params".

b. Enter the key and values to be changed. For example, if want to change the "DOB" key and replace it with the new value `1/1/1981` it will be shown.

c. Click on the `Send` button after entering the URL to view the output.

Verify that the newly added values have been updated by doing a GET request.

Note: Ensure that any parameters are deleted after have been added for the PUT request before sending the GET request.

## 8.5 DELETE Request

a. Enter the URL by adding the specific email address. If the email address is `bobsmith@gmail.com` then enter this URL in the input box of the Postman:

`https://XXXXXXXXXX-5000.theiadocker-0-labs-prod-theiak8s-4-tor01.proxy.cognitiveclass.ai/user/bobsmith@gmail.com`

Be sure to select the DELETE method.

b. Click on the "Send" button after entering the URL to view the output.

c. Verify that the GET user by ID `'bobsmith@gmail.com'` returns a null object by sending a GET request.

Note: Ensure that any parameters get deleted (if there are any) before sending the GET request.

## Practice Labs

1. Create an endpoint in the same code for getting all users with a particular Last Name.

Hint: Filter 'lastName' from the `users` array.

Solution:

```js
router.get("/lastName/:lastName", (req, res) => {
  // Extract the lastName parameter from the request URL
  const lastName = req.params.lastName;
  // Filter the users array to find users whose lastName matches the extracted lastName parameter
  let filtered_lastname = users.filter((user) => user.lastName === lastName);
  // Send the filtered_lastname array as the response to the client
  res.send(filtered_lastname);
});
```

2. Create an endpoint in the same code for sorting users by date of birth.

Hint: Split the DOB and convert it to yyyy/mm/dd format & then sort it.

Solution:

```js
// Function to convert a date string in the format "dd-mm-yyyy" to a Date object
function getDateFromString(strDate) {
  let [dd, mm, yyyy] = strDate.split("-");
  return new Date(yyyy + "/" + mm + "/" + dd);
}

// Define a route handler for GET requests to the "/sort" endpoint
router.get("/sort", (req, res) => {
  // Sort the users array by DOB in ascending order
  let sorted_users = users.sort(function (a, b) {
    let d1 = getDateFromString(a.DOB);
    let d2 = getDateFromString(b.DOB);
    return d1 - d2;
  });
  // Send the sorted_users array as the response to the client
  res.send(sorted_users);
});
```

## Summary

In this lab, have performed CRUD Operations like GET, POST, PUT, and DELETE on an Express App and tested the above methods using Postman.
