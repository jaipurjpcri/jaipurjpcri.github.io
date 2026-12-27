// REHAB+ CLINIC MANAGEMENT
// Shared browser demo storage only.
// Not suitable for real patient or employee data.

const clinicForm = document.getElementById("clinicForm");
const zoneForm = document.getElementById("zoneForm");
const clinicList = document.getElementById("clinicList");
const zoneList = document.getElementById("zoneList");

const existingManager = document.getElementById("existingManager");
const newManager = document.getElementById("newManager");

let clinics = window.RehabStore.get("clinics");
let zones = window.RehabStore.get("zones");
let employees = window.RehabStore.get("employees");

function saveClinics() {
  window.RehabStore.save("clinics", clinics);
}

function saveZones() {
  window.RehabStore.save("zones", zones);
}

function createButton(label, action) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "primary-btn";
  button.textContent = label;
  button.addEventListener("click", action);
  return button;
}

// Populate dropdown with active employees
// whose designation is Clinic Manager.
function populateManagerDropdown() {
  existingManager.replaceChildren();

  const defaultOption = document.createElement("option");
  defaultOption.value = "";
  defaultOption.textContent = "Select an employee";
  existingManager.appendChild(defaultOption);

  employees
    .filter(employee =>
      employee.status === "Active" &&
      employee.role === "Clinic Manager"
    )
    .forEach(employee => {
      const option = document.createElement("option");
      option.value = employee.id;
      option.textContent = `${employee.name} (${employee.id})`;
      existingManager.appendChild(option);
    });
}

function renderClinics() {
  clinicList.replaceChildren();

  clinics.forEach((clinic, index) => {
    const card = document.createElement("div");
    card.className = "record";

    const title = document.createElement("strong");
    title.textContent = clinic.name;

    const details = document.createElement("p");
    details.textContent =
      `${clinic.city} | ${clinic.status} | ${clinic.phone || "No phone"}`;

    const manager = document.createElement("p");
    manager.textContent =
      `Manager: ${clinic.managerName || "Not assigned"}`;

    const managerInfo = document.createElement("p");
    managerInfo.textContent = clinic.managerEmployeeId
      ? `Linked employee ID: ${clinic.managerEmployeeId}`
      : "Direct name entry — employee account not linked";

    const address = document.createElement("p");
    address.textContent = clinic.address || "Address not entered";

    const edit = createButton("Edit clinic name", () => {
      const value = prompt("Clinic name:", clinic.name);
      if (value === null) return;
      if (!value.trim()) return alert("Clinic name is required.");

      clinic.name = value.trim();
      saveClinics();
      renderClinics();
    });

    const toggle = createButton(
      clinic.status === "Active" ? "Deactivate clinic" : "Activate clinic",
      () => {
        clinic.status =
          clinic.status === "Active" ? "Inactive" : "Active";
        saveClinics();
        renderClinics();
      }
    );

    card.append(title, details, manager, managerInfo, address, edit, toggle);
    clinicList.appendChild(card);
  });

  const stat = document.querySelectorAll(".stat-card h3")[0];
  if (stat) stat.textContent = clinics.length;
}

function renderZones() {
  zoneList.replaceChildren();

  zones.forEach((zone, index) => {
    const card = document.createElement("div");
    card.className = "record";

    const title = document.createElement("strong");
    title.textContent = zone.name;

    const details = document.createElement("p");
    details.textContent = `${zone.city} | ${zone.status}`;

    const edit = createButton("Edit zone", () => {
      const name = prompt("Service area:", zone.name);
      if (name === null) return;
      if (!name.trim()) return alert("Area name is required.");

      const city = prompt("City:", zone.city);
      if (city === null) return;

      zone.name = name.trim();
      zone.city = city.trim();

      saveZones();
      renderZones();
    });

    const toggle = createButton(
      zone.status === "Active" ? "Pause zone" : "Activate zone",
      () => {
        zone.status =
          zone.status === "Active" ? "Paused" : "Active";
        saveZones();
        renderZones();
      }
    );

    card.append(title, details, edit, toggle);
    zoneList.appendChild(card);
  });

  const stat = document.querySelectorAll(".stat-card h3")[1];
  if (stat) stat.textContent = zones.length;
}

clinicForm.addEventListener("submit", event => {
  event.preventDefault();

  employees = window.RehabStore.get("employees");

  const selectedId = existingManager.value;
  const directName = newManager.value.trim();

  if (selectedId && directName) {
    alert("Please select an existing manager OR enter a new manager name, not both.");
    return;
  }

  const selectedEmployee = employees.find(employee =>
    employee.id === selectedId &&
    employee.status === "Active" &&
    employee.role === "Clinic Manager"
  );

  if (selectedId && !selectedEmployee) {
    alert("This employee is no longer eligible. Refresh the page and select an active Clinic Manager.");
    populateManagerDropdown();
    return;
  }

  clinics.push({
    id: window.RehabStore.createId(),
    name: document.getElementById("clinicName").value.trim(),
    managerName: selectedEmployee
      ? selectedEmployee.name
      : directName,
    managerEmployeeId: selectedEmployee
      ? selectedEmployee.id
      : null,
    managerType: selectedEmployee
      ? "Existing employee"
      : directName
        ? "Direct name entry"
        : "Not assigned",
    phone: document.getElementById("clinicPhone").value.trim(),
    city: document.getElementById("clinicCity").value.trim(),
    address: document.getElementById("clinicAddress").value.trim(),
    status: document.getElementById("clinicStatus").value
  });

  saveClinics();
  clinicForm.reset();
  document.getElementById("clinicCity").value = "Jaipur";

  populateManagerDropdown();
  renderClinics();
});

zoneForm.addEventListener("submit", event => {
  event.preventDefault();

  zones.push({
    id: window.RehabStore.createId(),
    name: document.getElementById("zoneName").value.trim(),
    city: document.getElementById("zoneCity").value.trim(),
    status: document.getElementById("zoneStatus").value
  });

  saveZones();
  zoneForm.reset();
  document.getElementById("zoneCity").value = "Jaipur";

  renderZones();
});

populateManagerDropdown();
renderClinics();
renderZones();
