// frontend/js/students.js

const API = "http://localhost:3000/students";

const table = document.getElementById("studentTable");

const modal = document.getElementById("studentModal");

const modalTitle = document.getElementById("modalTitle");

const studentId = document.getElementById("studentId");

const firstName = document.getElementById("firstName");

const lastName = document.getElementById("lastName");

const gpa = document.getElementById("gpa");

const deptId = document.getElementById("deptId");

const addBtn = document.getElementById("addBtn");

const saveBtn = document.getElementById("saveBtn");

const cancelBtn = document.getElementById("cancelBtn");

const searchInput = document.getElementById("searchInput");

let editMode = false;

let students = [];

// ===============================
// Load Students
// ===============================

async function loadStudents() {

    try {

        const response = await fetch(API);

        students = await response.json();

        displayStudents(students);

    }

    catch (err) {

        console.error(err);

        alert("Unable to load students.");

    }

}

loadStudents();

// ===============================
// Display Students
// ===============================

function displayStudents(data) {

    table.innerHTML = "";

    data.forEach(student => {

        table.innerHTML += `

        <tr>

            <td>${student.Student_ID}</td>

            <td>${student.First_Name}</td>

            <td>${student.Last_Name}</td>

            <td>${student.GPA}</td>

            <td>${student.Dept_Name}</td>

            <td>

                <button
                    class="action-btn edit"
                    onclick="editStudent(
                        ${student.Student_ID},
                        '${student.First_Name}',
                        '${student.Last_Name}',
                        ${student.GPA},
                        ''
                    )">

                    <i class="fa-solid fa-pen"></i>

                </button>

                <button
                    class="action-btn delete"
                    onclick="deleteStudent(${student.Student_ID})">

                    <i class="fa-solid fa-trash"></i>

                </button>

            </td>

        </tr>

        `;

    });

}

// ===============================
// Open Modal
// ===============================

addBtn.onclick = () => {

    editMode = false;

    modalTitle.innerHTML = "Add Student";

    studentId.value = "";

    firstName.value = "";

    lastName.value = "";

    gpa.value = "";

    deptId.value = "";

    modal.style.display = "flex";

};

// ===============================
// Close Modal
// ===============================

cancelBtn.onclick = () => {

    modal.style.display = "none";

};

window.onclick = (e) => {

    if (e.target === modal) {

        modal.style.display = "none";

    }

};

// ===============================
// Save Student
// ===============================

saveBtn.onclick = async () => {

    const student = {

        First_Name: firstName.value.trim(),

        Last_Name: lastName.value.trim(),

        GPA: Number(gpa.value),

        Dept_ID: Number(deptId.value)

    };

    if (student.First_Name === "" || student.Last_Name === "") {

        alert("Please fill all required fields.");

        return;

    }

    try {

        if (editMode) {

            await fetch(API + "/" + studentId.value, {

                method: "PUT",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify(student)

            });

        }

        else {

            await fetch(API, {

                method: "POST",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify(student)

            });

        }

        modal.style.display = "none";

        loadStudents();

    }

    catch (err) {

        console.error(err);

        alert("Operation Failed.");

    }

};

// ===============================
// Edit Student
// ===============================

function editStudent(id, first, last, studentGPA) {

    editMode = true;

    modalTitle.innerHTML = "Edit Student";

    studentId.value = id;

    firstName.value = first;

    lastName.value = last;

    gpa.value = studentGPA;

    deptId.value = "";

    modal.style.display = "flex";

}

// ===============================
// Delete Student
// ===============================

async function deleteStudent(id) {

    if (!confirm("Delete this student?"))
        return;

    try {

        await fetch(API + "/" + id, {

            method: "DELETE"

        });

        loadStudents();

    }

    catch (err) {

        console.error(err);

        alert("Delete Failed.");

    }

}

// ===============================
// Search
// ===============================

searchInput.addEventListener("keyup", () => {

    const keyword = searchInput.value.toLowerCase();

    const filtered = students.filter(student =>

        student.First_Name.toLowerCase().includes(keyword) ||

        student.Last_Name.toLowerCase().includes(keyword) ||

        student.Dept_Name.toLowerCase().includes(keyword) ||

        String(student.Student_ID).includes(keyword)

    );

    displayStudents(filtered);

});