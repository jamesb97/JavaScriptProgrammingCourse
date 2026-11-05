// Export a function named getDate from the module
module.exports.getDate = function getDate() {
  // Get the current date and time using new Date()
  const currentDate = new Date();
  // Format the date and time according to the timezone "Australia/Brisbane"
  const aestTime = currentDate.toLocaleString("en-US", {
    timeZone: "Australia/Brisbane",
  });
  // Return the Date object with the correct timezone applied
  return new Date(aestTime);
};
module.exports.getDay = function getDay() {
  // Get the current day of the week
  const currentDay = new Date().getDay();
  // Return the current day of the week
  return currentDay;
};
