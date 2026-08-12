function addEvent() { const title = document.getElementById("title").value; const date = document.getElementById("date").value; const category = document.getElementById("category").value; const description = document.getElementById("description").value; const tableBody = document.querySelector("#eventTable tbody");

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

function clearEvents() { const tableBody = document.querySelector("#eventTable tbody"); tableBody.innerHTML = <tr class="empty-row"> <td colspan="4">No events yet. Add your first event!</td> </tr>; }

function addSample() { const samples = [ ["Tech Conference", "2026-02-10", "Conference", "Annual tech event"], ["AI Workshop", "2026-03-05", "Workshop", "Hands-on AI training"] ];

samples.forEach(event => {
    document.getElementById("title").value = event[0];
    document.getElementById("date").value = event[1];
    document.getElementById("category").value = event[2];
    document.getElementById("description").value = event[3];
    addEvent();
});
}
