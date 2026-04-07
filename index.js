// مرحله ها
const loginStep = document.getElementById("loginStep");
const movieStep = document.getElementById("movieStep");
const splitStep = document.getElementById("splitStep");
const resultStep = document.getElementById("resultStep");

// پیام ها
const loginMsg = document.getElementById("loginMsg");
const movieMsg = document.getElementById("movieMsg");
const splitMsg = document.getElementById("splitMsg");

// نتایج
let accessLevel, ticketCost, snackCost, discount, subtotal, total, perPerson;
let userName, movieTypeVal, ticketsVal;

// شروع با مرحله login
loginStep.classList.add("active");

function login() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if ((username === "admin" || username === "guest") && password === "0000") {
    accessLevel = (username === "admin") ? "full" : "limited";
    loginStep.classList.remove("active");
    movieStep.classList.add("active");
  } else {
    loginMsg.textContent = "Invalid login. Try again.";
  }
}

function calculateSubtotal() {
  userName = document.getElementById("name").value.trim();
  movieTypeVal = document.getElementById("movieType").value;
  ticketsVal = Number(document.getElementById("tickets").value);
  const snackChecked = document.getElementById("snack").checked;

  if (!userName || !movieTypeVal || !ticketsVal || ticketsVal <= 0) {
    movieMsg.textContent = "Please fill all fields correctly.";
    return;
  }

  switch (movieTypeVal) {
    case "standard": ticketCost = 5 * ticketsVal; break;
    case "3D": ticketCost = 7 * ticketsVal; break;
    case "IMAX": ticketCost = 10 * ticketsVal; break;
    default: ticketCost = 0;
  }

  snackCost = snackChecked ? 3 * ticketsVal : 0;
  discount = (ticketsVal > 3) ? (ticketCost + snackCost) * 0.15 : 0;
  subtotal = ticketCost + snackCost - discount;

  movieStep.classList.remove("active");
  splitStep.classList.add("active");
}

function finalize() {
  const people = Number(document.getElementById("people").value);
  const feeType = document.getElementById("serviceFee").value;

  if (!people || !feeType) {
    splitMsg.textContent = "Please select split and service fee.";
    return;
  }

  let feePercent = 0;
  if (feeType === "small") feePercent = 0.05;
  if (feeType === "high") feePercent = 0.10;

  const serviceFee = subtotal * feePercent;
  total = subtotal + serviceFee;
  perPerson = total / people;

  splitStep.classList.remove("active");
  resultStep.classList.add("active");

  document.getElementById("result").innerHTML = `
    <p>Hello <strong>${userName}</strong>! (Access: ${accessLevel})</p>
    <p>Movie: <strong>${movieTypeVal}</strong></p>
    <p>Tickets: ${ticketsVal} × $${ticketCost / ticketsVal} = $${ticketCost}</p>
    <p>Snacks: $${snackCost}</p>
    <p>Discount: $${discount.toFixed(2)}</p>
    <p>Service Fee: $${serviceFee.toFixed(2)}</p>
    <hr>
    <p>Total: <strong>$${total.toFixed(2)}</strong></p>
    <p>Each person pays: <strong>$${perPerson.toFixed(2)}</strong></p>
  `;
}

function resetApp() {
  resultStep.classList.remove("active");
  loginStep.classList.add("active");

  // ریست فرم ها
  document.getElementById("username").value = "";
  document.getElementById("password").value = "";
  document.getElementById("name").value = "";
  document.getElementById("movieType").value = "";
  document.getElementById("tickets").value = "";
  document.getElementById("snack").checked = false;
  document.getElementById("people").value = "";
  document.getElementById("serviceFee").value = "";

  loginMsg.textContent = "";
  movieMsg.textContent = "";
  splitMsg.textContent = "";
}