// frontend/js/departments.js

const API = "http://localhost:3000/departments";

const table = document.getElementById("departmentTable");

const modal = document.getElementById("departmentModal");

const modalTitle = document.getElementById("modalTitle");

const deptId = document.getElementById("deptId");

const deptName = document.getElementById("deptName");

const deptBudget = document.getElementById("deptBudget");

const addBtn = document.getElementById("addBtn");

const saveBtn = document.getElementById("saveBtn");

const cancelBtn = document.getElementById("cancelBtn");

const searchInput = document.getElementById("searchInput");

let editMode = false;

// =============================
// Load Departments
// =============================

async function loadDepartments() {

    try {

        const response = await fetch(API);

        const data = await response.json();

        displayDepartments(data);

    }

    catch (err) {

        console.error(err);

        alert("Unable to load departments.");

    }

}

loadDepartments();

// =============================
// Display Table
// =============================

function displayDepartments(data) {

    table.innerHTML = "";

    data.forEach(department => {

        table.innerHTML += `

        <tr>

            <td>${department.Dept_ID}</td>

            <td>${department.Dept_Name}</td>

            <td>${department.Budget}</td>

            <td>

                <button
                    class="action-btn edit"
                    onclick="editDepartment(${department.Dept_ID},
                    '${department.Dept_Name}',
                    ${department.Budget})">

                    <i class="fa-solid fa-pen"></i>

                </button>

                <button
                    class="action-btn delete"
                    onclick="deleteDepartment(${department.Dept_ID})">

                    <i class="fa-solid fa-trash"></i>

                </button>

            </td>

        </tr>

        `;

    });

}

// =============================
// Open Add Modal
// =============================

addBtn.onclick = () => {

    editMode = false;

    modalTitle.innerHTML = "Add Department";

    deptId.value = "";

    deptName.value = "";

    deptBudget.value = "";

    modal.style.display = "flex";

};

// =============================
// Close Modal
// =============================

cancelBtn.onclick = () => {

    modal.style.display = "none";

};

window.onclick = function(event){

    if(event.target===modal){

        modal.style.display="none";

    }

};

// =============================
// Save Department
// =============================

saveBtn.onclick = async () => {

    const department = {

        Dept_Name: deptName.value.trim(),

        Budget: Number(deptBudget.value)

    };

    if(department.Dept_Name===""){

        alert("Department Name Required");

        return;

    }

    try{

        if(editMode){

            await fetch(API + "/" + deptId.value,{

                method:"PUT",

                headers:{

                    "Content-Type":"application/json"

                },

                body:JSON.stringify(department)

            });

        }

        else{

            await fetch(API,{

                method:"POST",

                headers:{

                    "Content-Type":"application/json"

                },

                body:JSON.stringify(department)

            });

        }

        modal.style.display="none";

        loadDepartments();

    }

    catch(err){

        console.error(err);

        alert("Operation Failed");

    }

};

// =============================
// Edit Department
// =============================

function editDepartment(id,name,budget){

    editMode=true;

    modalTitle.innerHTML="Edit Department";

    deptId.value=id;

    deptName.value=name;

    deptBudget.value=budget;

    modal.style.display="flex";

}

// =============================
// Delete Department
// =============================

async function deleteDepartment(id){

    if(!confirm("Delete this department?"))
        return;

    try{

        await fetch(API+"/"+id,{

            method:"DELETE"

        });

        loadDepartments();

    }

    catch(err){

        console.error(err);

        alert("Delete Failed");

    }

}

// =============================
// Search
// =============================

searchInput.addEventListener("keyup",async()=>{

    const response=await fetch(API);

    const data=await response.json();

    const keyword=searchInput.value.toLowerCase();

    const filtered=data.filter(d=>{

        return(

            d.Dept_Name.toLowerCase().includes(keyword) ||

            String(d.Dept_ID).includes(keyword)

        );

    });

    displayDepartments(filtered);

});