document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('registrationForm');
  const validationState = {};
  const inputs = form.querySelectorAll('input[pattern]');

  function setErrorMessage(fieldName, value, errorElement) {
    let errorMessage = '';

    switch (fieldName) {
      case 'superName':
        if (value.length === 0) {
          errorMessage = 'Supername is required';
        } else if (value.length > 20) {
          errorMessage = 'Supername must be less than 20 characters';
        } else if (value.length < 5) {
          errorMessage = 'Supername must be 5 or more characters';
        } else {
          errorMessage = 'Supername must only include letters';
        }
        break;
      case 'realName':
        if (value.length === 0) {
          errorMessage = 'Real name is required';
        } else if (value.length > 20) {
          errorMessage = 'Real name must be less than 20 characters';
        } else if (value.length < 5) {
          errorMessage = 'Real name must be 5 or more characters';
        } else {
          errorMessage = 'Real name must only include letters';
        }
        break;

      case 'superPower':
        if (value.length === 0) {
          errorMessage = 'Super power is required';
        } else if (value.length > 20) {
          errorMessage = 'Super power must be less than 20 characters';
        } else if (value.length < 5) {
          errorMessage = 'Super power must be 5 or more characters';
        } else {
          errorMessage = 'Super power must only include letters';
        }
        break;

      case 'powerLevel':
        if(value < 0){
          errorMessage = 'Power level must be greater than or equal to 0';
        } else if (value > 10) {
          errorMessage = 'Power level must be less than or equal to 10.'
        } else {
          errorMessage = 'Power level must be a number.';
        }
        break;

      default:
        errorMessage = `Invalid ${fieldName}`;
    }
    errorElement.textContent = errorMessage;
  }
  function validateInput(input) {
    const fieldName = input.name;
    const value = input.value;
    const pattern = new RegExp(input.pattern);
    const isValid = pattern.test(value);
    const errorElement = document.getElementById(`${fieldName}Error`);
    console.log(`${fieldName} validation:`, isValid);

    if (isValid) {
      input.classList.add('is-valid');
      input.classList.remove('is-invalid');
    } else {
      input.classList.remove('is-valid');
      input.classList.add('is-invalid');
    }
    // add error message function
    validationState[fieldName] = isValid;
    setErrorMessage(fieldName, value, errorElement);
  }

  inputs.forEach((input) => {
    const fieldName = input.name;
    validationState[fieldName] = false;
    validateInput(input);
    input.addEventListener('input', function () {
      validateInput(this);
    });
  });

  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    const formData = new FormData(this);
    const requiredFields = document.querySelectorAll('input[required]');
    const isFormValid = [...requiredFields].every((input) => {
      const value = formData.get(input.name);
      return value && validationState[input.name];
    });
    if (!isFormValid) {
      console.log(
        'form invalid - missing required fields or validation failed'
      );
      return;
    }
    // Collect all form data
    const submitData = {};
    for (const [key, value] of formData.entries()) {
      if (value.trim()) {
        // Only include non-empty values
        submitData[key] = value.trim();
      }
    }
    async function postNewForm() {
      return fetch('/superHeroes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(submitData),
      });
    }

    try {
      const response = await postNewForm();
      if (!response.ok) {
        throw new Error('problem with response');
      }
      const data = await response.json();
      console.log('data received from server', data);
      if (data.success && data.redirectTo) {
        window.location.replace(data.redirectTo);
      }
    } catch (err) {
      console.log('There was a problem', err);
    }
  });
});
