export default aboutContent;
import addText from "./addText.js";

// creating about
function aboutContent(content) {
  // creating the center col
  const center = document.createElement("div");
  center.id = "center";

  // creating the title
  const title = document.createElement("div");
  title.id = "title";
  title.textContent = "About Us";
  // appending title to center col
  center.appendChild(title);

  // different things about us
  center.appendChild(addText("Open from 10 am to 11 pm"));
  center.appendChild(addText("999-99,  New York,  NY 99999"));

  center.appendChild(addText("999-999-9999"));

  // appending everything into the actual page
  content.appendChild(center);
  return;
}
