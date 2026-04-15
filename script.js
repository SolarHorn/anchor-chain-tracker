const defaultStages = [
  {
    name: "Raw Material Intake",
    description: "Take honest inventory of your present condition.",
    purpose: "A chain plant starts with stock. A man must start with truth about what he actually is right now.",
    selfQuestion: "What are my actual raw materials tonight?",
    manMeaning: "Your raw materials are body, attention, habits, speech, memory, skills, wounds, desires, beliefs, environment, time, and energy.",
    requiredAction: "Write your current state plainly. Name what is strong, weak, wasted, avoided, and currently under control.",
    promptText: "Current condition tonight: strengths, weaknesses, distractions, energy level, and what I am actually working with.",
    completed: false,
    notes: ""
  },
  {
    name: "Heating",
    description: "Create the conditions that make you workable.",
    purpose: "Steel is heated so it can be shaped. Man also needs controlled pressure to become workable.",
    selfQuestion: "What heat will force me into honesty and motion tonight?",
    manMeaning: "Heat is pressure: time limits, consequences, removal of comfort, removal of distraction, direct truth.",
    requiredAction: "State exactly what creates heat tonight: timer, phone away, blocked sites, no entertainment before work, or a hard deadline.",
    promptText: "Tonight's heat source: what pressure, timer, boundary, or consequence makes me workable.",
    completed: false,
    notes: ""
  },
  {
    name: "Rod Forming",
    description: "Establish a basic usable form.",
    purpose: "Before links are made, the stock must be brought into a consistent shape.",
    selfQuestion: "What base structure am I giving myself tonight?",
    manMeaning: "This is foundational order: one task, one workspace, one session, one sequence.",
    requiredAction: "Write the basic form for tonight: start time, task, workspace condition, and work order.",
    promptText: "Tonight's base structure: my start time, main task, workspace condition, and order of operations.",
    completed: false,
    notes: ""
  },
  {
    name: "Link Bending",
    description: "Shape your work into repeatable units.",
    purpose: "A chain is built from repeated links, not one dramatic piece.",
    selfQuestion: "What repeatable unit am I shaping tonight?",
    manMeaning: "You build yourself through repeatable disciplined actions, not inspiration alone.",
    requiredAction: "Define one repeatable link: a focused work block, one study block, one cleanup pass, one honest record, one body discipline.",
    promptText: "The repeatable link I am shaping tonight: the one unit I can repeat consistently.",
    completed: false,
    notes: ""
  },
  {
    name: "Welding",
    description: "Close the gap between what you say and what you do.",
    purpose: "A bent link is still open until it is welded shut.",
    selfQuestion: "What claim or intention must be welded to action tonight?",
    manMeaning: "A man leaks strength when his speech and action stay separate.",
    requiredAction: "Write one declared standard and the exact behavior that proves it tonight.",
    promptText: "What I say I value, and the exact action tonight that welds that statement shut.",
    completed: false,
    notes: ""
  },
  {
    name: "Stud Insertion",
    description: "Install internal reinforcement.",
    purpose: "The stud strengthens the link from within and helps it resist deformation under load.",
    selfQuestion: "What internal rule or support braces me from collapsing tonight?",
    manMeaning: "Internal supports are written rules, fixed order, scripture, non-negotiables, and self-command phrases.",
    requiredAction: "Write the rule that holds tonight together when resistance appears.",
    promptText: "Tonight's internal reinforcement: the rule, law, or command that keeps me from deformation.",
    completed: false,
    notes: ""
  },
  {
    name: "Finishing",
    description: "Remove roughness and friction.",
    purpose: "Excess material and rough edges are removed so the chain becomes cleaner and more usable.",
    selfQuestion: "What roughness in me is reducing function tonight?",
    manMeaning: "Roughness is sloppy speech, clutter, app switching, open loops, mess, dramatics, and wasted movement.",
    requiredAction: "Name and remove one source of friction before continuing.",
    promptText: "The rough edge I am removing tonight to reduce friction and improve function.",
    completed: false,
    notes: ""
  },
  {
    name: "Heat Treatment",
    description: "Set deeper strength through repeated disciplined exposure.",
    purpose: "Heat treatment establishes the deeper mechanical properties of the chain.",
    selfQuestion: "How am I strengthening deeper structure instead of performing discipline for one moment?",
    manMeaning: "Character is set by repeated hard action plus recovery, not one emotional burst.",
    requiredAction: "Write the repeated practice you are reinforcing tonight.",
    promptText: "The deeper conditioning I am setting tonight through repetition, pressure, and recovery.",
    completed: false,
    notes: ""
  },
  {
    name: "Proof Testing",
    description: "Test whether you can hold under real load.",
    purpose: "The chain is tested under load before it is trusted.",
    selfQuestion: "What real test proves whether my build is real tonight?",
    manMeaning: "The test is measurable pressure: staying on task, holding the rule, finishing the block, resisting the drift.",
    requiredAction: "State the exact proof test for tonight and whether you passed it.",
    promptText: "Tonight's proof test: what load I must hold under and what passing looks like.",
    completed: false,
    notes: ""
  },
  {
    name: "Surface Coating",
    description: "Protect against corrosion.",
    purpose: "Protective treatment helps the chain survive harsh conditions over time.",
    selfQuestion: "What is corroding me, and what protection am I applying tonight?",
    manMeaning: "Corrosion comes from bad inputs, weak surroundings, idle drift, indulgence, and fragmented attention.",
    requiredAction: "Write the protection you are applying tonight: controlled input, cleaned environment, blocked media, guarded attention.",
    promptText: "Tonight's protection against corrosion: what I am blocking, removing, or guarding against.",
    completed: false,
    notes: ""
  },
  {
    name: "Final Inspection",
    description: "Review defects honestly.",
    purpose: "Before release, defects and compliance are checked.",
    selfQuestion: "What held, what failed, and what defect repeated tonight?",
    manMeaning: "Inspection is quality control, not self-pity.",
    requiredAction: "Record what you actually did, where you deformed, and what must be corrected next.",
    promptText: "Final inspection tonight: what I completed, where I failed, and the defect that most needs correction.",
    completed: false,
    notes: ""
  },
  {
    name: "Shipping Ready",
    description: "Prepare yourself for real use and tomorrow's burden.",
    purpose: "The chain is documented, packaged, and made ready for real-world load.",
    selfQuestion: "What makes me ready for tomorrow instead of merely finished for tonight?",
    manMeaning: "Self-building is for use, burden, service, work, and real load.",
    requiredAction: "Write tomorrow's first task and leave your environment ready for immediate re-entry.",
    promptText: "What makes me ready for tomorrow: first task, prepared environment, and next load to carry.",
    completed: false,
    notes: ""
  }
];

