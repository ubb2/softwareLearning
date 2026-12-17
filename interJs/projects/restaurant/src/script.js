import "./styles.css";
import homeContent from "./home.js";
import menuContent from "./menu.js";
import aboutContent from "./about.js";

const nav = document.querySelector("#nav");
const content = document.querySelector("#content");

homeContent(content);

nav.addEventListener("click", (e) => {
  if (e.target.id === "home") {
    content.replaceChildren();
    homeContent(content);
  } else if (e.target.id === "menu") {
    content.replaceChildren();
    menuContent(content);
  } else if (e.target.id === "about") {
    content.replaceChildren();
    aboutContent(content);
  }
});
