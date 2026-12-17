
const gradeForm = document.getElementById("gradeForm");
const studentTable = document.getElementById("studentTable");

let students = JSON.parse(localStorage.getItem("students")) || [];

function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

function displayStudents() {
    studentTable.innerHTML = "";

    students.forEach((student, index) => {
        const row = document.createElement("tr");

        const values = [
            student.name,
            student.subject1,
            student.subject2,
            student.subject3,
            student.average.toFixed(2)
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const statusCell = document.createElement("td");
        statusCell.textContent = student.average >= 75 ? "Passed" : "Failed";
        statusCell.className = student.average >= 75 ? "pass" : "fail";
        row.appendChild(statusCell);

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            deleteStudent(index);
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        studentTable.appendChild(row);
    });

    updateSummary();
}

function updateSummary() {
    const totalStudents = students.length;

    const totalAverage = students.reduce((sum, student) => {
        return sum + student.average;
    }, 0);

    const passedStudents = students.filter(student => {
        return student.average >= 75;
    }).length;

    const classAverage = totalStudents > 0
        ? totalAverage / totalStudents
        : 0;

    document.getElementById("totalStudents").textContent = totalStudents;

    document.getElementById("classAverage").textContent =
        classAverage.toFixed(2);

    document.getElementById("totalPassed").textContent = passedStudents;
}

gradeForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("studentName").value.trim();

    const subject1 = Number(document.getElementById("subject1").value);
    const subject2 = Number(document.getElementById("subject2").value);
    const subject3 = Number(document.getElementById("subject3").value);

    if (
        name === "" ||
        ![subject1, subject2, subject3].every(grade =>
            Number.isFinite(grade) && grade >= 0 && grade <= 100
        )
    ) {
        alert("Please enter a valid name and grades from 0 to 100.");
        return;
    }

    const average = (subject1 + subject2 + subject3) / 3;

    const student = {
        name,
        subject1,
        subject2,
        subject3,
        average
    };

    students.push(student);

    saveStudents();
    displayStudents();

    gradeForm.reset();
});

function deleteStudent(index) {
    students.splice(index, 1);

    saveStudents();
    displayStudents();
}

displayStudents();
