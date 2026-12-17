
const gradingSystem = document.getElementById("gradingSystem");
const gradeCount = document.getElementById("gradeCount");
const generateBtn = document.getElementById("generateBtn");
const calculateBtn = document.getElementById("calculateBtn");
const clearBtn = document.getElementById("clearBtn");
const gradeInputs = document.getElementById("gradeInputs");
const gradingInfo = document.getElementById("gradingInfo");
const resultCard = document.getElementById("resultCard");

function getGradingSettings() {
    if (gradingSystem.value === "percentage") {
        return {
            min: 0,
            max: 100,
            step: 0.01,
            passingGrade: 75,
            label: "%",
            description: "Passing grade: 75% and above."
        };
    }

    return {
        min: 1,
        max: 5,
        step: 0.01,
        passingGrade: 3,
        label: "",
        description: "Passing grade: 1.00 to 3.00. Grades above 3.00 are failing."
    };
}

function generateGradeFields() {
    const count = Number(gradeCount.value);

    if (!Number.isInteger(count) || count < 1 || count > 50) {
        alert("Please enter a number between 1 and 50.");
        return;
    }

    const settings = getGradingSettings();

    gradeInputs.innerHTML = "";

    for (let i = 1; i <= count; i++) {
        const field = document.createElement("div");
        field.className = "grade-field";

        const label = document.createElement("label");
        label.textContent = "Grade " + i;

        const input = document.createElement("input");
        input.type = "number";
        input.className = "grade-value";
        input.min = settings.min;
        input.max = settings.max;
        input.step = settings.step;
        input.placeholder = "Enter grade";
        input.required = true;

        field.appendChild(label);
        field.appendChild(input);

        gradeInputs.appendChild(field);
    }

    resultCard.hidden = true;
}

function updateGradingInfo() {
    const settings = getGradingSettings();

    gradingInfo.textContent = settings.description;

    generateGradeFields();
}

function calculateGrades() {
    const inputs = document.querySelectorAll(".grade-value");
    const settings = getGradingSettings();

    if (inputs.length === 0) {
        alert("Please generate your grade fields first.");
        return;
    }

    const grades = [];

    for (const input of inputs) {
        const value = input.value.trim();

        if (value === "") {
            alert("Please fill in all grade fields.");
            input.focus();
            return;
        }

        const grade = Number(value);

        if (
            !Number.isFinite(grade) ||
            grade < settings.min ||
            grade > settings.max
        ) {
            alert(
                "Please enter grades between " +
                settings.min + " and " + settings.max + "."
            );

            input.focus();
            return;
        }

        grades.push(grade);
    }

    const total = grades.reduce((sum, grade) => sum + grade, 0);
    const average = total / grades.length;

    let passed;

    if (gradingSystem.value === "percentage") {
        passed = average >= 75;
    } else {
        passed = average <= 3.00;
    }

    document.getElementById("resultCount").textContent = grades.length;

    document.getElementById("resultTotal").textContent =
        total.toFixed(2) + settings.label;

    document.getElementById("resultAverage").textContent =
        average.toFixed(2) + settings.label;

    const status = document.getElementById("resultStatus");

    status.textContent = passed ? "PASSED" : "FAILED";
    status.className = passed ? "passed" : "failed";

    resultCard.hidden = false;
}

function clearCalculator() {
    gradeCount.value = 3;
    gradeInputs.innerHTML = "";
    resultCard.hidden = true;

    updateGradingInfo();
}

generateBtn.addEventListener("click", generateGradeFields);

calculateBtn.addEventListener("click", calculateGrades);

clearBtn.addEventListener("click", clearCalculator);

gradingSystem.addEventListener("change", updateGradingInfo);

generateGradeFields();