function loadStages() {
  const savedStages = JSON.parse(localStorage.getItem("anchorChainStages"));

  if (!savedStages || !Array.isArray(savedStages)) {
    return defaultStages.map((stage) => ({ ...stage }));
  }

  if (savedStages.length !== defaultStages.length) {
    return defaultStages.map((stage) => ({ ...stage }));
  }

  return defaultStages.map((defaultStage, index) => ({
    ...defaultStage,
    ...(savedStages[index] || {})
  }));
}

let stages = loadStages();
let activeStageIndex = null;

const stagesList = document.querySelector("#stages-list");
const stageSearch = document.querySelector("#stage-search");
const clearSearchButton = document.querySelector("#clear-search-btn");
const openFirstButton = document.querySelector("#open-first-btn");
const searchResultsText = document.querySelector("#search-results-text");
const detailsPanel = document.querySelector(".details-panel");
const progressText = document.querySelector("#progress-text");
const stageCountText = document.querySelector("#stage-count-text");
const progressFill = document.querySelector("#progress-fill");
const resetButton = document.querySelector("#reset-btn");

const tonightObjective = document.querySelector("#tonight-objective");
const workBlockDone = document.querySelector("#work-block-done");
const nightReviewDone = document.querySelector("#night-review-done");
const saveAccountabilityButton = document.querySelector("#save-accountability-btn");
const accountabilityStatus = document.querySelector("#accountability-status");

function saveStages() {
  localStorage.setItem("anchorChainStages", JSON.stringify(stages));
}

function saveAccountability() {
  const accountabilityData = {
    objective: tonightObjective ? tonightObjective.value : "",
    workBlockDone: workBlockDone ? workBlockDone.checked : false,
    nightReviewDone: nightReviewDone ? nightReviewDone.checked : false
  };

  localStorage.setItem("anchorChainAccountability", JSON.stringify(accountabilityData));
}

function loadAccountability() {
  const savedAccountability = JSON.parse(localStorage.getItem("anchorChainAccountability"));

  if (!savedAccountability) {
    return;
  }

  if (tonightObjective) {
    tonightObjective.value = savedAccountability.objective || "";
  }

  if (workBlockDone) {
    workBlockDone.checked = !!savedAccountability.workBlockDone;
  }

  if (nightReviewDone) {
    nightReviewDone.checked = !!savedAccountability.nightReviewDone;
  }

  if (accountabilityStatus) {
    accountabilityStatus.textContent = "Loaded saved accountability.";
  }
}

function updateProgress() {
  const completedCount = stages.filter((stage) => stage.completed).length;
  const totalCount = stages.length;
  const percent = Math.round((completedCount / totalCount) * 100);

  progressText.textContent = `${percent}%`;
  stageCountText.textContent = `${completedCount} of ${totalCount} complete`;
  progressFill.style.width = `${percent}%`;
}

