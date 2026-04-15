let vehicles = JSON.parse(localStorage.getItem("vehicles")) || [];

function saveData() {
  localStorage.setItem("vehicles", JSON.stringify(vehicles));
}

// ADD VEHICLE + CLEAR INPUTS
function addVehicle() {
  const plate = document.getElementById("plate");
  const make = document.getElementById("make");
  const model = document.getElementById("model");
  const year = document.getElementById("year");
  const color = document.getElementById("color");
  const damage = document.getElementById("damage");
  const phone = document.getElementById("phone");

  if (!plate.value || !make.value || !color.value) {
    alert("Fill required fields!");
    return;
  }

  const vehicle = {
    id: Date.now(),
    plate: plate.value,
    make: make.value,
    model: model.value,
    year: year.value,
    color: color.value,
    damage: damage.value,
    phone: phone.value,
    status: "parked"
  };

  vehicles.push(vehicle);
  saveData();
  renderVehicles();

  // CLEAR INPUTS
  plate.value = "";
  make.value = "";
  model.value = "";
  year.value = "";
  color.value = "";
  damage.value = "";
  phone.value = "";

  plate.focus();
}

// REQUEST (MULTIPLE SUPPORT)
function requestVehicle() {
  const input = document.getElementById("requestInput").value.toLowerCase();

  const matches = vehicles.filter(v =>
    v.plate.toLowerCase().includes(input) ||
    v.make.toLowerCase().includes(input) ||
    v.color.toLowerCase().includes(input)
  );

  if (matches.length === 0) {
    alert("No vehicle found!");
    return;
  }

  matches.forEach(v => v.status = "requested");
  saveData();
  renderVehicles();
}

// READY
function markReady(id) {
  const car = vehicles.find(v => v.id === id);
  if (car) car.status = "ready";
  saveData();
  renderVehicles();
}

// REMOVE
function removeVehicle(id) {
  vehicles = vehicles.filter(v => v.id !== id);
  saveData();
  renderVehicles();
}

// RENDER
function renderVehicles() {
  const list = document.getElementById("vehicleList");
  const search = document.getElementById("search").value.toLowerCase();

  list.innerHTML = "";

  vehicles
    .filter(v =>
      v.plate.toLowerCase().includes(search) ||
      v.make.toLowerCase().includes(search) ||
      v.color.toLowerCase().includes(search)
    )
    .forEach(v => {
      list.innerHTML += `
        <tr>
          <td>${v.plate}</td>
          <td>${v.make} ${v.model}</td>
          <td>${v.color}</td>
          <td class="status-${v.status}">${v.status}</td>
          <td>
            <button class="btn success" onclick="markReady(${v.id})">Ready</button>
            <button class="btn danger" onclick="removeVehicle(${v.id})">Remove</button>
          </td>
        </tr>
      `;
    });
}

renderVehicles();