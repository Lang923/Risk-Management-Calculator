let selectedType = "BUY";

function selectType(type, element) {
    selectedType = type;
    const buttons = document.querySelectorAll(".type-btn");
    buttons.forEach(btn => btn.classList.remove("buy-active", "sell-active"));

    if (type === "BUY") element.classList.add("buy-active");
    else element.classList.add("sell-active");
}

function calculate() {
    let balance = parseFloat(document.getElementById("balance").value);
    let open = parseFloat(document.getElementById("openPrice").value);
    let sl = parseFloat(document.getElementById("slPrice").value);
    let tp = parseFloat(document.getElementById("tpPrice").value);
    let riskPercent = parseFloat(document.getElementById("riskPercent").value);

    // TF GOLD PIP STANDARD
    let tfPip = 0.10;          // 1 TF pip = 0.10 price
    let pipValue = 10;         // $10 per pip per 1 lot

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
