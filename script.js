document.addEventListener('DOMContentLoaded', function() {
  const formSteps = document.querySelectorAll('.form-step');
  const nextButtons = document.querySelectorAll('.next-step');
  const prevButtons = document.querySelectorAll('.prev-step');
  let currentStep = 0;

  function showStep(step) {
    formSteps.forEach((formStep, index) => {
      formStep.style.display = index === step ? 'block' : 'none';
    });
  }

  function saveData(step) {
    const inputs = formSteps[step].querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
      localStorage.setItem(input.name, input.value || '');
    });
  }

  nextButtons.forEach(button => {
    button.addEventListener('click', function() {
      saveData(currentStep);
      currentStep++;
      showStep(currentStep);
    });
  });

  prevButtons.forEach(button => {
    button.addEventListener('click', function() {
      currentStep--;
      showStep(currentStep);
    });
  });

  showStep(currentStep);
  });

  const submitButton = document.querySelector('.submit-form');
  submitButton.addEventListener('click', function() {
    const finalData = {};
    formSteps.forEach((formStep) => {
      const inputs = formStep.querySelectorAll('input, select, textarea');
      inputs.forEach(input => {
        finalData[input.name] = input.value;
      });
    });
    console.log('Final Data:', finalData);
    // Mock API request
    fetch('https://jsonplaceholder.typicode.com/posts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(finalData)
    })
    .then(response => response.json())
    .then(data => console.log('Success:', data))
    .catch((error) => console.error('Error:', error));
  });