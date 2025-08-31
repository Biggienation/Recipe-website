const elnewsletter = document.querySelector("#newsletter-form");
const elEmail = document.querySelector("#email");
const elName = document.querySelector("#name");

function consoleLog(event) {
    console.log("Email submitted:", elEmail.value);
    console.log("Name submitted:", elName.value);

    event.preventDefault();

    if (elName.value.length < 2) {
            feedback.textContent = 'Name must be at least 2 characters long.';
            feedback.style.color = 'red';
            return;
        }

        if (!elEmail.value.includes('@')) {
            feedback.textContent = 'Please enter a valid email address.';
            feedback.style.color = 'red';
            return;
        }

        feedback.textContent = `Thanks for subscribing, ${name}! 🎉`;
        feedback.style.color = 'green';

}

elnewsletter.addEventListener("submit", consoleLog, false);
