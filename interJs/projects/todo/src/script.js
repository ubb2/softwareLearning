import "./styles.css";
import { preset, list, tab, task, step } from "./list.js";
const tabList = document.querySelector("#tabs");
const miniList = document.querySelector("#miniList");
const realList = document.querySelector("#realList");

/* HOW IT WORKS
Preset: predefined lists the user makes
each list has tabs (like "chores", "work", "workouts", etc), all user made
each tab has tasks (like in the chores tab, "gas", "cleaning home", etc)
each task has a desc and steps (optional, like gas maybe shouldnt have these)
*/

const bigBoy = preset();
bigBoy.def();
bigBoy.setName("Home");
presetHtml(bigBoy.getList(0));

function presetHtml(list) {
  // empty the current html nodes
  // add back the titles
  tabList.replaceChildren();

  const miniTitle = document.createElement("div");
  miniTitle.id = "miniListTitle";
  miniTitle.textContent = "Tasks:";

  const realTitle = document.createElement("div");
  realTitle.id = "RealListTitle";
  realTitle.textContent = "Details:";

  miniList.replaceChildren(miniTitle);
  realList.replaceChildren(realTitle);

  let tabNum = list.getLength();

  // adding the tabs
  for (let i = 0; i < tabNum; i++) {
    // current tab
    let currentTab = list.getTab(i);

    // adding current tab to the tab list right below the header
    const buttonTab = document.createElement("button");
    buttonTab.textContent = currentTab.getName();
    buttonTab.type = "button";
    buttonTab.classList.add("tab");
    tabList.appendChild(buttonTab);

    // cycling through the tasks of the current tab
    let taskNum = currentTab.getLength();
    for (let i = 0; i < taskNum; i++) {
      // current Task
      let currentTask = currentTab.getTask(i);

      // adding current task to the mini list
      const buttonTask = document.createElement("button");
      buttonTask.textContent = currentTask.getName();
      buttonTask.type = "button";
      buttonTask.classList.add("task");
      miniList.appendChild(buttonTask);

      // adding the task to the real list
      const tempTask = document.createElement("div");
      tempTask.classList.add("realTask");

      // the checkbox
      const tempBox = document.createElement("input");
      tempBox.type = "checkbox";
      tempBox.classList.add("taskHeaderCheck");
      tempBox.name = currentTask.getName();
      tempBox.value = "no";
      tempTask.appendChild(tempBox);
      // task name next to checkbox
      const tempTaskName = document.createElement("span");
      tempTaskName.classList.add("taskHeaderName");
      tempTaskName.textContent = currentTask.getName();
      tempTask.appendChild(tempTaskName);

      realList.appendChild(tempTask);

      // adding steps now
      const tempStepContainer = document.createElement("div");
      tempStepContainer.classList.add("taskSpec");

      const tempDesc = document.createElement("div");
      tempDesc.classList.add("taskDesc");
      tempDesc.textContent = currentTask.getDesc();
      tempStepContainer.appendChild(tempDesc);

      let stepNum = currentTask.getLength();
      for (let i = 0; i < stepNum; i++) {
        const currentStep = currentTask.getStep(i);
        const tempStep = document.createElement("div");
        tempStep.classList.add("taskStep");

        const tempBoxStep = document.createElement("input");
        tempBoxStep.type = "checkbox";
        tempBoxStep.classList.add("taskStepCheck");
        tempBoxStep.name = currentStep.getText();
        tempBoxStep.value = "no";

        const tempStepText = document.createElement("span");
        tempStepText.classList.add("taskStepName");
        tempStepText.textContent = currentStep.getText();

        tempStep.appendChild(tempBoxStep);
        tempStep.appendChild(tempStepText);

        tempStepContainer.appendChild(tempStep);
      }

      tempTask.appendChild(tempStepContainer);
    }
  }
}
