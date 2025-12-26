document.addEventListener('DOMContentLoaded', () => {
    // Select the form and input elements
    const signupForm = document.querySelector('.signup-form');
    const fullNameInput = document.getElementById('full-name');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const confirmPasswordInput = document.getElementById('confirm-password');
    const termsCheckbox = document.getElementById('terms');

    // Function to handle form submission
    signupForm.addEventListener('submit', function(event) {
        // Prevent the default form submission (which reloads the page)
        event.preventDefault();

        // 1. Validate Password Length
        if (passwordInput.value.length < 8) {
            alert("Password must be at least 8 characters long.");
            passwordInput.focus();
            return;
        }

        // 2. Validate Password Match
        if (passwordInput.value !== confirmPasswordInput.value) {
            alert("Passwords do not match. Please try again.");
            confirmPasswordInput.value = ""; // Clear the confirm field
            confirmPasswordInput.focus();
            return;
        }

        // 3. Check Terms (HTML 'required' usually handles this, but good as a fallback)
        if (!termsCheckbox.checked) {
            alert("You must agree to the Terms & Conditions.");
            return;
        }

       
        const userData = {
            name: fullNameInput.value,
            email: emailInput.value,
            role: document.getElementById('role').value,
            password: passwordInput.value
        };

        console.log("Registration Successful:", userData);
        alert(`Welcome, ${fullNameInput.value}! Your account has been created.`);
        
        
        signupForm.reset();
    });
});