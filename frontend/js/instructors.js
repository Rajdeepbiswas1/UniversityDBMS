// frontend/js/instructors.js

const API = "http://localhost:3000/instructors";

const table = document.getElementById("instructorTable");

const modal = document.getElementById("instructorModal");

const modalTitle = document.getElementById("modalTitle");

const instructorId = document.getElementById("instructorId");

const nameInput = document.getElementById("name");

const designationInput = document.getElementById("designation");

const salaryInput = document.getElementById("salary");

const deptIdInput = document.getElementById("deptId");

const addBtn = document.getElementById("addBtn");

const saveBtn = document.getElementById("saveBtn");

const cancelBtn = document.getElementById("cancelBtn");

const searchInput = document.getElementById("searchInput");

let instructors = [];

let editMode = false;

// ======================================
// Load Instructors
// ======================================

async function loadInstructors() {

    try {

        const response = await fetch(API);

        instructors = await response.json();

        displayInstructors(instructors);

    }

    catch (err) {

        console.error(err);

        alert("Unable to load instructors.");

    }

}

loadInstructors();

// ======================================
// Display Instructors
// ======================================

function displayInstructors(data) {

    table.innerHTML = "";

    data.forEach(instructor => {

        table.innerHTML += `

        <tr>

            <td>${instructor.Instructor_ID}</td>

            <td>${instructor.Name}</td>

            <td>${instructor.Designation}</td>

            <td>${instructor.Salary}</td>

            <td>${instructor.Dept_Name}</td>

            <td>

                <button
                    class="action-btn edit"
                    onclick="editInstructor(
                        ${instructor.Instructor_ID},
                        '${instructor.Name}',
                        '${instructor.Designation}',
                        ${instructor.Salary}
                    )">

                    <i class="fa-solid fa-pen"></i>

                </button>

                <button
                    class="action-btn delete"
                    onclick="deleteInstructor(${instructor.Instructor_ID})">

                    <i class="fa-solid fa-trash"></i>

                </button>

            </td>

        </tr>

        `;

    });

}

// ======================================
// Add
// ======================================

addBtn.onclick = () => {

    editMode = false;

    modalTitle.innerHTML = "Add Instructor";

    instructorId.value = "";

    nameInput.value = "";

    designationInput.value = "";

    salaryInput.value = "";

    deptIdInput.value = "";

    modal.style.display = "flex";

};

// ======================================
// Close
// ======================================

cancelBtn.onclick = () => {

    modal.style.display = "none";

};

window.onclick = function(e){

    if(e.target===modal){

        modal.style.display="none";

    }

};

// ======================================
// Save
// ======================================

saveBtn.onclick = async () => {

    const instructor = {

        Name: nameInput.value.trim(),

        Designation: designationInput.value.trim(),

        Salary: Number(salaryInput.value),

        Dept_ID: Number(deptIdInput.value)

    };

    if(instructor.Name===""){

        alert("Instructor Name Required");

        return;

    }

    try{

        if(editMode){

            await fetch(API+"/"+instructorId.value,{

                method:"PUT",

                headers:{

                    "Content-Type":"application/json"

                },

                body:JSON.stringify(instructor)

            });

        }

        else{

            await fetch(API,{

                method:"POST",

                headers:{

                    "Content-Type":"application/json"

                },

                body:JSON.stringify(instructor)

            });

        }

        modal.style.display="none";

        loadInstructors();

    }

    catch(err){

        console.error(err);

        alert("Operation Failed.");

    }

};

// ======================================
// Edit
// ======================================

function editInstructor(id,name,designation,salary){

    editMode = true;

    modalTitle.innerHTML = "Edit Instructor";

    instructorId.value = id;

    nameInput.value = name;

    designationInput.value = designation;

    salaryInput.value = salary;

    deptIdInput.value = "";

    modal.style.display = "flex";

}

// ======================================
// Delete
// ======================================

async function deleteInstructor(id){

    if(!confirm("Delete this instructor?"))
        return;

    try{

        await fetch(API+"/"+id,{

            method:"DELETE"

        });

        loadInstructors();

    }

    catch(err){

        console.error(err);

        alert("Delete Failed.");

    }

}

// ======================================
// Search
// ======================================

searchInput.addEventListener("keyup",()=>{

    const keyword = searchInput.value.toLowerCase();

    const filtered = instructors.filter(instructor=>{

        return(

            instructor.Name.toLowerCase().includes(keyword) ||

            instructor.Designation.toLowerCase().includes(keyword) ||

            instructor.Dept_Name.toLowerCase().includes(keyword) ||

            String(instructor.Instructor_ID).includes(keyword)

        );

    });

    displayInstructors(filtered);

});