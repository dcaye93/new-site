// Filter buttons and search box on the findings page
const rows = document.querySelectorAll("tbody tr");
const buttons = document.querySelectorAll(".filters button");
const box = document.getElementById("find");
let topic = "";

document.querySelector(".filters").hidden = false;
document.querySelector(".search").hidden = false;

function update() {
  const words = box.value.trim().toLowerCase();
  let count = 0;
  rows.forEach(row => {
    const show = (!topic || row.dataset.topic === topic) && row.textContent.toLowerCase().includes(words);
    row.hidden = !show;
    if (show) count++;
  });
  document.getElementById("shown").textContent = topic || words ? "Showing " + count + " of " + rows.length + " findings" : "";
}

buttons.forEach(button => button.addEventListener("click", () => {
  topic = button.dataset.topic;
  buttons.forEach(b => b.setAttribute("aria-pressed", b === button));
  update();
}));
box.addEventListener("input", update);
