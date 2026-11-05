// Export a function named getDate from the module
module.exports = function getDate() {
  // Get the current date and time using new Date()
  const currentDate = new Date();
  // Format the date and time according to the timezone "Australia/Brisbane"
  const aestTime = currentDate.toLocaleString("en-US", {
    timezone: "Australia/Brisbane",
  });
  // Return the formatted date and time
  return aestTime;
};
