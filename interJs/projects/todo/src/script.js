import "./styles.css";
import { preset, list, tab, task, step } from "./list.js";
const headerButtons = document.querySelector("#headerButtons");
const tabList = document.querySelector("#tabs");
const miniList = document.querySelector("#miniList");
const realList = document.querySelector("#realList");
let currentTab;
let editable = false;

/* HOW IT WORKS
Preset: predefined lists the user makes
each list has tabs (like "chores", "work", "workouts", etc), all user made
each tab has tasks (like in the chores tab, "gas", "cleaning home", etc)
each task has a desc and steps (optional, like gas maybe shouldnt have these)
*/

const bigBoy = preset();
bigBoy.def();
displayList(bigBoy.getList(0));

function displayList(list) {
  // empty the current html nodes
  // add back the titles
  tabList.replaceChildren();

  // the list of tabs
  let tabNum = list.getLength();

  // adding the tabs to the tab list
  for (let i = 0; i < tabNum; i++) {
    // current tab
    let tabNow = list.getTab(i);

    // adding current tab to the tab list right below the header
    const buttonTab = document.createElement("button");
    buttonTab.textContent = tabNow.getName();
    buttonTab.type = "button";
    buttonTab.classList.add("tab");
    buttonTab.id = i;

    if (i == 0) {
      buttonTab.style.backgroundColor = "antiquewhite";
    }
    tabList.appendChild(buttonTab);

    // ----- close this loop off and then call display tab on index 0
  }
  displayTab(list, 0);
}

function displayTab(list, num) {
  // resetting contents
  const miniTitle = document.createElement("div");
  miniTitle.id = "miniListTitle";
  miniTitle.textContent = "Tasks:";

  const realTitle = document.createElement("div");
  realTitle.id = "RealListTitle";
  realTitle.textContent = "Details:";

  miniList.replaceChildren(miniTitle);
  realList.replaceChildren(realTitle);

  // this is current tab
  currentTab = list.getTab(num);

  // we need to:
  // cycle through the tasks of the current tab, and for each task:
  // add it to the mini list
  // add it to the real list
  //    for each step in each task, add it to the real list

  // cycle through the tasks of current tab
  let taskNum = currentTab.getLength();

  const allTasks = document.createElement("div");
  allTasks.classList.add("allTasks");
  const allTasksMini = document.createElement("div");
  allTasksMini.classList.add("allTasks");
  let stepCounter = 0;

  for (let i = 0; i < taskNum; i++) {
    // this is current task
    let currentTask = currentTab.getTask(i);

    // now adding current task to the mini list
    const buttonTask = document.createElement("button");
    buttonTask.textContent = currentTask.getName();
    buttonTask.type = "button";
    buttonTask.classList.add("task");
    buttonTask.id = i;
    allTasksMini.appendChild(buttonTask);

    // now adding current task to real list

    //

    const taskContainer = document.createElement("div");
    taskContainer.classList.add("taskContainer");

    // the checkbox
    const taskCheck = document.createElement("input");
    taskCheck.type = "checkbox";
    taskCheck.classList.add("taskCheck");
    taskCheck.name = currentTask.getName();
    taskCheck.value = "no";
    taskContainer.appendChild(taskCheck);

    // task name next to checkbox
    const taskTitle = document.createElement("span");
    taskTitle.classList.add("taskTitle");
    taskTitle.textContent = currentTask.getName();
    taskTitle.contentEditable = "false";
    taskTitle.id = i;
    taskContainer.appendChild(taskTitle);

    // looping through the steps in this task

    // adding steps now

    // making the details div (contains all the steps)
    // then adding the desc, which at at the start of the details div
    const taskDetails = document.createElement("div");
    taskDetails.classList.add("taskDetails");

    const taskDesc = document.createElement("div");
    taskDesc.classList.add("taskDesc");
    taskDesc.textContent = currentTask.getDesc();
    taskDesc.contentEditable = "false";
    taskDesc.id = i;
    taskDetails.appendChild(taskDesc);

    // looping through all the steps
    let stepNum = currentTask.getLength();
    for (let j = 0; j < stepNum; j++) {
      // getting the current step
      const currentStep = currentTask.getStep(j);

      // step is the container div for the step
      const step = document.createElement("div");
      step.classList.add("step");

      // making the checkbox
      const stepCheck = document.createElement("input");
      stepCheck.type = "checkbox";
      stepCheck.classList.add("stepCheck");
      stepCheck.name = currentStep.getText();
      stepCheck.value = "no";
      step.appendChild(stepCheck);

      // making the step title/text
      const stepTitle = document.createElement("span");
      stepTitle.classList.add("stepTitle");
      stepTitle.textContent = currentStep.getText();
      stepTitle.contentEditable = "false";
      stepTitle.id = i + "-" + j; // a-b, where a is the task, and b is the step
      step.appendChild(stepTitle);

      // adding the entire step into the task details
      taskDetails.appendChild(step);

      stepCounter++;
    }
    // adding the taskDetails into the task container
    taskContainer.appendChild(taskDetails);

    // adding the taskContainer onto the real list
    allTasks.appendChild(taskContainer);

    // end of this current task loop
  }
  realList.appendChild(allTasks);
  miniList.appendChild(allTasksMini);
}

