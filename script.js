document.getElementById('loginForm').addEventListener('submit', function(e) {
    // 1. Prevent the default page reload
    e.preventDefault();

    // 2. Grab our elements
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const emailError = document.getElementById('emailError');
    const passwordError = document.getElementById('passwordError');
    const messageBox = document.getElementById('messageBox');

    // Reset UI state
    emailError.textContent = '';
    passwordError.textContent = '';
    messageBox.className = 'message-box';
    messageBox.textContent = '';
    messageBox.style.display = 'none';

    let isValid = true;

    // 3. Logic: Basic Validation
    if (!email) {
        emailError.textContent = 'Email is required';
        isValid = false;
    }

    if (password.length < 6) {
        passwordError.textContent = 'Password must be at least 6 characters';
        isValid = false;
    }

    // 4. Handle Submission
    if (isValid) {
        // Simulating an API call
        console.log('Sending data to server:', { username: email, password: password });
        
        messageBox.textContent = 'Login successful! Redirecting...';
        messageBox.classList.add('success');
        messageBox.style.display = 'block';

        // Optional: Disable button to prevent double submission
        document.getElementById('submitBtn').disabled = true;
        document.getElementById('submitBtn').textContent = 'Loading...';
    }
});