
// REHAB+ EMPLOYEE MANAGEMENT
// Temporary browser-only prototype.
// No real employee accounts or permissions are created.

const employeeForm = document.getElementById("employeeForm");
const employeeList = document.getElementById("employeeList");

const totalEmployees = document.getElementById("totalEmployees");
const activeEmployees = document.getElementById("activeEmployees");

let employees = [];

function createButton(label, action) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "primary-btn";
  button.textContent = label;
  button.addEventListener("click", action);
  return button;
}

function renderEmployees() {
  employeeList.replaceChildren();

  totalEmployees.textContent = employees.length;
  activeEmployees.textContent =
    employees.filter(e => e.status === "Active").length;

  if (employees.length === 0) {
    const message = document.createElement("p");
    message.textContent = "No employee records added yet.";
    employeeList.appendChild(message);
    return;
  }

  employees.forEach((employee, index) => {
    const card = document.createElement("div");
    card.className = "record";

    const name = document.createElement("strong");
    name.textContent = employee.name;

    const role = document.createElement("p");
    role.textContent =
      `${employee.role} | ${employee.type} | ${employee.status}`;

    const qualification = document.createElement("p");
    qualification.textContent =
      `Qualification: ${employee.qualification || "Not entered"}`;

    const registration = document.createElement("p");
    registration.textContent =
      `Professional registration: ${employee.registration || "Not entered"}`;

    const contact = document.createElement("p");
    contact.textContent = `Contact: ${employee.phone}`;

    const edit = createButton("Edit employee", () => {
      const newName = prompt("Employee name:", employee.name);
      if (newName === null) return;
      if (!newName.trim()) return alert("Name is required.");

      const newRole = prompt("Designation:", employee.role);
      if (newRole === null) return;

      employee.name = newName.trim();
      employee.role = newRole.trim();

      renderEmployees();
    });

    const toggle = createButton(
      employee.status === "Active" ? "Deactivate" : "Activate",
      () => {
        employee.status =
          employee.status === "Active" ? "Inactive" : "Active";
        renderEmployees();
      }
    );

    card.append(
      name,
      role,
      qualification,
      registration,
      contact,
      edit,
      toggle
    );

    employeeList.appendChild(card);
  });
}

employeeForm.addEventListener("submit", event => {
  event.preventDefault();

  employees.push({
    name: document.getElementById("employeeName").value.trim(),
    phone: document.getElementById("employeePhone").value.trim(),
    role: document.getElementById("employeeRole").value,
    qualification: document.getElementById("employeeQualification").value.trim(),
    registration: document.getElementById("employeeRegistration").value.trim(),
    type: document.getElementById("employeeType").value,
    status: document.getElementById("employeeStatus").value
  });

  employeeForm.reset();
  renderEmployees();
});

renderEmployees();
