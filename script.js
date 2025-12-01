let selectedType = "BUY";

function selectType(type) {
  const buyBtn = document.querySelector(".type-btn:nth-child(1)");
  const sellBtn = document.querySelector(".type-btn:nth-child(2)");

  // Reset class
  buyBtn.classList.remove("buy-active", "sell-active");
  sellBtn.classList.remove("buy-active", "sell-active");

  // Apply active color
  if (type === "BUY") {
    buyBtn.classList.add("buy-active");
  } else {
    sellBtn.classList.add("sell-active");
  }

  // Set hidden value if needed
  selectedType = type;
}

function calculate() {
  let balance = parseFloat(document.getElementById("balance").value);
  let open = parseFloat(document.getElementById("openPrice").value);
  let sl = parseFloat(document.getElementById("slPrice").value);
  let tp = parseFloat(document.getElementById("tpPrice").value);
  let riskPercent = parseFloat(document.getElementById("riskPercent").value);

  // TF GOLD PIP STANDARD
  let tfPip = 0.1; // 1 TF pip = 0.10 price
  let pipValue = 10; // $10 per pip per 1 lot

  let slPips, tpPips;

  if (selectedType === "BUY") {
    slPips = Math.abs(open - sl) / tfPip;
    tpPips = Math.abs(tp - open) / tfPip;
  } else {
    slPips = Math.abs(sl - open) / tfPip;
    tpPips = Math.abs(open - tp) / tfPip;
  }

  // Money Risk
  let moneyRisk = balance * (riskPercent / 100);

  // LOT TF (floor 2 decimal)
  let rawLot = moneyRisk / (slPips * pipValue);
  let lot = Math.floor(rawLot * 100) / 100;

  // Nett Results
  let nettSL = -slPips * lot * pipValue;
  let nettTP = tpPips * lot * pipValue;

  // Output
  document.getElementById("slPips").innerText = slPips.toFixed(0);
  document.getElementById("tpPips").innerText = tpPips.toFixed(0);
  document.getElementById("lotSize").innerText = lot.toFixed(2);
  document.getElementById("nettSL").innerText = "$" + nettSL.toFixed(2);
  document.getElementById("nettTP").innerText = "$" + nettTP.toFixed(2);

  document.getElementById("resultBox").style.display = "block";
}
