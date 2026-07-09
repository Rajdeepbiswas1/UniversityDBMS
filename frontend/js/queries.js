// frontend/js/queries.js

const API = "http://localhost:3000/queries";

const tableHead = document.getElementById("tableHead");
const tableBody = document.getElementById("tableBody");

// ========================================
// Execute Query
// ========================================

async function runQuery(query) {

    let url = "";

    switch (query) {

        case 1:

            const dept = prompt("Enter Department Name");

            if (!dept) return;

            url = `${API}/students/${encodeURIComponent(dept)}`;

            break;

        case 2:

            const course = prompt("Enter Course Title");

            if (!course) return;

            url = `${API}/course/${encodeURIComponent(course)}`;

            break;

        case 3:

            url = `${API}/average-gpa`;

            break;

        case 4:

            const budget = prompt("Enter Minimum Budget");

            if (!budget) return;

            url = `${API}/high-budget/${budget}`;

            break;

        default:

            return;

    }

    try {

        const response = await fetch(url);

        const data = await response.json();

        createTable(data);

    }

    catch (err) {

        console.error(err);

        alert("Unable to execute query.");

    }

}

// ========================================
// Create Dynamic Table
// ========================================

function createTable(data) {

    tableHead.innerHTML = "";
    tableBody.innerHTML = "";

    if (data.length === 0) {

        tableBody.innerHTML = `
            <tr>
                <td colspan="10">No Records Found</td>
            </tr>
        `;

        return;

    }

    const columns = Object.keys(data[0]);

    let head = "<tr>";

    columns.forEach(column => {

        head += `<th>${column}</th>`;

    });

    head += "</tr>";

    tableHead.innerHTML = head;

    data.forEach(row => {

        let body = "<tr>";

        columns.forEach(column => {

            body += `<td>${row[column]}</td>`;

        });

        body += "</tr>";

        tableBody.innerHTML += body;

    });

}