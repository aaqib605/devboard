const $ = (selector) => document.querySelector(selector);

const userName = "Aarav";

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
