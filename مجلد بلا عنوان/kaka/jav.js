// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Get the form element
    const form = document.querySelector('form');
    
    // Get all input fields
    const firstNameInput = form.querySelector('input[placeholder="First name"]');
    const usernameInput = form.querySelector('input[placeholder="User name"]');
    const passwordInput = form.querySelector('input[placeholder="Password"]');
    const emailInput = form.querySelector('input[placeholder="Email"]');
    
    // Add event listener to the form submission
    form.addEventListener('submit', function(event) {
      // Prevent the default form submission
      event.preventDefault();
      
      // Reset previous error states
      clearErrors();
      
      // Validate all fields
      let isValid = true;
      
      // First name validation (cannot be empty)
      if (!firstNameInput.value.trim()) {
        showError(firstNameInput, 'First name is required');
        isValid = false;
      }
      
      // Username validation (at least 3 characters)
      if (usernameInput.value.trim().length < 3) {
        showError(usernameInput, 'Username must be at least 3 characters');
        isValid = false;
      }
      
      // Password validation (at least 8 characters)
      if (passwordInput.value.length < 8) {
        showError(passwordInput, 'Password must be at least 8 characters');
        isValid = false;
      }
      
      // Email validation (using a simple regex pattern)
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(emailInput.value)) {
        showError(emailInput, 'Please enter a valid email address');
        isValid = false;
      }
      
      // If all validations pass
      if (isValid) {
        // Display success message
        showSuccessMessage();
        
        // Optional: Reset the form after successful submission
        form.reset();
        
        // In a real application, you would send the data to a server here
        console.log('Form submitted with data:', {
          firstName: firstNameInput.value.trim(),
          username: usernameInput.value.trim(),
          password: passwordInput.value, // In real apps, never log passwords
          email: emailInput.value.trim()
        });
      }
    });
    
    // Function to show error for a specific input
    function showError(inputElement, message) {
      // Create error element if it doesn't exist already
      if (!inputElement.nextElementSibling || !inputElement.nextElementSibling.classList.contains('error-message')) {
        const errorElement = document.createElement('div');
        errorElement.className = 'error-message';
        errorElement.style.color = 'red';
        errorElement.style.fontSize = '12px';
        errorElement.style.marginTop = '4px';
        errorElement.textContent = message;
        
        // Insert error message after the input
        inputElement.parentNode.insertBefore(errorElement, inputElement.nextElementSibling);
      }
      
      // Add error styling to the input
      inputElement.style.borderColor = 'red';
    }
    
    // Function to clear all errors
    function clearErrors() {
      // Remove all error messages
      document.querySelectorAll('.error-message').forEach(el => el.remove());
      
      // Reset input styling
      form.querySelectorAll('input').forEach(input => {
        input.style.borderColor = '';
      });
    }
    
    // Function to show success message
    function showSuccessMessage() {
      // Create success message element
      const successMessage = document.createElement('div');
      successMessage.className = 'success-message';
      successMessage.style.backgroundColor = '#dff0d8';
      successMessage.style.color = '#3c763d';
      successMessage.style.padding = '10px';
      successMessage.style.borderRadius = '4px';
      successMessage.style.marginTop = '15px';
      successMessage.style.textAlign = 'center';
      successMessage.textContent = 'Form submitted successfully!';
      
      // Add message after the form
      form.parentNode.insertBefore(successMessage, form.nextElementSibling);
      
      // Remove the message after 3 seconds
      setTimeout(() => {
        successMessage.remove();
      }, 3000);
    }
    
    // Add input event listeners for real-time validation
    [firstNameInput, usernameInput, passwordInput, emailInput].forEach(input => {
      input.addEventListener('input', function() {
        // Remove error styling when user starts typing
        if (this.style.borderColor === 'red') {
          this.style.borderColor = '';
          const errorMessage = this.nextElementSibling;
          if (errorMessage && errorMessage.classList.contains('error-message')) {
            errorMessage.remove();
          }
        }
      });
    });
  });