# Html-event
html code (scrool down for css and java code too)

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Smart Event Dashboard</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <h1 class="main-title">🎯 Smart Event Dashboard</h1>

    <div class="wrapper">

        <!-- LEFT FORM -->
        <div class="card">
            <h2>Add New Event</h2>

            <label>Event Title:</label>
            <input type="text" id="title">

            <label>Event Date:</label>
            <input type="date" id="date">

            <label>Category:</label>
            <select id="category">
                <option>Conference</option>
                <option>Workshop</option>
                <option>Seminar</option>
                <option>Meetup</option>
            </select>

            <label>Description:</label>
            <textarea id="description"></textarea>

            <button class="primary-btn" onclick="addEvent()">Add Event</button>
        </div>

        <!-- RIGHT TABLE -->
        <div class="card large">
            <div class="header-row">
                <h2>My Events</h2>
                <div class="btn-group">
                    <button class="secondary-btn" onclick="clearEvents()">Clear All Events</button>
                    <button class="secondary-btn" onclick="addSample()">Add Sample Events</button>
                </div>
            </div>

            <div class="table-container">
                <table id="eventTable">
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Date</th>
                            <th>Category</th>
                            <th>Description</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr class="empty-row">
                            <td colspan="4">No events yet. Add your first event!</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

    </div>

<script src="script.js"></script>
</body>
</html>


css


body {
    margin: 0;
    font-family: 'Segoe UI', sans-serif;
    background: linear-gradient(135deg, #39d3c3, #5ee7df);
}

.main-title {
    text-align: center;
    color: white;
    margin-top: 25px;
    font-size: 32px;
}

.wrapper {
    display: flex;
    justify-content: center;
    gap: 30px;
    padding: 40px;
    flex-wrap: wrap;
}

.card {
    background: white;
    padding: 25px;
    border-radius: 15px;
    box-shadow: 0 12px 30px rgba(0,0,0,0.15);
    width: 380px;
}

.card.large {
    width: 650px;
}

h2 {
    margin-top: 0;
    color: #555;
}

label {
    display: block;
    margin-top: 15px;
    font-weight: 600;
    color: #555;
}

input, select, textarea {
    width: 100%;
    padding: 10px;
    margin-top: 5px;
    border-radius: 8px;
    border: 1px solid #ddd;
    outline: none;
    font-size: 14px;
}

textarea {
    resize: none;
    height: 70px;
}

.primary-btn {
    margin-top: 20px;
    padding: 12px;
    border: none;
    border-radius: 8px;
    background: linear-gradient(90deg, #39d3c3, #5ee7df);
    color: white;
    font-weight: bold;
    cursor: pointer;
}

.secondary-btn {
    padding: 10px 14px;
    border: none;
    border-radius: 8px;
    background: linear-gradient(90deg, #39d3c3, #5ee7df);
    color: white;
    cursor: pointer;
    font-size: 13px;
}

.primary-btn:hover,
.secondary-btn:hover {
    opacity: 0.85;
}

.header-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.btn-group {
    display: flex;
    gap: 10px;
}

.table-container {
    margin-top: 20px;
    max-height: 350px;
    overflow-y: auto;
}

table {
    width: 100%;
    border-collapse: collapse;
}

th {
    background: #f4f4f4;
    padding: 10px;
    text-align: left;
    font-weight: 600;
}

td {
    padding: 10px;
    border-top: 1px solid #eee;
}

.empty-row td {
    text-align: center;
    color: gray;
}



javascript 



function addEvent() {
    const title = document.getElementById("title").value;
    const date = document.getElementById("date").value;
    const category = document.getElementById("category").value;
    const description = document.getElementById("description").value;
    const tableBody = document.querySelector("#eventTable tbody");

    if (!title || !date) {
        alert("Please fill required fields!");
        return;
    }

    // Remove empty message
    const emptyRow = document.querySelector(".empty-row");
    if (emptyRow) emptyRow.remove();

    const row = document.createElement("tr");
    row.innerHTML = `
        <td>${title}</td>
        <td>${date}</td>
        <td>${category}</td>
        <td>${description}</td>
    `;

    tableBody.appendChild(row);

    document.getElementById("title").value = "";
    document.getElementById("date").value = "";
    document.getElementById("description").value = "";
}

function clearEvents() {
    const tableBody = document.querySelector("#eventTable tbody");
    tableBody.innerHTML = `
        <tr class="empty-row">
            <td colspan="4">No events yet. Add your first event!</td>
        </tr>
    `;
}

function addSample() {
    const samples = [
        ["Tech Conference", "2026-02-10", "Conference", "Annual tech event"],
        ["AI Workshop", "2026-03-05", "Workshop", "Hands-on AI training"]
    ];

    samples.forEach(event => {
        document.getElementById("title").value = event[0];
        document.getElementById("date").value = event[1];
        document.getElementById("category").value = event[2];
        document.getElementById("description").value = event[3];
        addEvent();
    });
}

