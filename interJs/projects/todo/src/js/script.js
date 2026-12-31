import "../css/styles.css";
import { user, preset, tab, task, step } from "./list.js";
// objects
import { displayPreset, displayTab } from "./display.js";
// displayPreset and displayTab does what they say

import { save } from "./save.js";
// saves the changes from edit mode into the objects
export const tabList = document.querySelector("#tabs");
export const miniList = document.querySelector("#miniList");
export const realList = document.querySelector("#realList");

/* HOW IT WORKS
User: contains predefined presets the user makes
each preset has tabs (like "chores", "work", "workouts", etc), all user made
each tab has tasks (like in the chores tab, "gas", "cleaning home", etc)
each task has a desc and steps (optional, like gas maybe shouldnt have these)
*/

const bigBoy = user();
bigBoy.def();
bigBoy.setCurrentPreset(bigBoy.getPreset(0));
displayPreset(bigBoy.getCurrentPreset());

// makes the enter key input stop focusing the current text in edit mode
document.addEventListener("keydown", (e) => {
  // making shift + enter able to make a new line
  if (e.shiftKey && e.key === "Enter") {
    return;
  }
  // enter alone will blur the selected text
  if (e.key === "Enter" && bigBoy.getEditable()) {
    e.preventDefault();
    document.activeElement.blur();
  }
});

document.addEventListener("click", (e) => {
  if (e.target.id === "edit") {
    // toggle edit button
    bigBoy.changeEditable();
    // cycling through everything that can be edited and making them what edit mode we want
    let taskTitleList = document.querySelectorAll(".taskTitle");
    let taskDescList = document.querySelectorAll(".taskDesc");
    let stepTitleList = document.querySelectorAll(".stepTitle");
    taskTitleList.forEach((item) => {
      item.contentEditable = bigBoy.getEditable();
    });
    taskDescList.forEach((item) => {
      item.contentEditable = bigBoy.getEditable();
    });
    stepTitleList.forEach((item) => {
      item.contentEditable = bigBoy.getEditable();
    });

    // making only the current tab name editable
    let selectedTabDom = document.querySelector(".selectedTab");

    let insideSpan = selectedTabDom.firstElementChild;
    insideSpan.contentEditable = bigBoy.getEditable();
    if (bigBoy.getEditable()) {
      insideSpan.style.cursor = "text";
    } else {
      insideSpan.style.cursor = "default";
    }

    // toggling the edit color if its black
    if (bigBoy.getEditable()) {
      e.target.style.color = "blue";
      e.target.textContent = "SAVE";
    } else {
      e.target.style.color = "black";
      e.target.textContent = "EDIT";
      save(bigBoy.getCurrentPreset());
    }
  } else if (
    e.target.classList.contains("tab") ||
    e.target.classList.contains("tabText") ||
    (e.target.classList.contains("deleteTabButton") && !bigBoy.getEditable())
  ) {
    // tab change button

    // making the target var be the button element
    // when u click either the button or the span text
    let target;
    if (
      e.target.classList.contains("tabText") ||
      e.target.classList.contains("deleteTabButton")
    ) {
      target = e.target.parentElement;
    } else {
      target = e.target;
    }

    //

    if (bigBoy.getEditable()) {
      // if in edit mode when we switch tabs
      // we want to save the edits and then make the new tab also in edit mode
      save(bigBoy.getCurrentPreset());
    }

    // removing the current tab classes from the old tab button elements
    let selectedTabDom = document.querySelector(".selectedTab");
    let insideSpan = selectedTabDom.firstElementChild;
    selectedTabDom.classList.remove("selectedTab");
    insideSpan.classList.remove("selectedTabText");
    insideSpan.style.cursor = "pointer";

    displayTab(bigBoy.getCurrentPreset(), target.id);

    // making everything editable if we are in edit mode
    if (bigBoy.getEditable()) {
      let taskTitleList = document.querySelectorAll(".taskTitle");
      let taskDescList = document.querySelectorAll(".taskDesc");
      let stepTitleList = document.querySelectorAll(".stepTitle");
      taskTitleList.forEach((item) => {
        item.contentEditable = bigBoy.getEditable();
      });
      taskDescList.forEach((item) => {
        item.contentEditable = bigBoy.getEditable();
      });
      stepTitleList.forEach((item) => {
        item.contentEditable = bigBoy.getEditable();
      });
    }

    // color changing the tab buttons
    for (const tabButton of tabList.children) {
      tabButton.style.backgroundColor = "rgb(233, 208, 174)";
    }
    target.style.backgroundColor = "antiquewhite";

    // adding the current tab classes to the new tab button elements
    target.classList.add("selectedTab");
    insideSpan = target.firstElementChild;
    insideSpan.classList.add("selectedTabText");
    insideSpan.contentEditable = bigBoy.getEditable();
    if (bigBoy.getEditable()) {
      insideSpan.style.cursor = "text";
    } else {
      insideSpan.style.cursor = "default";
    }
  } else if (e.target.classList.contains("task")) {
    // clicking the mini list directs the real list
    let taskTitleList = document.querySelectorAll(".taskTitle");
    taskTitleList.forEach((taskTitle) => {
      if (taskTitle.id == e.target.id) {
        taskTitle.scrollIntoView({
          behavior: "smooth",
          block: "start",
          container: "nearest",
        });
      }
    });
  } else if (
    e.target.classList.contains("deleteTabButton") &&
    bigBoy.getEditable()
  ) {
    console.log("delete this tab");
  }
});
