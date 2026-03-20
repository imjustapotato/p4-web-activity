const nameInput = document.getElementById('name');
const greetingDisplay = document.getElementById('dynamicGreeting');

nameInput.addEventListener('input', (event) => {
    const userName = event.target.value.trim();
    if (userName.length > 0) {
        greetingDisplay.textContent = `Hello, ${userName}! Ready to make a difference?`;
        greetingDisplay.style.color = 'var(--feu-green)';
        greetingDisplay.style.fontWeight = 'bold';
    } else {
        greetingDisplay.textContent = 'Hello, there!';
        greetingDisplay.style.color = 'var(--feu-gray)';
        greetingDisplay.style.fontWeight = 'normal';
    }
});

const form = document.getElementById('joinForm');
const emailInput = document.getElementById('email');
const emailError = document.getElementById('emailError');

form.addEventListener('submit', (event) => {
    event.preventDefault(); 
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const userEmail = emailInput.value.trim();

    if (!emailRegex.test(userEmail)) {
        emailError.style.display = 'block';
        emailInput.style.borderColor = 'red';
    } else {
        emailError.style.display = 'none';
        emailInput.style.borderColor = '#ccc';
        alert('Application received! Welcome to the club.');
        form.reset();
        greetingDisplay.textContent = 'Hello, there!';
    }
});
