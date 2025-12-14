let users = JSON.parse(localStorage.getItem("users")) || [];
let currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;

function signup() {
  const name = suName.value.trim();
  const email = suEmail.value.trim();
  const pass = suPass.value.trim();

  if (!name || !email || !pass) {
    alert("All fields required");
    return;
  }

  if (users.find(u => u.email === email)) {
    alert("User already exists");
    return;
  }

  users.push({
    name,
    email,
    pass,
    orders: []
  });

  localStorage.setItem("users", JSON.stringify(users));
  alert("Account created. Now login.");
}

function login() {
  const email = liEmail.value.trim();
  const pass = liPass.value.trim();

  const user = users.find(u => u.email === email && u.pass === pass);

  if (!user) {
    alert("Invalid credentials");
    return;
  }

  localStorage.setItem("currentUser", JSON.stringify(user));
  window.location.href = "profile.html";
}
