export default addText;

function addText(textString) {
  const temp = document.createElement("p");
  temp.classList.add("text");
  temp.textContent = textString;
  return temp;
}
