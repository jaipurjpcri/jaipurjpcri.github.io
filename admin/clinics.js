// REHAB+ CLINIC MANAGEMENT
// Browser-only prototype. No real employee accounts yet.

const clinicForm = document.getElementById("clinicForm");
const zoneForm = document.getElementById("zoneForm");
const clinicList = document.getElementById("clinicList");
const zoneList = document.getElementById("zoneList");

let clinics = [];
let zones = [];

function makeButton(label, action) {
  const button = document.createElement("button");
  button.className = "primary-btn";
  button.textContent = label;
  button.type = "button";
  button.addEventListener("click", action);
  return button;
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
      `Manager: ${clinic.manager || "Not assigned"} (${clinic.managerType || "Pending"})`;

    const address = document.createElement("p");
    address.textContent = clinic.address || "Address not entered";

    const edit = makeButton("Edit clinic", () => {
      const name = prompt("Clinic name:", clinic.name);
      if (name === null) return;
      if (!name.trim()) return alert("Clinic name is required.");

      const managerName = prompt(
        "Manager name (existing employee or new manager):",
        clinic.manager
      );
      if (managerName === null) return;

      const managerType = prompt(
        "Enter 'Existing employee' or 'New manager':",
        clinic.managerType || "New manager"
      );
      if (managerType === null) return;

      clinic.name = name.trim();
      clinic.manager = managerName.trim();
      clinic.managerType = managerType.trim();

      renderClinics();
    });

    const toggle = makeButton(
      clinic.status === "Active" ? "Deactivate" : "Activate",
      () => {
        clinic.status =
          clinic.status === "Active" ? "Inactive" : "Active";
        renderClinics();
      }
    );

    card.append(title, details, manager, address, edit, toggle);
    clinicList.appendChild(card);
  });

  document.querySelectorAll(".stat-card h3")[0].textContent =
    clinics.length;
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

    const edit = makeButton("Edit zone", () => {
      const name = prompt("Service area:", zone.name);
      if (name === null) return;
      if (!name.trim()) return alert("Area name is required.");

      const city = prompt("City:", zone.city);
      if (city === null) return;

      zone.name = name.trim();
      zone.city = city.trim();
      renderZones();
    });

    const toggle = makeButton(
      zone.status === "Active" ? "Pause zone" : "Activate zone",
      () => {
        zone.status =
          zone.status === "Active" ? "Paused" : "Active";
        renderZones();
      }
    );

    card.append(title, details, edit, toggle);
    zoneList.appendChild(card);
  });

  document.querySelectorAll(".stat-card h3")[1].textContent =
    zones.length;
}

clinicForm.addEventListener("submit", event => {
  event.preventDefault();

  const manager = document.getElementById("clinicManager").value.trim();

  clinics.push({
    name: document.getElementById("clinicName").value.trim(),
    manager: manager,
    managerType: manager ? "New manager" : "Not assigned",
    phone: document.getElementById("clinicPhone").value.trim(),
    city: document.getElementById("clinicCity").value.trim(),
    address: document.getElementById("clinicAddress").value.trim(),
    status: document.getElementById("clinicStatus").value
  });

  clinicForm.reset();
  document.getElementById("clinicCity").value = "Jaipur";
  renderClinics();
});

zoneForm.addEventListener("submit", event => {
  event.preventDefault();

  zones.push({
    name: document.getElementById("zoneName").value.trim(),
    city: document.getElementById("zoneCity").value.trim(),
    status: document.getElementById("zoneStatus").value
  });

  zoneForm.reset();
  document.getElementById("zoneCity").value = "Jaipur";
  renderZones();
});

renderClinics();
renderZones();
