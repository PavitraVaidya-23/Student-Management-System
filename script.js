console.log("Student Management System JS loaded");
// =====================================
// 1. LOAD STUDENTS FROM LOCAL STORAGE
// =====================================

let students = JSON.parse(localStorage.getItem("students")) || [];

let editIndex = null;

// =====================================
// 2. GET HTML ELEMENTS
// =====================================

const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const searchInput = document.getElementById("searchInput");
const cancelEditBtn = document.getElementById("cancelEditBtn");

// =====================================
// 3. SAVE STUDENTS
// =====================================

function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

// =====================================
// 4. DISPLAY STUDENTS
// =====================================

function displayStudents(studentArray = students) {

    studentList.innerHTML = "";

    if (studentArray.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.textContent = "No students found.";
        cell.colSpan = 5;

        row.appendChild(cell);
        studentList.appendChild(row);

        return;
    }

    studentArray.forEach(function(student) {

        // Get original index from main array
        const index = students.indexOf(student);

        const row = document.createElement("tr");

        // Name
        const nameCell = document.createElement("td");
        nameCell.textContent = student.name;

        // Roll Number
        const rollCell = document.createElement("td");
        rollCell.textContent = student.rollNo;

        // Email
        const emailCell = document.createElement("td");
        emailCell.textContent = student.email;

        // Course
        const courseCell = document.createElement("td");
        courseCell.textContent = student.course;

        // Action buttons
        const actionCell = document.createElement("td");

        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        //====================================
        //4.1 DELETE STUDENT
        //=====================================

        deleteBtn.addEventListener("click", function() {

            const confirmDelete = confirm(
                `Are you sure you want to delete ${student.name}?`
            );

            if (confirmDelete) {
                students.splice(index, 1);

                saveStudents();
                displayStudents();
            }
        });

        actionCell.appendChild(deleteBtn);

        // Edit button
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";

        actionCell.appendChild(editBtn);

        editBtn.addEventListener("click", function() {

            document.getElementById("name").value = student.name;
            document.getElementById("rollNo").value = student.rollNo;
            document.getElementById("email").value = student.email;
            document.getElementById("course").value = student.course;

            editIndex = index;
            document.getElementById("formTitle").textContent = "Edit Student";

            cancelEditBtn.style.display = "block";

        });

        // Add cells to row
        row.append(
            nameCell,
            rollCell,
            emailCell,
            courseCell,
            actionCell
        );

        // Add row to table
        studentList.appendChild(row);

    });
}

// =====================================
// 5. ADD OR UPDATE STUDENT
// =====================================

studentForm.addEventListener("submit", function(event) {

    event.preventDefault();
    //read input fields
    const name = document.getElementById("name").value.trim();
    const rollNo = document.getElementById("rollNo").value.trim();

    console.log("Entered Roll Number:", rollNo);
console.log("Validation Result:", /^[a-zA-Z0-9]+$/.test(rollNo));


    const email = document.getElementById("email").value.trim();
    const course = document.getElementById("course").value.trim();

    //empty field validation
    if (!name || !rollNo || !email || !course) {
    alert("Please fill in all fields!");
    return;
}
//email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address!");
    return;
}
// roll number validation
    const rollPattern = /^[a-zA-Z0-9]+$/;

    if (!rollPattern.test(rollNo)) {
    alert("Roll number can contain only letters and numbers!");
    return;
}



    // Create student object
    const student = {
        name: name,
        rollNo: rollNo,
        email: email,
        course: course
    };

    const duplicate = students.some(function(existingStudent, index) {

    if (index === editIndex) {
        return false;
    }

    return (
        existingStudent.rollNo === rollNo ||
        existingStudent.email.toLowerCase() === email.toLowerCase()
    );

});

if (duplicate) {
    alert("Roll number or email already exists!");
    return;
}

    if (editIndex === null) {

        // Add new student
        students.push(student);
        alert("Student added successfully!");

    } else {

        // Update existing student
        students[editIndex] = student;
        editIndex = null;
        alert("Student updated successfully!");
    }

    // Save and refresh table
    saveStudents();
    displayStudents();

    // Clear form
    studentForm.reset();
    document.getElementById("formTitle").textContent = "Add Student";

    cancelEditBtn.style.display = "none";

});

// =====================================
// 6. SEARCH STUDENTS
// =====================================

searchInput.addEventListener("input", function() {

    const searchValue = searchInput.value.toLowerCase().trim();

    const filteredStudents = students.filter(function(student) {

        return (
            student.name.toLowerCase().includes(searchValue) ||
            student.rollNo.toLowerCase().includes(searchValue) ||
            student.email.toLowerCase().includes(searchValue) ||
            student.course.toLowerCase().includes(searchValue)
        );

    });

    displayStudents(filteredStudents);

});

// =====================================
// 7. DISPLAY SAVED RECORDS ON PAGE LOAD
// =====================================

displayStudents();

//======================================
//8. CANCEL EDIT
//======================================

cancelEditBtn.addEventListener("click", function() {

    studentForm.reset();

    editIndex = null;

    document.getElementById("formTitle").textContent = "Add Student";

    cancelEditBtn.style.display = "none";

});