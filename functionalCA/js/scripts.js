const loginTab = document.getElementById('loginTab');
const signupTab = document.getElementById('signupTab');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');
const signupPassword = document.getElementById('signupPassword');
const confirmPassword = document.getElementById('confirmPassword');
const passwordFeedback = document.getElementById('passwordFeedback');

loginTab.addEventListener('click', () => {
  loginTab.classList.add('active');
  signupTab.classList.remove('active');
  loginForm.classList.add('active');
  signupForm.classList.remove('active');
});

signupTab.addEventListener('click', () => {
  signupTab.classList.add('active');
  loginTab.classList.remove('active');
  signupForm.classList.add('active');
  loginForm.classList.remove('active');
});

// Password strength and match check
function checkPasswordStrength(password) {
  const strongRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
  if (!strongRegex.test(password)) {
    return "Password must be at least 8 characters and include uppercase, lowercase, number, and special character.";
  }
  return "";
}

function validatePasswords() {
  const password = signupPassword.value;
  const confirm = confirmPassword.value;
  let message = checkPasswordStrength(password);
  if (!message && password !== confirm) {
    message = "Passwords do not match.";
  }
  passwordFeedback.textContent = message;
  return message === "";
}

signupPassword.addEventListener('input', validatePasswords);
confirmPassword.addEventListener('input', validatePasswords);

signupForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (validatePasswords()) {
    alert('Signup successful!');
  }
});

loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Login successful!');
});

const genderSelect = document.getElementById('gender');

function validateSignupForm() {
  const genderValid = genderSelect.value !== "";
  const passwordValid = validatePasswords();
  return genderValid && passwordValid;
}

signupForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (validateSignupForm()) {
    alert(`Signup successful! Gender: ${genderSelect.value}`);
  } else {
    alert('Please complete all fields correctly.');
  }
});



// Optional: Handle "Remember me"
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const remember = document.getElementById('rememberMe').checked;
  alert(`Login successful! Remember me: ${remember ? 'Yes' : 'No'}`);
});

// Show/hide password toggle
document.querySelectorAll('.toggle-password').forEach(icon => {
  icon.addEventListener('click', () => {
    const targetId = icon.getAttribute('data-target');
    const input = document.getElementById(targetId);
    const isHidden = input.type === 'password';
    input.type = isHidden ? 'text' : 'password';
    icon.classList.toggle('fa-eye');
    icon.classList.toggle('fa-eye-slash');
  });
});

// Password validation

function checkPasswordStrength(password) {
  const strongRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
  if (!strongRegex.test(password)) {
    return "Password must be at least 8 characters and include uppercase, lowercase, number, and symbol.";
  }
  return "";
}

function validatePasswords() {
  const password = signupPassword.value;
  const confirm = confirmPassword.value;
  let message = checkPasswordStrength(password);
  if (!message && password !== confirm) {
    message = "Passwords do not match.";
  }
  passwordFeedback.textContent = message;
  return message === "";
}

signupPassword.addEventListener('input', validatePasswords);
confirmPassword.addEventListener('input', validatePasswords);

// Signup form storage
signupForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (validatePasswords() && genderSelect.value !== "") {
    const username = signupForm.querySelector('input[type="text"]').value;
    const email = signupForm.querySelector('input[type="email"]').value;
    const password = signupPassword.value;
    const gender = genderSelect.value;

    const userData = { username, email, password, gender };
    localStorage.setItem('user_' + email, JSON.stringify(userData));
    alert('Signup successful! Your data is saved locally.');
    signupForm.reset();
    passwordFeedback.textContent = "";
  } else {
    alert('Please complete all fields correctly.');
  }
});

// Login form storage
loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = loginForm.querySelector('input[type="email"]').value;
  const password = loginForm.querySelector('input[type="password"]').value;
  const remember = document.getElementById('rememberMe').checked;

  const storedUser = localStorage.getItem('user_' + email);
  if (storedUser) {
    const user = JSON.parse(storedUser);
    if (user.password === password) {
      if (remember) {
        localStorage.setItem('rememberedUser', email);
      } else {
        localStorage.removeItem('rememberedUser');
      }
      alert(`Login successful! Welcome back, ${user.username}`);
    } else {
      alert('Incorrect password.');
    }
  } else {
    alert('No account found with that email.');
  }
});

window.addEventListener('DOMContentLoaded', () => {
  const rememberedEmail = localStorage.getItem('rememberedUser');
  if (rememberedEmail) {
    loginForm.querySelector('input[type="email"]').value = rememberedEmail;
    document.getElementById('rememberMe').checked = true;
  }
});