const API = "http://localhost:3000";

// ==========================
// Sample Data
// ==========================

const sampleBtn = document.getElementById("sampleBtn");

if (sampleBtn) {

    sampleBtn.addEventListener("click", seedDatabase);

}

async function seedDatabase() {

    try {

        const response = await fetch(`${API}/seed`, {
            method: "POST"
        });

        const data = await response.json();

        alert(data.message || "Sample data inserted successfully!");

    }

    catch (error) {

        console.error(error);

        alert("Unable to insert sample data.");

    }

}

// ==========================
// Reset Database
// ==========================

const resetBtn = document.getElementById("resetBtn");

if (resetBtn) {

    resetBtn.addEventListener("click", resetDatabase);

}

async function resetDatabase() {

    const confirmReset = confirm(
        "This will delete ALL records.\n\nDo you want to continue?"
    );

    if (!confirmReset)
        return;

    try {

        const response = await fetch(`${API}/reset`, {
            method: "POST"
        });

        const data = await response.json();

        alert(data.message || "Database reset successfully.");

    }

    catch (error) {

        console.error(error);

        alert("Unable to reset database.");

    }

}

// ==========================
// Navigation Card Animation
// ==========================

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-8px)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0px)";

    });

});

// ==========================
// Keyboard Shortcut
// Ctrl + Home
// ==========================

document.addEventListener("keydown", function (event) {

    if (event.ctrlKey && event.key === "Home") {

        window.location.href = "index.html";

    }

});

// ==========================
// Console Message
// ==========================

console.log("University Database Management System Loaded Successfully");