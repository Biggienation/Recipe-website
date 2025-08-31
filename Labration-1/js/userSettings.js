document.addEventListener('DOMContentLoaded', () => {
    const userForm = document.querySelector('.user-settings form');

    userForm.addEventListener('submit', function(event) {
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();
        
        let message = '';

        if (username.length < 3) {
            message += 'Username must be at least 3 characters long.\n';
        }

        if (password.length < 6) {
            message += 'Password must be at least 6 characters long.\n';
        }

        if (message) {
            alert(message);
        } else {
            alert(`Welcome, ${username}! Your password is set.`);
        }

        localStorage.setItem('username', username);

        event.preventDefault();
    });
});
