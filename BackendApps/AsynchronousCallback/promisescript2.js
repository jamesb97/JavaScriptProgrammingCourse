// Returns a promise that resolves after 6 seconds.
function firstPromise() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("First promise resolved");
    }, 6000);
  });
}

// Returns a promise that resolves after 3 seconds.
function secondPromise() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Second promise resolved");
    }, 3000);
  });
}

// Invoke the second promise only after the first promise is resolved.
firstPromise().then((successMessage) => {
  console.log("From Callback " + successMessage);
  secondPromise().then((successMessage) => {
    console.log("From Callback " + successMessage);
  });
});
