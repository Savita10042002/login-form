// ==============================
// Select Elements
// ==============================

const container = document.querySelector(".cont");
const registerBtn = document.querySelector(".register-btn");
const loginBtn = document.querySelector(".login-btn");

// ==============================
// Register Button Click
// ==============================

registerBtn.addEventListener("click", () => {
  container.classList.add("active");
});

// ==============================
// Login Button Click
// ==============================

loginBtn.addEventListener("click", () => {
  container.classList.remove("active");
});
