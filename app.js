const students = ["Ali", "Sami", "Taha", "Inam"];
const scores = [58, 73, 89, 90];
let tableHTML = "<table>";

tableHTML += "<tr><th>Students</th><th>Scores</th></tr>";

for (let i = 0; i < students.length; i++) {
    tableHTML += "<tr>";
    tableHTML += "<td>" + students[i] + "</td>";
    tableHTML += "<td>" + scores[i] + "</td>";
    tableHTML += "</tr>";
}

tableHTML += "</table>";

document.write(tableHTML);
[cite_start]