// ── Configuration ──
const ACCESS_DURATION_SECONDS = 120; // 2 minutes (change as needed)

// Valid credentials (add more as needed)
const VALID_CREDENTIALS = [
  { internId: "120260021", regNo: "30124U50037", name: "Tamizharasan" }
];

// ── State ──
let timerInterval = null;
let secondsLeft = ACCESS_DURATION_SECONDS;

// ── DOM References ──
const loginScreen   = document.getElementById("loginScreen");
const certScreen    = document.getElementById("certScreen");
const loginError    = document.getElementById("loginError");
const timerBar      = document.getElementById("timerBar");
const timerDisplay  = document.getElementById("timerDisplay");
const certCard      = document.getElementById("certCard");
const expiredBox    = document.getElementById("expiredBox");
const logoutBtn     = document.getElementById("logoutBtn");
const studentName   = document.getElementById("studentName");

// ── Login ──
function handleLogin() {
  const internId = document.getElementById("internId").value.trim();
  const regNo    = document.getElementById("regNo").value.trim();

  const match = VALID_CREDENTIALS.find(
    c => c.internId === internId && c.regNo === regNo
  );

  if (!match) {
    loginError.classList.add("show");
    return;
  }

  loginError.classList.remove("show");
  studentName.textContent = match.name;

  // Switch screens
  loginScreen.classList.add("hidden");
  certScreen.classList.remove("hidden");

  // Start timer
  secondsLeft = ACCESS_DURATION_SECONDS;
  updateTimerDisplay();
  startTimer();
}

// Allow pressing Enter in inputs
document.addEventListener("keydown", function (e) {
  if (e.key === "Enter" && !loginScreen.classList.contains("hidden")) {
    handleLogin();
  }
});

// ── Timer ──
function startTimer() {
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    secondsLeft--;
    updateTimerDisplay();

    if (secondsLeft <= 30) {
      timerBar.classList.add("urgent");
    }

    if (secondsLeft <= 0) {
      expireAccess();
    }
  }, 1000);
}

function updateTimerDisplay() {
  const m = Math.floor(secondsLeft / 60);
  const s = secondsLeft % 60;
  timerDisplay.textContent =
    String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
}

function expireAccess() {
  clearInterval(timerInterval);
  timerDisplay.textContent = "00:00";
  timerBar.classList.remove("urgent");
  timerBar.classList.add("ended");

  certCard.classList.add("hidden");
  logoutBtn.classList.add("hidden");
  expiredBox.classList.remove("hidden");
}

// ── Logout ──
function handleLogout() {
  expireAccess();
}

// ── Reset to Login ──
function resetToLogin() {
  clearInterval(timerInterval);

  // Reset UI state
  certCard.classList.remove("hidden");
  logoutBtn.classList.remove("hidden");
  expiredBox.classList.add("hidden");
  timerBar.classList.remove("urgent", "ended");

  // Reset inputs
  document.getElementById("internId").value = "";
  document.getElementById("regNo").value = "";
  loginError.classList.remove("show");

  // Switch screens
  certScreen.classList.add("hidden");
  loginScreen.classList.remove("hidden");
}   