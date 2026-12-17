export default homeContent;
import addText from "./addText.js";

// creating home
function homeContent(content) {
  // creating the center col
  const center = document.createElement("div");
  center.id = "center";

  // creating the title
  const title = document.createElement("div");
  title.id = "title";
  title.textContent = "Real Ingredients Real Love";
  // appending title to center col
  center.appendChild(title);

  // appending the first para
  center.appendChild(
    addText(
      "Texttexttext, text text and more text here more text. Texttexttext, text text and more text here more text. Texttexttext, text text and more text here more text. Texttexttext, text text and more text heremore text.",
    ),
  );

  // appending second para
  center.appendChild(
    addText(
      "I can't think of anything. Bobby's burgers home page text here. Bobby's burgers home page text here. Bobby's burgers home page text here.",
    ),
  );

  // appending second para
  center.appendChild(
    addText(
      "Great stuff bobby's burgers truly. I would buy a burger here if I were you.",
    ),
  );
  // appending everything into the actual page
  content.appendChild(center);
  return;
}
