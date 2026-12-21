const sampleStudents = [
  { id: 1, name: "Asha", subject: "Computer Science", mark: 92 },
  { id: 2, name: "Ravi", subject: "Mathematics", mark: 84 }
];

let students = sampleStudents.map(s => ({ ...s }));

const $ = id => document.getElementById(id);

function getGrade(mark) {
  if (mark >= 90) return "A+";
  if (mark >= 80) return "A";
  if (mark >= 70) return "B";
  if (mark >= 60) return "C";
  if (mark >= 50) return "D";
  return "Needs practice";
}

function getAverage(list) {
  if (list.length === 0) return 0;
  const total = list.reduce((sum, s) => sum + s.mark, 0);
  return (total / list.length).toFixed(1);
}

function getHighest(list) {
  return list.length ? Math.max(...list.map(s => s.mark)) : 0;
}

function renderRecords() {
  const query = $("search").value.trim().toLowerCase();
  const matches = students.filter(s =>
    s.name.toLowerCase().includes(query) ||
    s.subject.toLowerCase().includes(query)
  );

  $("records").innerHTML = "";
  matches.forEach(s => {
    const row = $("records").insertRow();
    [s.name, s.subject, s.mark, getGrade(s.mark)].forEach(value => {
      row.insertCell().textContent = value;
    });

    const button = document.createElement("button");
    button.textContent = "Delete";
    button.onclick = () => {
      students = students.filter(item => item.id !== s.id);
      refresh();
    };
    row.insertCell().appendChild(button);
  });
}

function refresh() {
  $("count").textContent = students.length;
  $("average").textContent = getAverage(students);
  $("highest").textContent = getHighest(students);
  renderRecords();
}

function isValidStudent(s) {
  return s !== null && typeof s === "object" &&
    typeof s.name === "string" && s.name.trim() !== "" &&
    typeof s.subject === "string" && s.subject.trim() !== "" &&
    typeof s.mark === "number" && s.mark >= 0 && s.mark <= 100;
}

$("studentForm").addEventListener("submit", event => {
  event.preventDefault();
  const student = {
    id: Date.now(),
    name: $("name").value.trim(),
    subject: $("subject").value.trim(),
    mark: Number($("mark").value)
  };

  if (!isValidStudent(student)) {
    $("message").textContent = "Enter a name, a subject and a mark from 0 to 100.";
    return;
  }

  students.push(student);
  event.target.reset();
  $("message").textContent = "Student added.";
  refresh();
});

$("search").addEventListener("input", renderRecords);

$("exportBtn").addEventListener("click", () => {
  const jsonText = JSON.stringify(students, null, 2);
  const blob = new Blob([jsonText], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "students.json";
  link.click();
  URL.revokeObjectURL(link.href);
});

$("importFile").addEventListener("change", async event => {
  const file = event.target.files[0];
  if (!file) return;

  try {
    const records = JSON.parse(await file.text());
    if (!Array.isArray(records) || !records.every(isValidStudent)) {
      throw new Error("Invalid data");
    }
    students = records.map((s, i) => ({
      id: i + 1,
      name: s.name.trim(),
      subject: s.subject.trim(),
      mark: s.mark
    }));
    $("message").textContent = "Records imported.";
    refresh();
  } catch (error) {
    $("message").textContent = "Invalid file. Choose a JSON file of student records.";
  }

  event.target.value = "";
});

$("resetBtn").addEventListener("click", () => {
  students = sampleStudents.map(s => ({ ...s }));
  $("search").value = "";
  $("message").textContent = "Sample data restored.";
  refresh();
});

refresh();