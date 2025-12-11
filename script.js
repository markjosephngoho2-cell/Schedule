let scheduleList = document.getElementById("scheduleList");
let scheduleForm = document.getElementById("scheduleForm");

let schedules = JSON.parse(localStorage.getItem("schedules")) || [];

renderSchedules();

scheduleForm.addEventListener("submit", function (e) {
  e.preventDefault();

  let subject = document.getElementById("subject").value;
  let time = document.getElementById("time").value;
  let day = document.getElementById("day").value;
  let room = document.getElementById("room").value;

  let newSchedule = {
    id: Date.now(),
    subject,
    time,
    day,
    room
  };

  schedules.push(newSchedule);
  localStorage.setItem("schedules", JSON.stringify(schedules));

  renderSchedules();
  scheduleForm.reset();
});

function renderSchedules() {
  scheduleList.innerHTML = "";

  schedules.forEach(item => {
    let card = document.createElement("div");
    card.className = "schedule-card";

    card.innerHTML = `
      <strong>${item.subject}</strong><br>
      Time: ${item.time}<br>
      Day: ${item.day}<br>
      Room: ${item.room || "N/A"}
      <button class="delete-btn" onclick="deleteSchedule(${item.id})">Delete</button>
    `;

    scheduleList.appendChild(card);
  });
}

function deleteSchedule(id) {
  schedules = schedules.filter(item => item.id !== id);
  localStorage.setItem("schedules", JSON.stringify(schedules));
  renderSchedules();
}

// Register service worker
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js");
}
