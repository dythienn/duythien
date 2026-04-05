// Username validation
function validateUsername() {
  const username = document.getElementById('username').value.trim();
  const regex = /^[a-zA-Z0-9_]{3,20}$/;

  if (!regex.test(username)) {
    document.getElementById('username').classList.add('invalid');
  } else {
    document.getElementById('username').classList.remove('invalid');
  }
}

// Email validation
function validateEmail() {
  const email = document.getElementById('email').value.trim();
  // Strict email validation: must include valid local part, @, domain name, and extension
  const regex = /^[a-zA-Z0-9._%-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if (!regex.test(email) || email.indexOf('..') !== -1 || email.startsWith('.') || email.endsWith('.')) {
    document.getElementById('email').classList.add('invalid');
  } else {
    document.getElementById('email').classList.remove('invalid');
  }
}

// Password validation
function validatePassword() {
  const password = document.getElementById('password').value;
  
  if (password.length < 6) {
    document.getElementById('password').classList.add('invalid');
  } else {
    document.getElementById('password').classList.remove('invalid');
  }
}

// Check password strength
function checkPasswordStrength() {
  const password = document.getElementById('password').value;
  const bar = document.getElementById('strength-bar');

  bar.className = 'strength-bar';

  if (password.length === 0) {
    bar.style.width = '0';
  } else if (password.length < 6) {
    bar.classList.add('weak');
  } else if (password.length < 10) {
    bar.classList.add('medium');
  } else {
    bar.classList.add('strong');
  }
}

// Confirm password validation
function validateConfirmPassword() {
  const password = document.getElementById('password').value;
  const confirm = document.getElementById('confirm-password').value;

  if (password !== confirm || confirm === '') {
    document.getElementById('confirm-password').classList.add('invalid');
  } else {
    document.getElementById('confirm-password').classList.remove('invalid');
  }
}

// Form submission
function register(event) {
  event.preventDefault();

  const username = document.getElementById('username').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const confirm = document.getElementById('confirm-password').value;

  // Validate all fields
  validateUsername();
  validateEmail();
  validatePassword();
  validateConfirmPassword();

  // Check for invalid fields
  const invalidFields = document.querySelectorAll('.invalid');
  if (invalidFields.length > 0) {
    alert('❌ Vui lòng kiểm tra lại thông tin');
    return;
  }

  // Check if username exists
  const existingUser = JSON.parse(localStorage.getItem('account'));
  if (existingUser && existingUser.username === username) {
    alert('❌ Tên đăng nhập đã tồn tại!');
    return;
  }

  // Create account
  const account = {
    username: username,
    email: email,
    password: password,
    createdAt: new Date().toLocaleString('vi-VN')
  };

  localStorage.setItem('account', JSON.stringify(account));

  // Auto-save email to profile
  const profile = {
    email: email
  };
  localStorage.setItem('profile-' + username, JSON.stringify(profile));

  alert('✅ Đăng ký thành công! Chuyển sang trang đăng nhập...');
  window.location.href = 'login.html';
}
