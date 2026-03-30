const fmt = (n) =>
  "₹" + Number(n).toLocaleString("en-IN", { maximumFractionDigits: 2 });

function calculate() {
  const bill = parseFloat(document.getElementById("bill").value) || 0;
  const tipPct = parseFloat(document.getElementById("tip").value) || 0;
  const people = parseInt(document.getElementById("people").value, 10) || 1;

  const tipAmt = (bill * tipPct) / 100;
  const total = bill + tipAmt;
  const perPerson = total / people;

  document.getElementById("tipAmt").textContent = fmt(tipAmt);
  document.getElementById("total").textContent = fmt(total);
  document.getElementById("perPerson").textContent = fmt(perPerson);
  document.getElementById("result").hidden = false;
}

document.getElementById("calc").addEventListener("click", calculate);
calculate();
