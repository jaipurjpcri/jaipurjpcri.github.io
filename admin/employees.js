/* REHAB+ EMPLOYEE MANAGEMENT
   Shared browser demo storage only.
*/

const employeeForm = document.getElementById("employeeForm");
const employeeList = document.getElementById("employeeList");
const totalEmployees = document.getElementById("totalEmployees");
const activeEmployees = document.getElementById("activeEmployees");

let employees = window.RehabStore.get("employees");

function createButton(label, action) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "primary-btn";
  button.textContent = label;
  button.addEventListener("click", action);
  return button;
}

function saveEmployees() {
  window.RehabStore.save("employees", employees);
}

function renderEmployees() {
  employeeList.replaceChildren();

  totalEmployees.textContent = employees.length;
  activeEmployees.textContent =
    employees.filter(e => e.status === "Active").length;

  if (!employees.length) {
    employeeList.textContent = "No employee records added yet.";
    return;
  }

  employees.forEach(employee => {
    const card = document.createElement("div");
    card.className = "record";

    const name = document.createElement("strong");
    name.textContent = employee.name;

    const details = document.createElement("p");
    details.textContent =
      `${employee.role} | ${employee.type} | ${employee.status}`;

    const id = document.createElement("p");
    id.textContent = `Employee ID: ${employee.id}`;

    const qualification = document.createElement("p");
    qualification.textContent =
      `Qualification: ${employee.qualification || "Not entered"}`;

    const registration = document.createElement("p");
    registration.textContent =
      `Professional registration: ${employee.registration || "Not entered"}`;

    const contact = document.createElement("p");
    contact.textContent = `Contact: ${employee.phone}`;

    const edit = createButton("Edit employee", () => {
      const nameValue = prompt("Employee name:", employee.name);
      if (nameValue === null) return;
      if (!nameValue.trim()) return alert("Name is required.");

      employee.name = nameValue.trim();
      saveEmployees();
      renderEmployees();
    });

    const toggle = createButton(
      employee.status === "Active" ? "Deactivate" : "Activate",
      () => {
        employee.status =
          employee.status === "Active" ? "Inactive" : "Active";
        saveEmployees();
        renderEmployees();
      }
    );

    card.append(name, id, details, qualification, registration, contact, edit, toggle);
    employeeList.appendChild(card);
  });
}

employeeForm.addEventListener("submit", event => {
  event.preventDefault();

  employees.push({
    id: window.RehabStore.createId(),
    name: document.getElementById("employeeName").value.trim(),
    phone: document.getElementById("employeePhone").value.trim(),
    role: document.getElementById("employeeRole").value,
    qualification: document.getElementById("employeeQualification").value.trim(),
    registration: document.getElementById("employeeRegistration").value.trim(),
    type: document.getElementById("employeeType").value,
    status: document.getElementById("employeeStatus").value
  });

  saveEmployees();
  employeeForm.reset();
  renderEmployees();
});

renderEmployees();

