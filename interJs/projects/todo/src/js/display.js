// file that contains everything that
// goes from the objects to the dom

import { tabList, miniList, realList } from "./script.js";
// tabList, miniList, realList are the dom contianer elements that contain
export { displayPreset, displayTab, displayTabButton };
// displayPreset and displayTab does what they say
// currentTab the tab object that is currently in use

function displayPreset(preset, editable) {
  // empty the current html nodes
  // add back the titles
  tabList.replaceChildren();

  // the list of tabs
  let tabNum = preset.getLength();

  // adding the tabs to the tab list
  for (let i = 0; i < tabNum; i++) {
    // current tab

    displayTabButton(preset, i, tabList, editable);

    // ----- close this loop off and then call display tab on index 0
  }

  // add the add new tab button (starts off invisible)
  const addTabButton = document.createElement("button");
  addTabButton.type = "button";
  addTabButton.textContent = "+";
  addTabButton.id = "addTabButton";
  tabList.appendChild(addTabButton);
  if (!editable) {
    addTabButton.classList.add("hiddenEdits");
  }

  displayTab(preset, 0);
}

function displayTab(preset, num) {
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
  preset.setCurrentTab(preset.getTab(num));

  // we need to:
  // cycle through the tasks of the current tab, and for each task:
  // add it to the mini list
  // add it to the real list
  //    for each step in each task, add it to the real list

  // cycle through the tasks of current tab
  let taskNum = preset.getCurrentTab().getLength();

  const allTasks = document.createElement("div");
  allTasks.classList.add("allTasks");
  const allTasksMini = document.createElement("div");
  allTasksMini.classList.add("allTasks");
  let stepCounter = 0;

  for (let i = 0; i < taskNum; i++) {
    // this is current task
    let currentTask = preset.getCurrentTab().getTask(i);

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

function displayTabButton(preset, idNum, tabList, editable) {
  let tabNow = preset.getTab(idNum);

  // adding current tab to the tab list right below the header
  const buttonTab = document.createElement("button");
  buttonTab.type = "button";
  buttonTab.classList.add("tab");

  buttonTab.id = idNum;

  // the tab name/title (in a span)
  const buttonTabText = document.createElement("span");
  buttonTabText.textContent = tabNow.getName();
  buttonTabText.classList.add("tabText");
  buttonTabText.contentEditable = "false";
  buttonTab.appendChild(buttonTabText);

  // the delete button (starts off invisible)
  const deleteTabButton = document.createElement("button");
  deleteTabButton.type = "button";
  deleteTabButton.textContent = "x";
  deleteTabButton.classList.add("deleteTabButton");
  if (!editable) {
    deleteTabButton.classList.add("hiddenEdits");
  }
  buttonTab.appendChild(deleteTabButton);

  if (idNum == 0) {
    buttonTab.classList.add("selectedTab");
    buttonTabText.classList.add("selectedTabText");
  }
  tabList.appendChild(buttonTab);
}