// event listeners for the header buttons
headerButtons.addEventListener("click", (e) => {
  // the edit toggle button
  if (e.target.id === "edit") {
    editable = !editable;
    // cycling through everything that can be edited and making them what edit mode we want
    let taskTitleList = document.querySelectorAll(".taskTitle");
    let taskDescList = document.querySelectorAll(".taskDesc");
    let stepTitleList = document.querySelectorAll(".stepTitle");
    taskTitleList.forEach((item) => {
      item.contentEditable = editable;
    });
    taskDescList.forEach((item) => {
      item.contentEditable = editable;
    });
    stepTitleList.forEach((item) => {
      item.contentEditable = editable;
    });

    // toggling the edit color if its black
    if (editable) {
      e.target.style.color = "blue";
      e.target.textContent = "SAVE";
    } else {
      e.target.style.color = "black";
      e.target.textContent = "EDIT";
      save();
    }
  }
});

// saves all the edits to the currentTab var
function save() {
  let taskTitleList = document.querySelectorAll(".taskTitle");
  let taskDescList = document.querySelectorAll(".taskDesc");
  let stepTitleList = document.querySelectorAll(".stepTitle");

  // the currentTab has an array of tasks,
  // each task has a title, desc, and an array of steps

  // looping through all the task titles on the dom
  // and adding them into the object
  taskTitleList.forEach((taskTitle) => {
    let index = taskTitle.id;
    if (taskTitle.textContent !== currentTab.getTask(index).getName()) {
      miniList.querySelector(".allTasks").children[index].textContent =
        taskTitle.textContent;
      currentTab.getTask(index).setName(taskTitle.textContent);
    }
  });

  // looping through all the task desc on the dom
  // and adding them into the object
  taskDescList.forEach((taskDesc) => {
    let index = taskDesc.id;
    currentTab.getTask(index).setDesc(taskDesc.textContent);
  });

  // looping through all the steps on the dom
  // and adding them into the object
  // steps are defined by the index of the task they are part of
  // and the index itself of the step
  // for example the 3rd step of the 4th task in the tab would be 4-3
  stepTitleList.forEach((stepTitle) => {
    let index = stepTitle.id;
    let taskIndex = Number(index[0]);
    let stepIndex = Number(index.at(-1));
    currentTab
      .getTask(taskIndex)
      .getStep(stepIndex)
      .setText(stepTitle.textContent);
  });
}

// makes the enter key input stop focusing the current text in edit mode
document.addEventListener("keydown", (e) => {
  // making shift + enter able to make a new line
  if (e.shiftKey && e.key === "Enter") {
    return;
  }
  // enter alone will blur the selected text
  if (e.key === "Enter" && editable) {
    e.preventDefault();
    document.activeElement.blur();
  }
});

// event listener for the tab changing
tabList.addEventListener("click", (e) => {
  if (e.target.classList.contains("tab")) {
    // if in edit mode when we switch tabs
    // we want to save the edits and then make the new tab also in edit mode
    if (editable) {
      save();
    }

    displayTab(bigBoy.getList(0), e.target.id);

    // making everything editable
    let taskTitleList = document.querySelectorAll(".taskTitle");
    let taskDescList = document.querySelectorAll(".taskDesc");
    let stepTitleList = document.querySelectorAll(".stepTitle");
    taskTitleList.forEach((item) => {
      item.contentEditable = editable;
    });
    taskDescList.forEach((item) => {
      item.contentEditable = editable;
    });
    stepTitleList.forEach((item) => {
      item.contentEditable = editable;
    });

    // color changing
    for (const tabButton of tabList.children) {
      tabButton.style.backgroundColor = "tan";
    }
    e.target.style.backgroundColor = "antiquewhite";
  }
});

// event listener for the mini tab
miniList.addEventListener("click", (e) => {
  if (e.target.classList.contains("task")) {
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
  }
});
