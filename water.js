// ===============================
// WATER TRACKER (UPGRADED)
// ===============================

// ELEMENT REFERENCES
const glassesContainer = document.getElementById("glasses-container");
const currentCount = document.getElementById("current-count");
const totalCount = document.getElementById("total-count");
const progressFill = document.getElementById("progress-fill");
const motivationText = document.getElementById("motivation-text");

const goalInput = document.getElementById("goal-input");
const setGoalBtn = document.getElementById("set-goal");
const resetBtn = document.getElementById("reset-btn");

// LOAD SAVED DATA OR DEFAULT
let totalGlasses = localStorage.getItem("goal")
    ? parseInt(localStorage.getItem("goal"))
    : 8;

let filledGlasses = localStorage.getItem("filled")
    ? parseInt(localStorage.getItem("filled"))
    : 0;

// INITIALIZE
goalInput.value = totalGlasses;
totalCount.textContent = totalGlasses;

// CREATE GLASSES DYNAMICALLY
function createGlasses(){
    glassesContainer.innerHTML = "";

    for(let i = 0; i < totalGlasses; i++){
        const glass = document.createElement("div");
        glass.classList.add("glass");

        if(i < filledGlasses){
            glass.classList.add("filled");
        }

        glass.addEventListener("click", () => {
            filledGlasses = i + 1;
            saveAndUpdate();
        });

        glassesContainer.appendChild(glass);
    }
}

// UPDATE UI
function updateUI(){
    currentCount.textContent = filledGlasses;

    const percentage = (filledGlasses / totalGlasses) * 100;
    progressFill.style.width = percentage + "%";

    // MOTIVATION LOGIC
    if(filledGlasses === 0){
        motivationText.textContent = "Let’s start drinking water 💧";
    }else if(filledGlasses < totalGlasses / 2){
        motivationText.textContent = "Good start! Keep going 👍";
    }else if(filledGlasses < totalGlasses){
        motivationText.textContent = "Almost there 💪";
    }else{
        motivationText.textContent = "Goal achieved 🎉 Stay hydrated!";
    }
}

// SAVE DATA
function saveAndUpdate(){
    localStorage.setItem("goal", totalGlasses);
    localStorage.setItem("filled", filledGlasses);
    createGlasses();
    updateUI();
}

// SET NEW GOAL
setGoalBtn.addEventListener("click", () => {
    totalGlasses = parseInt(goalInput.value);
    filledGlasses = 0;
    saveAndUpdate();
});

// RESET
resetBtn.addEventListener("click", () => {
    filledGlasses = 0;
    saveAndUpdate();
});

// INITIAL LOAD
createGlasses();
updateUI();
