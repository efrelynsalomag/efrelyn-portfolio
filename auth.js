// ================= LOGIN / REGISTER =================
const loginSection = document.getElementById('loginSection');
const registerSection = document.getElementById('registerSection');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const loginMessage = document.getElementById('loginMessage');
const registerMessage = document.getElementById('registerMessage');

const showRegister = document.getElementById('showRegister');
const showLogin = document.getElementById('showLogin');

let users = [];

// Show Register Form
showRegister.addEventListener('click', e => {
    e.preventDefault();
    loginSection.style.display = 'none';
    registerSection.style.display = 'block';
    loginMessage.textContent = '';
});

// Show Login Form
showLogin.addEventListener('click', e => {
    e.preventDefault();
    registerSection.style.display = 'none';
    loginSection.style.display = 'block';
    registerMessage.textContent = '';
});

// Registration
registerForm.addEventListener('submit', e => {
    e.preventDefault();

    const name = document.getElementById('regName').value.trim();
    const username = document.getElementById('regUsername').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPassword').value.trim();

    const userExists = users.some(user => user.username === username || user.email === email);
    if(userExists){
        registerMessage.textContent = "Username or Email already exists!";
        registerMessage.style.color = "red";
        return;
    }

    users.push({ name, username, email, password });
    registerMessage.textContent = "Registration successful! Please login.";
    registerMessage.style.color = "green";

    registerForm.reset();

    setTimeout(() => {
        registerSection.style.display = 'none';
        loginSection.style.display = 'block';
        registerMessage.textContent = '';
    }, 1500);
});

// Login
loginForm.addEventListener('submit', e => {
    e.preventDefault();

    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value.trim();

    const user = users.find(u => u.username === username && u.password === password);

    if(user){
        loginMessage.textContent = '';
        loginForm.reset();
        window.location.href = "home.html"; 
    } else {    
        loginMessage.textContent = 'Invalid username or password!';
        loginMessage.style.color = 'red';
    }
});

// Logout
const logoutBtn = document.getElementById("logoutBtn");
if(logoutBtn){
    logoutBtn.addEventListener("click", () => {
        alert("You have been logged out.");
    });
}
