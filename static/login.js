// =================== ELEMENTS ===================
const signUpButton = document.getElementById('signUp');
const signInButton = document.getElementById('signIn');
const container = document.getElementById('container');

const loginForm = document.getElementById('loginForm');
const passwordInput = document.getElementById('passwordInput');
const feedbackMessage = document.getElementById('feedbackMessage');

const signupForm = document.getElementById('signupForm');
const signupName = document.getElementById('signupName');
const signupEmail = document.getElementById('signupEmail');
const signupPassword = document.getElementById('signupPassword');
const signupConfirm = document.getElementById('signupConfirm');
const signupMessage = document.getElementById('signupMessage');

// =================== PANEL SWITCH ===================
signUpButton.addEventListener('click', () => container.classList.add("right-panel-active"));
signInButton.addEventListener('click', () => container.classList.remove("right-panel-active"));

// =================== PASSWORD TOGGLES ===================
document.getElementById('toggleLoginPassword').addEventListener('click', () => {
  const type = passwordInput.type === 'password' ? 'text' : 'password';
  passwordInput.type = type;
  document.getElementById('toggleLoginPassword').textContent = type === 'password' ? '👁️' : '🙈';
});

document.getElementById('toggleSignupPassword').addEventListener('click', () => {
  const type = signupPassword.type === 'password' ? 'text' : 'password';
  signupPassword.type = type;
  document.getElementById('toggleSignupPassword').textContent = type === 'password' ? '👁️' : '🙈';
});

document.getElementById('toggleSignupConfirm').addEventListener('click', () => {
  const type = signupConfirm.type === 'password' ? 'text' : 'password';
  signupConfirm.type = type;
  document.getElementById('toggleSignupConfirm').textContent = type === 'password' ? '👁️' : '🙈';
});

// =================== LOGIN FORM ===================
loginForm.addEventListener('submit', (e) => {
  if (passwordInput.value.length < 8) {
    e.preventDefault();
    feedbackMessage.textContent = 'Password is too short!';
    feedbackMessage.classList.add('text-red-500');
    feedbackMessage.classList.remove('text-green-500');
    loginForm.classList.add('shake');
    setTimeout(() => loginForm.classList.remove('shake'), 500);
  } else {
    feedbackMessage.classList.remove('text-red-500');
    feedbackMessage.classList.add('text-green-500');
  }
});

// =================== SIGNUP FORM ===================
signupForm.addEventListener('submit', (e) => {
  const name = signupName.value.trim();
  const pass = signupPassword.value;
  const confirm = signupConfirm.value;

  if (!name || pass.length < 8 || pass !== confirm) {
    e.preventDefault();
    signupMessage.textContent = 'Fix the errors!';
    signupMessage.className = 'h-6 text-sm text-red-500';
    signupForm.classList.add('shake');
    setTimeout(() => signupForm.classList.remove('shake'), 500);
  }
});

function showToast(message, type = "info", duration = 4000) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.textContent = message;

  toast.className = `
    inline-block px-4 py-3 rounded-lg shadow-lg text-white font-medium
    ${type === 'error' ? 'bg-red-500' : type === 'success' ? 'bg-green-500' : 'bg-blue-500'}
    opacity-0 transform translate-y-4 transition-all duration-300 break-words
  `;

  toast.style.minWidth = "150px";        // ensures visible width
  toast.style.maxWidth = "350px";        // caps width
  toast.style.whiteSpace = "normal";     // wrap text
  toast.style.textAlign = "center";      // center text

  container.appendChild(toast);

  // Animate in
  requestAnimationFrame(() => {
    toast.classList.remove('opacity-0', 'translate-y-4');
    toast.classList.add('opacity-100', 'translate-y-0');
  });

  // Animate out
  setTimeout(() => {
    toast.classList.remove('opacity-100', 'translate-y-0');
    toast.classList.add('opacity-0', 'translate-y-4');
    toast.addEventListener('transitionend', () => toast.remove());
  }, duration);
}


// =================== FLASHED MESSAGES ===================
document.addEventListener("DOMContentLoaded", () => {
    const flashData = document.getElementById("flash-data");
    if(!flashData) return;

    let flashedMessages = [];
    try{
        flashedMessages = JSON.parse(flashData.dataset.messages || "[]");
    } catch(e){
        console.error("Failed to parse flash messages:", e);
        return;
    }

    if(flashedMessages.length > 0){
        flashedMessages.forEach(f => showToast(f[1], f[0])); 
        // f[0] = category, f[1] = message from Flask
    }
});

