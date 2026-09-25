const breakfastMenu = [
  "Pancakes - $12",
  "Eggs Benedict - $22.99",
  "Oatmeal - $21.99",
  "Frittata - $15",
];
const mainCourseMenu = [
  "Steak - $32.99",
  "Pasta - $18.99",
  "Burger - $16.99",
  "Salmon - $27.99",
];
const dessertMenu = [
  "Cake - $8.99",
  "Ice Cream - $6.99",
  "Pudding - $7.99",
  "Fruit Salad - $6.99",
];
const breakfastMenuItemsHTML = breakfastMenu
  .map((item, index) => `<p>Item ${index + 1}: ${item}</p>`)
  .join("");
document.getElementById("breakfastMenuItems").innerHTML =
  breakfastMenuItemsHTML;
const mainCourseMenuItemsHTML = mainCourseMenu
  .map((item, index) => `<p>Item ${index + 1}: ${item}</p>`)
  .join("");
document.getElementById("maincourseMenuItems").innerHTML =
  mainCourseMenuItemsHTML;
const dessertMenuItemsHTML = dessertMenu
  .map((item, index) => `<p>Item ${index + 1}: ${item}</p>`)
  .join("");
document.getElementById("dessertMenuItems").innerHTML = dessertMenuItemsHTML;
document.getElementById("breakfastTotalItems").innerHTML = breakfastMenu.length;
document.getElementById("maincourseTotalItems").innerHTML =
  mainCourseMenu.length;
document.getElementById("dessertTotalItems").innerHTML = dessertMenu.length;