function renderStageDetails(index) {
  activeStageIndex = index;
  const stage = stages[index];

  detailsPanel.innerHTML = `
    <h2>${stage.name}</h2>

    <div class="stage-meta">
      <p><strong>Human Meaning:</strong> ${stage.description}</p>
      <p><strong>Why It Matters:</strong> ${stage.purpose}</p>
      <p><strong>Question:</strong> ${stage.selfQuestion}</p>
      <p><strong>Man Equation:</strong> ${stage.manMeaning}</p>
      <p><strong>Required Action:</strong> ${stage.requiredAction}</p>
      <p><strong>Status:</strong> ${stage.completed ? "Complete" : "Incomplete"}</p>
    </div>

    <div class="prompt-box">
      <span class="prompt-label">Suggested note prompt</span>
      <p>${stage.promptText}</p>
      <button id="use-prompt-btn">Use Prompt in Notes</button>
    </div>

    <label for="stage-notes"><strong>Notes:</strong></label>
    <textarea id="stage-notes" rows="8" placeholder="Write notes here...">${stage.notes}</textarea>

    <div class="details-actions">
      <button id="save-notes-btn">Save Notes</button>
      <button id="toggle-complete-btn">
        ${stage.completed ? "Mark Incomplete" : "Mark Complete"}
      </button>
    </div>
  `;

  const notesField = document.querySelector("#stage-notes");
  const saveNotesButton = document.querySelector("#save-notes-btn");
  const toggleCompleteButton = document.querySelector("#toggle-complete-btn");
  const usePromptButton = document.querySelector("#use-prompt-btn");

  usePromptButton.addEventListener("click", () => {
    notesField.value = stage.promptText;
  });

  saveNotesButton.addEventListener("click", () => {
    stages[index].notes = notesField.value;
    saveStages();
    renderStageDetails(index);
    renderStages();
  });

  toggleCompleteButton.addEventListener("click", () => {
    stages[index].completed = !stages[index].completed;
    saveStages();
    renderStages();
    updateProgress();
    renderStageDetails(index);
  });
}

function getFilteredStageIndexes() {
  const searchValue = stageSearch ? stageSearch.value.toLowerCase().trim() : "";
  const filteredIndexes = [];

  stages.forEach((stage, index) => {
    const notesText = (stage.notes || "").toLowerCase();

    const matchesSearch =
      stage.name.toLowerCase().includes(searchValue) ||
      stage.description.toLowerCase().includes(searchValue) ||
      stage.purpose.toLowerCase().includes(searchValue) ||
      stage.selfQuestion.toLowerCase().includes(searchValue) ||
      stage.manMeaning.toLowerCase().includes(searchValue) ||
      stage.requiredAction.toLowerCase().includes(searchValue) ||
      notesText.includes(searchValue);

    if (matchesSearch) {
      filteredIndexes.push(index);
    }
  });

  return filteredIndexes;
}

function renderStages() {
  stagesList.innerHTML = "";

  const filteredIndexes = getFilteredStageIndexes();

  filteredIndexes.forEach((index) => {
    const stage = stages[index];
    const listItem = document.createElement("li");
    const button = document.createElement("button");

    button.textContent = stage.name;
    button.classList.add("stage-btn");

    if (stage.completed) {
      button.classList.add("completed");
    }

    if (index === activeStageIndex) {
      button.classList.add("active");
    }

    button.addEventListener("click", () => {
      renderStageDetails(index);
      renderStages();
    });

    listItem.appendChild(button);
    stagesList.appendChild(listItem);
  });

  const matchCount = filteredIndexes.length;
  searchResultsText.textContent = `${matchCount} stage${matchCount === 1 ? "" : "s"} shown`;
}

function resetStages() {
  stages = defaultStages.map((stage) => ({ ...stage }));
  activeStageIndex = null;

  if (stageSearch) {
    stageSearch.value = "";
  }

  detailsPanel.innerHTML = `
    <h2>Stage Details</h2>
    <p>Select a stage to view its self-build meaning.</p>
  `;

  saveStages();
  renderStages();
  updateProgress();
}

resetButton.addEventListener("click", () => {
  resetStages();
});

stageSearch.addEventListener("input", () => {
  renderStages();
});

clearSearchButton.addEventListener("click", () => {
  stageSearch.value = "";
  renderStages();
});

openFirstButton.addEventListener("click", () => {
  const filteredIndexes = getFilteredStageIndexes();

  if (filteredIndexes.length > 0) {
    const firstIndex = filteredIndexes[0];
    renderStageDetails(firstIndex);
    renderStages();
  }
});

saveAccountabilityButton.addEventListener("click", () => {
  saveAccountability();
  accountabilityStatus.textContent = "Tonight's accountability saved.";
});

loadAccountability();
renderStages();
updateProgress();