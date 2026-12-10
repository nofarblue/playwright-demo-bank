// DemoBank client logic. Everything is client-side and in-memory - this is
// a demo app for exercising Playwright tests, not a real banking system.
const DEMO_USERNAME = "jsmith@demo.io";
const DEMO_PASSWORD = "Demo123!";

const submitBtn = document.getElementById("submit");
if (submitBtn) {
  submitBtn.addEventListener("click", () => {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const errorEl = document.getElementById("error");

    if (username === DEMO_USERNAME && password === DEMO_PASSWORD) {
      errorEl.textContent = "";
      window.location.href = "/dashboard.html";
    } else {
      errorEl.textContent = "Invalid username or password.";
    }
  });
}

const logoutBtn = document.getElementById("logout");
if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    window.location.href = "/index.html";
  });
}

const addApprovalBtn = document.getElementById("add-approval");
if (addApprovalBtn) {
  addApprovalBtn.addEventListener("click", () => {
    const input = document.querySelector(".new-approval");
    const text = input.value.trim();
    if (!text) return;

    const list = document.getElementById("approval-list");
    const item = document.createElement("li");
    item.setAttribute("data-testid", "approval-item");
    item.innerHTML = `<input type="checkbox" class="toggle" /><span>${text}</span>`;
    list.appendChild(item);
    input.value = "";
  });

  document.getElementById("approval-list").addEventListener("change", (event) => {
    if (event.target.classList.contains("toggle")) {
      event.target.closest("li").classList.toggle("completed", event.target.checked);
    }
  });
}
