const $ = (selector) => document.querySelector(selector);

const userName = "Aaqib";

function tick() {
  const now = new Date();

  const hour = now.getHours();

  const part = hour < 12 ? "morning" : hour < 18 ? "afternoon" : "evening";

  $("#hello").textContent = `Good ${part}, ${userName}. What’s next?`;

  $("time").textContent =
    now.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
    }) +
    " · " +
    now.toLocaleTimeString("en-GB");
}

tick();

setInterval(tick, 1000);

const tasks = JSON.parse(localStorage.getItem("az.tasks") || "[]");

$("form").onsubmit = (event) => {
  event.preventDefault();

  const field = $("#task-title");
  const dateField = $("#task-date");

  const title = field.value.trim();
  const due = dateField.value;

  if (!title || !due) return;

  tasks.push({
    title,
    due,
    done: false,
  });

  field.value = "";
  dateField.value = "";

  render();
};

function render() {
  const done = tasks.filter((task) => task.done).length;

  $("#count").textContent = `${done} of ${tasks.length} complete`;
  $("ul").replaceChildren();

  $("#empty").hidden = tasks.length > 0;

  tasks.forEach((task, index) => {
    const row = document.createElement("li");

    const label = document.createElement("label");

    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = task.done;
    box.onchange = () => {
      task.done = box.checked;
      render();
    };

    const name = document.createElement("span");
    name.textContent = task.title;

    label.append(box, name);

    if (task.due) {
      const deadline = document.createElement("small");
      deadline.className = "deadline";

      const [year, month, day] = task.due.split("-").map(Number);
      const formatted = new Date(year, month - 1, day).toLocaleDateString(
        "en-GB",
        { day: "numeric", month: "short" ,year: "numeric"}
      );

      deadline.textContent = `Due ${formatted}`;
      label.append(deadline);
    }

    const remove = document.createElement("button");
    remove.textContent = "Delete";
    remove.onclick = () => {
      tasks.splice(index, 1);
      render();
    };

    row.append(label, remove);

    $("ul").append(row);
  });

  localStorage.setItem("az.tasks", JSON.stringify(tasks));
}

render();

function applyTheme(dark) {
  document.body.classList.toggle("dark", dark);

  $("#theme").textContent = dark ? "Light mode" : "Dark mode";

  localStorage.setItem("az.dark", String(dark));
}

applyTheme(localStorage.getItem("az.dark") === "true");

$("#theme").onclick = () => {
  applyTheme(!document.body.classList.contains("dark"));
};