const connectionStatus = document.getElementById("connection-status");
const priceDisplay = document.getElementById("price-display");

const BASE_PRICE = 1923.45;

function getNextPrice(current) {
  const change = (Math.random() - 0.5) * 2;
  return (current + change).toFixed(2);
}

function updatePrice() {
  const current = parseFloat(priceDisplay.textContent.replace(",", ""));
  priceDisplay.textContent = getNextPrice(isNaN(current) ? BASE_PRICE : current);
}

function updateConnectionStatus() {
  if (navigator.onLine) {
    connectionStatus.textContent = "Live prices 🟢";
  } else {
    connectionStatus.textContent = "Disconnected 🔴";
  }
}

window.addEventListener("online", updateConnectionStatus);
window.addEventListener("offline", updateConnectionStatus);

updateConnectionStatus();
updatePrice();
setInterval(updatePrice, 2000);

const form = document.querySelector("form");
const dialog = document.querySelector("dialog");
const investmentSummary = document.getElementById("investment-summary");
const dialogCloseBtn = dialog.querySelector("button");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const amount = parseFloat(document.getElementById("investment-amount").value);
  const pricePerOz = parseFloat(priceDisplay.textContent);

  const res = await fetch("/api/purchases", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ amount, pricePerOz }),
  });

  const { goldSold } = await res.json();

  investmentSummary.textContent = `You just bought ${goldSold} ounces (ozt) for £${amount}. You will receive documentation shortly.`;
  dialog.showModal();
});

dialogCloseBtn.addEventListener("click", () => dialog.close());
