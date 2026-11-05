// Import the HTTP module
const http = require("http");

// Import the 'today' module
const today = require("./today");

// Define the request listener function
const requestListener = function (req, res) {
  res.writeHead(200); // Set the status code to 200 (OK)

  // Get the current date from the 'today' module
  const date = today.getDate();
  const hour = date.getHours();

  // Determine greeting based on the time of day
  let greeting = "Good evening";
  if (hour < 12) {
    greeting = "Good morning";
  } else if (hour >= 12 && hour < 18) {
    greeting = "Good afternoon";
  }

  // Send the response with the greeting and current date
  res.end(`${greeting}! The date today is ${date}`);
};

// Define the port number
const port = 8080;

// Create an HTTP server using the request listener function
const server = http.createServer(requestListener);

// Start the server and listen on the specified port
server.listen(port);
console.log("Server listening on port: " + port);
