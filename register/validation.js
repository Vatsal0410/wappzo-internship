document.addEventListener('DOMContentLoaded', () => {
  const forms = document.querySelectorAll('form');

  forms.forEach(form => {
    form.querySelectorAll('input').forEach(input => {
      input.addEventListener('keyup', () => {
        validateInput(input);
      });
    });

    form.addEventListener('submit', (e) => {
      let isFormValid = true;

      form.querySelectorAll('input').forEach(input => {
        if (!validateInput(input)) {
          isFormValid = false;
        }
      });

      if (!isFormValid) {
        e.preventDefault();
      }
    });
  });

  function validateInput(input) {
    const errorElement = input.nextElementSibling;
    let isValid = true;
    let errorMessage = '';

    errorElement.textContent = '';

    if (input.name === 'name') {
      const namePattern = /^[a-zA-Z\s]+$/;
      if (input.value.trim() === '') {
        errorMessage = 'Name is required.';
        isValid = false;
      }
      else if(input.value.trim().length < 3 ) {
        errorMessage = 'Name must be at least 3 characters long.';
        isValid = false;
      }
      else if(!namePattern.test(input.value.trim())) {
        errorMessage = 'Name can only contain letters.';
        isValid = false;
      }
    }

    if (input.name === 'email') {
      const emailPattern = /^[a-zA-Z0-9]+(?:[._-]?[a-zA-Z0-9]+)*@[a-zA-Z0-9]+(?:[.-]?[a-zA-Z0-9]+)*(?:\.[a-zA-Z]{2,})+$/;

      if(input.value.trim() === '') {
        errorMessage = 'Email is required.';
        isValid = false;
      }

      else if (input.value.trim() !== '' && !emailPattern.test(input.value)) {
        errorMessage = 'Please enter a valid email address.';
        isValid = false;
      }
    }

    if (input.name === 'password') {
      const passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/;
      if(input.value.trim() === '') {
        errorMessage = 'Password is required.'
        isValid = false
      }
      else if (input.value.trim() !== '' && input.value.trim().length < 6) {
        errorMessage = 'Password must be at least 6 characters long.';
        isValid = false;
      }
      else if (input.value.trim() !== '' && !passwordPattern.test(input.value)) {
        errorMessage = 'Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character.';
        isValid = false;
      }
    }

    if (input.name === 'confirmPassword') {
      const password = document.getElementById('password').value;
      if(input.value.trim() === '') {
        errorMessage = 'Confirm Password is required.'
        isValid = false
      }
      if (input.value.trim() !== '' && input.value !== password) {
        errorMessage = 'Passwords do not match.';
        isValid = false;
      }
    }

    if (!isValid) {
      errorElement.textContent = errorMessage;
    }

    return isValid;
  }
});
