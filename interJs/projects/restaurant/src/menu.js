export default menuContent;
import addText from "./addText.js";

// creating menu
function menuContent(content) {
  // creating the center col
  const center = document.createElement("div");
  center.id = "center";

  // creating the title
  const title = document.createElement("div");
  title.id = "title";
  title.textContent = "Menu";
  // appending title to center col
  center.appendChild(title);

  // different items to the menu
  center.appendChild(addText("Classic CheeseBurger"));
  center.appendChild(addText("Smash Burger"));
  center.appendChild(addText("BBQ Bacon Burger"));
  center.appendChild(addText("Fries"));
  center.appendChild(addText("Soda"));

  // appending everything into the actual page
  content.appendChild(center);
  return;
}
