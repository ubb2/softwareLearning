// file that contains everything that
// goes from the dom to the objects

import { tabList, miniList, realList } from "./script.js";
export { save };

// saves all the edits to the currentTab var
// needs to save:
// text contents of each task title, desc, and steps of each title
// as well as the tab titles
function save(preset) {
  let taskTitleList = document.querySelectorAll(".taskTitle");
  let taskDescList = document.querySelectorAll(".taskDesc");
  let stepTitleList = document.querySelectorAll(".stepTitle");

  // looping through all the task titles on the dom
  // and adding them into the object
  taskTitleList.forEach((taskTitle) => {
    let index = taskTitle.id;
    if (
      taskTitle.textContent !== preset.getCurrentTab().getTask(index).getName()
    ) {
      miniList.querySelector(".allTasks").children[index].textContent =
        taskTitle.textContent;
      preset.getCurrentTab().getTask(index).setName(taskTitle.textContent);
    }
  });

  // looping through all the task desc on the dom
  // and adding them into the object
  taskDescList.forEach((taskDesc) => {
    let index = taskDesc.id;
    preset.getCurrentTab().getTask(index).setDesc(taskDesc.textContent);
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
    preset
      .getCurrentTab()
      .getTask(taskIndex)
      .getStep(stepIndex)
      .setText(stepTitle.textContent);
  });

  // saving the current task name
  preset
    .getCurrentTab()
    .setName(document.querySelector(".selectedTabText").textContent);
}
