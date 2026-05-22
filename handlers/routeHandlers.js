const fs = require("node:fs/promises");
const path = require("node:path");
const sendResponse = require("../utils/sendResponse.js");

const LOG_FILE = path.join(__dirname, "..", "purchases.log");

async function handlePost(req, res) {
  const body = await new Promise((resolve) => {
    let data = "";
    req.on("data", (chunk) => (data += chunk));
    req.on("end", () => resolve(JSON.parse(data)));
  });

  const { amount, pricePerOz } = body;
  const goldSold = (amount / pricePerOz).toFixed(4);
  const line = `${new Date().toISOString()}, amount paid: £${amount}, price per Oz: £${pricePerOz}, gold sold: ${goldSold} Oz\n`;

  await fs.appendFile(LOG_FILE, line, "utf8");
  sendResponse(res, 200, "application/json", JSON.stringify({ goldSold }));
}

module.exports = {
  handlePost
}