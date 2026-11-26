
// Student Record Management System

let students = [];

try {
    students = JSON.parse(
        localStorage.getItem("students")
    ) || [];
} catch (error) {
    students = [];
}

// Get HTML elements

const studentForm = document.getElementById("studentForm");
const studentTable = document.getElementById("studentTable");
const searchInput = document.getElementById("search");

const nameInput = document.getElementById("name");
const rollInput = document.getElementById("roll");
const emailInput = document.getElementById("email");
const courseInput = document.getElementById("course");
const statusInput = document.getElementById("status");

const editIndex = document.getElementById("editIndex");
const submitBtn = document.getElementById("submitBtn");

// Save records

function saveStudents() {
    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );
}

// Update dashboard statistics

function updateDashboard() {

    document.getElementById("totalStudents").textContent =
        students.length;

    document.getElementById("activeStudents").textContent =
        students.filter(s => s.status === "Active").length;

    document.getElementById("totalCourses").textContent =
        new Set(students.map(s => s.course.toLowerCase())).size;
}

// Display student records

function displayStudents(data = students) {

    studentTable.replaceChildren();

    if (data.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 6;
        cell.textContent = "No student records found.";

        row.appendChild(cell);
        studentTable.appendChild(row);

        return;
    }

    data.forEach(student => {

        const row = document.createElement("tr");

        const values = [
            student.name,
            student.roll,
            student.email,
            student.course,
            student.status
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        // Edit button

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "action-btn";

        editButton.addEventListener("click", () => {
            editStudent(student.id);
        });

        // Delete button

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "action-btn delete-btn";

        deleteButton.addEventListener("click", () => {
            deleteStudent(student.id);
        });

        actionCell.append(editButton, deleteButton);
        row.appendChild(actionCell);

        studentTable.appendChild(row);
    });
}

// Add or update student

studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const student = {
        id: editIndex.value || String(Date.now()),
        name: nameInput.value.trim(),
        roll: rollInput.value.trim(),
        email: emailInput.value.trim(),
        course: courseInput.value.trim(),
        status: statusInput.value
    };

    // Check duplicate roll numbers

    const duplicate = students.some(s =>
        s.roll.toLowerCase() === student.roll.toLowerCase()
        && s.id !== student.id
    );

    if (duplicate) {
        alert("This roll number already exists!");
        return;
    }

    if (editIndex.value) {

        const index = students.findIndex(
            s => s.id === editIndex.value
        );

        if (index !== -1) {
            students[index] = student;
        }

        alert("Student record updated successfully!");

    } else {

        students.push(student);

        alert("Student added successfully!");
    }

    saveStudents();
    refreshDashboard();

    studentForm.reset();
    editIndex.value = "";
    submitBtn.textContent = "Add Student";
});

// Edit student

function editStudent(id) {

    const student = students.find(s => s.id === id);

    if (!student) return;

    nameInput.value = student.name;
    rollInput.value = student.roll;
    emailInput.value = student.email;
    courseInput.value = student.course;
    statusInput.value = student.status;

    editIndex.value = student.id;

    submitBtn.textContent = "Update Student";

    document.getElementById("add-student").scrollIntoView({
        behavior: "smooth"
    });
}

// Delete student

function deleteStudent(id) {

    if (!confirm("Are you sure you want to delete this student?")) {
        return;
    }

    students = students.filter(s => s.id !== id);

    saveStudents();
    refreshDashboard();

    studentForm.reset();
    editIndex.value = "";
    submitBtn.textContent = "Add Student";
}

// Search students

searchInput.addEventListener("input", function() {

    const query = searchInput.value.toLowerCase();

    const filteredStudents = students.filter(student =>

        student.name.toLowerCase().includes(query) ||
        student.roll.toLowerCase().includes(query) ||
        student.email.toLowerCase().includes(query) ||
        student.course.toLowerCase().includes(query)

    );

    displayStudents(filteredStudents);
});

// Refresh dashboard

function refreshDashboard() {
    updateDashboard();
    displayStudents();
}

// Initial display

refreshDashboard();
