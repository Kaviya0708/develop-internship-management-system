// Store interns
let interns = [];

// Add Intern
function addIntern() {

    const name =
        document.getElementById("name").value;

    const department =
        document.getElementById("department").value;

    const duration =
        document.getElementById("duration").value;

    if (!name || !department || !duration) {
        alert("Please fill all fields");
        return;
    }

    const intern = {
        id: Date.now(),
        name: name,
        department: department,
        duration: duration
    };

    interns.push(intern);

    document.getElementById("name").value = "";
    document.getElementById("department").value = "";
    document.getElementById("duration").value = "";

    displayInterns();
}

// Display Interns
function displayInterns() {

    const internList =
        document.getElementById("internList");

    internList.innerHTML = "";

    interns.forEach(intern => {

        internList.innerHTML += `
            <div class="intern-card">
                <h3>${intern.name}</h3>
                <p>
                    Department:
                    ${intern.department}
                </p>
                <p>
                    Duration:
                    ${intern.duration}
                </p>

                <button
                    onclick="deleteIntern(${intern.id})">
                    Delete
                </button>

                <hr>
            </div>
        `;
    });
}

// Delete Intern
function deleteIntern(id) {

    interns = interns.filter(
        intern => intern.id !== id
    );

    displayInterns();
}

// Search Intern
function searchIntern() {

    const keyword =
        document.getElementById("search")
        .value
        .toLowerCase();

    const filtered =
        interns.filter(intern =>
            intern.name
            .toLowerCase()
            .includes(keyword)
        );

    const internList =
        document.getElementById("internList");

    internList.innerHTML = "";

    filtered.forEach(intern => {

        internList.innerHTML += `
            <div class="intern-card">
                <h3>${intern.name}</h3>
                <p>
                    Department:
                    ${intern.department}
                </p>
                <p>
                    Duration:
                    ${intern.duration}
                </p>
                <hr>
            </div>
        `;
    });
}