/* 
OBJECT FORMAT file

USER -> PRESET -> TAB -> TASK -> STEPS/DESC
USER will always have the "home" preset (what the home button takes u to like)


*/

export { user, preset, tab, task, step };

function user() {
  let presetArray = [];
  let name = "Default User";
  let editable = false;
  let currentPreset;

  const getCurrentPreset = () => {
    return currentPreset;
  };

  const setCurrentPreset = (x) => {
    currentPreset = x;
  };

  const getPreset = (i) => {
    return presetArray[i];
  };

  const getEditable = () => {
    return editable;
  };

  const changeEditable = () => {
    editable = !editable;
    return editable;
  };

  const getLength = () => {
    return presetArray.length;
  };

  const removePreset = (i) => {
    presetArray.splice(i, 1);
  };

  const addPreset = (i, newPreset) => {
    presetArray.splice(i, 0, newPreset);
  };

  const getName = () => {
    return name;
  };

  const setName = (x) => {
    name = x;
  };

  const def = () => {
    setName("Default Preset");
    presetArray = [];
    let d = preset();
    d.def();
    addPreset(0, d);
  };

  return {
    getPreset,
    removePreset,
    addPreset,
    getName,
    setName,
    def,
    getLength,
    getEditable,
    changeEditable,
    getCurrentPreset,
    setCurrentPreset,
  };
}
// factory function for the entire preset
function preset() {
  let tabArray = [];
  let name = "Default Preset";
  let currentTab;

  const getTab = (i) => {
    return tabArray[i];
  };

  const getLength = () => {
    return tabArray.length;
  };

  const removeTab = (i) => {
    tabArray.splice(i, 1);
  };

  const addTab = (i, newTab) => {
    tabArray.splice(i, 0, newTab);
  };

  const getName = () => {
    return name;
  };

  const setName = (x) => {
    name = x;
  };

  const getCurrentTab = () => {
    return currentTab;
  };

  const setCurrentTab = (x) => {
    currentTab = x;
  };

  const def = () => {
    tabArray = [];
    name = "Default Preset";
    let d = tab();
    d.def();
    let d1 = tab();
    d1.def1();
    d1.setName("tab 2");

    addTab(0, d);
    addTab(1, d1);
  };
  return {
    getTab,
    removeTab,
    addTab,
    getName,
    setName,
    def,
    getLength,
    getCurrentTab,
    setCurrentTab,
  };
}

// factory function for a tab
function tab() {
  let taskArray = [];
  let name = "Default Tab";

  const getTask = (i) => {
    return taskArray[i];
  };

  const getLength = () => {
    return taskArray.length;
  };

  const removeTask = (i) => {
    taskArray.splice(i, 1);
  };

  const addTask = (i, newTask) => {
    taskArray.splice(i, 0, newTask);
  };

  const getName = () => {
    return name;
  };

  const setName = (x) => {
    name = x;
  };

  const def = () => {
    taskArray = [];
    name = "Default Tab";
    let d = task();
    d.def();
    let d2 = task();
    d2.def();
    addTask(0, d);
    addTask(1, d2);

    let d3 = task();
    d3.def();
    addTask(2, d3);

    let d4 = task();
    d4.def();
    addTask(3, d4);

    let d5 = task();
    d5.def();
    addTask(4, d5);

    let d6 = task();
    d6.def();
    addTask(5, d6);

    let d7 = task();
    d7.def();
    addTask(6, d7);

    let d8 = task();
    d8.def();
    addTask(7, d8);

    let d9 = task();
    d9.def();
    addTask(8, d9);

    let d10 = task();
    d10.def();
    addTask(9, d10);
  };

  const def1 = () => {
    taskArray = [];
    name = "Default Tab";
    let d = task();
    d.def();
    addTask(0, d);
  };
  return {
    getTask,
    removeTask,
    addTask,
    getName,
    setName,
    def,
    getLength,
    def1,
  };
}

// factory function for a task
function task() {
  let stepArray = [];
  let name = "Default Task";
  let desc = "Default desc, leave empty if want.";
  let done = false;

  const getDesc = () => {
    return desc;
  };

  const setDesc = (stuff) => {
    desc = stuff;
  };

  const getLength = () => {
    return stepArray.length;
  };

  const getDone = () => {
    return done;
  };

  const flipDone = () => {
    return !done;
  };

  const getName = () => {
    return name;
  };

  const setName = (x) => {
    name = x;
  };

  const getStep = (i) => {
    return stepArray[i];
  };

  const removeStep = (i) => {
    stepArray.splice(i, 1);
  };

  const addStep = (i, newStep) => {
    stepArray.splice(i, 0, newStep);
  };

  const def = () => {
    stepArray = [];
    name = "Default Task";
    desc = "Default desc, leave empty if want.";
    done = false;
    let d = step();
    addStep(0, d);
  };
  return {
    getDesc,
    setDesc,
    getName,
    setName,
    getStep,
    removeStep,
    addStep,
    flipDone,
    getDone,
    def,
    getLength,
  };
}

// factory function for a step

function step() {
  let done = false;
  let text = "Default step";

  const getDone = () => {
    return done;
  };

  const flipDone = () => {
    return !done;
  };

  const getText = () => {
    return text;
  };

  const setText = (x) => {
    text = x;
  };

  return { getDone, flipDone, getText, setText };
}
