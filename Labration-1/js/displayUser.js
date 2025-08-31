const userField = document.getElementById('user');
const username = localStorage.getItem('username');
userField.textContent = username ? `Hello, ${username}!` : '';