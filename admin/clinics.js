// REHAB+ CLINIC MANAGEMENT
// Temporary browser-only prototype.
// Not suitable for real patient or employee records.

const clinicForm = document.getElementById("clinicForm");
const zoneForm = document.getElementById("zoneForm");

const clinicList = document.getElementById("clinicList");
const zoneList = document.getElementById("zoneList");

let clinics = [];
let zones = [];

function renderClinics() {
  clinicList.innerHTML = "";

  clinics.forEach((clinic, index) => {
    const card = document.createElement("div");
    card.className = "record";

    const name = document.createElement("strong");
    name.textContent = clinic.name;

    const details = document.createElement("p");
    details.textContent =
      `${clinic.city} | ${clinic.status} | Manager: ${clinic.manager || "Not assigned"}`;

    const address = document.createElement("p");
    address.textContent = clinic.address || "Address not entered";

    const remove = document.createElement("button");
    remove.className = "primary-btn";
    remove.textContent = "Remove demo record";

    remove.addEventListener("click", () => {
      clinics.splice(index, 1);
      renderClinics();
    });

    card.append(name, details, address, remove);
    clinicList.appendChild(card);
  });

  document.querySelectorAll(".stat-card h3")[0].textContent =
    clinics.length;
}

function renderZones() {
  zoneList.innerHTML = "";

  zones.forEach((zone, index) => {
    const card = document.createElement("div");
    card.className = "record";

    const name = document.createElement("strong");
    name.textContent = zone.name;

    const details = document.createElement("p");
    details.textContent = `${zone.city} | ${zone.status}`;

    const remove = document.createElement("button");
    remove.className = "primary-btn";
    remove.textContent = "Remove demo zone";

    remove.addEventListener("click", () => {
      zones.splice(index, 1);
      renderZones();
    });

    card.append(name, details, remove);
    zoneList.appendChild(card);
  });

  document.querySelectorAll(".stat-card h3")[1].textContent =
    zones.length;
}

clinicForm.addEventListener("submit", (event) => {
  event.preventDefault();

  clinics.push({
    name: document.getElementById("clinicName").value.trim(),
    manager: document.getElementById("clinicManager").value.trim(),
    phone: document.getElementById("clinicPhone").value.trim(),
    city: document.getElementById("clinicCity").value.trim(),
    address: document.getElementById("clinicAddress").value.trim(),
    status: document.getElementById("clinicStatus").value
  });

  clinicForm.reset();
  document.getElementById("clinicCity").value = "Jaipur";

  renderClinics();
});

zoneForm.addEventListener("submit", (event) => {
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
