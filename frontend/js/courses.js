// frontend/js/courses.js

const API = "http://localhost:3000/courses";

const table = document.getElementById("courseTable");

const modal = document.getElementById("courseModal");

const modalTitle = document.getElementById("modalTitle");

const courseCode = document.getElementById("courseCode");

const courseTitle = document.getElementById("courseTitle");

const credits = document.getElementById("credits");

const instructorId = document.getElementById("instructorId");

const addBtn = document.getElementById("addBtn");

const saveBtn = document.getElementById("saveBtn");

const cancelBtn = document.getElementById("cancelBtn");

const searchInput = document.getElementById("searchInput");

let courses = [];

let editMode = false;

// ======================================
// Load Courses
// ======================================

async function loadCourses() {

    try {

        const response = await fetch(API);

        courses = await response.json();

        displayCourses(courses);

    }

    catch (err) {

        console.error(err);

        alert("Unable to load courses.");

    }

}

loadCourses();

// ======================================
// Display Courses
// ======================================

function displayCourses(data) {

    table.innerHTML = "";

    data.forEach(course => {

        table.innerHTML += `

        <tr>

            <td>${course.Course_Code}</td>

            <td>${course.Course_Title}</td>

            <td>${course.Credits}</td>

            <td>${course.Instructor_Name}</td>

            <td>

                <button
                    class="action-btn edit"
                    onclick="editCourse(
                        '${course.Course_Code}',
                        '${course.Course_Title}',
                        ${course.Credits}
                    )">

                    <i class="fa-solid fa-pen"></i>

                </button>

                <button
                    class="action-btn delete"
                    onclick="deleteCourse('${course.Course_Code}')">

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

    modalTitle.innerHTML = "Add Course";

    courseCode.disabled = false;

    courseCode.value = "";

    courseTitle.value = "";

    credits.value = "";

    instructorId.value = "";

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

    const course = {

        Course_Code: courseCode.value.trim(),

        Course_Title: courseTitle.value.trim(),

        Credits: Number(credits.value),

        Instructor_ID: Number(instructorId.value)

    };

    if(course.Course_Code==="" || course.Course_Title===""){

        alert("Please fill all required fields.");

        return;

    }

    try{

        if(editMode){

            await fetch(API+"/"+courseCode.value,{

                method:"PUT",

                headers:{
                    "Content-Type":"application/json"
                },

                body:JSON.stringify({

                    Course_Title:course.Course_Title,

                    Credits:course.Credits,

                    Instructor_ID:course.Instructor_ID

                })

            });

        }

        else{

            await fetch(API,{

                method:"POST",

                headers:{
                    "Content-Type":"application/json"
                },

                body:JSON.stringify(course)

            });

        }

        modal.style.display="none";

        loadCourses();

    }

    catch(err){

        console.error(err);

        alert("Operation Failed.");

    }

};

// ======================================
// Edit
// ======================================

function editCourse(code,title,credit){

    editMode = true;

    modalTitle.innerHTML = "Edit Course";

    courseCode.disabled = true;

    courseCode.value = code;

    courseTitle.value = title;

    credits.value = credit;

    instructorId.value = "";

    modal.style.display = "flex";

}

// ======================================
// Delete
// ======================================

async function deleteCourse(code){

    if(!confirm("Delete this course?"))
        return;

    try{

        await fetch(API+"/"+code,{

            method:"DELETE"

        });

        loadCourses();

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

    const filtered = courses.filter(course=>{

        return(

            course.Course_Code.toLowerCase().includes(keyword) ||

            course.Course_Title.toLowerCase().includes(keyword) ||

            course.Instructor_Name.toLowerCase().includes(keyword)

        );

    });

    displayCourses(filtered);

});