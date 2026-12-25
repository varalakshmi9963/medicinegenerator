window.MediAuth = (() => {
  let signupMode = false;
  let currentUser = null;

  const elements = {
    authLayout: document.getElementById("authLayout"),
    appLayout: document.getElementById("appLayout"),
    authForm: document.getElementById("authForm"),
    authTitle: document.getElementById("authTitle"),
    authSubmit: document.getElementById("authSubmit"),
    authToggle: document.getElementById("authToggle"),
    authPrompt: document.getElementById("authPrompt"),
    confirmField: document.getElementById("confirmField"),
    authError: document.getElementById("authError"),
    username: document.getElementById("username"),
    password: document.getElementById("password"),
    confirmPassword: document.getElementById("confirmPassword"),
    currentUser: document.getElementById("currentUser")
  };

  function getUsers() {
    return JSON.parse(localStorage.getItem("mediguide_users") || "[]");
  }

  function saveUsers(users) {
    localStorage.setItem("mediguide_users", JSON.stringify(users));
  }

  function hashPassword(value) {
    let hash = 0;
    for (let i = 0; i < value.length; i++) {
      hash = ((hash << 5) - hash) + value.charCodeAt(i);
      hash |= 0;
    }
    return hash.toString();
  }

  function login(username) {
    currentUser = username;
    sessionStorage.setItem("mediguide_current_user", username);
    elements.currentUser.textContent = username;
    elements.authLayout.classList.add("hidden");
    elements.appLayout.classList.remove("hidden");
    elements.authError.textContent = "";
    elements.password.value = "";
    elements.confirmPassword.value = "";
    if (window.MediApp) window.MediApp.start();
  }

  elements.authToggle.addEventListener("click", () => {
    signupMode = !signupMode;
    elements.authTitle.textContent = signupMode ? "Create account" : "Welcome back";
    elements.authSubmit.textContent = signupMode ? "Create account" : "Login";
    elements.authPrompt.textContent = signupMode ? "Already registered?" : "New here?";
    elements.authToggle.textContent = signupMode ? "Login" : "Create account";
    elements.confirmField.classList.toggle("hidden", !signupMode);
    elements.password.autocomplete = signupMode ? "new-password" : "current-password";
    elements.authError.textContent = "";
  });

  elements.authForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const username = elements.username.value.trim();
    const password = elements.password.value;
    const users = getUsers();

    if (username.length < 3) {
      elements.authError.textContent = "Username must contain at least 3 characters.";
      return;
    }
    if (password.length < 6) {
      elements.authError.textContent = "Password must contain at least 6 characters.";
      return;
    }

    if (signupMode) {
      if (password !== elements.confirmPassword.value) {
        elements.authError.textContent = "Passwords do not match.";
        return;
      }
      if (users.some((user) => user.username.toLowerCase() === username.toLowerCase())) {
        elements.authError.textContent = "This username is already registered.";
        return;
      }
      users.push({ username, passwordHash: hashPassword(password) });
      saveUsers(users);
      login(username);
    } else {
      const user = users.find((item) => item.username.toLowerCase() === username.toLowerCase());
      if (!user || user.passwordHash !== hashPassword(password)) {
        elements.authError.textContent = "Invalid username or password.";
        return;
      }
      login(username);
    }
  });

  document.getElementById("logoutBtn").addEventListener("click", () => {
    currentUser = null;
    sessionStorage.removeItem("mediguide_current_user");
    elements.appLayout.classList.add("hidden");
    elements.authLayout.classList.remove("hidden");
  });

  const existingSession = sessionStorage.getItem("mediguide_current_user");
  if (existingSession) login(existingSession);

  return {
    getCurrentUser: () => currentUser
  };
})();
